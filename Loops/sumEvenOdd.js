
function SEO(){

    let evenSum = 0
    let oddSum = 0

    for(let i =0 ; i<=50; i++)
    {
        if(i%2==0)
        {
            evenSum = evenSum+i            
        }
        else{
            oddSum = oddSum+i            
        }

    }
    console.log("Sum of Even Numbers are :" + evenSum)
    console.log("Sum of Odd Numbers are : " + oddSum)
}
SEO()