const sayHello  = ()=>{
    console.log("Hello");;
}
const countCalls = (func)=>{
    let count = 0;
    return function(){
        func();
        console.log("count: ",++count);
    }
}
const functCount = countCalls(sayHello);
// functCount();
// functCount();
const withLogging = (fun)=>{
    return function(){
        console.log("Calling "+fun.name+" ...........");
        fun();
        console.log("Execution Over");

    }
}

const greet = withLogging(sayHello);
// greet();


const sum = (...args)=>{
    let result =0;
   result += args.reduce((prev,curr)=>{return prev+curr},0);
    console.log("Total: ",result);

}
const logArgs=(func)=>{
    return function(...args){
        args.forEach((arg)=>{
            console.log("current argument: ",arg);
            func(...args);
        })
        
            
    }
}

const logArgument = logArgs(sum);
logArgument(1,2,3,4);

const decoratorOnSum  = (func)=>{
    return function(...args){
        console.log("Calling "+func.name);
        return func.apply(this,args);
    }
}
const add = decoratorOnSum(sum);
// add(1,2,3,4);


let user = {
    name: "Raj",
    sayHello(){
        console.log(`Hello, ${this.name}`);
    }
}

function  preserveThis(func){
    return function(...args){
        console.log('Addition Behaviours added.....')
        return func.apply(this,args);
    }
}
user.sayHello = preserveThis(user.sayHello);
user.sayHello();

let user2 = {
    name: "Alice"
}
user.sayHello.call(user2);

function greeting(greet,name){
    console.log(`${greet} , ${name}`);
}

let morningGreet = greeting.bind(null,"Good morning");
morningGreet("Raj");

morningGreet  = user.sayHello.bind({name:"raj"});
morningGreet();