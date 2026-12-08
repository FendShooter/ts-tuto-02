export class Animal {
    hobbies = [];
    name;
    age = 36;
    constructor(a, n = 'Joe') {
        this.age = a;
        this.name = n;
    }
    greet() {
        this.hobbies.push(35);
        return this.hobbies.length;
    }
}
