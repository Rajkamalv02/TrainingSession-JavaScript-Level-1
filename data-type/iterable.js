//An iterable is any object that can be loop over using
// for...of
//spread syntax
//destructing
//Array.from()
// to be treated as iterable object must be implement the method obj[Symbol.iterator] - returns an iterator

//iterator is an object that gives values one at a time using next() method

const nums = [1,2,3,4];
const copy = [...nums];
 console.log(copy)

 // Objects are not iterable

//  const obj = {a:1,b:2};
//  for(let x of obj){
//     console.log(x) // error
//  }

const myObj = {
    data: [10,20,30],

    [Symbol.iterator](){
        let index = 0;
        const values = this.data;
        return{
            next(){
                if(index < values.length){
                    return {value: values[index++],done:false};;
                }
                return {
                    value: undefined,
                    done:true
                }
            }
        }
    }
}
for(let value of myObj){
    console.log(value);
}


let str = "Hello";
let iterator = str[Symbol.iterator]();

while(true){
    let result = iterator.next();
    if(result.done) break;
    console.log(result);
}