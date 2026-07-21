const people = [
  { name: "John", age: 27 },
  { name: "Jane", age: 31 },
  { name: "Bob", age: 19 },
];

const checkAge = arr => arr.some((item) => item.age < 20);

console.log(checkAge(people));
