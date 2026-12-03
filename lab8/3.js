const contract = (fn, ...types) => (...args) => {
  const argTypes = types.slice(0, -1);
  const returnType = types[types.length - 1];

  if (args.length !== argTypes.length) {
    throw new TypeError(`Expected ${argTypes.length} arguments, got ${args.length}.`);
  }

  const validate = (value, expectedType, label) => {
    if (value === null || value === undefined) {
      throw new TypeError(`${label}: expected ${expectedType.name}, got ${value}.`);
    }

    const primitiveName = expectedType.name.toLowerCase();
    const isValid = typeof value === primitiveName || value instanceof expectedType;

    if (!isValid) {
      const actualName = value.constructor?.name ?? typeof value;
      throw new TypeError(`${label}: expected ${expectedType.name}, got ${actualName}.`);
    }
  };

  for (let i = 0; i < argTypes.length; i++) {
    validate(args[i], argTypes[i], `Argument ${i + 1}`);
  }

  const result = fn(...args);
  validate(result, returnType, 'Return value');

  return result;
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.dir(addNumbers(2, 3));

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.dir(concatStrings('Hello ', 'world!'));
try {
  addNumbers(14);
} catch (err) {
  console.error(err.message);
}

try {
  addNumbers(2, '3');
} catch (err) {
  console.error(err.message);
}

try {
  const brokenAdd = contract((a, b) => String(a + b), Number, Number, Number);
  brokenAdd(2, 3);
} catch (err) {
  console.error(err.message);
}