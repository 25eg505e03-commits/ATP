//SIMPLE ASSIGNMENT 2
let courses = ["javascript", "react", "node", "mongodb", "express"];

    //1. filter() courses with name length > 5
let c1=courses.filter((cou)=>cou.length>5)
console.log(c1)
    // 2. map() to convert course names to uppercase
let c2=courses.map((coud)=>coud.toUpperCase(coud))
console.log(c2)

    // 3. reduce() to generate a single string:
    //           "JAVASCRIPT | REACT | NODE | MONGODB | EXPRESS"
let c3= courses.map(cou => cou.toUpperCase()).reduce((acc, cou) => acc + " | " + cou);
console.log(c3);
    // 4. find() the course "react"
let c4=courses.find((coud)=>coud==="react")
console.log(c4)
    // 5. findIndex() of "node"
let c5=courses.findIndex((coud)=>coud==="node")
console.log(c5)