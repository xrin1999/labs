const phoneBook = {
  'Marcus Aurelius': '+380445554433',
  'Gaius Julius Caesar': '+380501112233',
  'Lucius Annaeus Seneca': '+380679998877',
};

const findPhoneByName = (name) => phoneBook[name];

console.log(findPhoneByName('Lucius Annaeus Seneca'));
console.log(findPhoneByName('Unknown.')); 