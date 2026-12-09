let foodItems = ["apple","banana","patato","brinjal","egg","meat"];
foodItems.pop();
foodItems.push("sugercane")
console.log(foodItems);


console.log(foodItems.toString());

let marks = [45, 34, 87, 98, 98];
console.log(marks.toString());
let marvel = ["ironman","thor","captain_America","spiderman"];
console.log("\n");

let combine_array = foodItems.concat(marks,marvel);
console.log(combine_array);
console.log("\n");

marvel.unshift("antman");
console.log("\n");

let res = marvel.shift();
console.log("deleted", res);

console.log("\n");
console.log(marvel.slice(1,3));
console.log("\n");

let arr = [ 3, 4, 9, 7, 8, 7,3];
arr.splice(2, 2, 38, 7);
console.log(arr);