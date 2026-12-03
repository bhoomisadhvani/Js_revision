// there are 8 data types in javascript

// 1 string
// 2 Number
// 3 BigInt
// 4 Boolean
// 5 null
// 6 Object
// 7 undefined
// 8 Symbol

// primitive

// string
// Number
// BigInt
// Boolean
// null
// undefined
// Symbol

// Non-primitive

// Object

//  STRING

let fruit1 = "Mango";
let fruit2 = fruit1;
console.log("before change  dataTypes.js:30 - datatype.js:30", fruit1, fruit2);
fruit2 = "Apple";
console.log("after change  dataTypes.js:32 - datatype.js:32", fruit1, fruit2);

//  NUMBER

//  Example 1
let age1 = 25;
let age2 = age1;
console.log("before change  dataTypes.js:53 - datatype.js:39", age1, age2);
age2 = 30;
console.log("after change  dataTypes.js:55 - datatype.js:41", age1, age2);

// BOOLEAN

//  Example 1
let isMarried1 = true;
let isMarried2 = isMarried1;
console.log(
  "before change  dataTypes.js:76",
  isMarried1,
  isMarried2,
);
isMarried2 = false;
console.log(
  "after change  dataTypes.js:78",
  isMarried1,
  isMarried2,
);

//  BIGINT

//  Example 1
let population1 = 1400000000n;
let population2 = population1;
console.log(
  "before change  dataTypes.js:99",
  population1,
  population2,
);
population2 = 1500000000n;
console.log(
  "after change  dataTypes.js:101",
  population1,
  population2,
);

// Null

//  Example 1
let teacher1 = null;
let teacher2 = teacher1;
console.log(
  "before change  dataTypes.js:122",
  teacher1,
  teacher2,
);
teacher2 = " Sir";
console.log(
  "after change  dataTypes.js:124",
  teacher1,
  teacher2,
);

// UNDEFINED

//  Example 1
let phoneNumber1;
let phoneNumber2 = phoneNumber1;
console.log(
  "before change  dataTypes.js:145",
  phoneNumber1,
  phoneNumber2,
);
phoneNumber2 = "9876543210";
console.log(
  "after change  dataTypes.js:147",
  phoneNumber1,
  phoneNumber2,
);

//  SYMBOL

//  Example 1
let token1 = Symbol("auth");
let token2 = token1;
console.log("before change  dataTypes.js:168 - datatype.js:116", token1, token2);
token2 = Symbol("guest");
console.log("after change  dataTypes.js:170 - datatype.js:118", token1, token2);
