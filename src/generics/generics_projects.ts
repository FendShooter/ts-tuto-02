interface User {
  id: number;
  name: string;
  email: string;
}

interface Product {
  id: number;
  title: string;
  price: number;
}
type Log = {
  action: 'add' | 'get' | 'delete' | 'find';
};
interface Logger {
  id: number;
  date: Date;
  log: Log;
}

interface IRepository<T> {
  getAll(): T[];
  getById(id: number): T | undefined;
  add(item: T): void;
  delete(id: number): void;
}

class MemoryRepo<T extends {id: number}> implements IRepository<T> {
  private items: T[] = [];
  getAll(): T[] {
    return this.items;
  }
  getById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }
  add(item: T): void {
    this.items.push(item);
    console.log(`item added ${item}`);
  }
  delete(id: number): void {
    this.items = this.items.filter((item) => item.id !== id);
  }
}

const user = new MemoryRepo<User>();
user.add({id: 23, email: 'email@gmail.com', name: 'joe'});
const getUsers = user.getAll();
console.log(user.getById(23));
console.log(getUsers);

const login = new MemoryRepo<Logger>();
login.add({id: 86, date: new Date(), log: {action: 'add'}});
