//1
const a = 10;
const b = 5;
const c = 2;

let sum = a + b + c;
let result1 = a + c - b;
let result2 = a * b / c;
let result3 = a % b;
console.log("Sum:", sum);
console.log("Result1:", result1);
console.log("Result2:", result2);
console.log("Result3:", result3);

//2

let x = 7;

let increment = x++ + ++x;
console.log(increment); 


let decrement = x-- - --x;
console.log(decrement); 


console.log(x); 

//3

var p = 4 + 5;
var q = "The result is: ";
var r = q + p; 
console.log(r);

//4


let m = 8;
let w = 3;
let l = 2;

let condition1 = m > w && m > 0 && w > 0;
console.log("m > w и оба > 0:", condition1);

let condition2 = l < 10 || l === 2;
console.log("l < 10 или l равно 2:", condition2);

let condition3 = m / l !== 5;
console.log("m / l не равно 5:", condition3);

//5


let s = 10;
let k = '10';
console.log(s == k); // true потому что == не учитывает тип данных
console.log(s === k); // false потому что === учитывает тип данных

//6


let f = 9;
let y = 7;


let conditionF = (f % 2 === 0 || f % 3 === 0) && f % 6 !== 0;
console.log(conditionF);


let conditionY = !(y > 10 || y < 5);
console.log(conditionY);
