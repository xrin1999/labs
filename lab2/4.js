const average = (a, b) => (a + b) / 2;
const square = (x) => x * x;
const cube = (x) => x ** 3;

const calculate = () => {
  const results = [];
  for (let i = 0; i <= 9; i++) {
    results.push(average(square(i), cube(i)));
  }
  return results;
};

console.log(calculate());