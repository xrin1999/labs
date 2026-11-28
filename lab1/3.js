'use strict';
const dataTypes = [false, 'hey', 2020, 400, 'lab', 'catastrophic failure'];
const check = {number: 0, string: 0, Boolean: 0};
for(const dataType of dataTypes) {
    check[typeof dataType]++;
}
console.log(check);