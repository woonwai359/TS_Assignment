// Student.ts
import { Course } from "./Course";

export class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[] = []) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    addCourse(course: Course): void {
        this.courses.push(course);
    }

    getAverage(): number {
        if (this.courses.length === 0) return 0;
        const sum = this.courses.reduce((acc, cur) => acc + cur.grade, 0);
        return sum / this.courses.length;
    }

    displayInfo(): void {
        console.log(`Student ID: ${this.studentID}, Name: ${this.name}`);
        console.log("Courses:");
        this.courses.forEach(c => console.log(`  ${c.name}: ${c.grade}`));
        console.log(`Average Grade: ${this.getAverage().toFixed(2)}`);
        console.log("---------------------------");
    }
}
