var studentName = "Krishna";
var age = 21;
let marks = 85;
marks = 95;
marks=1000;
const college = "KL University";
console.log(studentName);
console.log(age);
console.log(marks);
console.log(college);

document.getElementById("student-details").textContent =
  [studentName, age, marks, college].join(", ");