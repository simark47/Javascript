//fibbonaci
// 0,1,1,2,3,5,8
// every number is sum of previous 2
// 0 and 1 are 0th and first fibonaci numbers
function printFibonacci(n) {
  if (n == 0) {
    console.log(0);
    return;
  }
  if (n >= 1) {
    console.log(0);
    console.log(1);
  }
  let last = 1;
  let secLast = 0;
  for (let i = 2; i <= n; i++) {
    let ans = last + secLast;
    console.log(ans);
    secLast = last;
    last = ans;
  }
}
printFibonacci(7);

console.log("----------");
//sum of digits if a number

let n = 91234568;
let sum = 0;
while (n > 0) {
  let ld = n % 10;
  sum += ld;
  n = parseInt(n / 10);
}
console.log(sum);
