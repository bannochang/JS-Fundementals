
function arm(num){

    let countdigit = 0
    let armnum = num
    let sum = 0 
    let remainder = 0
    let finalarm = num

    while(num>0){
        
        num = Math.floor(num /10)
        
        countdigit++
    }
    console.log(countdigit)

    while (armnum >0){

        remainder = armnum % 10
        sum = sum + Math.pow(remainder ,countdigit)
        armnum = Math.floor(armnum/10)

    }
    console.log(sum)

    if (sum == finalarm)
    {
        console.log(`The number ${finalarm} is an Armstrong Number `)        
    }
    else{

                console.log(`The number ${finalarm} is not an Armstrong Number `)        

    }
}
arm(153)