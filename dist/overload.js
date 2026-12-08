//  Overload Function
function loadUser(arg) {
    if (typeof arg === 'string') {
        return arg.toUpperCase();
    }
    return arg;
}
const stringResult = loadUser(' hello world');
export {};
