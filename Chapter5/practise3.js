// let marks = [34, 45, 87, 8, 23, 23, 89, 90, 98, 48, 92, 99, 45];
// let A_Score = marks.filter((val) => {
//     return val > 90;
// });
// console.log(A_Score);

console.log("\n");
let num = prompt("enter the value of num");
let arr = [];
for (let i=1; i<=num; i++) {
    arr[i-1] = i;  
}
console.log(arr);
let sum = arr.reduce((res, curr ) => {
    return res + curr;
});
console.log("Sum =", sum);

let factorial = arr.reduce((res, curr ) => {
    return res * curr;
});
console.log("factorial = ",factorial);
