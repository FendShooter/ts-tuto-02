//  GENERICS

function merge<T>(a: T, b: T) {
  return [a, b];
}

let result = merge<string>('hello', 'world');
console.log(result);

function mergeMulti<T, K>(a: T, b: K) {
  return [a, b];
}
mergeMulti(2, 'hi');

// COMMENT GENERICS WITH CONSTRAINS

function mergeObject<T extends object>(a: T, b: T) {
  return {...a, ...b, time: Date.now()};
}

const res = mergeObject({name: 'Joe'}, {age: 36});
console.log(res);

const arrNumber = [1, 8, 66, 2, 78, 3, 2];
const arrString = ['a', 'b', 'c', 'd'];

// function getFirstString(): number | undefined {
//   return arrString[0];
// }
function getFirstString<T>(arr: T[]): T | undefined {
  return arr[0];
}

// COMMENT generics real world example

interface ApiResponse<T> {
  status: 'success' | 'error';
  message: string;
  data: T;
}
