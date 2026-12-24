function sum(a,b) {
    console.log(a+b);
}

function calculator(a, b, sumCallBack) {
    sumCallBack(a,b);
}

calculator(1, 3, sum);


// callback hell
let age = 29;
if(age>=28) {
    if(age >= 80) {
        console.log("senior");
    }else {
        console.log("middle");
    }
}else {
    console.log("child");
}