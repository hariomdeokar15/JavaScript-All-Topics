

function bankaccount(){
  let balance = 5000;

  return{
    deposite(amount){
       balance += amount
       return balance;
    },
    withdraw(amount){
      balance -= amount;
      return balance;

    }
  }
}
const account = bankaccount();
console.log(account.deposite(500));
console.log(account.withdraw(100));
