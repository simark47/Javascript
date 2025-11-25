function myFunction(input1, input2) { //input 1 and input 2 are formal parameters in function declaration
  return input1 + input2;
}
console.log(myFunction(2, 3)); //2 and 3 are actual arguments passed in fuunction calling

//even or odd

function evenOrOdd(num) {
  if (num % 2 == 0) {
    return "even";
  } else {
    return "odd";
  }
}
result=evenOrOdd(22);
console.log("Result:", result) //if we return instead of direct print we can save the value in a varible and make changes before printing
console.log(evenOrOdd(57));

//even numbers in a range

function evenInRange(num) {
  i = 0;
  while (i <= num) {
    console.log(i);
    i += 2;
  }
}
evenInRange(15); 

// when we write console.log, console is an object , log is its key whose value is a function
// console={ log: function()} it prints and returns undefined
console.log(console.log("Hi"))
console.log(evenInRange(5));
//If we donot return anything in JS function, it automatically returns undefined

//check prime
function isPrime(numb) {
  j =2 ;
  while (j < numb) {
    if(numb%j==0){
        return false
    }

    j+=1;

  }
  return true;
}
console.log(isPrime(27))
console.log(isPrime(19))

//roots of quadratic equation
function rootsOfQe(a, b, c){
  let sqrtv=Math.sqrt(b*b-4*a*c)
  let root1=(-b+sqrtv)/(2*a)
  let root2=(-b-sqrtv)/(2*a)
  console.log(root1, root2)
}

rootsOfQe(1,-5,6)
rootsOfQe(2,5,3)