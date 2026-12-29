const user = {

    name: "Ashwin",

    age: 19,

    welcome: function(){

        console.log(`${this.name}, Welcome`);
        console.log(this);
        
    }

}

// user.welcome();
// console.log(this);
// user.name = "Trace"

// user.welcome();


function greet(){

    let username = "Ashwin"

    console.log(`Hello, ${username}`);
    // console.log(this.username); //it means 'this' is only reliable for objects
    

}

greet();

//=======--------Arrow Functions--------=======

const player = () => {
    console.log("Player One");
    
}
// const sum = (numOne, numTwo) => {

//     return numOne + numTwo;

// }
// player();


const sum = (numOne, numTwo) => ( numOne + numTwo) //no need to write return when using parentheses

const object = () => ({
    name: "Ashwin"
})


console.log(sum(5,6));

console.log(object());



