// TODO: Create a global variable called globalCount
let globalCount = 0;

// TODO: Create a function that demonstrates local scope
function demonstrateLocalScope() {
  // localCount only exists inside this function
  let localCount = 10;
  console.log("Inside demonstrateLocalScope:");
  console.log("  localCount =", localCount);   // 10
  console.log("  globalCount =", globalCount); // can access global
}

// TODO: Create a function that tries to modify both variables
function modifyBoth() {
  // Creates a NEW local variable that shadows any outer localCount
  let localCount = 99;
  // Modifies the global variable
  globalCount = 500;

  console.log("Inside modifyBoth:");
  console.log("  localCount =", localCount);   // 99
  console.log("  globalCount =", globalCount); // 500
}

// TODO: Create a Student constructor function
function Student(name, grade) {
  this.name = name;
  this.grade = grade;
  this.introduce = function () {
    return `Hi, I'm ${this.name} and I'm in grade ${this.grade}.`;
  };
}

// TODO: Create several student instances
const student1 = new Student("Alice", 10);
const student2 = new Student("Bob", 11);
const student3 = new Student("Charlie", 9);

// TODO: Create an object literal with nested properties
const classroom = {
  roomNumber: 101,
  teacher: "Ms. Davis",
  students: [student1, student2, student3],
  location: {
    building: "A",
    floor: 1,
  },
  getStudentCount: function () {
    return this.students.length;
  },
};
