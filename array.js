const myNums = [1, 2, 3, 4]

const sum = myNums.reduce( (acc, curr) => {

    console.log(`acc: ${acc} and curr: ${curr}`);
    
    return acc + curr
}, 0)

console.log(sum);

const numbers = [1, 2, 3, 4, 5, 6, 7]

const newNums = numbers.map( (num) => num*10).map((num) => num*2).filter((num) => num >= 60)

console.log(newNums);

const students = [
    { name: "Aman", marks: 85 },
    { name: "Rahul", marks: 45 },
    { name: "Ashwin", marks: 92 },
    { name: "Priya", marks: 76 },
    { name: "Rohit", marks: 35 }
];
const moreThan60 = students.filter((std) => std.marks > 60)
// const sumOfMarks = students.reduce((acc, obj) => acc + obj.marks, 0)

// const highestMarks = students.reduce((acc, std) => {
//     if(acc.marks > std.marks){
//         return acc
//     } else {
//         return std
//     }

// });

const sumOfMoreThan60 = moreThan60.reduce((acc, std) => {
    return acc + std.marks
}, 0)

const avgMarks = sumOfMoreThan60/moreThan60.length;
// console.log(sumOfMarks);
// console.log(moreThan60);
// console.log(highestMarks);
console.log(avgMarks);

const stuAboveAvg = students.filter((std) => std.marks >= avgMarks)

console.log(stuAboveAvg);

console.log(stuAboveAvg.map((std) => std.name));



