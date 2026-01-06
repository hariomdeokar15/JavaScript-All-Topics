const { elements } = require("chart.js");

//Create an object person with properties name, age, and city. Print all properties.
let obj = {
  name: "Abhishek",
  age: 24,
  city: "Pune"
}
console.log(obj.name);
console.log(obj.age);
console.log(obj.city);

function printObject(name, age, city) {
  let obj = {
    name: name,
    age: age,
    city: city
  }
  Object.entries(obj).forEach(([key, value])=>{
      console.log(`${key} : ${value}`);
  })
}

function printStudent(studentname, standered, mark){
      let obj ={
        name: studentname,
        standered:standered,
        mark:mark
      }
      for(let key in obj){
        console.log(key +' : '+obj[key]);
      }
}
printObject("Hariom", 24, "Pune");
printStudent("Abhishek", 12, 70);