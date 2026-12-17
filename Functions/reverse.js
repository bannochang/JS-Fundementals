function reverseString(str) {

    let reverse = "";

    for (let i = str.length - 1; i >= 0; i--) {

        reverse = reverse + str[i];

    }

    return reverse;
}

let result = reverseString("Hello World");

console.log(`Reversed String: ${result}`);