//Immediately Invokec Function Expressions (IIFE)

(function greet(name){

    console.log(`Hello, ${name}`);
    

})("Ashwin"); //semicolon is important for distinguishing two IIFEs

( (number) => {
    console.log(number + 2);
})(5)

