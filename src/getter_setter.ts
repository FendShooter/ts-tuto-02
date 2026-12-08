class Car {
  private model: string = '';
  private description: string = '';
  private year: number = new Date().getFullYear();
  set info(value: string) {
    if (value.trim() === '') {
      throw new Error('Invalid Error');
    }
    this.description = value;
  }
  get info() {
    return `${this.model} of year ${this.year} has the following description ${this.description}`;
  }
}

export {Car};

export class Company {
  constructor(
    public company_name: string,
    manager: string,
  ) {}
  getInfo() {
    return this.company_name;
  }
}

export class Employee extends Company {
  constructor(
    public name: string,
    public job: string,
    public exp: number,
  ) {
    super('FlagShip inc llc', 'May');
  }

  getInfo(): string {
    return `${this.company_name}, ${this.name}, ${this.job} , ${this.exp}`;
  }
}

export const emp1 = new Employee('Joe', 'developer', 26);
