

const discountcalc = function(price){
  return price - (price * 0.10); //for 10% discount on total cart amount 
}

let cartAmount = 5000;

let finalDiscount = discountcalc(cartAmount);

console.log(finalDiscount)