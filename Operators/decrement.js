//Write a JavaScript program that declares a variable, assigns a numeric value to it, and increments it by 1 using the ++ operator. Print the result to the console.

function desc(){

    let num = 20;

    for (let i =num;i>0;i--)
    {
        
        console.log(i)
        let result = i*num;
        console.log(`${result}`)
    }
}
desc()

function resultsum() {

    let num = 20;
    let sum = 0;

    for (let i = num;i>0;i--)
    {
        let result = i*num;
        sum = sum + result;

    }
    console.log(`Total Sum : ${sum}`)
}
resultsum()

