let companies1 = ["Bloomberg","Microsoft","Uber","google","IBM","Netflix"];
companies1.shift();
console.log(companies1);
console.log("\n");

let companies2 = ["Bloomberg","Microsoft","Uber","google","IBM","Netflix"];
companies2.splice(2,1,"Ola");
console.log(companies2);
console.log("\n");

let companies3 = ["Bloomberg","Microsoft","Uber","google","IBM","Netflix"];
companies3.push("Amazon");
console.log(companies3);