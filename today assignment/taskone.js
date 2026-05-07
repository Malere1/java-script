//Given: const user = { name: "John", age: 17 };
// Write code to return: "Adult"  if age ≥ 18  ,   //"Minor" otherwise

const user = { name: "John", age: 17 };

let result;

if (user.age >= 18) {
    result = "Adult";
} else {
    result = "Minor";
}

console.log(result);
