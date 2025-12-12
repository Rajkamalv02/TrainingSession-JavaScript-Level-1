
let user = {
    name: "Raj",
    print(){
        console.log(`Hello ${this.name}`);
    },
    greet : ()=>{
        console.log(`Hello, ${this.name}`);
    }
}

// user.print();
// user.greet();// will Print Undefined

const wrapperFunct=(func)=>{
    return function(){
        func();
    }
}
let display = user.print.bind(user);
display();