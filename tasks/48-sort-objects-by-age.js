const users = [
  { name: "John", age: 27 },
  { name: "Jane", age: 31 },
  { name: "Bob", age: 19 },
];

const sortObj = obj => obj.toSorted((a, b) => a.age - b.age);

console.log(sortObj(users));

