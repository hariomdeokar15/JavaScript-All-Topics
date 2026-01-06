
//Spread and res operator in one Example 

const arr = [2, 3, 4, 5, 6];

function sum([...num]) { ///this is rest operator which collects the data 

  return num.reduce((a, b) => a + b)
}

console.log(sum([...arr]));// this is spread operator which spread the data

//array Destructuring

const arr2 = ['a', 'b', 'c', 'd'];

const [first, second, ...rest] = arr2;

console.log(first);
console.log(second);
console.log(rest);


//differents way to create object

//using template literals
const obj1 = {
  name: "Harry",
  age: "25",
  phone: "9283488374"
}

//Using new keyword
const obj2 = new Object();
obj2.name = "Hariom";
obj2.age = 18;

const obj3 = new Object();
obj3[0] = {};
obj3[1] = {};
obj3[2] = {};
obj3[0].name = "Hariom";
obj3[1].age = 24;
obj3[2].phone = 298347384843;

console.log(obj1);
console.log(obj2);
console.log(obj3);

//Using function constructor

function Person(name, age) {
  this.name = name;
  this.age = age;
}

const p1 = new Person("Rahu", 45);

console.log(p1);

//Using Object.createObject()

const obj = {
  greet(name) {
    console.log(`Hello ${name}`)
  }
}
const a = Object.create(obj);
a.name = "Hariom";
a.greet(a.name);
console.log(a);

//Using ES6 classes 
class User {
  constructor(name) {
    this.name = name;

  }

  message() {
    console.log(`Hey ${this.name}`)

  }
}

// Object destructuring

const { '0': f, '1': s, ...r } = obj3;
console.log(f);
console.log(s);
console.log(r);


