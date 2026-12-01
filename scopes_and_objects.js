// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
    let localCount = 10;
    console.log("Inside demonstrateLocalScope, localCount:", localCount);
    console.log("Inside demonstrateLocalScope, globalCount:", globalCount);
}

// TODO: Create a function that tries to modify both variables
function modifyBothVariables() {
    globalCount = globalCount + 5;
    let localCount = 20;
    localCount = localCount + 5;
    console.log("Inside modifyBothVariables, localCount:", localCount);
    console.log("Inside modifyBothVariables, globalCount:", globalCount);
}

// TODO: Create a Student constructor function
function Student(name, age, place) {
    this.name = name;
    this.age = age;
    this.place = place;
    this.introduce = function (student) {
        return "Hi, my name is " + this.name + ", I am " + this.age + " years old and in " + this.place + ".";
    };
}

// TODO: Create several student instances
let student1 = new Student("Zara", 19, "college");
let student2 = new Student("Layla", 19, "college");
let student3 = new Student("Adam", 21, "college");

// TODO: Create an object literal with nested properties
let school = {
    name: "life choices academy",
    location: "Cape Town",
    principal: {
        firstName: "Matthew",
        lastName: "Brown",
        age: 38
    },
    students: [student1, student2, student3],
    address: {
        street: "314 Imam Haron road",
        city: "Cape Town",
        postalCode: "7780"
    }
};

// Demonstrate code and console output
console.log("Initial globalCount:", globalCount);
demonstrateLocalScope();
modifyBothVariables();
console.log("Final globalCount:", globalCount);

console.log("Student 1:", student1.introduce());
console.log("Student 2:", student2.introduce());
console.log("Student 3:", student3.introduce());

console.log("School object:", school);
console.log("School principal:", school.principal.firstName, school.principal.lastName);
console.log("School address:", school.address.street, school.address.city, school.address.postalCode);