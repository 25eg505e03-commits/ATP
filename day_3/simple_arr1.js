//SIMPLE ASSIGNMENT 1
let temp=[32,35,28,40,38,30,42]
let f1=temp.filter((element)=>element>35)
console.log(f1)
let f2=temp.reduce((acc,element)=>acc+element)
console.log(f2)
let f3=temp.find((element)=>element>40)
console.log(f3)
let f4=temp.findIndex((element)=>element===28)
console.log(f4)