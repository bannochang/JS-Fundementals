//Write a JavaScript program that declares a variable, assigns a numeric value to it, and increments it by 1 using the ++ operator. Print the result to the console.

function asc(){

    let num = 20;

    for (let i =0;i<num;i++)
    {
        
        console.log(i)
        let result = i*num;
        console.log(`${result}`)
    }
}
asc()

function resultssum(){

    let num = 20;
    let sum = 0;

    for (let i =0;i<num;i++)
    {
        
        console.log(i)
        let result = i*num;
        console.log(`${result}`)
        sum = sum + result;
        
    }
    console.log(`Total Sum:" ${sum}`)
}
resultssum()