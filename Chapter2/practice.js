// alert("harmful content") //onetime popup
// let name = prompt("hello");
// console.log(name);

//first practice question
// let num = prompt("enter the number");
// if (num%5 == 0){
//     result = "the number is multiple of 5";
// }
// else {
//     result = "the number is not multiple of 5";
// }
// console.log(result);


//second practice question
let number = prompt("Enter the number");
if (number>=80 && number<100) {
    console.log(number,"student got A grade");
}
else if (number>=70 && number< 80) {
    console.log(number,"student got B grade");
}
else if (number>=60 && number < 70) {
    console.log(number,"studnet got C grade");
}
else if (number>=50 && number < 60) {
    console.log(number,"studnet got D grade");
}
else if(number>=0 && number < 50) {
    console.log(number,"student got F grade");
}
else {
    console.log("enter valid score");
}