const num = Number(prompt("Введіть число від 1 до 4"));
let result;
switch (num) {
  case 1:
    result = "Зима";
    break;
  case 2:
    result = "Весна";
    break;
  case 3:
    result = "Літо";
    break;
  case 4:
    result = "Осінь";
    break;
  default:
    result = "Вибачте, але ви маєте ввести значення від 1 до 4 включно";
}
console.log(result);

