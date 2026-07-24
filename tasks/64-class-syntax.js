class User {
  constructor(name) {
    this.name = name;
  }

  sayHi() {
    console.log(`Привіт, ${this.name}`);
  }
}

const user = new User("Alice");
user.sayHi();
console.log(Object.getPrototypeOf(user) === User.prototype);
