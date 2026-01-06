

const arr = [1, 2, 3, 4, 5, 6];

const sum = arr.reduce((acc, currentValue) => {
  return acc + currentValue;
}, 0)

console.log(sum);


const user = [
  { id: 1, name: "Hariom", age: "18" },
  { id: 2, name: "Rohit", age: "19" }
]

const userArray = user.reduce((acc, cur) => {
  acc[cur.id] = cur.name;
  acc[cur.id] = cur.age;
  return acc

}, {})
console.log(userArray)


