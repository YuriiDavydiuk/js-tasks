const userPrompt = prompt("Введіть логін");

if (userPrompt === "Адмін") {
  const checkUserPassword = prompt("Введіть пароль");
  if (checkUserPassword === "Я головний") {
    alert("Добрий день!");
    
  } else
  alert("Невірний пароль");
} else if (userPrompt === " " || userPrompt === null) {
  alert("Скасовано");
} else {
  alert("Я вас не знаю");
}
