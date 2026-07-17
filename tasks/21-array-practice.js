const arr = ["jazz", "blues"];
arr.push("rock-n-roll");
const index = arr.indexOf("blues");

if (index !== -1) {
  arr[index] = "classic";
}

function logItems(array) {
  for (let i = 0; i < array.length; i++) {
    console.log(`${i + 1}: ${array[i]}`);
  }
}

logItems([1, 5, 7, 9]);
