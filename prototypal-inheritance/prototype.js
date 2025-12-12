// Basic pure prototypal inheritance

// const person = {
//     sayHello: function(){
//         console.log("Hello!");
//     }
// }
// const user = Object.create(person);

// user.sayHello(); 

// Using [[Prototype]] to  inherit properties

// const person = {
//     isHuman: true,
//     sayHello: function(){
//         console.log("Hello World!");
//     }
// }

// const  user1  = {
//     name: "John Doe",
//     age: 25
// }
// user1.__proto__ = person;

// console.log(user1.isHuman);
// user1.sayHello();

const user = {
    name: "Alice",
    surname: "Smith",
    set setFullName(fullName){
        [this.name,this.surname]= fullName.split(" ");
    },
    get getFullName(){
        return `${this.name} ${this.surname}`;
    }
}

const adminUser = {
    isAdmin: true,
    __proto__: user
}
adminUser.setFullName ="Bob Johnson";

console.log(adminUser.getFullName);

