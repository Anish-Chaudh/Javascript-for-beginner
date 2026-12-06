let age =  16;

if (age >= 18) {
    console.log("you can vote");
} 

if (age < 18) {
    console.log("you Cannot vote");
}

//color
let mode = "dark";
let color;

if(mode === "dark"
) {
    color = "black";
}

if(mode === "light") {
    color = "white";
}
console.log(color);

//if and else
//find number is odd or even
let num = 10;
if (num%2 == 0) {
    console.log("even number"
    )
}else {
    console.log("odd number")
}
 
//if, else if , else
let background = "pink";
let display;

if (background === "dark") {
    display = "black";
} else if (background === "blue") {
    display = "blue"
} else if (background === "pink"){
    display = "pink";
} else {
    display = "white";
}

console.log(display);
