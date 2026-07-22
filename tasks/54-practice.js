function createAccount(initialBalance) {
  let balance = initialBalance;
  return {
    deposit(amount) {
      balance += amount;
    },
    withdraw(amount) {
      if (amount > balance) {
        console.log("Недостатня сума");
        return;
      }
      balance -= amount;
    },
    getBalance() {
      return balance;
    },
  };
}

const myAccount = createAccount(100);

myAccount.deposit(50);
console.log(myAccount.getBalance()); // 150

myAccount.withdraw(200); // "Недостатньо коштів на рахунку"
console.log(myAccount.getBalance()); // 150 (баланс не змінився)

myAccount.withdraw(50);
console.log(myAccount.getBalance()); // 100
