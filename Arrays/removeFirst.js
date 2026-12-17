//Write a JavaScript program that declares an array of testing tools, removes the first element from it using the shift() method, and prints the updated array to the console.

const tools = ["Selenium", "Cypress", "Jest", "Mocha", "JMeter"];
console.log(tools);
console.log(tools.length);
tools.shift();
console.log(tools);
console.log(tools.length);
tools.unshift("playwright");
console.log(tools);
console.log(tools.length);
