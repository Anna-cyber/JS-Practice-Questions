// Q1: Declare 3 variables in one statement
var firstName, lastName, age;

// Q2: Declare 5 legal & 5 illegal variable names
// 5 Legal variable names:
var userName;
var $price;
var _totalAmount;
var my1stVariable;
var camelCaseName;

// 5 Illegal variable names (commented out taake browser mein error na aaye):
// var 1stVariable;     // number se start nahi ho sakta
// var user-name;       // hyphen (-) allowed nahi
// var user name;       // space allowed nahi
// var var;             // JS keyword allowed nahi
// var @email;          // @ symbol allowed nahi

// Q3: Display rules for naming JS variables in browser
document.write("<h1>Rules for naming JS variables</h1>");
document.write("<p>Variable names can only contain <b>letters</b>, <b>numbers</b>, <b>$</b> and <b>_</b>. For example <code>$my_1stVariable</code></p>");
document.write("<p>Variables must begin with a <b>letter</b>, <b>$</b> or <b>_</b>. For example <code>$name</code>, <code>_name</code> or <code>name</code></p>");
document.write("<p>Variable names are case <b>sensitive</b></p>");
document.write("<p>Variable names should not be JS <b>keywords</b></p>");