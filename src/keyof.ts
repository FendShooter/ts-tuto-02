//  COMMENT KEYOF

function getProp<T extends object, K extends keyof T>(obj: T, key: K) {
  const value = obj[key];
  if (value === undefined || value === null)
    throw new Error('Expected a string or an array');
  let all = [];
  for (const elm in obj) {
    all.push(elm);
  }
  return all;
}

const user = {
  age: 36,
  name: 'Joe',
  isMarried: false,
};
const result = getProp(user, 'name');
console.log(result);
