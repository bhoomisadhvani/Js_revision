// var has functional scope

// Declaration

var acti;

// initialization

acti = "walk";

var name = "hello";

console.log("msg - var.js:13", name);

function greet() {
  var greeting = "gm";

  console.log("hello gm - var.js:18");
}

greet();
