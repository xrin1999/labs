'use strict';
function inc(num) {
    num.n += num.n;
}
const obj = {n: 5};
inc(obj);
console.log(obj);