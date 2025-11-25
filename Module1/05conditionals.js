if (10 > 30) {
  console.log("10 is greater");
} else if (10 == 30) {
  console.log("both are equal");
} else {
  console.log("30 is greater");
}

// even odd
if (101 % 2 == 0) {
  console.log("even");
} else {
  console.log("odd");
}

console.log(2 > 1 && "simar");

// minimum of 3

let x=200 
let y=250
let z=780
if(x>y){
  if(y<z){
    console.log("y is the lowest")
  }else{
    console.log("z is the lowest")
  }
}else{
  if(x<z){
    console.log("x is the lowest")
  }else{
    console.log("z is the lowest")
  }
}

// valid triangle


x=20
y=7
z=14
if(x+y>z && y+z>x && x+z>y){
  
    console.log("Yes, equilateral")
}else{
    console.log("No")}

//isoceles, equilateral or scalene
x=20
y=22
z=21

if(x==y && y==z){
  
    console.log("equilateral")
}else if(x!=y && y!=z && z!=x){
    console.log("scalene")}
else{
   console.log("isoceles")
}