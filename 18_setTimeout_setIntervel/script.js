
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

//clock
const d = new Date();



setInterval(() => {
  const hours = d.getHours();
  const min = d.getMinutes();
  const sec = d.getSeconds();

  const clock = `${hours}:${min}:${sec}`;
  console.log(clock);


}, 1000)

setInterval(() => {
  const d = new Date();

  const hours = String(d.getHours()).padStart(2, "0");
  const min = String(d.getMinutes()).padStart(2, "0");
  const sec = String(d.getSeconds()).padStart(2, "0");

  console.log(`${hours}:${min}:${sec}`);
}, 1000);

