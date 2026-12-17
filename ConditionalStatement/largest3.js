
function largest3(){
    let num1 = 12
    let num2 = 15
    let num3 = 9

    if(num1-num2 >0 && num1-num3 >0)
        console.log (`The number ${num1} is greater`)
    
    else if(num2-num1 >0 && num2-num3 >0)
        console.log (`The number ${num2} is greater`)

    else
        console.log (`The number ${num3} is greater`)
}
largest3()

function largest3rd(num1,num2,num3){
    
    if(num1-num2 >0 && num1-num3 >0)
        console.log (`The number ${num1} is greater`)
    
    else if(num2-num1 >0 && num2-num3 >0)
        console.log (`The number ${num2} is greater`)

    else
        console.log (`The number ${num3} is greater`)
}
largest3rd(34,89,156)