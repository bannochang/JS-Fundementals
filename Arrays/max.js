//Write a JavaScript program that declares an array [5, 20, 15, 30, 10] and finds the maximum number from it using Math.max() and the spread operator. Print the result to the console.

const numbers = [5, 20, 15, 30, 10];
const maxNumber = Math.max(...numbers);
console.log(maxNumber);
const minNumber = Math.min(...numbers);
console.log(minNumber);