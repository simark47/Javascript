//gcd or hcf
let a = 6;
let b = 18;
let mini = Math.min(a, b);
let gcd = 1;
let gcd2 = 1;
/* Multline comment
6 and 18 have many divisors like
6= 1,2,3,6
18= 1,2,3,6,9,18
common among them are 1,2,3,6
greatest is 6

LOGIC:
start from 1, loop till the smallest of two numbers, find the greatest that divides both
or 
start from lowest number of both till it reaches 1, find the first largest number that divides both the numbers and break loop
*/
for (let i = 1; i <= mini; i++) {
  if (a % i == 0 && b % i == 0) {
    gcd = i;
  }
}
console.log(gcd);

//or

for (let j = mini; j >= 1; j--) {
  if (a % j == 0 && b % j == 0) {
    gcd2 = j;
    break;
  }
}
console.log(gcd2);
//or
function euclidAlgo(a, b) {
  if (a < b) {
    b = a + b;
    a = b - a;
    b = b - a;
  }
  if (b === 0) return a;
  return euclidAlgo(b, a % b);
}

console.log(euclidAlgo(18, 70));
/*
Logic
Bada number ko chhote number se divide karo.
Jo remainder aaye, usko fir se use karo.

Repeatedly do:

gcd(a, b) = gcd(b, a % b)


Jab remainder 0 ho jaaye → answer mil gaya 
*/
