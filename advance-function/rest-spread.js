//example of rest parameters

function sum(...numbers) {
  let total = 0;
  // for(let num of numbers){
  //   total += num;
  // }
  numbers.forEach( num => total += num );
  return total;
}
console.log(sum(1,2,3,4,5,6)); 

//--------------------------------------------------------
function showName() {
  console.log( arguments.length );
  for(let arg of arguments)
    console.log(arg)

}
showName("Anna", "Charlie");
showName("Alice");

//--------------------------------------------------------
//example of spread operator

let numArray = [1,2,3,4,5,6,7,8,9];
console.log(Math.max(...numArray)); 

let greet = "Hello World";

let chars = [...greet];
console.log(chars);
console.log(...greet)