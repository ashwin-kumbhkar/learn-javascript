console.log("This is a String");


let str = "AsHwin KumBhKaR   ";

console.log(str.length);
console.log(str[0], str[1], str[2], str[3], str[4], str[5]);
console.log(str.toUpperCase());
//will not change the original string value instead it gives a copy of that string cuz strings are immutable
console.log(str.toLocaleUpperCase());
console.log(str.toLowerCase());
console.log(str.trim());
console.log(str.slice(1,10));// end is not included 1-9 actually
console.log(str.replace("A", "N"));
let str1 = "Ashwin";
let str2 = " Kumbhkar";
let str3 = str1 + str2;
console.log(str1.concat(str2));
console.log(str3);
console.log(str.charAt(5));


const profile = {
    fullName : "Ashwin Kumbhkar",
    college : "MANIT, Bhopal",
    rollNum : 39,
    branch : "CSE",
    cgpa : 8.5
}

let result = `My name is ${profile.fullName}, I study at ${profile.college} my roll number is ${profile.rollNum}, my branch is ${profile.branch} and I have got ${profile.cgpa} cgpa in my first semester.`;

console.log(result);


//Practice Question

let fullName = prompt("Enter your full name: ")

console.log("Name :", fullName);

let username = `@${fullName}${fullName.length}`;

console.log("Username :", username);



