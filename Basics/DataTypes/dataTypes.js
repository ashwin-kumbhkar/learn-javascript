let str = "Ashwin";
let num = 19;
let bool = true;
let Null = null;
let undef = undefined;

console.log(typeof(str));
console.log(typeof(num));
console.log(typeof(bool));
console.log(typeof(Null));
console.log(typeof(undef));


// Primitive DataTypes (7): String, Number, Boolean, BigInt, Symbol, Undefined, Null.

// Non-Primitive DataTypes: Objects(Arrays, Functions) --> collection of values

// we can change the keys of an object as shown below

let player = {
    naam : "Trace",
    umar : 19,
    isNoob : true
}

player["naam"] = player["naam"] + "God";
player.umar = player.umar + 2;


console.log(player);
console.log(player["umar"]);
console.log(player.isNoob);
