let name = "Abhijit Banerjee";
let age = 45;
let city = "kolkata";
console.log("Name: " + name + ", Age: " + age + ", City: " + city);

//--------------------------------------

let employee = {
    name : "Abhijit Banerjee",
    age : 45,
    city : "kolkata"
    
}
console.log("Employee Details: " + employee.name + ", " + employee.age + ", " + employee.city); 

//--------------------------------------

function employeeDetails(name, age, city) {
    console.log("Employee Details: " + name + ", " + age + ", " + city);
}
employeeDetails("Abhijit Banerjee",45,"Kolkata")

//--------------------------------------
function employeeDetails1() {
    let name = "Abhijit Banerjee";
    let age = 45;
    let city = "Kolkata";
    console.log("Employee Details: " + name + ", " + age + ", " + city);
}
employeeDetails1();