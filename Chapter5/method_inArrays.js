let nums = [2,3,4,5,8];
nums.map((val) => {
    console.log(val);
});

//filer method
console.log("\n");
let arr = [ 3, 4, 4, 5, 0, 8, 7];
let evenArr = arr.filter((val) => {
    return val > 3; //value greate than 3
});

console.log(evenArr);

//Reduce function
console.log("\n");
let number = [0, 1, 2, 3, 4, 5, 6, 9, 8];
const output = number.reduce((prev, curr) => {
    return prev + curr;
});

console.log(output);