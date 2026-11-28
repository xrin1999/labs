const compose = (...fns) => {
  for (const fn of fns) {
    if (typeof fn !== 'function') {
      throw new TypeError('All arguments to compose must be functions');
    }
  }

  const errorHandlers = [];

  const composed = (x) => {
    let result = x;
    try {
      for (let i = fns.length - 1; i >= 0; i--) {
        result = fns[i](result);
      }
      return result;
    } catch (err) {
      for (const handler of errorHandlers) {
        handler(err);
      }
      return undefined;
    }
  };

  composed.on = (event, handler) => {
    if (event === 'error' && typeof handler === 'function') {
      errorHandlers.push(handler);
    }
    return composed;
  };

  return composed;
};

const broken = () => {
  throw new Error('Something went wrong');
};

const safeOk = compose(twice, inc);
console.log(safeOk(5)); // 12

const safeErr = compose(twice, broken, inc);

safeErr.on('error', (e) => {
  console.log('Error caught', e.message);
});

console.log(safeErr(5));