let arr = [1, 2, 3 ,4, 5];
arr.forEach(function printVal(val) {
    console.log(val);
});

console.log("\n");
let cities = ["pokhara","kathmandu","Nepalgunj"];
cities.forEach((val,idx,arr) => {
    console.log(val.toUpperCase(), idx, arr);
});