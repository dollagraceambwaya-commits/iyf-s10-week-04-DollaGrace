// Variable declarations
let name = "Dolla";
let age = 27;
let isStudent = true;
let favouriteColor = ["white", "black", "brown"];
let today =new Date();


// Console.log each with a descriptive message.

console.log("My Name is:", name);          // Dolla 
console.log("My Age is:", age);            // 25
console.log(" Am a student:", isStudent); // true
console.log("My Favourite Colors are:", favouriteColor); // ["white", "black", "brown"]
console.log("Today is:", today);        // Current date and time


// Exercise 1: Number operations
let a = 10;
let b = 3;

console.log("Addition:", a + b);   // Addition
console.log("Subtraction:", a - b);   // Subtraction
console.log("Multiplication:", a * b);   // Multiplication
console.log("Division:", a / b);   // Division
console.log("Modulus:", a % b);   // Modulus (remainder)
console.log("Exponentiation:", a ** b);  // Exponentiation

// Increment/Decrement
let count = 0;
count++;  // count is now 1
count--;  // count is now 0

// Exercise 2: String Operations
let firstName = "Dolla";
let lastName = "Grace";

// Concatenation
let fullName = firstName + " " + lastName;

// Template literals (preferred)
let greeting = `Hello, ${firstName}!`;
let message = `Your name has ${firstName.length} characters.`;

// String methods
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(firstName.charAt(0));
console.log(fullName.includes("Dolla"));

// Exercise 3: Comparison and Logical Operators
// Comparison
console.log("5 > 3:", 5 > 3);    // true
console.log("5 < 3:", 5 < 3);    // false
console.log("5 === 5:", 5 === 5);  // true (strict equality)
console.log("5 == '5':", 5 == "5"); // true (loose equality - avoid!)
console.log(5 !== 3);  // true

// Logical
console.log(true && true);   // AND
console.log(true || false);  // OR
console.log(!true);          // NOT

// Challenge: Age Calculations
let ageInDays = age * 365; // Approximate age in days
let ageInHours = ageInDays * 24; // Age in hours
let yearTurn100 = new Date().getFullYear() +(100 - age); // Year when you will turn 100
// Output Results
console.log("My age in days:",ageInDays);
console.log("My age in hours:",ageInHours);
console.log("Year when you will turn 100:",yearTurn100);

// Exercise 1: Function Declarations

// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}
console.log(greet("Dolla"));

// Function expression
const addNumbers = function(a, b) {
    return a + b;
};
console.log("Add:", addNumbers(5, 3));

// Arrow function
const multiplyNumbers = (a, b) => a * b;
console.log("Multiply:", multiplyNumbers(4, 2));

// Arrow function with body
const divideNumbers = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};
console.log("Divide:", divideNumbers(10, 2));

// Exercise 2: Build These Functions

// Calculate area of rectangle
function calculateArea(width, height) {
    return width * height;
}
console.log("Area:", calculateArea(5, 10));

// Celsius to Fahrenheit
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}
console.log("25°C in Fahrenheit:", celsiusToFahrenheit(25));

// Check if number is even
function isEven(number) {
    return number % 2 === 0;
}
console.log("Is 4 even?", isEven(4));

// Get initials from full name
function getInitials(fullName) {
    let parts = fullName.split(" ");
    return parts.map(word => word.charAt(0).toUpperCase()).join("");
}
console.log("Initials of Dolla Grace:", getInitials("Dolla Grace"));

// Reverse a string
function reverseString(str) {
    return str.split("").reverse().join("");
}
console.log("Reverse of hello:", reverseString("hello"));

// Exercise 3: Default Parameters
function greetWithDefaults(name = "Guest", greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log(greetWithDefaults());              // Hello, Guest!
console.log(greetWithDefaults("Alice"));       // Hello, Alice!
console.log(greetWithDefaults("Bob", "Hi"));   // Hi, Bob!

// Calculate tip
function calculateTip(bill, tipPercent = 15) {
    return bill * (tipPercent / 100);
}
console.log("Tip on 100 at 15%:", calculateTip(100)); 
console.log("Tip on 100 at 20%:", calculateTip(100, 20)); 

// Exercise 1: If/Else Statements
function getGrade(score) {
    if (score >= 90) {
        return "A";
    } else if (score >= 80) {
        return "B";
    } else if (score >= 70) {
        return "C";
    } else if (score >= 60) {
        return "D";
    } else {
        return "F";
    }
}

console.log("Grade for 87:", getGrade(87));
console.log("Grade for 52:", getGrade(52));

// Exercise 2: Switch Statements
function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0: return "Sunday";
        case 1: return "Monday";
        case 2: return "Tuesday";
        case 3: return "Wednesday";
        case 4: return "Thursday";
        case 5: return "Friday";
        case 6: return "Saturday";
        default: return "Invalid day";
    }
}

console.log("Day 0:", getDayName(0));  
console.log("Day 3:", getDayName(3));  

// Exercise 3: Loops
// For loop
for (let i = 0; i < 5; i++) {
    console.log("For loop:", i);
}

// While loop
let countWhile = 0;
while (count < 5) {
    console.log("While loop:", count);
    count++;
}

// For...of loop (arrays)
const colors = ["red", "green", "blue"];
for (const color of colors) {
    console.log("Color:", color);
}
// Print numbers 1-100
for (let i = 1; i<=100; i++) {
    console.log(i);
}

// Print only even numbers 1-50
for (let i = 2; i<=50; i+=2) {
    console.log("Even:", i);
}

// FizzBuzz
for (let i=1; i<=30; i++) {
    if(i % 3 ===0 && i % 5 ===0) {
        console.log("FizzBuzz");
    } else if (i % 3 ===0) {
        console.log("Fizz");
    } else if (i % 5 ===0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }
}

// Print a triangle of stars
let rows = 5;
for (let i =1; i <= rows; i++) {
    console.log("*".repeat(i));
}

// Mini-Project: Calculator
function add (a, b) {
    return a + b;
}
function subtract(a, b){
    return a - b;
}
function multiply(a, b){
    return a * b;
}
function divide (a, b) {
    if (b === 0) {
        return "Error: Cannot divide by zero";
    }
    return a/b;
}
function modulus(a, b){
    return a % b;
}
function power(a, b){
    return a **b;
}
// Main calculate function
function calculate(num1, operator, num2) {
    switch (operator) {
        case "+": return add(num1, num2);
        case "-": return subtract(num1, num2);
        case "*": return multiply(num1, num2);
        case"/": return divide(num1, num2);
        case "%": return modulus(num1, num2);
        case "**": return power(num1, num2);
        default: return "Invalid operator";
    }
}
console.log(calculate(10, "+", 5)); // 15
console.log(calculate(10, "-", 5)); // 5
console.log(calculate(10, "*", 5)); // 50
console.log(calculate(10, "/", 5)); // 2
console.log(calculate(10, "/", 0)); // Error: Cannot divide by zero
console.log(calculate(10, "%", 3)); // 1
console.log(calculate(2, "**", 3)); // 8

const numbers = [1, 2, 3, 4, -5];

// map - transform each element
const doubled = numbers.map(num => num * 2);
console.log("Doubled:", doubled); // [2, 4, 6, 8, 10]

// filter - select elements based on a condition
const nonNegatives = numbers.filter(num => num >= 0);
console.log("Non-negatives:", nonNegatives); // [1, 2, 3, 4]

// find - find first match
const firstGreaterThan10 = numbers.find(num => num > 10);
console.log("First > 10:", firstGreaterThan10); // undefined

// Product of all numbers
const product = numbers.reduce((total, num) => total * num, 1);
console.log("Product:", product); // -120

// Task 8.3: Array of Objects
const students = [
    { name: "Alice", age: 22, grade: 85, major: "CS" },
    { name: "Bob", age: 20, grade: 72, major: "Math" },
    { name: "Charlie", age: 23, grade: 90, major: "CS" },
    { name: "Diana", age: 21, grade: 88, major: "Physics" },
    { name: "Eve", age: 22, grade: 95, major: "CS" }
];
// Get all students names
const studentNames = students.map(student => student.name);
console.log(studentNames); // ["Alice", "Bob", "Charlie", "Diana", "Eve"]

// Get students with grade > 80
const highAchievers = students.filter(student => student.grade > 80);
console.log(highAchievers);

// Find stdent named "Charlie"
const Charlie = students.find(student => student.name ==="Charlie");
console.log(Charlie); // { name: "Charlie", age: 23, grade: 90, major: "CS" }

// Average grade
const avgGrade = students.reduce((sum, student) =>sum + student.grade, 0) /students.length;
console.log(avgGrade); // Average grade of all students

//  Get CS majors only
const csMajors = students.filter(student => student.major === "CS");
console.log(csMajors); // Array of students majoring in CS

// Sort by grade (highest first)
const sortedByGrade = [...students].sort((a, b) => b.grade - a.grade);
console.log(sortedByGrade); // Students sorted by grade in descending order

// Check if any student  has grade > 90
const hasTopGrade = students.some(student => student.grade > 90);
console.log(hasTopGrade); // true or false

// Check if all students are passing (grade >= 60)
const allPassing = students.every(student => student.grade >= 60);
console.log(allPassing); // true or false

const gradeTracker = {
    students: [],

    // Add a new student
    addStudent(name, grades) {
        this.students.push({ name, grades });
    },

    // Get a student by name
    getStudent(name) {
        return this.students.find(student => student.name === name) || null;
    },

    // Calculate a student's average
    getStudentAverage(name) {
        const student = this.getStudent(name);
        if (!student) return null;
        const scores = Object.values(student.grades);
        const avg = scores.reduce((sum, score) => sum + score, 0) / scores.length;
        return avg;
    },

    // Get class average for a subject
    getSubjectAverage(subject) {
        const scores = this.students.map(student => student.grades[subject]).filter(score => score !== undefined);
        if (scores.length === 0) return null;
        return scores.reduce((sum, score) => sum + score, 0) / scores.length;
    },

    // Get top performer
    getTopStudent() {
        let top = null;
        let highest = 0;
        for (const student of this.students) {
            const avg = this.getStudentAverage(student.name);
            if (avg > highest) {
                highest = avg;
                top = student;
            }
        }
        return top ? top.name : null;
    },

    // Get struggling students (average < 70)
    getStrugglingStudents() {
        return this.students.filter(student => this.getStudentAverage(student.name) < 70);
    },

    // Get letter grade
    getLetterGrade(score) {
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        return "F";
    },

    // Generate report card
    generateReportCard(name) {
        const student = this.getStudent(name);
        if (!student) return "Student not found.";
        const grades = student.grades;
        const avg = this.getStudentAverage(name);
        const letter = this.getLetterGrade(avg);

        let report = `Report Card for ${student.name}\n`;
        for (const [subject, score] of Object.entries(grades)) {
            report += `${subject}: ${score}\n`;
        }
        report += `Average: ${avg.toFixed(2)} (${letter})`;
        return report;
    }
};
gradeTracker.addStudent("Alice", { math: 95, english: 88, science: 92 });
gradeTracker.addStudent("Bob", { math: 72, english: 85, science: 78 });
gradeTracker.addStudent("Charlie", { math: 60, english: 65, science: 58 });

console.log(gradeTracker.getStudentAverage("Alice"));      // 91.67
console.log(gradeTracker.getSubjectAverage("math"));       // 75.67
console.log(gradeTracker.getTopStudent());                 // Alice
console.log(gradeTracker.getStrugglingStudents());         // [Charlie]
console.log(gradeTracker.generateReportCard("Alice")); 
