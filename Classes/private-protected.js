class BankAccount{
    #balance = 0; // treated as private
    deposit(amount){
        this.#balance += amount;
    }
    #addInterest(interest){
        this.#balance += interest;
    }
    getBalance(){
        return this.#balance;
    }
}
const acc = new BankAccount;
acc.deposit(1000);
console.log(acc.getBalance());
// console.log(acc.#addInterest()) //not accessible 


//JS officially don't have protected keyword but simulates using _underscore naming convenction


class Animal{
   // _type = "Animal"; // treated as protected
    constructor(type){
        this._type = type;
    }
    spoke(){
        console.log("Sound");
    }
    get type(){
        return this._type;
    }

}
class Dog extends Animal{
    constructor(type){
        super(type);
    }
    showType(){
        console.log(this._type);
    }
}

const d = new Dog("Animal");
d.showType();
console.log(d._type) //allowed but not recommended


