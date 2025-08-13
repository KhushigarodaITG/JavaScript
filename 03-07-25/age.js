


let Increase_age_by = 2;
let Increase_salary_by = 10000;
let person1 = {
    age: 19,
    salary: 10000,
}
let person2 = {
    age: 30,
    salary: 30000,
}
let increased_person1_age = person1.age + Increase_age_by;
let increased_person2_age = person2.age + Increase_age_by;

let Increased_salary = person1.salary + Increase_salary_by;
let Increased_salary2 = person2.salary + Increase_salary_by;


console.log(
    `On increasing the age of person1 is: ${increased_person1_age} 
         On increasing the age of person2 is: ${increased_person2_age}`
        `On increasing the age of person1 is: ${Increased_salary}
         On increasing the age of person1 is: ${Increased_salary2}`
);