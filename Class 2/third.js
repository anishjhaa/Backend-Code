// let sum = require("./current/sum");
// let sub = require("./current/sub");
// let mul = require("./current/mul");

// sum(2, 3);
// sub(8, 9);
// mul(8, 5);

// console.log("Hey bro");

// upr wali good habit nhi hoti alag alag import krna isslie new method given below

const { sum, sub, mul } = require("./current"); //by default index.js ko hi print krwayega kyuki bydefault whi export hota h incase index.js nhi h file then u need to mention the file name

sum(2, 3);
sub(8, 9);
mul(8, 5);

console.log("Hey bro");
