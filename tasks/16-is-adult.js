function isAdult(age) {
  if (age >= 18) {
    return true;
  } else {
    return confirm("Підтвердіть ваш вік");
  }
}

const userAge = Number(prompt("Введіть ваш вік"));
const result = isAdult(userAge);

console.log("Доступ дозволено:", result);
