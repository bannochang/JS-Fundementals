//Write a JavaScript program that finds the remainder when 25 is divided by 4 using the modulus operator and prints the result to the console.

let num1 = 25
let num2 = 4
let remainder = num1%num2

console.log("Remainder :" + remainder);

function mod(num1,num2) {

    let remainder = num1%num2;
    return console.log(`Remainder of ${num1} and ${num2} is ${remainder}`)

}

mod(25,4)

function mod1() {

    let num1 = 25;
    let num2 = 4;

    let remainder = num1%num2;
    return console.log(`Remainder of ${num1} and ${num2} is ${remainder}`)

}

mod1()