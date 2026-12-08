class Car {
    model = '';
    description = '';
    year = new Date().getFullYear();
    set info(value) {
        if (value.trim() === '') {
            throw new Error('Invalid Error');
        }
        this.description = value;
    }
    get info() {
        return `${this.model} of year ${this.year} has the following description ${this.description}`;
    }
}
export { Car };
export class Company {
    company_name;
    constructor(company_name, manager) {
        this.company_name = company_name;
    }
    getInfo() {
        return this.company_name;
    }
}
export class Employee extends Company {
    name;
    job;
    exp;
    constructor(name, job, exp) {
        super('FlagShip inc llc', 'May');
        this.name = name;
        this.job = job;
        this.exp = exp;
    }
    getInfo() {
        return `${this.company_name}, ${this.name}, ${this.job} , ${this.exp}`;
    }
}
export const emp1 = new Employee('Joe', 'developer', 26);
