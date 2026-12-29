//Immediately Invokec Function Expressions (IIFE)

(function greet(name){

    console.log(`Hello, ${name}`);
    

})("Ashwin");

( (number) => {
    console.log(number + 2);
})(5)

