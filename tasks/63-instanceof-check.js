function Animal(name) {
  this.name = name;
}

Animal.prototype.speak = function () {
  console.log(`Тварина на ім'я ${this.name} видає звук`);
};

function Dog(name, breed) {
    Animal.call(this,name);
    this.breed = breed
}
Dog.prototype = Object.create(Animal.prototype)

Dog.prototype.bark = function() {
    console.log('Гав')
}


const myDog = new Dog("Buddy", "Labrador")

console.log(myDog instanceof Dog);
console.log(myDog instanceof Animal);
console.log(myDog instanceof Object);



