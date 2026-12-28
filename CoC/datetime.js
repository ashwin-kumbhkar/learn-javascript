console.log("Date and Time");

let myDate = new Date()

console.log(myDate);

console.log(myDate.toString()); //shows date and time with ...Z
console.log(myDate.toDateString()); //shows only day and date not time
console.log(myDate.toISOString()); //converts into ISO format .012 milis and Z = UTC timezone
console.log(myDate.toJSON()); //same as ISO but it is designed to work on JSON serialization
console.log(myDate.toLocaleDateString()); //shows only date in mm/dd/yyyy format (depends on system's locale)
console.log(myDate.toLocaleDateString("en-IN")); //shows only date in dd/mm/yyyy format 
console.log(myDate.toLocaleString()); //shows both date and time clearly
console.log(myDate.toLocaleTimeString());  //shows only time 
console.log(myDate.toTimeString()); //shows time with timezone
console.log(myDate.toUTCString());  //shows day, date and time but UTC time zone

let myCreatedDate = new Date(2026, 0, 23); //month index start from 0=jan

myCreatedDate = new Date(2026, 11, 28, 11, 1)

myCreatedDate = new Date("01-22-2027");

console.log(myCreatedDate.toString());
console.log(myCreatedDate.getDate());
console.log(myCreatedDate.getDay());
console.log(myCreatedDate.getHours());

let myTimeStamp = Date.now()
console.log(myTimeStamp/1000);
console.log("In Seconds: ", Math.floor(myTimeStamp/1000));


//important 
let newDate = new Date();


console.log(newDate.toLocaleDateString('default', {
    
    weekday: "long"

}));

console.log(newDate.toDateString());


