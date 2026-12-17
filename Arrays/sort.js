//Write a JavaScript program that declares an array [40, 10, 100, 25] and sorts it in ascending order using the sort() method with a compare function. Print the sorted array to the console.

const numbers = [40, 10, 100, 25];
numbers.sort((a, b) => a - b);
console.log(numbers);
numbers.sort((a, b) => b - a);
console.log(numbers);
console.log(numbers.length);