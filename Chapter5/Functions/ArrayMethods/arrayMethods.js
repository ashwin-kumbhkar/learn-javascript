// console.log("Here we will learn some more array methods");


// //1. Map Method : creates a new array with the returned elements which are given a condition

// let brajDham = ["Mathura", "Vrindavan", "Govardhan", "Barsana"];



// const withUpper = brajDham.map((val) => {
//     return val.toUpperCase();
// })
//  console.log(brajDham);
 
// console.log(withUpper);


// //2. Filter Method : Creates a new after filtering out the elements as per the given condition

// let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// const evenNum = nums.filter((val) => {
//     return val%2 == 0;
// })

// console.log(nums);

// console.log(evenNum);

// //3. Reduce Method

// let arr = [1, 2, 3, 4, 5, 6];

// const output = arr.reduce((prev, curr) => {
//     return prev + curr;
// });

// console.log(output);


// //Max of the numbers

// let numbers = [45, 21, 54, 101, 26];

// const maxNum = numbers.reduce((pre, curr) => {
//     if(pre > curr){
//         return pre; // the returned value is stored in the pre that is sometimes called result
//     } else {
//         return curr;
//     }
// });
// console.log("Numbers: ", numbers);

// console.log("Maximum: ", maxNum);
// console.log("Index: ", numbers.indexOf(maxNum));


// //Practice Questions

// //1. Filter out students with marks > 90


// let marks = [87, 93, 64, 99, 86, 95, 91];

// const above90 = marks.filter((val) => {
//     return val > 90;
// })

// console.log("Marks above 90:", above90);


// //2. Array of 1 - n;

// let n = 10;

// let num1toN = [];

// for(let i = 0; i<n; i++){
//     num1toN[i] = i+1;
// }
// console.log(num1toN);

// const sumOfNum = num1toN.reduce((pre, curr) => {
//     return pre + curr;
// } )
// const productOfNum = num1toN.reduce((pre, curr) => {
//     return pre*curr;
// } )
// console.log("Sum of the numbers: ", sumOfNum);
// console.log("Product of the numbers: ", productOfNum);


// //flat()

// const myArr = [ 1, 2, [3, 4], 5, 6]

// myArr.flat() // [1, 2, 3, 4, 5, 6]

// //join() -> Converts an array into string

// const fruits = ["Apple", "Banana", "Grapes"]

// fruits.join("-") //Apple-Banana-Grapes


// //sort() -> Arrange in order

// const nums = [5, 2, 8, 1, 3]

// console.log(nums.sort((a,b) => a-b)); //Accending Order
// console.log(nums.sort((a,b) => b-a)); //Descending Order

// const langs = ["HTML", "CSS", "JS"]

// console.log(langs.join(", "));


// const numArr = [10, 20, 30, 40, 50]

// const sumOfNums = numArr.reduce((previous, current) => {
//     return previous + current;
// })

// console.log(`Sum is ${sumOfNums}`);


const students = [
    { name: "Aman", marks: 85 },
    { name: "Rahul", marks: 45 },
    { name: "Ashwin", marks: 92 },
    { name: "Priya", marks: 76 },
    { name: "Rohit", marks: 35 }
];

const moreThan60 = students.filter( (mks) => mks.marks > 60)
// const totalMarks = students.reduce((Object.marks, Object.marks) => {
//     return Object.marks + Object.marks
// })
console.log(moreThan60);
// console.log(totalMarks);


