console.log("Grades will be shown here");


let marks = prompt("Enter your marks: ");
if(marks < 0) {
    console.log("Please enter positive value");
    
}
if(marks <= 100){
    if(marks <= 100 && marks >=80){
        console.log("Grade A");
    } else if(marks < 90 && marks >= 70){
        console.log("Grade B");
    } else if(marks < 70 && marks >= 60){
        console.log("Grade C");
    } else if(marks < 60 && marks >= 50){
        console.log("Grade D");
    } else if(marks < 50 && marks >= 0) {
        console.log("Fail");
        
    }
} else {
    console.log("Please enter marks from 0-100");
    
}