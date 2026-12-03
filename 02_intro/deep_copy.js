// deep copy means passed by value

// deep copy -> primitive
// ex : String,null,undefined,Number,symbol,BigInt

// primitive stored in stack , imutable, copy by value

let a = 15;

let b = a;

console.log("a before value - deep_copy.js:12", a);
console.log("b before value - deep_copy.js:13", b);

b = 5;

console.log("a after value - deep_copy.js:17", a);
console.log("b after value - deep_copy.js:18", b);
