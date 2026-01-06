
//Reverse Array
const arr1 = [1, 2, 3, 4, 5];
const reverse = [];
for (let i = arr1.length - 1; i >= 0; i--) {
  reverse.push(arr1[i]);
}
console.log(reverse);

//Find the Largest Element in an Array
const arr2 = [61, 22, 31, 4, 50];
let max = 0;
for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] > max) {
    max = arr2[i];
  }
}
console.log("Max number form array: " + max);

//Find the Smallest Element in an Array
const arr3 = [61, 22, 31, 4, 50];
let min = arr3[0];
for (let i = 0; i < arr3.length; i++) {
  if (arr3[i] < min) {
    min = arr3[i];
  }
}
console.log("Min number form array: " + min);

//Remove Duplicate Elements from an Array

const arr4 = [61, 61, 22, 31, 4, 4, 50, 61];
const uniqueArr = [];
let j;
for (let i = 0; i < arr4.length; i++) {
  let isInclude = false;
  for (j = 0; j < arr4.length; j++) {
    if (arr4[i] == arr4[j]) {
      isInclude = true;
      break;
    }
  }
  if (!isInclude) {
    uniqueArr.push(arr4[j]);
    isInclude = false;
  }

}
console.log(uniqueArr)


