

function orderFood(callback) {
  console.log("preparing food");

  setTimeout(() => {
    console.log("food is ready");
    console.log("delevery boy is on the way");
  }, 1000);

  setTimeout(() => {
    callback();
  }, 3000)
}

function foodDeliverd() {
  console.log("food is delivered on time! enjoy the food")
}
orderFood(foodDeliverd);