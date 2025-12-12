//Currying is a transformation of functions that translates a functionns from callable as f(a,b,c) into callable f(a)(b)(c)

//example

function curry(f){
    return function(a){
        return function(b){
            return f(a,b);
        }
    }
}
function sum(a,b){
    return a+b;
}

let curriedSum = curry(sum);
console.log(curriedSum(4)(7));
console.log(curriedSum(2))

