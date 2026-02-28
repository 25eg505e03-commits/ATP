//SIMPLE ASSIGNMENT 3
const marks = [78, 92, 35, 88, 40, 67];

    // 1. filter() marks ≥ 40 (pass marks)
    let mark=marks.filter((mar)=>mar>=40)
    console.log(mark)
    // 2. map() to add 5 grace marks to each student
    let mark1=marks.map((mar1)=>mar1+5)
    console.log(mark1)
    // 3. reduce() to find highest mark
    let mark2=marks.reduce((acc,ele)=>acc>ele?acc:ele)
    console.log(mark2)
    // 4. find() first mark below 40
    let mark3=marks.filter((mar)=>mar<40)
    console.log(mark3)
    // 5. findIndex() of mark 92
    let mark4=marks.findIndex((mar2)=>mar2===92)
    console.log(mark4)