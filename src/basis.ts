import {Car, emp1} from './getter_setter.js';
import {Animal} from './other.js';

let username: string;
username = 'Max';
console.log(username);

function add(a: number, b = 0) {
  return a + b;
}

let age: string | number = 36;

age = '';
console.log(age);

//  FIX

let btn = document.querySelector('.btn') as HTMLButtonElement;
let listContainer = document.querySelector('#list') as HTMLUListElement;

btn.addEventListener('click', () => {
  const liElem = document.createElement('li');
  liElem.textContent = `One more`;
  liElem.style.cssText = `padding:1.5rem 1rem;
                            background-color:teal;
                             margin:1.5rem 0`;
  listContainer.append(liElem);
});

let User: {
  name: string;
  age: number;
};
User = {
  name: 'Joe',
  age: 32,
};

// {} can be anything but not null or undefined
let value: {};

// let data: Record<'admin' | 'user' | 'guest', string>;
let data: Record<string, number | string>;

data = {
  admin: 'yes',
  guest: 'no',
  user: 'not',
};

enum PlayerDirection {
  left = 3500,
  top = 2500,
  right = 5500,
  bottom = 1500,
}

console.log(PlayerDirection.right);
let Role: 'admin' | 'user' | 'guest';

Role = 'admin';
// let DiceNumber: -1 | 12 | 689 | 42 = 689;
let DiceNumber: [-1 | 12 | 689 | 42] = [-1];

function performJob(cb: (a: number) => number) {
  // ...

  return cb(2 + 8);
}

console.log(performJob((a: number) => a));

const animal = new Animal(36);
// animal.age = 45;
console.log(animal);

const car = new Car();
// car.info = '      ';
car.info = 'all of a car description of a 2026 Toyota car';
console.log(car);

console.log(emp1.getInfo());
