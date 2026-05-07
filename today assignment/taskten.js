const student = { name: "Amaka", score: 75 };

let grade;

if (student.score >= 90) {
    grade = "A";
} else if (student.score >= 80) {
    grade = "B";
} else if (student.score >= 70) {
    grade = "C";
} else {
    grade = "F";
}

console.log(grade);
