const carProto = {
  drive() {
    console.log("Я їду");
  },
};

const car = Object.create(carProto)

car.brand = "BMW"
car.year = '2018'

car.drive()

console.log(Object.getPrototypeOf(car));
console.log(carProto);

