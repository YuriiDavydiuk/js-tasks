function findLongestWord(string) {
  const arr = string.split(" ");
  let arrItem = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > arrItem.length) {
      arrItem = arr[i];
    }
  }
  return arrItem;
}

console.log(findLongestWord("London is the capital of Great Britain")); // 'capital'
