// class Parent {
//     hello() {
//         console.log("hello");
//     }
// }
 
// class Child extends Parent {

// }

// let obj = new Child();
class Person {
    constructor() {
        this.species = "homo Sapiens";
    }
    eat() {
        console.log("eat");
    }
    sleep() {
        console.log("sleep");
    }
}
class Enginner extends Person {
    work() {
        console.log("solve problems, build somethings");
    }
}

let AnishObj = new Enginner();