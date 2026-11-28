const contacts = [
  { name: 'Marcus Aurelius', phone: '+380445554433' },
  { name: 'Gaius Julius Caesar', phone: '+380501112233' },
  { name: 'Lucius Annaeus Seneca', phone: '+380679998877' },
];

const findPhoneByName = (name) => {
  for (const contact of contacts) {
    if (contact.name === name) return contact.phone;
  }
};

console.log(findPhoneByName('Marcus Aurelius'));
console.log(findPhoneByName('Gaius Julius Caesar'));