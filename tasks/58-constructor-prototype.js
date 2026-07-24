function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(`Тварина на ім'я ${this.name} видає звук`);
};

const cat = new Animal("Kitty");
const dog = new Animal("Rex");

cat.speak();
dog.speak();
