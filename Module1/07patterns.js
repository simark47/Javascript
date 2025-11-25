let n = 5;
for (let i = 1; i <= n; i++) {
  let str = "";
  for (let j = 1; j <= n; j++) {
    str += "* ";
  }
  console.log(str);
}

console.log("-------");
//or using break
let m = 5;
for (let i2 = 1; i2 <= m; i2++) {
  let str2 = "";
  for (let j2 = 1; j2 <= m; j2++) {
    str2 += "* ";
    if (j2 == i2) {
      str2 += "|"; // | is added so that you know where next line is being added
      
      break;
    }
  }
  console.log(str2);
}
