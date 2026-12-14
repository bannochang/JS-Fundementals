
let digit1 = 0;
let digit2 = 1;

function fib(num) {
    for (let i = 0; i <= num; i++) {
        console.log(digit1);

        let next = digit1 + digit2;
        [digit1, digit2] = [digit2, next];
    }
}

fib(10);