//while loop
let i = 0;
while (i < 10) {
  console.log(i);
  i++; //increment operator
}
//for loop
for (let j = 1; j <= 22; j++) {
  if (j % 2 == 0) {
    continue;
  }
  process.stdout.write(j.toString());
  process.stdout.write(" ");
  if (j == 17) {
    console.log("(17 arrived, breaking now)");
    break;
  }
}
//do while loop- executes atleast once before checking condition at exit so its exit control, rest are entry control
let ii=20
do{
  console.log("Hi");
  i+=1;
}while(ii<15)

//sum of n natural numbers
let n=20;
let k=1;
let ans=0;
while(k<=n){
  ans+=k

  k+=1;
}
console.log(ans)