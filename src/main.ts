// main.ts
import { employees, findEmployeeByName } from "./Employee";
import { Student } from "./Student";
import { Course } from "./Course";

// --- Employee part ---
console.log("=== All Employees ===");
employees.forEach(emp => console.log(emp));

const searchName = "Bob";
const foundEmp = findEmployeeByName(searchName);
console.log(`\n=== Search Employee by Name: ${searchName} ===`);
if (foundEmp) console.log(foundEmp);
else console.log("Employee not found");

// --- Student part ---
const students: Student[] = [
    new Student(1, "John", [
        new Course("Math", 80),
        new Course("English", 85),
        new Course("Physics", 75),
        new Course("Chemistry", 90)
    ]),
    new Student(2, "Mary", [
        new Course("Math", 90),
        new Course("English", 88),
        new Course("Physics", 92),
        new Course("Chemistry", 85)
    ]),
    new Student(3, "Peter", [
        new Course("Math", 70),
        new Course("English", 75),
        new Course("Physics", 80),
        new Course("Chemistry", 78)
    ])
];

console.log("\n=== Student Info Before Adding Course ===");
students.forEach(s => s.displayInfo());

students[0].addCourse(new Course("Biology", 95));
students[1].addCourse(new Course("Biology", 90));
students[2].addCourse(new Course("Biology", 85));

console.log("\n=== Student Info After Adding Course ===");
students.forEach(s => s.displayInfo());
