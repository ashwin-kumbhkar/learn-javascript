
// const readline = require('readline');

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// rl.question("Enter n: ", function(n) {
//     console.log("n =", n);
//     rl.close;


//     for(let i = 1; i<=n; i++){
//     let row = "";
//     for(let j = 1; j<=i; j++){
//         row += "*";     
//     }
//     console.log(row);
    
//     }
//     console.log("\n");
    
    
//     for(let i = 1; i<=n; i++){
//     let row = "";
//     for(let j = 5; j>=i; j--){
//         row += "*";     
//     }
//     console.log(row);
    
//     }
//     for(let i = 1; i<=n; i++){
//         let row = "";
//         for(let j = n; j>=i; j--){
//             row +=" ";
//         }
//         for(let j = 1; j<=i; j++){
//             row += "*";     
//         }
//     console.log(row);
    
//     }

//     for(let i = 1; i<=n; i++){
//         let row = "";
//         for(let j = n; j>=i; j--){
//             row +=" ";
//         }
//         for(let j = 1; j<=i; j++){
//             row += "*";     
//         }
//         for(let j = 1; j<=i; j++){
//             row += "*";     
//         }
//     console.log(row);
    
//     }
//     for(let i = 1; i<=n; i++){
//         let row = "";
//         for(let j = n; j>=i; j--){
//             row +=" ";
//         }
//         for(let j = 1; j<=(2*i-1); j++){
//             row += "*";     
//         }

//     console.log(row);
//     }
//     for(let i = n-1; i>=1; i--){
//         let row = "";
//         for(let j = 0; j<=n-i; j++){
//             row +=" ";
//         }
//         for(let j = 1; j<=(2*i-1); j++){
//             row += "*";     
//         }

//     console.log(row);
//     }
// });



// While loop in JavaScript
let n = 10;

let i = 1;
while(i <= n){
   console.log("i =", i);
   i++;
}

do {
    console.log("Hello");
    i++;
} while(i <= 0){
    console.log(i);
}

