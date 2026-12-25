console.log("Here we will learn about the conditional statements if else etc");
console.log("\n");

//Conditional Statements


let age = 19;

if(age > 18){
    console.log("Your age is above 18 and");
    console.log("You are eligible for the Driving License.");
} else {
    console.log("Your age is below 18 and");
    console.log("You are not eligible for the Driving License.");
}

/* Ternary Operator
condition > true output : false output */

let speed = 60;

let result = speed > 50 ? console.log("Overspeeding"): console.log("Underspeed");
let result2 = speed < 50 ? "Underspeed": "Overspeed";

// or

console.log(result2);


//Switch Statements

let marks = 15;

switch(marks) {
    case 10 :
    case 15 :
        console.log("C");
        break;
    case 20 :
        console.log("B");
        break;
    case 30 :
        console.log("A");
        break;
    default :
        console.log("Fail");    
}

//User Input

alert("Radhe Radhe");
let num = prompt("Enter a number: ");
console.log("Number is: ", num);

if(num %5 === 0){
    console.log("The number is a multiple of 5");
} else {
    console.log("Not a multiple of 5");
    
}


























