//find the sum of marks in[90,78,65,98]
function sum(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total;
}
let result = sum([90, 78, 65, 98]);
console.log(result);

