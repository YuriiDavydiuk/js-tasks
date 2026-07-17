function findSmallestNumber(numbers) {
  if (!Array.isArray(numbers)) {
    return "Sory, it is not an array!";
  }

  let min = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] < min) {
      min = numbers[i];
    }
  }
  return min;
}

const numbers = [20, 5, 35, 1, 12, 24, 7, 80, 3];

console.log(findSmallestNumber(numbers));
