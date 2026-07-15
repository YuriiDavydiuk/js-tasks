const userPromt = Number(prompt("Введіть кількість хвилин"));

const hours = String(parseInt(userPromt / 60));
const minutes = String(userPromt % 60);
const hoursChanged = hours.padStart(2, "0");
const minutesChanged = minutes.padStart(2, "0");

console.log(`${hoursChanged} : ${minutesChanged}`);
