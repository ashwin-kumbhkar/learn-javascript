

let n = 5;

for(let i = 1; i<=n; i++){
    let row = "";
    for(let j = 1; j<=i; j++){
        row += "*";     
    }
    console.log(row);
    
    }
    console.log("\n");
    
    
    for(let i = 1; i<=n; i++){
    let row = "";
    for(let j = 5; j>=i; j--){
        row += "*";     
    }
    console.log(row);
    
    }
    for(let i = 1; i<=n; i++){
        let row = "";
        for(let j = n; j>=i; j--){
            row +=" ";
        }
        for(let j = 1; j<=i; j++){
            row += "*";     
        }
    console.log(row);
    
    }

    for(let i = 1; i<=n; i++){
        let row = "";
        for(let j = n; j>=i; j--){
            row +=" ";
        }
        for(let j = 1; j<=i; j++){
            row += "*";     
        }
        for(let j = 1; j<=i; j++){
            row += "*";     
        }
    console.log(row);
    
    }
    for(let i = 1; i<=n; i++){
        let row = "";
        for(let j = n; j>=i; j--){
            row +=" ";
        }
        for(let j = 1; j<=(2*i-1); j++){
            row += "*";     
        }

    console.log(row);
    }
    for(let i = n-1; i>=1; i--){
        let row = "";
        for(let j = 0; j<=n-i; j++){
            row +=" ";
        }
        for(let j = 1; j<=(2*i-1); j++){
            row += "*";     
        }

    console.log(row);
    }

let m = 10;
let i = 1;
while(i<=m){
    console.log("RadhaVallabh");
    i++;
}

let p = 10;

let j = 1;
while(j <= n){
   console.log("i =", i);
   j++;
}

do {
    console.log("Hello");
    j++;
} while(j <= p){
    console.log(j);
}

let str = "Ashwiin Kumbhkar";
let num = "26112011202";
for(let i of str){
    console.log("i=", i);    
}
for(let i of num){ 
    console.log("i =", i);
}

const student = {
    fullName : "Ashwin Kumbhkar",
    rollNo : 39,
    isPassed : true
}

for(let key in student){ // Return the keys
    console.log("key =", key, "value =", student[key]);
    
}