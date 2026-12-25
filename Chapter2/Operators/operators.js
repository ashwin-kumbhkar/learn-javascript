let a = 10;
let b = 5;



//Arithmatic Operators:

console.log("a =", a, "& b =", b);
console.log("a + b =", a+b);
console.log("a - b =", a-b);
console.log("a * b =", a*b);
console.log("a / b =", a/b);
console.log("a % b =", a%b);
console.log("a^b =", a**b);
console.log("is a == b", a==b);
console.log("is a != b", a!=b);
console.log("is a === b", a===b);
console.log("a++ =", a++); //First print the increment
console.log("a =", a);
console.log("++a =", ++a); //First increment then print
console.log("a =", a);
console.log("rem of a/b = a%b i.e", a%=b, "i.e a = a%b = 12%5 = 2");
console.log("a =", a);


//Comparison Operators: 
console.log("is a > b", a > b);
console.log("is a < b", a < b);
console.log("is a == b", a==b);
console.log("is a != b", a!=b);
console.log("is a === b", a===b); //Also checks the datatype, i.e 10 != "10"

//Logical Operators:
let condFirst = a == b;
let condSec = a > b;

console.log("!(a<b) =", !(a<b));

console.log(condFirst && condSec);
console.log(condFirst || condSec);

