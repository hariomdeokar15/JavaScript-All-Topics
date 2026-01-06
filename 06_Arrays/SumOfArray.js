
// Write a function that takes an array of numbers and returns the sum of all elements.

// Example:
// sum([1,2,3]) → 6
// sum([10, -5, 5]) → 10

let arr1 = [10, -5, 5];

function sumOfArray(arr) {
  let total = 0;
  for (let num of arr) {
    total += num;
  }
  return total;
}

console.log("This is treditional way to right a code: " + sumOfArray);
console.log("Reasult of treditional way : " + sumOfArray(arr1));

let arr2 = [1, 2, 3];

const sumUsingReduceMethod = arr => arr.reduce((acc, curr) => acc + curr, 0);
console.log("This is more consise  way to right a code using Reduce method: " + sumUsingReduceMethod);
console.log("Addition of arry: " + sumUsingReduceMethod(arr2));

//Substraction Using reduce method
const Substraction = arr => arr.reduce((acc, curr) => acc - curr, 0);
console.log("Substraction of arry: " +  Substraction(arr1));


//Multiplication using reduce method
const product = arr => arr.reduce((acc, curr) => acc * curr, 1);
console.log("Multiplication of arry: " + product(arr2));

//Division using reduce method
const division = arr => arr.reduce((acc, curr) => acc / curr, 1);
console.log(division(arr2)); 