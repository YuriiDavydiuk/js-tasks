const personProto = {
  sayHello() {
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} old`);
  },
};

const person = Object.create(personProto);

person.name = "Ted";
person.age = "25";

person.sayHello();
