
function largestNumbers(){

    let largest = 0;
    let secondLargest = 0;

    for(let i = 1; i <= 100; i++){

        if(i % 9 == 0){

            secondLargest = largest;

            largest = i;

        }

    }

    console.log("Largest number divisible by 9: " + largest);
    console.log("Second largest number divisible by 9: " + secondLargest);

}

largestNumbers();
