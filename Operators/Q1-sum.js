//Write a JavaScript program that declares two variables, assigns numeric values to them, and prints their sum to the console using the + operator.

let num1 = 13.23
let num2 = 98.76
let result = num1+num2
console.log("Result:" + result)


function sum(a,b){
    return console.log(`Sum of ${a} and ${b} is ${a+b}`);
}

sum(23,87)

function sum1(){

    let str1 = "Abhijit Banerjee";
    let str2 = "c/o";
    let str3 = "Aloke Nath Banerjee";

    let heir = str1 + " " + str2 + " " + str3;

    return console.log(`Family Heir are ${heir}`);

}

sum1()

