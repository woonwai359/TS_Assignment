// Employee.ts
export interface Employee {
    id: number;
    name: string;
    position: string;
    salary: number;
}

export const employees: Employee[] = [
    { id: 1, name: "Alice", position: "Manager", salary: 50000 },
    { id: 2, name: "Bob", position: "Developer", salary: 40000 },
    { id: 3, name: "Charlie", position: "Designer", salary: 35000 }
];

export function findEmployeeByName(name: string): Employee | undefined {
    return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}
