let arr = ["Apple","Grape","Orange"]

arr.forEach((item)=>{
    console.log("Current Item: ",item)
})

arr[3] = "Grava";
console.log(arr,"length: ",arr.length);
console.log(arr.at(3));
arr.push('Kiwi');
console.log(arr)

let fruits = arr; // pass by reference
fruits[3]="Mango";
console.log(arr);

for(let fruit in fruits){
    console.log("Index:" , fruit);
}
for(let fruit of fruits){
    console.log("Values: ",fruit);
}
let newArray = new Array(5);
console.log(newArray.length);

newArray[5] = 1; //allowed in Js
console.log(newArray.length);
console.log(newArray.toString());

