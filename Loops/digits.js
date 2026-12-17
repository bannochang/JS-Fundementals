
let countdigit = 0
let sumdigit =0
 
function digit(num) {

    while(num>0){

        let remainder = num % 10
        sumdigit = sumdigit + remainder
        num = Math.floor(num/10)

        countdigit++

    }
    console.log(sumdigit)
    console.log(countdigit)

}
digit(78999)