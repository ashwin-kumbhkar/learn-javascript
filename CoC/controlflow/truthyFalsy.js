//falsy values

//false, 0, -0, BigInt 0n, "", null, undefined, NaN

//truthy values

//"0", 'false', " ", [], {}, function(){}


const emptyArray = []

if(emptyArray.length == 0){
    console.log("Array is empty");
}

const emptyObject = {}

if(Object.keys(emptyObject).length == 0){
    console.log("Object is empty");
    
}

//Nullish Coalescing Operator (??): null undefined

let val1;

// val1 = 5 ?? 10;

// val1 = null ?? 10;

// val1 = null ?? undefined

// val1 = undefined ?? 15

val1 = null ?? 5 ?? 10

console.log(val1);

