let exp = "*";
let a = 20;
let b = 10;
switch (exp) {
  case "%":
    console.log(a % b);
    break; //break to avoid checking all cases
  case "+":
    console.log(a + b);
    break;
  case "-":
    console.log(a - b);
    break;
  case "*":
    console.log(a * b);
    break;
  case "/":
    console.log(a / b);
    break;
  default:
    console.log("not found");
}
