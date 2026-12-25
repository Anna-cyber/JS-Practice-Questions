// Q1: Arithmetic with pre/post increment & decrement
var num = 10;
document.write("<h3>Q1: Increment / Decrement</h3>");
document.write("Result:<br>");
document.write("The value of a is: " + num + "<br>");
document.write("...................................<br><br>");

document.write("The value of ++a is: " + (++num) + "<br>");
document.write("Now the value of a is: " + num + "<br><br>");

document.write("The value of a++ is: " + (num++) + "<br>");
document.write("Now the value of a is: " + num + "<br><br>");

document.write("The value of --a is: " + (--num) + "<br>");
document.write("Now the value of a is: " + num + "<br><br>");

document.write("The value of a-- is: " + (num--) + "<br>");
document.write("Now the value of a is: " + num + "<br><br>");

// Q2: Output of script with stage-by-stage explanation
var a = 2, b = 1;
var result = --a - --b + ++b + b--;

document.write("<h3>Q2: Output Explanation</h3>");
document.write("<b>Initial values:</b> a = 2, b = 1<br>");
document.write("<b>Stage 1 (--a):</b> a becomes 1 → expression value = 1<br>");
document.write("<b>Stage 2 (--a - --b):</b> b becomes 0 → 1 - 0 = 1<br>");
document.write("<b>Stage 3 (--a - --b + ++b):</b> b becomes 1 → 1 + 1 = 2<br>");
document.write("<b>Stage 4 (--a - --b + ++b + b--):</b> uses b (1), then b becomes 0 → 2 + 1 = 3<br><br>");
document.write("<b>Final Output:</b><br>");
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result + "<br><br>");

// Q3: Take user name & greet
var userName = prompt("Enter your name:");
if (userName) {
  alert("Assalam-o-Alaikum, " + userName + "! Welcome.");
  document.write("<h3>Q3: Greeting</h3>");
  document.write("Assalam-o-Alaikum, " + userName + "! Welcome.<br><br>");
}

// Q5: Multiplication table (default 5 if empty)
var tableInput = prompt("Enter a number for multiplication table (default is 5):");
var tableNum = (tableInput === "" || tableInput === null) ? 5 : Number(tableInput);

document.write("<h3>Q5: Multiplication Table of " + tableNum + "</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<br>");

// Q6: Three subjects marks sheet in a table
var sub1 = prompt("Enter first subject name:", "English");
var sub2 = prompt("Enter second subject name:", "Math");
var sub3 = prompt("Enter third subject name:", "Urdu");

var totalMarksPerSub = 100;
var obt1 = Number(prompt("Enter obtained marks for " + sub1 + ":", "54"));
var obt2 = Number(prompt("Enter obtained marks for " + sub2 + ":", "54"));
var obt3 = Number(prompt("Enter obtained marks for " + sub3 + ":", "48"));

var totalMarks = totalMarksPerSub * 3;
var totalObtained = obt1 + obt2 + obt3;
var overallPercentage = (totalObtained / totalMarks) * 100;

document.write("<h3>Q6: Marks Sheet</h3>");
document.write("<table border='1' cellpadding='8' cellspacing='0'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + sub1 + "</td><td>" + totalMarksPerSub + "</td><td>" + obt1 + "</td><td>" + ((obt1 / totalMarksPerSub) * 100) + "%</td></tr>");
document.write("<tr><td>" + sub2 + "</td><td>" + totalMarksPerSub + "</td><td>" + obt2 + "</td><td>" + ((obt2 / totalMarksPerSub) * 100) + "%</td></tr>");
document.write("<tr><td>" + sub3 + "</td><td>" + totalMarksPerSub + "</td><td>" + obt3 + "</td><td>" + ((obt3 / totalMarksPerSub) * 100) + "%</td></tr>");
document.write("<tr><th></th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + overallPercentage.toFixed(2) + "%</th></tr>");
document.write("</table>");