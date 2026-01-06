// function reverseStringRecursive(str) {
//   // Base case: if the string is empty or has one character, return it
//   if (str === "") {
//     return str;
//   }
//   // Recursive case: reverse the rest of the string and add the first character to the end
//   return reverseStringRecursive(str.slice(1)) + str[0];
// }

// // Test the function
// let input = "Hariom Deokar";
// console.log(reverseStringRecursive(input)); // Output: "olleH"



// Recursive function
function reverseStringRecursive(str){
  if (str === "ry") {
        return str;
      }
  return reverseStringRecursive(str.slice(1))
}
let S= "Harry";
document.write(reverseStringRecursive(S)+"<br>")

//using For Loop

let strng1  = "Aman";
let reversed = "";
for (let i = strng1.length - 1; i>= 0; i--){
     reversed += strng1[i];
}
document.write(reversed +"<br>");
