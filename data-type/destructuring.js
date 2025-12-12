const arr  = ["John","Smith"];
const [firstName,lastName] = arr;
console.log("Fullname: "+firstName+lastName);
const fruits = ["Apple","Grape","Orange"];
const [apple, ,orange] = fruits;
console.log(orange);

let user = {};
[user.name,user.username] = "John Smith".split(' ');
console.log(user)

