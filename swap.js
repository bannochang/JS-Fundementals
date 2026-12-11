let a = 5;
let b = 10;
[a,b] = [b,a];
console.log("After swapping: a = " + a + ", b = " + b);

let str1 = "Abhijit";
let str2 = "Indira";
[str1, str2] = [str2, str1];
console.log("After swapping: str1 = " + str1 + ", str2 = " + str2);

const arr1 = ["Abhijit", "Indira"];
const arr2 = ["Aparna","Arpan"];
[[arr1[0],arr1[1],arr2[0],arr2[1]] = [arr2[1],arr2[0],arr1[1],arr1[0]]];
console.log("After swapping: arr1 = " + arr1 + ", arr2 = " + arr2);