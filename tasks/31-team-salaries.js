const salaries = { Mango: 100, Poly: 160, Ajax: 1470 };

function addSalaries(obj) {
  if (Object.keys(obj).length === 0) return 0;
  let total = 0;
  let values = Object.values(obj);
  for (const value of values) {
    total += value;
  }
  return total;
}

const sum = addSalaries(salaries);


console.log("Загальна сума зарплат:", sum); // 1730
console.log("Тест із порожнім об'єктом:", addSalaries({})); // 0
console.log("Тест із довільними даними:", addSalaries({ Anna: 500, Ivan: 300 })); // 800