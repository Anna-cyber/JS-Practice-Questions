// Q1: Add two numbers
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
document.write("<h3>Q1: Addition</h3>");
document.write("Sum of " + num1 + " and " + num2 + " is " + sum + "<br><br>");

// Q2: Subtraction, multiplication, division & modulus
var sub = num1 - num2;
var mul = num1 * num2;
var div = num1 / num2;
var mod = num1 % num2;
document.write("<h3>Q2: Other Operations</h3>");
document.write("Subtraction: " + sub + "<br>");
document.write("Multiplication: " + mul + "<br>");
document.write("Division: " + div + "<br>");
document.write("Modulus: " + mod + "<br><br>");

// Q3: Variable manipulation step-by-step
document.write("<h3>Q3: Variable Operations</h3>");
var myVar;
document.write("Value after variable declaration is: " + myVar + "<br>");
myVar = 5;
document.write("Initial value: " + myVar + "<br>");
myVar++;
document.write("Value after increment is: " + myVar + "<br>");
myVar += 7;
document.write("Value after addition is: " + myVar + "<br>");
myVar--;
document.write("Value after decrement is: " + myVar + "<br>");
var remainder = myVar % 3;
document.write("The remainder is: " + remainder + "<br><br>");

// Q4: Movie tickets cost
var ticketPrice = 600;
var totalTicketCost = ticketPrice * 5;
document.write("<h3>Q4: Movie Tickets</h3>");
document.write("Total cost to buy 5 tickets to a movie is " + totalTicketCost + " PKR<br><br>");

// Q5: Multiplication table of 4
var tableNum = 4;
document.write("<h3>Q5: Table of " + tableNum + "</h3>");
for (var i = 1; i <= 10; i++) {
  document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
document.write("<br>");

// Q6: Temperature Converter
var celsius = 25;
var cToF = (celsius * 9 / 5) + 32;
var fahrenheit = 70;
var fToC = (fahrenheit - 32) * 5 / 9;
document.write("<h3>Q6: Temperature Converter</h3>");
document.write(celsius + "°C is " + cToF + "°F<br>");
document.write(fahrenheit + "°F is " + fToC + "°C<br><br>");

// Q7: Shopping Cart Checkout
var priceItem1 = 650;
var priceItem2 = 100;
var qtyItem1 = 3;
var qtyItem2 = 7;
var shippingCharges = 100;
var totalCost = (priceItem1 * qtyItem1) + (priceItem2 * qtyItem2) + shippingCharges;
document.write("<h3>Q7: Shopping Cart</h3>");
document.write("Price of item 1 is " + priceItem1 + "<br>");
document.write("Quantity of item 1 is " + qtyItem1 + "<br>");
document.write("Price of item 2 is " + priceItem2 + "<br>");
document.write("Quantity of item 2 is " + qtyItem2 + "<br>");
document.write("Shipping Charges " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost + "<br><br>");

// Q8: Marks Sheet
var totalMarks = 980;
var marksObtained = 804;
var percentage = (marksObtained / totalMarks) * 100;
document.write("<h3>Q8: Marks Sheet</h3>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + marksObtained + "<br>");
document.write("Percentage: " + percentage + "%<br><br>");

// Q9: Currency in PKR (single expression)
var totalPKR = (10 * 104.80) + (25 * 28);
document.write("<h3>Q9: Currency in PKR</h3>");
document.write("Total Currency in PKR: " + totalPKR + "<br><br>");

// Q10: Arithmetic sequence in single expression
var initNum = 10;
var result = ((initNum + 5) * 10) / 2;
document.write("<h3>Q10: Arithmetic Sequence</h3>");
document.write("Result: " + result + "<br><br>");

// Q11: Age Calculator
var currentYear = 2026;
var birthYearCalc = 2004;
var age1 = currentYear - birthYearCalc;
var age2 = age1 - 1;
document.write("<h3>Q11: Age Calculator</h3>");
document.write("Current Year: " + currentYear + "<br>");
document.write("Birth Year: " + birthYearCalc + "<br>");
document.write("They are either " + age2 + " or " + age1 + " years old.<br><br>");

// Q12: The Geometrizer
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("<h3>Q12: The Geometrizer</h3>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area + "<br><br>");

// Q13: Lifetime Supply Calculator
var snack = "chocolate chip";
var currentAge = 15;
var maxAge = 65;
var perDay = 3;
var totalSnacks = (maxAge - currentAge) * 365 * perDay;
document.write("<h3>Q13: The Lifetime Supply Calculator</h3>");
document.write("Favourite Snack: " + snack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated Maximum Age: " + maxAge + "<br>");
document.write("Amount of snacks per day: " + perDay + "<br>");
document.write("You will need " + totalSnacks + " " + snack + " to last you until the ripe old age of " + maxAge + "<br>");