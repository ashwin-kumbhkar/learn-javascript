//for of loop is used to iterate over iterable values, such as:
//Arrays, Strings, Maps, Sets
//it gives the values and not the index

//With an array

let heroes = ["Spider Man", "Iron Man", "Thor", "Loki", "Deadpool"]

for(const hero of heroes){
    // console.log(hero);
}

//with a string

const name = "Ashwin"

for(const char of name){
    // console.log(char);   
}


//for in loops is generally used to iterate over the keys of an object

const student = {
    name: "Ashwin",
    age: 19,
    branch: "CSE"
};


for(const key in student){
    // console.log(key); //gives the keys
    
}

for(const key in student){
    // console.log(`Value of ${key} is ${student[key]}`); //gives the values
    
}


//for each method for arrays

const cities = ["Bhopal", "Indore", "Gwalior", "Ujjain", "Shujalpur"]

// cities.forEach(function (city){
//     console.log(city);  
// })

// cities.forEach( (index, city) => {
//     console.log(city, index, cities);
    
// })

const bigCity = function (city){
    console.log(city);   
}

cities.forEach(bigCity) //only reference, don't execute