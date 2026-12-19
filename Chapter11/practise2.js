let Data = "secret information";

class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    viewData() {
        console.log("data =", Data);
    }
}

class Admin extends User {
    constructor(name, email) {
        super(name, email);
    }
    editData(newData) {
        Data = newData;
        console.log("data updated to:", Data);
    }
}

let student1 = new User("anish", "ansihbakh@gmail.com");
let student2 = new User("Roshan", "roshan@gmail.com");
let admin1 = new Admin("Admin", "admin@gmail.com");

student1.viewData();           // data = secret information
admin1.editData("new info");   // data updated to: new info
student2.viewData();           // data = new info