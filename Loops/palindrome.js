
let reverse = 0
let remainder = 0

function palindrome(num){

    while (num>0){

        remainder = num % 10
        reverse = reverse * 10 + remainder
        num = Math.floor(num/10)

    }
    console.log(reverse)
    if (reverse === num)
        console.log("palindrome")
    else
        console.log("Not a Plaindrome")

}
palindrome(78966)