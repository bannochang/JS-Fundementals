
function grade(num){

    if (num < 35) {
        console.log("Fail");
    }
    else if (num >= 75) {
        console.log("Distinction");
    }
    else if (num >= 60) {
        console.log("First Class");
    }
    else if (num >= 35) {
        console.log("Pass");
    }
}

grade(75);
