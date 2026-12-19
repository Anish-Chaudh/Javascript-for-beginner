class Car{
    constructor(brand) {
        console.log("creationg new object");
        this.brand = brand;
        this.mileage = this.mileage;
    }
    start() {
        console.log("start");
    }

    stop() {
        console.log("stop");
    }

    setBrand(brand) {
        this.brandName = brand;
    }


}
let fortuner = new Car("fortuner", 10);
console.log(fortuner);
// fortuner.setBrand("fortuner");
let lexus = new Car("lexus", 12);
console.log(lexus);
// lexus.setBrand("lexus");