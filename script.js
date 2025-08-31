// faulty calculator 
/* + ---> -
* --> +
- --> /
/ ---> **


it performs wrong operations 10% of the time */
console.log("code is running");
var a = Number(prompt("enter you first number"));
console.log("first number: ",a);
var b = Number(prompt("enter you second number"));
console.log("second number: ",b);
var operator = prompt("enter the desired operator under +,*,/,**,- ");
console.log("operator number: ",operator);

var random = Math.random();
console.log(random);
if(random<0.1){
 if(operator=="+"){
     console.log(a-b);
 }
 else if(operator=="-"){
         console.log(a + b);
 }
  else if(operator=="/"){
         console.log(a * b);
 }
 else if(operator=="**"){
     console.log(a * b);
 }
 else if(operator=="*"){
     console.log(a / b);
 }
 else{
     console.log("Invalid operator");
 }
}
else{
    if(operator=="+"){
     console.log(a+b);
 }
 else if(operator=="-"){
    console.log(a - b);
 }
  else if(operator=="/"){
         console.log(a / b);
 }
 else if(operator=="**"){
     console.log(a ** b);
 }
 else if(operator=="*"){
     console.log(a * b);
 }
 else{
     console.log("Invalid operator");
 }

}



   
