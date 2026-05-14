//Write a function that collects a username and password from the user and validate login.
const prompt = require("prompt-sync")();

function validateLogin() {
  var username = prompt("Enter your username: ");
  var password = prompt("Enter your password: ");

  var validUser = { username: "john", password: "hello" };

  if (username === validUser.username && password === validUser.password) {
    console.log("Login successful!");
    return true;
  } else {
    console.log("Invalid username or password. Try again!");
    return false;
  }
}

validateLogin();
