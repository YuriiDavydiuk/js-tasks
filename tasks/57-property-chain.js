const personProto = {
  sayHello() {
    console.log(`Hello, my name is ${this.name} and I'm ${this.age} old`);
  },
  country: 'Ukraine'
};

const person = Object.create(personProto);

console.log(person.country)

person.country = 'Poland'

console.log(person.country);



