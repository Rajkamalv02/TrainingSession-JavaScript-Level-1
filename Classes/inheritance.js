// const base = {a:10};
// const child = Object.create(base);
// console.log(child.a); // prototype chain
// //child -> base -> Object.prototype -> null

// function Person(name){
//     this.name = name;
// }
// Person.prototype.sayHello = function(){
//     console.log("Hi, "+ this.name);
// }
// function Student(name, roll){
//     Person.call(this,name); //Inherit properties
//     this.roll = roll;
// }
// Student.prototype = Object.create(Person.prototype);
// Student.prototype.constructor = Student;

// const stud1 = new Student("Raj",66)
// stud1.sayHello();

//class based inheritance

class Person{
    constructor(name){
        this.name =name;
    }
    sayHello(){
        console.log("Hello, "+this.name);
    }
    greet(){
        console.log("Hello from Person...");
    }

}
class Student extends Person{
    constructor(name,roll){
        super(name);
        this.roll = roll;
        }
    greet(){
        super.greet(); // Parent greet
        console.log("Hello from Student");
    }
}
//under the hood
//Student.prototype -> Person.protoype-> Object.prototype -> null

const stud = new Student("Alice","25");

console.log(stud.name);
console.log(stud.roll);
stud.sayHello();
stud.greet(); //override
