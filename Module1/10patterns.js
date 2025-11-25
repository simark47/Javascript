function pattern1(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= n; j++) {
      str += "* ";
    }
    console.log(str);
  }
}
function pattern2(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= i; j++) {
      str += "* ";
    }
    console.log(str);
  }
}

function pattern3(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= n - i; j++) {
      str += "  ";
    }
    for (let j = 1; j <= i; j++) {
      str += "* ";
    }
    console.log(str);
  }
}

function pattern4(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= n - i; j++) {
      str += "  ";
    }
    for (let j = 1; j <= 2 * i - 1; j++) {
      str += "* ";
    }
    console.log(str);
  }
}
function pattern5(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= n - i + 1; j++) {
      str += "* ";
    }

    console.log(str);
  }
}

function pattern6(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= i; j++) {
      str += "  ";
    }
    for (let j = 1; j <= 2 * (n - i) - 1; j++) {
      str += "* ";
    }

    console.log(str);
  }
}

function pattern7(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= i; j++) {
      str += "* ";
    }
    for (let j = 1; j <= 2 * (n - i); j++) {
      str += "  ";
    }
    for (let j = 1; j <= i; j++) {
      str += "* ";
    }

    console.log(str);
  }

  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= n - i + 1; j++) {
      str += "* ";
    }
    for (let j = 1; j <= 2 * (i - 1); j++) {
      str += "  ";
    }
    for (let j = 1; j <= n - i + 1; j++) {
      str += "* ";
    }

    console.log(str);
  }
}

function pattern8(n) {
  for (let i = 1; i <= n; i++) {
    let str = "";
    for (let j = 1; j <= n-i; j++) {
      str += " ";
    }
    for (let j = i; j >=1; j--) {

      str += j;
    }
     for (let j = 2; j <=i; j++) {

      str += j;
    }

    console.log(str);
  }
}

pattern1(4);
console.log("----------");
pattern2(4);
console.log("----------");
pattern3(4);
console.log("----------");
pattern4(5);
console.log("----------");
pattern5(5);
console.log("----------");
pattern6(5);
console.log("----------");
pattern7(5);
console.log("----------");
pattern8(4);