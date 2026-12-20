// grade.js - grade for a score from 0 to 100
const score = 100;
let grade;
if (score === 100) {
    grade = "A+"
} else if (score >= 91) {
  grade = "A";
} else if (score >= 51) {
    grade = "B"
} else if (score >= 50) {
    grade = "C"
} else if (score >= 0) {
    grade = "Fail"
} else {grade = "Try again"}

let status = score >= 51 ? "passed" : "not passed"

console.log(`Grade: ${grade} Status: ${status}`)

switch (grade) {
case "A+":
    console.log("Impressive!");
    break
case "A":
    console.log("Good Job!");
    break;
case "B":
    console.log("Some things need improvement!")
    break
case "C":
    console.log("A lot to improve!")
    break
case "Fail":
    console.log("You have Failed!")
    break
  default:
    console.log("Unknown grade.");
    break;
}