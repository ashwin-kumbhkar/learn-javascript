const sum = function(x,y){

    let sum = x+y
    return sum;

}

console.log(sum(3,8));

const myObj = {

    username: "Ashwin",
    age: 19

}

const objFunction = function(anyobject){
    return `User's name is ${anyobject.username} and age is ${anyobject.age}`
}

console.log(objFunction(myObj));
