
let checkstring = "Pune is a big city";



let checklength = checkstring.length-1;

let stored = 0;

for (let i = 0; i<=checklength; i++){

  let checked = checkstring[i];

  if(checked == 'a' || checked == 'e' || checked == 'i' || checked == 'o' || checked == 'u'){
    stored += 1;
  }

}
document.write("The numbers of vowels is: " +stored);
console.log("The numbers of vowels is: " +stored);