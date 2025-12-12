// // A primitive is a value of a primitive type
// //There are 7 primitive types: string, number, bigint,boolean,symbol,null and undefined

// // Object Wrapper

// let str = "uppercase";
// console.log(str.toUpperCase());

// let n = 1.23321;
// console.log(n.toFixed(2));
// let bol = Boolean(5);
// console.log(bol);
// let test = null;
// console.log(typeof Boolean(test)); 

// let str1 = "test";
// str1.test = 5;
// console.log(str1.test); //undefined as its not a Object though Object wrapper is applied

// //primites except null and undefined provides helpful methods.

// //numbers
// let billion = 1000000000;
// console.log(billion);
// billion = 2_000_000_000; //_ acts as a syntactic sugar and ignore by compiler
// console.log(billion);

// billion = 3e9;
// console.log(billion)

// let num = 48.7
// console.log(Math.floor(num));
// console.log(Math.ceil(num));


// //String
// for(let char of "Hello"){
//     console.log(char);
// }
let text = "Hi";
//str[0] = 't'; string are immutable
console.log(text);

text = "hi" //replace the original 
console.log(text);

console.log('Interface'.toLowerCase());

const firstCharUpperCase = (str)=>{
    return str[0].toUpperCase() + str.slice(1,);
}
console.log(firstCharUpperCase("hello"));