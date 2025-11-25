//comparison operators
console.log(10 >= 10); //g or gte
console.log(20 <= 30); // l or lte

a = 3;
b = "3";
console.log(b == a); //abstract equal to
console.log(b === a); //strict equal to
console.log(a != b); //abstract not equal to
console.log(a !== b); //strict not equal to

c = "ghjkl";
//string based operator
console.log(c + b);

console.log(a + b); //33
console.log(b + a); //33
console.log(b - a); //0
console.log(c - b); //NaN
console.log("----------");
//Bitwise operators
/*
work on binary rep of a number
Bitwise and &
Bitwise or |
Bitwise Xor ^
Bitwise Not ~
Bitwise left shift <<
Bitwise right shift >>
*/
console.log(5 & 3);
console.log(5 | 7);
console.log(5 ^ 7);
console.log(~16); // -(N+1)
console.log(!7); //false
console.log(!0); //true
console.log(2 << 1); // y mutiply 2 to power x (y<<x)
console.log(7 << 3);

console.log(2 >> 1); // y divide 2 to power x (y<<x)
console.log(56 >> 3);
console.log("----------");
//ternary operator
!0 ? console.log("not of 0 is 1") : console.log("not of 1 is 0");
console.log(-2 >> 1);
console.log(-2 << 2);

//statement and expression
let x = 2; // statement
a = 10;
a = 1 + (x + 2); //here x+2 is an expression- small computable part of statement
console.log("----------");
//unary increment and decrement
a = 6;
console.log(a++); //6 first prints existing a=6, increases a=7
console.log(a); //7

a = 6;
console.log(++a); // 7 first increases a=7 then prints it
console.log(a); //7

console.log("----------");
a = 6;
console.log(a--); // 6 first prints existing a=6, decreases a=5
console.log(a); //5

a = 6;
console.log(--a); // 5 first decreases a=5 then prints it
console.log(a); //5

//unary plus - tries to convert variable to a number if its not alrready one
//unary minus - tries to convert variable to a negative number
a = "22";
b = +a;
c = -a;
console.log(b, typeof b);
console.log(c, typeof c);
