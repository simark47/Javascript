//allowed datatypes
// primitives
// 1)undefined
// 2)null
console.log(undefined, null, typeof null, typeof undefined);
// 3)Boolean (true/false)
let is_adult = true;
// 4)string ("this is simar", 'simar','s' , `nono`)- double quote, back tick, single quote- string, collection of strings or character
// 5)Number (12,12.45,-12)

// non primitive/derived- needs primitive to build them

let name = "simar";
let gender = "F";

console.log(name, gender, is_adult);
console.log(typeof name, typeof gender, typeof is_adult);
// 6)Symbol (Symbol("hello"))
let b = Symbol("hello");
// 7)object - key value pairs;
let a = { name: "simar", age: 24 };
console.log(a.age, typeof a);
console.log(b, typeof b);
console.log(0, -0);
let c = NaN;
console.log(c, typeof c); //, seprated prints space separated
/*
console.log prints everything in new lines but we want in same line
use stdout  (type should be string)*/
process.stdout.write("simar");
process.stdout.write(" ");
process.stdout.write("preet");
console.log("\n-------------");

//string comparison
//ways to create strings

x = "abc"; //string literal
y = x; //string literal
z = String("abc"); //string literal
a = new String("abc"); //string object

console.log(typeof x);
console.log(typeof y);
console.log(typeof z);
console.log(typeof a);

console.log(x == y); //true checks string
console.log(x === y); //true also checks type

console.log(x == z); //true strings match
console.log(x === z); //true types also match

console.log(x == a); //true strings match
console.log(x === a); //false types dont match
