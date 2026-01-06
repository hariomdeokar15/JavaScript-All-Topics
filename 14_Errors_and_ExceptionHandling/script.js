
//try cath

try {
  let division = 10 / 0;
} catch (e) {
  console.log(e.name);
  console.log(e.message);
  console.log("Error occured");
}

try {
  console.log("Start");
  let x = 10 / 0;
} catch (err) {
  console.log("Error occurred");
} finally {
  console.log("End");
}

/*📌 Problem Statement

You are building a profile page.
User data is coming from an API in JSON format.
Sometimes the JSON is invalid.

👉 Your task:

Parse the JSON safely

If JSON is invalid, show "Invalid user data"

Program should NOT crash

💡 Hint

Use try...catch

🧪 Sample Input
let userData = '{ "name": "Hariom", "age": 24 }';*/

let userData = '{ "name": "Hariom", age: 24 }';
let iserror = false;
try {

  let obj = JSON.parse(userData);
  console.log(obj);

} catch (error) {
  iserror = true
  console.log("Invalid Json Data")
} finally {
  if (iserror == true) {
    console.log("Data is faield to store");
  } else {
    console.log("Data Stored successfully");
  }
}

//throw Keyword

function checkAge(age) {
  try {
    if (age < 18) {
      throw new Error("Under aged!");
    }

  } catch (error) {
    console.log(error.message);
  }
}
checkAge(16);