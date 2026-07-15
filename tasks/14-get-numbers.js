function getNumbers(min, max) {
  let total = 0;
  for (let i = max; i >= min; i--) {
    console.log(i);
    if (i % 2 === 0) {
      total += i;
    }
  }
  console.log(`Сума парних чисел ${total}`)
  return total;
}

getNumbers(1, 5);
