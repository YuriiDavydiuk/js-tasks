function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(`Тварина на ім'я ${this.name} видає звук`);
};

const cat = new Animal("Kitty");
const dog = new Animal("Rex");

cat.color = "black";

for (const key in cat) {
  console.log(`${key}: ${cat[key]}`);
}

const prop = Object.keys(cat);
console.log(prop);
