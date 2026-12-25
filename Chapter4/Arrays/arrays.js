// let heroes = ["Iron Man", "Thor", "Captain America", "Hulk", "Spider Man", "Doctor Strange"]

// heroes[3] = "Ashwin"; //it means arrays are mutable but strings are not

// console.log(heroes);


// for(let i = 0; i<heroes.length; i++){
//     console.log(heroes[i]);
    
// }

// let villains = ["Dr. Doom", "Thanos", "Wanda", "Goblin", "Mysterio", "Scorpion"]

// for(let villain of villains){
//     console.log(villain.toUpperCase()); 
// }

//Practice Questions

//Average of marks

// let marks = [85, 97, 44, 37, 76, 60]

// let sum = 0;

// for(let i = 0; i<marks.length; i++){
//     sum += marks[i];
// }
// let len = marks.length;
// let avg = sum/len
// console.log("Average: ", avg);

//Price after applying discount

// let price = [250, 645, 300, 900, 50]

// for(let val in price){
//     price[val] *= 0.9;
// }

// console.log(price);


//Array methods

// let heroes = ["Iron Man", "Spider Man", "Ant Man", "Thor", "Loki", "Doctor Strange"];
// let villains = ["Dr. Doom", "Thanos", "Wanda", "Goblin", "Mysterio", "Scorpion"];

// console.log(heroes.concat(villains)); //joins to arrays
// console.log(heroes.pop()); // removes the last element of the array
// console.log(heroes);
// console.log(heroes.push("Hulk")); // adds element at the last
// console.log(heroes);
// console.log(heroes.shift()); //removes an element from start
// console.log(heroes);
// console.log(heroes.unshift("Deadpool")); // adds and element at start
// console.log(heroes);
// console.log(heroes.slice(1,3)); //end is not included in slice i.e 1-2
// console.log(heroes);

// // console.log(heroes.splice(1,3)); changes the array
// // console.log(heroes);

// console.log(heroes.splice(2, 2, "Shaktiman", "Krish"))
// console.log(heroes);


//Practice Question

let comp = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

console.log(comp);

//a. remove the first company from the array

// comp.shift();

// console.log(comp);


//b. Remove Uber & Add Ola in its place

// comp.splice(2,1, "Ola");
// console.log(comp);

//c. Add Amazon at the end

comp.push("Amazon");

console.log(comp);











