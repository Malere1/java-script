const prompt =require("prompt-sync")();

let input = prompt("what is your age? ")

if(age > 0 && age  < 12) {
console.log("i am a child");
}
else if(age > 12 && age  < 18) {
console.log("teenager");
}
else if(age >=18) {
console.log("adult")
}else {
console.log("invalid age");
}
