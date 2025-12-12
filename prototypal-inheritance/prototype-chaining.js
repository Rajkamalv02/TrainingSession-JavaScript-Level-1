// Prototype Chaining examples

const animal = {
    eats :true,
    canWalk(){
        console.log("Animal can walk");
    }
}
const cat = {
    name: "Tommy",
    __proto__: animal
}
console.log(cat.eats);

const legs = {
    numberOfLegs:4,
    __proto__: cat
};

console.log(legs.name);
legs.canWalk();