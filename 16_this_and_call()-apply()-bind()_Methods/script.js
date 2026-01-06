

const user = {
  name: "Hariom",
  greet() {
    console.log(this.name + " welcome to FrontEnd World");
  }
}
user.greet();


function personInfo(city, state){
  console.log(`Hii I am ${this.name} and I am from ${city}, state ${state}`)
}

const person = {
  name:"Hariom"
}

personInfo.call(person, "Akola", "Maharashtra");

personInfo.apply(user, ["akola", "Maharashtra"]);

const boundfunction = personInfo.bind(user, "Akola", "Maharshtra");

const delay = setTimeout(()=>{
  boundfunction();
}, 3000);

const message = () => console.log("this print before delay function");
message();

console.log(this);

"use strict"
console.log(this);

