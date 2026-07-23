const user = [
 { name: 'John', age: 27 },
 { name: 'Jane', age: 31 },
 { name: 'Bob', age: 19 },
]

const filterObjByAge = obj => obj.filter((item) => item.age > 20);

console.log(filterObjByAge(user));
