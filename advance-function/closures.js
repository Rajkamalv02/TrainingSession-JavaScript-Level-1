const counter = ()=>{
    let count = 0;
    return function(){
        return count++;
    }
}
const count = counter();
count();
count();
console.log(count());


const createAccountBalance = (initialBalance) =>{
    let balance = initialBalance;
    return {
        withdraw(amount){
            balance-=amount;
            console.log("withdrawal amount: ",amount);
        },
        getBalance(){
            console.log("Amount balance",balance);
        }
    }

}
const user = createAccountBalance(1000);
user.withdraw(300);
user.getBalance();
