//Write a JavaScript program that declares a variable using let, stores your full name as a string value in it, and prints it to the console using console.log().

let str1 = "Abhijit";
let str2 = "Banerjee";

let str3 = str1 + str2;
console.log(str3);
//-------------------------------------
let str4 = "Aparna"
let str5 = "Banerjee";

let str6 = (str4 +" " +str5);
console.log("Name: " + str6);
//-------------------------------------
function name(str1, str2) {
    return console.log(str1 + " " + str2);
}

name("Arpan", "Banerjee");

//-------------------------------------
function name1()
{
    let str1 = "Aloke Nath Banerjee";
    let str2 = "Snigdha Banerjee";
    let str3 = "Indira Banerjee";
    let Str4 = "Aparna Banerjee";
    let str5 = "Arpan Banerjee";
    let str6 = "Abhijit Banerjee";
    let Family = ("Family Members: " + str1 + ", " + str2 + ", " + str3 + ", " + Str4 + ", " + str5 + ", " + str6);
    return console.log(Family);
}
name1();

//-------------------------------------

function name2()
{
    let str1 = "Aloke Nath Banerjee";
    let str2 = "Snigdha Banerjee";
    let str3 = "Indira Banerjee";
    let Str4 = "Aparna Banerjee";
    let str5 = "Arpan Banerjee";
    let str6 = "Abhijit Banerjee";
    let Family = (`Family Members: ${str1}, ${str2}, ${str3}, ${Str4}, ${str5}, ${str6}`);
    return console.log(Family);
}
name2();