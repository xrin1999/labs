
const unique = (array) => Array.from(new Set(array));

const uniqueWithFilter = (array) =>
  array.filter((item, index) => array.indexOf(item) === index);


console.log(unique([2, 1, 1, 3, 2]));
console.log(unique(['top', 'bottom', 'top', 'left']));

console.log(uniqueWithFilter([4, 4, 1, 2, 3]));
console.log(uniqueWithFilter(['top', 'bottom', 'top', 'left', 'right', 'bottom']));