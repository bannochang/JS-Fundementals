
function sqr(num) {

    let sum = 0

    for (let i =1;i<=num;i++){

        let square = i*i
        sum = sum + square
    }
    console.log(`The Sum of Squares from 1 to 10 is ${sum}`)
}
sqr(10)