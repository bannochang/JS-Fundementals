
let isPrime = true

function prime(num){

    if (num<2){
        isPrime = false
        console.log("The number is not a prime number")
    }
    else{
        for (let i=2;i<num;i++){

            if(num % i == 0)
            {
                isPrime = false
                break;
            }
            else{
                isPrime = true
            }
        }
    }
    if(isPrime)
        console.log("Prime Number")
    else
        console.log("Not a Prime Number")
}
prime(96)