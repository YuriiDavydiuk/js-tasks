class Person {
  constructor(params) {
    this.name = params.name;
    this.age = params.age;
    this.gender = params.gender;
    this.email = params.email;
  }
  getDetails() {
    return {
      name: this.name,
      age: this.age,
      gender: this.gender,
      email: this.email,
    };
  }
}

class Employee extends Person {
  constructor(params) {
    super(params);
    this.salary = params.salary;
    this.department = params.department;
  }
  getEmployeeDetails() {
    return { department: this.department, salary: this.salary };
  }
}
