function sumArr(arr) {
  const newArr = [];

  for (let i = 0; i < arr.length - 1; i++) {
    newArr.push(arr[i] + arr[i + 1]);
  }
  return newArr;
}

const someArr = [22, 11, 34, 5, 12, 13, 14, 15];

console.log(sumArr(someArr));
