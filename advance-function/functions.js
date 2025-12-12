// function sayHi(){
//     console.log("hii")
// }
// console.log(sayHi.name)

// let sayHello = ()=>{
//     console.log("Hello");
// }
// console.log(sayHello.name);


// function greet(){
//     console.log("I'm greet function.....")
// }
// greet.language = "English";

// console.log(greet.language);


//Named function expression

const sayHello  = function hello(){
    console.log("Hello");
}
console.log(sayHello.name);

//hello(); error not accessible ouside

sayHello();
// NFE used in Self reference (recursion)
const counter  =  function count(n){
    if(n==0) return;
    console.log(n);
    count(n-1);
}
const counter2  =  function (n){
    if(n==0) return;
    console.log(n);
    counter2(n-1);
}
// counter(3);
counter2(3);


// new Function()

let sum = new Function("a","b","return a+b");
console.log("sum: ",sum(2,5));

function outerFunction(){
    let secret = 44;
    function firstFunction(){
        console.log("secret: ",secret);

    }
    firstFunction();
   // let secondFunction = new Function("console.log(secret)"); References Error
   // secondFunction();

}

outerFunction();