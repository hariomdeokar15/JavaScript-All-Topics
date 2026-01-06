

let mark = 75;
let grade = '';

switch (mark) {
  case (mark >= 90):
    grade = 'A+';
    break;
  case (mark >= 80):
    grade = 'A';
    break;
  case (mark >= 70):
    grade = 'b';
    break;
  case (mark >= 60):
    grade = 'c';
    break;
  case (mark >= 35):
    grade = 'd'
    break;
  default:
    grade = 'fail';

}
console.log(grade);