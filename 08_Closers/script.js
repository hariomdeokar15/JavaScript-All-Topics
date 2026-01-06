
function outerfunction() {
  let a = 10;
  console.log("inside outer function");
  console.log("outer function Exicution start");
  function innerfunction() {
    console.log("inside inner function");
    console.log("inner function Exicution start");
    console.log("the value of a is: " + a);
    console.log("innner function Exicution finished");

    return function () {
      console.log("nested function");
      console.log("the value of a is: " + a);
      return a;

    };

  }
  console.log("outer function Exicution finished");
  return innerfunction();
}
let exmp = outerfunction;
console.log(exmp());
