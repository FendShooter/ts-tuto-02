type User = {
  name: string;
  age: number;
  greet: (a: number) => number;
};

export class Animal {
  hobbies: number[] = [];
  name: string;
  readonly age: number = 36;
  constructor(a: number, n: string = 'Joe') {
    this.age = a;
    this.name = n;
  }
  greet(): number {
    this.hobbies.push(35);
    return this.hobbies.length;
  }
}
