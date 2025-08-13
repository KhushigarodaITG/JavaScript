let employee = {
    name: null,
    age: null,
    salary: null,
    bonus: null,
    totalSalary: null,
    solve: calculateTotalSalary
}
employee.calculateTotalSalary("ankit", 22, 10000, 4000);
function calculateTotalSalary(name, age, salary, bonus) {
    this.name = name;
    this.age = age;
    this.salary = salary;
    this.bonus = bonus;
    this.totalSalary = employee.salary + employee.bonus;
}
employee2.calculateTotalSalary("roshni", 12, 1000, 10);
employee3.calculateTotalSalary("priyanshi", 18, 3000, 300);
employee4.calculateTotalSalary("rohan", 19, 5000, 4);
console.log(employee);
