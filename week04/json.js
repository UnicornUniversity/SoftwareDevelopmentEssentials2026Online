// JSON = JS object notation
const student1 = {
    "name" : "John",
    "surname" : "Smith",
    "age" : 27,
    "address" : {
        "city" : "Prague",
        "street" : "Kolbenova"
    },
    "89blabla" : 42
}

const student2 = {
    "name" : "Mary",
    "surname" : "Joe",
    "age" : 52
}

const students = [student1, student2];
console.log(students.filter((st) => st["age"] > 10));

console.log(student1["name"]);
//console.log(student1["namesadasdasd"]);
console.log(student1.surname);
console.log(student1["89blabla"]);
console.log(student1["address"]["street"]);

student1.gender = "M";
console.log(student1.gender);

class Student {
    constructor(name, surname) {
        this.name = name;
        this.surname = surname;
        this.address = {"city" : ""}
    }

    getFullName() {
        return this.name + " " + this.surname;
    }

}

const john = new Student("John", "Smith");
console.log(john.getFullName());








