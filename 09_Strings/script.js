
str = "Hello"
console.log(str.split(""));//  ['H', 'e', 'l', 'l', 'o']

str2 = "Hello I am Hariom"
console.log(str2.split(" "));// ['Hello', 'I', 'am', 'Hariom']

str3 = "Hello I am Hariom"
console.log(str2.split(","));// ther is no quama therefore o/p = (1) ['Hello I am Hariom']

str4 = "Hello I am Hariom"
console.log(str2.split("a"));// o/p =['Hello I ', 'm H', 'riom']

const arr = ["Hey", "I", "am", "Harry"]
console.log(arr.join());//default join point is , o/P  (3) ['Hello I ', 'm H', 'riom']
console.log(arr.join(" "));//o/p of this join is Hey I am Harry

str5 = "JavaScript";
console.log(str5.slice(4));// Script
console.log(str5.slice(0, 4));// Java
console.log(str5.slice(1, 5));// avaS
console.log(str5.slice(-5));// O/p = cript , because its start from last index
console.log(str5.substring(0, 4));// Java

str6 = " Hey guys I am Harry ";
console.log(str6.trim());// o/p = "Hey guys I am Harry" trim the sapce from first and last
console.log(str6.trimStart()); // o/p = "Hey guys I am Harry "
console.log(str6.trimEnd()); // o/p = " Hey guys I am Harry"

console.log(str6.includes("guys"));
console.log(str6.indexOf("guys"));
console.log(str6.lastIndexOf("a"));

// reverse String
let str7 = "Hey"
function reverse(str) {
  return str.split("").reverse().join("");
}
console.log(reverse(str7));//o/p =  yeH

// reverse String without inbuild function
let str8 = "Harri"
function reversewithoutInbuildFunction(str) {
  let reverseString = "";
  for (let ch = str.length; ch >= 0; ch--) {

    reverseString += str[ch];

  }
  return reverseString;

}
console.log(reversewithoutInbuildFunction(str8));//o/p =  yeH

//Palindrome or not
let str9 = "NaN"
function Palindrome(str) {
  return str == str.split("").reverse().join("") ? "It is Palindrome" : "Not Palindrome";

}
console.log(Palindrome(str9));

//Count vowels in a string
let str10 = "Hey I am a best developer in the world";
let count = 0;
for (let ch of str10.toLowerCase()) {
  if ("aeiou".includes(ch)) {
    count += 1;
  }
}
console.log(count);


//Remove duplicates from string
let str11 = "Harriom";

function removeDuplicates(str) {
  return [...new Set(str)].join("");
}
console.log(removeDuplicates(str11));

//Set 

let set = new Set();
set.add("Hariom");
set.add("Santosh");
set.add("Deokar");

console.log(([...set].join(" ")));