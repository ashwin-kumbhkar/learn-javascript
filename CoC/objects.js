//Object Literals

const mySymbol = Symbol("KeyOne");

const student = {

    name: "Ashwin Kumbhkar",
    section: "A",
    [mySymbol]: "valueOne",
    rollNo: 39,
    isPassed: true,
    college: "MANIT Bhopal",
    branch: "CSE", 
    lastAttendedClass: ["Maths", "Mechanics"]

}


console.log(student[mySymbol]);
console.log(typeof student[mySymbol]);
console.log(student["name"]);

// console.log(student);

// Object.freeze(student);

// student.name = "Trace";

// console.log(student.name);
// console.log(student);

student.greet = function(){

    console.log(`Hello ${student.name}`);
    

}

console.log(student);

console.log(student.greet());

