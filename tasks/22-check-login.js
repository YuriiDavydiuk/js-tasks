const array = ["Peter", "John", "Igor", "Sasha"];

function checkLogin(array) {
  const userInput = prompt("Введіть ім'я");
  return array.includes(userInput) ? `Welcome, ${userInput}` : `User not found`;
}

console.log(checkLogin(array));
