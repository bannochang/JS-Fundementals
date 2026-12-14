
function fact(num) {

    let factorial =1 

    for(let i = num; i>0; i--){

        factorial = factorial * i 
    }
    console.log("Factorail of " + num + "is :" +  factorial)


}
fact(7)