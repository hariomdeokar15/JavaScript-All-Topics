

// Blocking Element 
console.log("start");

for (let i = 0; i < 1000000000; i++) { }

console.log("End");


//Non blocking

//setTimeout
console.log("start");

const delay = setTimeout(() => {

  for (let i = 0; i < 1000000000; i++) {

  }
  console.log("exicuted");
}, 2000);

console.log("End");

//setTimeintervel

let id = setInterval(() => {
  console.log("hello")
}, 1000);

setTimeout(() => {
  clearInterval(id);

}, 5000);

//ca