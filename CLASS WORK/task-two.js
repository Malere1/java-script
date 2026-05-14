//Write a function that accepts a person's age and returns Child, Teen, or Adult.in java script
function getAgeGroup(age) {
  if (age < 13) {
    return "Child";
  } else if (age >= 13 && age <= 19) {
    return "Teen";
  } else {
    return "Adult";
 }
}
const prompt=require("prompt-sync")();
 let number = prompt("Enter a number: ");
 let result=getAgeGroup(number);
console.log(result);
