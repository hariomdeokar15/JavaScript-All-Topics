
function switchCalculation(num1, num2, oprator) {
  let result = 0;


  switch (oprator) {
    case '+':
      result = num1 + num2;
      break;
    case '-':
      result = num1 - num2;
      break
    case '*':
      result = num1 * num2;
      break;
    case '/':
      result = num1 / num2;
      break;
    default:
      console.log('Enter a valid values');  
  }
  console.log(result);
}
switchCalculation(14, 12, '-');
switchCalculation(13, 10, '*');
switchCalculation(12, 8, '/');
switchCalculation(12, 12, '+');