//  shallow copy means copy by reference

// shallow copy -> Non-primitive

// primitive stored in heap , mutable, copy by reference
// ex : object

// array and object is one type of object

// null is also object because of mistake of language

let b1 = {
  amount: 10000,
};

let b2 = b1;

b2.amount = 8000;

console.log("bank1 amount is - shallow.js:20", b1.amount);
console.log("bank2 amount is - shallow.js:21", b2.amount);
