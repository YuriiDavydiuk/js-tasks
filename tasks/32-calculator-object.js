const calculator = {
  read(a, b) {
    this.a = a;
    this.b = b;
  },
  exist(propName) {
    return Object.hasOwn(this, propName);
  },
  sum() {
    if (!this.exist("a") || !this.exist("b")) return "No such properties";
    return this.a + this.b;
  },
  mult() {
    if (!this.exist("a") || !this.exist("b")) return "No such properties";
    return this.a * this.b;
  },
};

console.log(calculator.sum()); // "No such properties"
calculator.read(5, 7);

console.log(calculator.sum()); // 12
console.log(calculator.mult()); // 35
