//Write a program that checks if a number entered by the user is even or odd.
const prompt=require("prompt-sync")();
 let number = Number(prompt("Enter a number: "));
  if (number % 2 === 0) {
   console.log(number + " is an even number");
 } else {
   console.log(number + " is an odd number");
 }




