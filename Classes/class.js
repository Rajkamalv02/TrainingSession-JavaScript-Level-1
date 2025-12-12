class User{
    constructor(name){
        this._name = name;
    }
    get name(){
        return this._name;
    }
    set name(value){
        if(!value) throw new error("Name Required......");
        
        this._name = value;
    }
}
const person1 = new User("Raj");

console.log(person1.name);
person1.name = "Alice";
console.log(person1.name);

// Class expression
let Animal = class MyAnimal{
    canWalk(){
        console.log("Yes, can walk.");
    }
}

new Animal().canWalk();
//new MyAnimal().canWalk();


function greet(name){
    return class {
        constructor(){
            this.name = name;
        }
        sayHi(){

            console.log(`Hello, ${this.name}`);
        }
    }
}
const user = greet("Alice");
new user().sayHi();
