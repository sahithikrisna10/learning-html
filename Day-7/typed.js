// 1. Types
let studentName = "Ravi";
let age = 20;
let isIntern = true;
let skills = ["HTML", "CSS", "JavaScript"];
const student = {
    name: studentName,
    age: age,
    course: "Python Fullstack",
};
// 3. Functions with typed inputs and outputs
function add(a, b) {
    return a + b;
}
function greet(s) {
    return `Hello ${s.name}, you are learning ${s.course}`;
}
function isAdult(personAge) {
    return personAge >= 18;
}
console.log("Name:", studentName);
console.log("Skills:", skills.join(", "));
console.log("Intern:", isIntern);
console.log("Sum:", add(10, 5));
console.log(greet(student));
console.log("Is adult:", isAdult(student.age));
export {};
