console.log("Here we will learn some more array methods");


//1. Map Method : creates a new array with the returned elements which are given a condition

let brajDham = ["Mathura", "Vrindavan", "Govardhan", "Barsana"];



const withUpper = brajDham.map((val) => {
    return val.toUpperCase();
})
 console.log(brajDham);
 
console.log(withUpper);


//2. Filter Method : Creates a new after filtering out the elements as per the given condition

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const evenNum = nums.filter((val) => {
    return val%2 == 0;
})

console.log(nums);

console.log(evenNum);

//3. Reduce Method

let arr = [1, 2, 3, 4, 5, 6];

const output = arr.reduce((prev, curr) => {
    return prev + curr;
});

console.log(output);


//Max of the numbers

let numbers = [45, 21, 54, 101, 26];

const maxNum = numbers.reduce((pre, curr) => {
    if(pre > curr){
        return pre; // the returned value is stored in the pre that is sometimes called result
    } else {
        return curr;
    }
});
console.log("Numbers: ", numbers);

console.log("Maximum: ", maxNum);
console.log("Index: ", numbers.indexOf(maxNum));


//Practice Questions

//1. Filter out students with marks > 90


let marks = [87, 93, 64, 99, 86, 95, 91];

const above90 = marks.filter((val) => {
    return val > 90;
})

console.log("Marks above 90:", above90);


//2. Array of 1 - n;

let n = prompt("Enter n: ");

let num1toN = [];

for(let i = 0; i<n; i++){
    num1toN[i] = i+1;
}
console.log(num1toN);

const sumOfNum = num1toN.reduce((pre, curr) => {
    return pre + curr;
} )
const productOfNum = num1toN.reduce((pre, curr) => {
    return pre*curr;
} )
console.log("Sum of the numbers: ", sumOfNum);
console.log("Product of the numbers: ", productOfNum);


