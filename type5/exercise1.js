"use strict";
function calculateGrade(name, scores) {
    let studentName = name;
    const average = (scores.reduce((sum, num) => sum + num, 0) / scores.length);
    let grade = "No grade";
    if (average >= 90) {
        grade = "A";
    }
    else if (average >= 80) {
        grade = "B";
    }
    else if (average >= 70) {
        grade = "C";
    }
    else if (average >= 60) {
        grade = "D";
    }
    else if (average >= 50) {
        grade = "E";
    }
    else if (average >= 60) {
    }
    else {
        grade = "F";
    }
    console.log("Student Name:", studentName);
    console.log("Grade", grade);
    return {
        studentName,
        grade,
        average,
    };
}
calculateGrade("Babalola", [77, 62, 81, 95]);
calculateGrade("Mary", [40, 70, 59, 90]);
