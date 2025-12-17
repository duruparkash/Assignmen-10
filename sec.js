// 1st
var a = 10;

document.write("Result:<br>");
document.write("The value of a is: " + a + "<br>");
document.write("................................................<br><br>");

document.write("The value of ++a is: " + ++a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a++ is: " + a++ + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of --a is: " + --a + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("The value of a-- is: " + a-- + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");

document.write("................................................<br><br>");
// 2nd

document.write("a is 1 " + "<br>");
document.write("b is 0 " + "<br>");
document.write("result is 3 " + "<br>");
document.write("................................................<br>");
// 3rd

var username = prompt("enter your name");
alert("welcome " + username);

// 5th

var input = prompt(
  "Enter a number to generate its multiplication table:",
  "default value"
);
var num = parseInt(input) || 5;

document.write("<h2>Multiplication Table of " + num + "</h2>");

for (var i = 0; i <= 10; i++) {
  document.write(num + " x " + i + " = " + num * i + "<br>");
}

// 6th

var sub1 = prompt("Enter first subject name:");
var sub2 = prompt("Enter second subject name:");
var sub3 = prompt("Enter third subject name:");

var totalPerSub = 100;

var marks1 = parseInt(prompt("Enter marks for " + sub1));
var marks2 = parseInt(prompt("Enter marks for " + sub2));
var marks3 = parseInt(prompt("Enter marks for " + sub3));

var totalObtained = marks1 + marks2 + marks3;
var grandTotal = totalPerSub * 3;
var percentage = (totalObtained / grandTotal) * 100;

document.write("<table border='1'>");
document.write(
  "<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>"
);
document.write(
  "<tr><td>" +
    sub1 +
    "</td><td>" +
    totalPerSub +
    "</td><td>" +
    marks1 +
    "</td><td>" +
    marks1 +
    "%</td></tr>"
);
document.write(
  "<tr><td>" +
    sub2 +
    "</td><td>" +
    totalPerSub +
    "</td><td>" +
    marks2 +
    "</td><td>" +
    marks2 +
    "%</td></tr>"
);
document.write(
  "<tr><td>" +
    sub3 +
    "</td><td>" +
    totalPerSub +
    "</td><td>" +
    marks3 +
    "</td><td>" +
    marks3 +
    "%</td></tr>"
);
document.write(
  "<tr><th colspan='2'>Total</th><th>" +
    totalObtained +
    "</th><th>" +
    percentage +
    "%</th></tr>"
);
document.write("</table>");

// 7th

var cityname = prompt("which city u r going to");
if (cityname == "karachi") {
  console.log("welcome to city of lights");
}
// 8th
var user = prompt("what is your gender");
if (user == "male") {
  console.log("goodmorning sir");
}
if (user == "female") {
  console.log("goodmorning madam");
}

// 9th

var signalColor = prompt("Enter the traffic signal color (Red, Yellow, Green):")
  .toLowerCase()
  .trim();

if (signalColor === "red") {
  document.write("<h1>Must Stop</h1>");
} else if (signalColor === "yellow") {
  document.write("<h1>Ready to move</h1>");
} else if (signalColor === "green") {
  document.write("<h1>Move now</h1>");
} else {
  document.write("<h1>Invalid Color</h1>");
}
// 10th
var fuel = parseFloat(prompt("Enter remaining fuel in car (in litres):"));

if (fuel < 0.25) {
  document.write("Please refill the fuel in your car");
} else {
  document.write("Fuel level is fine!");
}

// 11th

var secretNumber = 7;
var userGuess = parseInt(prompt("Guess the secret number (1-10):"));

if (userGuess === secretNumber) {
  alert("Bingo! Correct answer");
} else if (userGuess + 1 === secretNumber) {
  alert("Close enough to the correct answer");
} else {
  alert("Try again!");
}

// 12th

var num = parseInt(prompt("Enter a number to check if it is divisible by 3:"));

if (num % 3 === 0) {
  alert("The number " + num + " is divisible by 3");
} else {
  alert("Not divisible by 3");
}

// 12th

var number = parseInt(prompt("Enter a number to check if it is Even or Odd:"));

if (number % 2 === 0) {
  alert("This is an Even number");
} else {
  alert("This is an Odd number");
}

// 13th

var temp = parseFloat(prompt("Enter current temperature:"));

if (temp > 40) {
  alert("It is too hot outside.");
} else if (temp > 30) {
  alert("The Weather today is Normal.");
} else if (temp > 20) {
  alert("Today’s Weather is cool.");
} else if (temp > 10) {
  alert("OMG! Today’s weather is so Cool.");
}

// 14th

var val1 = parseFloat(prompt("Enter first number:"));
var val2 = parseFloat(prompt("Enter second number:"));
var oper = prompt("Enter operation (+, -, *, /, %):");

if (oper === "+") {
  alert(val1 + " + " + val2 + " = " + (val1 + val2));
} else if (oper === "-") {
  alert(val1 + " - " + val2 + " = " + (val1 - val2));
} else if (oper === "*") {
  alert(val1 + " * " + val2 + " = " + val1 * val2);
} else if (oper === "/") {
  alert(val1 + " / " + val2 + " = " + val1 / val2);
} else if (oper === "%") {
  alert(val1 + " % " + val2 + " = " + (val1 % val2));
} else {
  alert("Invalid operation selected!");
}

// 15th

var marks1 = parseInt(prompt("Enter marks for Subject 1:"));
var marks2 = parseInt(prompt("Enter marks for Subject 2:"));
var marks3 = parseInt(prompt("Enter marks for Subject 3:"));
var totalPossible = parseInt(prompt("Enter total marks:"));

var obtained = marks1 + marks2 + marks3;
var percentage = (obtained / totalPossible) * 100;

var grade, remarks;

if (percentage >= 80) {
  grade = "A-one";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "A";
  remarks = "Good";
} else if (percentage >= 60) {
  grade = "B";
  remarks = "You need to improve";
} else {
  grade = "Fail";
  remarks = "Sorry";
}

document.write("<h1>Marks Sheet</h1>");
document.write("Total marks : " + totalPossible + "<br>");
document.write("Marks obtained : " + obtained + "<br>");
document.write("Percentage : " + percentage.toFixed(2) + "%<br>");
document.write("Grade : " + grade + "<br>");
document.write("Remarks : " + remarks + "<br>");
