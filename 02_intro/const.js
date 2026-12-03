// const has block scope.

// when we declare const variable at the time we must initialization otherwise generate error.

// const value did not change after initailization

function schoolName() {
  const school = "ABC High School";

  console.log("School Name is: - const.js:10", school);
}

schoolName();

// reinitializing is not possiable

// school = "XYZ School"; // Error
