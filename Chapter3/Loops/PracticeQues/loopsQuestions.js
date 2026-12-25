//Printing even numbers from 0 - 100.

// for(let i = 0; i <= 100; i+=2){
//     console.log(i);
// }

//Number guessing game

let gameNum = 25;
let userNum = prompt("Enter any random number: ");

while(userNum != gameNum){
    userNum = prompt("Wrong Number, Guess again: ");
}
console.log("Congrats, you have guessed the right number.");


//Simple Password Program

// let pass = "Ashwin@123";

// let password = prompt("Enter your password");

// while(password != pass){
//     password = prompt("Enter again:");
//     if(password == pass){
//         console.log("Login Successful"); 
//     } else {
//         console.log("Enter Your Password again.");
        
//     }
// }