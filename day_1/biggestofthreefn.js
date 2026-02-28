//find the big number in given three numbers
function biggestOfThree(a,b,c){
    if(a>b && a>c){
        console.log("a is greatest")
    }
    else if(b>a && b>c){
        console.log("b is greatest")
    }
    else{
        console.log("c is greatest")
        
    }
}
let result=biggestOfThree(10,40,83)
console.log(result)