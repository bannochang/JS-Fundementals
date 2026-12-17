//Write a JavaScript program that declares an array of job roles, adds "Manual Tester" at the beginning of the array using the unshift() method, and prints the updated array to the console.

const roles = ["Dev", "BA", "QA", "PO", "Architect"];
console.log(roles);
console.log(roles.length);
roles.unshift("Manual Tester");
console.log(roles);
console.log(roles.length);