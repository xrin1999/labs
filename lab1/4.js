'use strict';
const dataTypes = [false, 'hey', 2020, 400, 'lab', 'catastrophic failure'];

const dynamicCount = {};
for(const dataType of dataTypes) {
    const type = typeof dataType;
    dynamicCount[type] = (dynamicCount[type] || 0) + 1;
}
consolele.log(dynamicCount);