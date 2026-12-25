console.log("Welcome to TraceX");

//Normal Functions

// function mp(a,b) {
//     m = a*b;
//     return m;
// }

// console.log(mp(4,5));

// //Arrow Functions

// const arrowMP = (a,b) => {
//     m = a*b;
//     console.log(m);
    
// }

// arrowMP(4,6);

//Counting number of vowels in a string

//1. Using normal function
// function str(msg) {
//     let vowel = 0;
//     for(let i = 0; i<msg.length; i++){
//         if( msg[i] == "a" || msg[i] == "e" ||msg[i] == "i" ||msg[i] == "o" ||msg[i] == "u"){
//             vowel++;
//         }
//     }
//     return vowel;
// }
// let string = prompt("Enter string: ");
// console.log("String: ", string);
// console.log("Length: ", string.length);

// console.log("Number of vowels: ", str(string));
// console.log("Number of consonants: ", string.length-str(string));

//2. Using Arrow Function

// const vowel = (str) => {

//     let numVowel = 0;

//     for(let i = 0; i<str.length; i++){

//         if(str[i] == "a" || str[i] == "e" || str[i] == "i" || str[i] == "o" || str[i] == "u"){
//             numVowel++;
//         }

//     }
//     return numVowel;
// } 

// let string = prompt("Enter string: ");
// console.log("String: ", string);


// console.log("Number of vowels: ", vowel(string));


// For each loop for arrays (a method actually)

// let arr = ["Iron Man", "Spider Man", "Ant Man", "Captain America"];

// arr.forEach(function printVal(val){
//     console.log(val);
    
// });

// //with arrow function

// arr.forEach((val, idx)=>{
//     console.log(val.toUpperCase(), idx);
// });

// console.log(arr);

//Higher Order Function/Methods: These are the functions that either take a function as a parameter or can return it. As shown in above code

//Practice Questions

//1. Print squares of the numbers in a given array

let numbers = [1, 2, 3, 4, 5, 6];
let myFunction = function printSq(num){
    console.log(`Square of ${num}: ${num*num}`);
    
}
numbers.forEach(myFunction);