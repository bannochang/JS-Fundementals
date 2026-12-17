function greet(str1, str2) {
    return console.log(str1 + " " + str2);
}

greet("Hello", "Stad");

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