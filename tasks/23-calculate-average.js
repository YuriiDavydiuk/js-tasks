function calculateAverage() {
  const arr = Array.from(arguments);
  let total = 0;
  for (item of arr) {
    total = total + +item;
  }
  return total / arr.length;
}

console.log(calculateAverage(2, 4, 5, 6));
