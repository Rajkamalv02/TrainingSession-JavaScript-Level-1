// Block scope
{
    let message = "Hello, World!";

    console.log(message);
}
//console.log(message);  reference error 

//Lexical Scope often seen in closures
const greet = (firstName,lastName) => {
    return function getFullName(){
        return `${firstName} ${lastName}`;
    }
}
const sayHello = greet("John","Doe");
console.log(sayHello()); 

function outerFunction(){
    let outerVar = "I'm from outer function";
    function innerFunction(){
        console.log(outerVar);
    }
    innerFunction();
}
outerFunction();
//innerFunction() can access outerVar because it is written inside outerFunction()


//Scope Chain 

let x = 10;
function firstFunction(){
    let y = 15;
    function secondFunction(){
        let z = 25;
        console.log(x + y +z ); 
    }
    secondFunction();
}
firstFunction();
//secondFunction() can access x and y because of scope chain


function sum(a){
    return function (b){
        return a + b;
    }
}
console.log(sum(5)(10)); 