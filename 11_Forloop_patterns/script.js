

//right angle triangle
const rightAngleTringle = function (n) {

  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j < i; j++) {
      row += "* ";
    }
    console.log(row);
  }


}
rightAngleTringle(5);
console.log(" ");



//upside down right angle tringle
const invertedrightAngleTringle = function (n) {

  for (let i = n; i >= 1; i--) {
    let row = "";
    for (let j = 1; j < i; j++) {
      row += "* ";
    }
    console.log(row);
  }


}
invertedrightAngleTringle(5);

//fliped right angle tringle
const flipedrightAngleTringle = function (n) {

  for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n - i; j++) {
      row += " ";
      row += " ";
    }
    for (let k = 1; k <= i; k++) {
      row += "* ";
    }
    console.log(row);
  }


}
flipedrightAngleTringle(5);

console.log(" ")

//Inverted fliped right angle tringle
const invertedflipedrightAngleTringle = function (n) {

  for (let i = 0; i <= n; i++) {
    let row = "";
    for (let k = 1; k <= n - i; k++) {
      row += "* ";
    }
    for (let j = 1; j <= i; j++) {
      row += " ";
      row += " ";
    }

    console.log(row);
  }


}
invertedflipedrightAngleTringle(5);

console.log(" ")

//Hollow Square 
const hollowSquare = function (n) {

  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      if (i === 0 || i === n - 1 || j === 0 || j === n - 1) {
        row += "* ";
      } else {
        row += " ";
        row += " ";
      }
    }
    console.log(row);
  }

}
hollowSquare(5);

console.log(" ")

//Hollow Square 
const hollowDigonalSquare = function (n) {

  for (let i = 0; i < n; i++) {
    let row = "";
    for (let j = 0; j < n; j++) {
      if (i === 0 || i === n - 1 || j === 0 || j === n - 1 || j == i || j == (n - 1) - i) {
        row += "* ";
      } else {
        row += " ";
        row += " ";
      }
    }
    console.log(row);
  }

}
hollowDigonalSquare(5);
console.log(" ");

//Pyramid
function pyramid(n) {
  for (let i = 1; i <= n; i++) {
    let row = "";

    for (let j = 1; j <= n - i; j++) {
      row += " ";
    }

    for (let k = 1; k <= 2 * i - 1; k++) {
      row += "*";
    }

    console.log(row);
  }
}

pyramid(5);





