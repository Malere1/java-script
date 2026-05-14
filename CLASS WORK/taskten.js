function checkGrade(score) {
  if (score >= 70) {
    console.log("Grade: A");
  } else if (score >= 60) {
    console.log("Grade: B");
  } else if (score >= 50) {
    console.log("Grade: C");
  } else if (score >= 40) {
    console.log("Grade: D");
  } else {
    console.log("Grade: F");
  }
}

checkGrade(75);
checkGrade(65);
checkGrade(55);
checkGrade(45);
checkGrade(30);
