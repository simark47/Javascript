//arithmetic operators- binary
let a = 10;
let b = 25;
console.log(a + b); //addition
console.log(b - a); //substraction
console.log(a * b); //multiply
console.log(b / a); //divide
console.log(b % a); //remainder
//if you wanna have integer division:
console.log(Math.floor(b / a));
console.log(parseInt(b / a)); //divide

//assignment operators-unary or binary
console.log("-----");
a += 1;
console.log(a);
a -= 1;
console.log(a);
a *= 2;
console.log(a);
a /= 2;
console.log(a);
a *= b;
console.log(a);
a %= 3;
console.log(a);

//logical operators
console.log("-----");
// and && , or || , not !
console.log(10 > 5 && 10 > 7);
console.log(10 > 50 || 10 > 7);
console.log(!(10 > 7));
console.log(10 || 0);
console.log(10 && 0);
console.log(10 && 20);
console.log(10 || 20);
//shortcircuiting :
/*
in and - if first true- returns second
       if first false- return first
in or- if first true- return first
       if first false- return second
       */
console.log(typeof typeof int);
/*
 type of returns a string specifying whether the value is string boolean or object etc
 when a program stored in ssd is converted into process the memory is allocated to it in RAM*/

//  Truthy and falsy
// Falsy = +0 -0 NaN, undefined, false, null 