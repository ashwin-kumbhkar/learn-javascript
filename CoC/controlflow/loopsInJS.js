
//break and continue

for(let i = 1; i<=15; i++){

    if(i==5){
        console.log("5 is the best number");
        break;
    }
    console.log(`Value of i is ${i}`);
    

}

console.log("\n\n");


for(let i = 1; i<=15; i++){

    if(i==5){
        console.log("Skip 5");
        continue; //skips the current execution
    }
    console.log(`Value of i is ${i}`);
    

}