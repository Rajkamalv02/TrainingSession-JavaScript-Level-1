import {users,findUserById as byId,findUserByName,byRole} from "./user.js"

import greet from "./greet.js";

// console.log(users)
const admin = byRole("Admin");

const user1 = findUserByName("Alice");
// const user2 = findUserById(2);
const user2  = byId(2)
console.log(admin);
console.log(user1);
console.log(user2);
greet();