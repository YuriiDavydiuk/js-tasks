function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(`Тварина на ім'я ${this.name} видає звук`);
};

const cat = new Animal("Kitty");
const dog = new Animal("Rex");

console.log(Animal.prototype);
console.log(Object.getPrototypeOf(cat));

const checkIf = Object.getPrototypeOf(cat) === Animal.prototype;

console.log(checkIf);

Animal.prototype.rename = function (newName) {
 this.name = newName;
 return this
};

cat.rename('test').speak()
