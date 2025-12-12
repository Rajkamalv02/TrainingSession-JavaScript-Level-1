// Map is a collection of keyed data items, just like an Object 
//Map allows keys of any type

let map = new Map();
map.set(1,"Alice");
const result = map.get(1);
console.log(result);
console.log(map.has(1));
map.set(2,"Bob");
console.log(map);
map.delete(2);
console.log(map);
console.log(map.size);
map.clear();
console.log(map);

let recipeMap = new Map([['cucumber',500],['tomatoes',350],['onion',50]]);
console.log(recipeMap.keys());
for(let veggies of recipeMap.keys()){
    console.log(veggies);
}
for(let price of recipeMap.values()){
    console.log(price);
}
console.log(recipeMap.values())


let recipeObj = Object.fromEntries(recipeMap);
console.log(recipeObj)
console.log(recipeMap);


//Set is a special type collection  - set of unqiue values

const set = new Set([1,2,3,3,4,5]);
for(let i of set){
    console.log(i); //1,2,3,4,5
}
set.add(6);
console.log(set.has(3));
set.delete(3);
console.log(set)
set.clear()
console.log(set)


//weakSet - only store object and are not iterable

let obj1 = {name:"Alice"}
let obj2 = {name: "Bob"};
const weakSet = new WeakSet();
weakSet.add(obj1);
weakSet.add(obj2);
console.log(weakSet);
console.log(weakSet.has(obj1));
console.log(weakSet.delete(obj1));
console.log(weakSet.has(obj1));


//weakMap - keys must be object and value can be anything
//not iterable
 let user = {id: 101};
 
 const weakMap = new WeakMap();
 weakMap.set(user,"User Information");
 console.log(weakMap)



