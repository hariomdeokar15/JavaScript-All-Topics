
let s = "Harrah";

let tofixstring = s.toLowerCase();

let stelength = tofixstring.length - 1;

let check1 = ""

for(let i =  stelength; i>=0; i--){
  check1 += tofixstring[i]
}
if(tofixstring === check1){
  document.write("the string is palindrome");
}else{
  document.write("the string is not palindrome");
}