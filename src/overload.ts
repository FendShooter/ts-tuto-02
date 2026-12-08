//  Overload Function

function loadUser(arg: string): string;
function loadUser(arg: number): number;
function loadUser(arg: string | number) {
  if (typeof arg === 'string') {
    return arg.toUpperCase();
  }
  return arg;
}

const stringResult = loadUser(' hello world');
