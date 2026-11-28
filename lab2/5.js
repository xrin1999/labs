const fn = () => {
  const obj1 = { name: 'Marcus' };
  let obj2 = { name: 'Aurelius' };
  obj1.name = 'Antoninus';
  obj2.name = 'Commodus';
  obj2 = { name: 'Lucius' };

  console.log({ obj1, obj2 });
};

fn();