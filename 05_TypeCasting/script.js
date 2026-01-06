

//Implecit typecasting

console.log(5 + "2"); //o/p = 52 implecit string conversion due to + concatination  
console.log(5 - "2"); //o/p = 3 implecit number convirsion (*, -, /) is not act as concatination
console.log(true + 1); //o/p = 2
console.log(false - 1); //o/p =-1

//Explict
const num = 10;
const string = num.toString();
console.log("this is string " + string);
console.log(typeof (string));
console.log(typeof (num));

const string2 = "Hariom";
const string3 = "10";
const string4 = "25hari";

console.log(parseInt(string2));//NAn
console.log(Number(string2));//NaN
console.log(parseInt(string3));//10
console.log(Number(string3));//10
console.log(parseInt(string4));//25
console.log(Number(string4));//Nan

const boolean = true;
console.log(String(boolean))
console.log(typeof (String(boolean)));

console.log(Number(boolean));
console.log(typeof (Number(boolean)));

console.log(typeof (null));
console.log(typeof (undefined));

console.log(null instanceof Object);

const personAge = [28, 18, 17, 13, 15, 25];
for (let age of personAge) {
  if (age < 18) continue;
  console.log("Person age is " + age + " Eligible for woting");
}

