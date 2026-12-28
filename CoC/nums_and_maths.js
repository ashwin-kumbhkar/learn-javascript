// console.log("Playing with numbers and Maths in JavaScript");

const score = 500;
const balance = new Number(100);

// console.log(balance);
// console.log(balance.toString());
// console.log(typeof balance);

// console.log(score);
// console.log(typeof score);

const number = 165.685;

// console.log(number.toPrecision(4));

//-----------------------Maths------------------------------//



// const readline = require('readline');

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// })

// rl.question("Enter Number: ", function(num) {

//     console.log("Number:", num);
    
//     console.log("Absolute Value:", Math.abs(num));
//     console.log(`log${num}: `, Math.log10(num).toPrecision(3));
//     console.log(`round off of ${num}:`, Math.round(num));

//     console.log(`Above ${num}:`, Math.ceil(num));
//     console.log(`Below ${num}:`, Math.floor(num));
    
    
    
    
    






//     rl.close();
// });

//Math.random----------

console.log((Math.random()));
console.log(Math.random() + 1);
console.log(Math.floor((Math.random() + 1)));

const min = 10;
const max = 20;

console.log(Math.floor(Math.random()*(max - min + 1)) + min);
