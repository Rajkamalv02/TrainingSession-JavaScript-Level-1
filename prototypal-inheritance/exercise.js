const car = {
    type : "vehicle",
    modelDetails : function(){
        return `This car is a ${this.model} ${this.type}`;
    }
}

const tesla = Object.create(car);
tesla.model = "model S";

console.log(tesla.modelDetails());


tesla.__proto__ === car; 
console.log(Object.getPrototypeOf(tesla) === car) ;
//-----------------------------------------------------------
function Person(name) {
    this.name = name;
}

Person.prototype.sayHello = function(){
    console.log(`Hello, my name is ${this.name}`);  
}
const person1 = new Person("Alice");
const person2 = new Person("Bob");

// person1.sayHello();
// person2.sayHello();


function Student(name,grade){
    Person.call(this,name);
    this.grade = grade;
}
Student.prototype = Object.create(Person.prototype);

Student.prototype.sayGrade = function(){
    console.log(`I am in grade ${this.grade}`);
}
const stud1 = new Student("Alice","D");
const stud2 =  new Student("Bob","A");

stud1.sayHello();
stud1.sayGrade();

stud2.sayHello();
stud2.sayGrade();

//-----------------------------------------------------------



const parentObject = {
    role:"user"
}
const childObject = Object.create(parentObject);
childObject.role = "admin";

console.log(childObject.role);
//-----------------------------------------------------------
function User(){
    this.message = "Welcome User";
    role: "user";
}
const user3 = new User();

Object.setPrototypeOf(user3,{
    oldGreet(){
        console.log("Old User says: " + this.message);
    }
})
user3.oldGreet();
Object.setPrototypeOf(user3,{
    newGreet(){
        console.log("New User says: " + this.message);
    }
})
user3.newGreet();
// user3.oldGreet();