// let has block scope it has access only it's block.

function activity() {
  // declaration

  let activity;

  //initialize

  activity = "reading";

  console.log("activity : - let.js:12", activity);

  if (true) {
    console.log("activity : - let.js:15", activity);
  }
}

activity();

let activity;

//reinitialize

activity = "vice city ";

// redeclaring is not possiable in let it will give reference error

// redeclare possible but not in the same scope
