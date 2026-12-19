class Person {
    constructor() {
        console.log("enter parent constructor");
        this.species = "homo Sapiens";
    }
    eat() {
        console.log("eat");
    }
}
class Enginner extends Person {
    constructor(branch) {
        super();
        console.log("enter child constructor");
        this.branch = branch;
    }

    work() {
        console.log("solve problems, build somethings");
    }
}

let engObj = new Enginner("chemical engg");