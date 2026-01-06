
let Str = "A vishal is good boy, but he does not know english  ";
//toUpperCase
document.write(Str.toUpperCase() + "<br>");

//toLowerCase
document.write(Str.toLowerCase() + "<br>");

//trim
document.write(Str.trim() + "<br>");

//Split
document.write(Str.split(",") + "<br>");
console.log(Str.split(","))

//*****Searching Methods*****//

//indexOf
document.write(Str.indexOf("good")+"<br>");

//includes
document.write(Str.includes("g") + "<br>");

//lastIndexOf
document.write(Str.lastIndexOf("is")+ "<br>");

//Search
document.write(Str.search(/boy/)+ "<br>");

//*******Substring Method********//

//subtring
let result = Str.substring("but");
document.write(result +("<br>"))
console.log(Str.substring("but he does not know"))

//Slice 
document.write(Str.slice(0, 5)+"<br>")
  
//replace
document.write(Str.replace("vishal", "abhi")+"<br>");

//replaceAll
document.write(Str.replaceAll("but", "and")+"<br>")
document.write(Str.replaceAll("not", " ")+"<br>")
              