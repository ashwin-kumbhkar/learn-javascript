let a = 10;
const b = 15;
var c = 20;

var c = 11;

if(true){

    let a = 16;
    const b = 19;
    var c = 13;

    // console.log(a);
    // console.log(b);
    // console.log(c);
    

}

// console.log(a);
// console.log(b);
// console.log(c);

//scopes in loops and function

let user = "Trace";

if(true){

    let level = 78;
    console.log(user);
    console.log(level);

    if(true){

        let ac = 8005;

        console.log(ac);
        console.log(level);

    }
    
}
// console.log(ac);
// console.log(level);



const myFunction = function(username){

    let player = "Trace"

    const funTwo = function(level){

        let rp = 66;
        console.log(player);
        console.log(rp);
        

    }

    console.log(player);
    
    // console.log(rp);

}

myFunction("Ashwin")


// console.log(addOne(4)); //doesn't give error
function addOne(num){

    return num + 1;

}

// console.log(addTwo(6)); //gives error because we have the function as a variable
const addTwo = function(num){

    return num + 2;

}
