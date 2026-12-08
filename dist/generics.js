//  GENERICS
function merge(a, b) {
    return [a, b];
}
let result = merge('hello', 'world');
console.log(result);
function mergeMulti(a, b) {
    return [a, b];
}
mergeMulti(2, 'hi');
// COMMENT GENERICS WITH CONSTRAINS
function mergeObject(a, b) {
    return { ...a, ...b, time: Date.now() };
}
const res = mergeObject({ name: 'Joe' }, { age: 36 });
console.log(res);
export {};
