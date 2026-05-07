//for a csrtain value a, divide it by the produvt of x,y, and z.x is the sum of a and 10. yis the difference between a and 10.lastly,zis the remainder when a is divided by 10
let a = 25;

let x = a + 10;
let y = a - 10;
let z = a % 10;

let product = x * y * z;
let result = a / product;

console.log("x =", x);
console.log("y =", y);
console.log("z =", z);
console.log("Product =", product);
console.log("Result =", result);
