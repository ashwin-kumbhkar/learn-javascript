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