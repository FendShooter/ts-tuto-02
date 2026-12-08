import { Car, emp1 } from './getter_setter.js';
import { Animal } from './other.js';
let username;
username = 'Max';
console.log(username);
function add(a, b = 0) {
    return a + b;
}
let age = 36;
age = '';
console.log(age);
//  FIX
let btn = document.querySelector('.btn');
let listContainer = document.querySelector('#list');
btn.addEventListener('click', () => {
    const liElem = document.createElement('li');
    liElem.textContent = `One more`;
    liElem.style.cssText = `padding:1.5rem 1rem;
                            background-color:teal;
                             margin:1.5rem 0`;
    listContainer.append(liElem);
});
let User;
User = {
    name: 'Joe',
    age: 32,
};
// {} can be anything but not null or undefined
let value;
// let data: Record<'admin' | 'user' | 'guest', string>;
let data;
data = {
    admin: 'yes',
    guest: 'no',
    user: 'not',
};
var PlayerDirection;
(function (PlayerDirection) {
    PlayerDirection[PlayerDirection["left"] = 3500] = "left";
    PlayerDirection[PlayerDirection["top"] = 2500] = "top";
    PlayerDirection[PlayerDirection["right"] = 5500] = "right";
    PlayerDirection[PlayerDirection["bottom"] = 1500] = "bottom";
})(PlayerDirection || (PlayerDirection = {}));
console.log(PlayerDirection.right);
let Role;
Role = 'admin';
// let DiceNumber: -1 | 12 | 689 | 42 = 689;
let DiceNumber = [-1];
function performJob(cb) {
    // ...
    return cb(2 + 8);
}
console.log(performJob((a) => a));
const animal = new Animal(36);
// animal.age = 45;
console.log(animal);
const car = new Car();
// car.info = '      ';
car.info = 'all of a car description of a 2026 Toyota car';
console.log(car);
console.log(emp1.getInfo());
