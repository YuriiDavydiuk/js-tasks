class Calculator {
  num = 0;

  number(value) {
    this.num = value;
    return this;
   
  }
  getResult() {
    return this.num;
  }
  add(value) {
    this.num += value;
    return this;
  }
  subtract(value) {
    this.num -= value;
    return this;
  }
  divide(value) {
    if (value === 0) throw new Error("Cannot divide by zero");
    this.num /= value;
    return this;
  }
  multiply(value) {
    this.num *= value;
    return this;
  }
}

const calc = new Calculator();

const result = calc
  .number(10) // Встановлюємо початкове значення 10
  .add(5) // Додаємо 5 (10 + 5 = 15)
  .subtract(3) // Віднімаємо 3 (15 - 3 = 12)
  .multiply(4) // Множимо на 4 (12 * 4 = 48)
  .divide(2) // Ділимо на 2 (48 / 2 = 24)
  .getResult(); // Отримуємо результат: 24

console.log(result); // 24
