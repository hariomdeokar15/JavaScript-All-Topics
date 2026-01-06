
let obj = {
  type: "car",
  brand: "tata",
  name: "nexon"
}
obj.year = 2025;
obj.name = "mahindra";
delete obj.type;

console.log(obj);


//. Check if a key exists in an object
const obj1 ={name:"Hariom", age:24}
console.log("age" in obj1);