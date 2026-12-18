export {};
// 1. Types
let studentName: string = "Ravi";
let age: number = 20;
let isIntern: boolean = true;
let skills: string[] = ["HTML", "CSS", "JavaScript"];

// 2. Interface
interface Student {
  name: string;
  age: number;
  course: string;
}

const student: Student = {
  name: studentName,
  age: age,
  course: "Python Fullstack",
};

// 3. Functions with typed inputs and outputs
function add(a: number, b: number): number {
  return a + b;
}

function greet(s: Student): string {
  return `Hello ${s.name}, you are learning ${s.course}`;
}

function isAdult(personAge: number): boolean {
  return personAge >= 18;
}

console.log("Name:", studentName);
console.log("Skills:", skills.join(", "));
console.log("Intern:", isIntern);
console.log("Sum:", add(10, 5));
console.log(greet(student));
console.log("Is adult:", isAdult(student.age));