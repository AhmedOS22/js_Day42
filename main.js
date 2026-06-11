/*
  Encapsulation
  - Class Fields Are Public By Default
  - Guards The Data Against Illegal Access.
  - Helps To Achieve The Target Without Revealing Its Complex Details.
  - Will Reduce Human Errors.
  - Make The App More Flexible And Manageable.
  - Simplifies The App.
*/

// class User {
//     // private property
//     #e;
//   constructor(id, username, eSalary) {
//     this.i = id;
//     this.u = username;
//     this.#e = eSalary;
//   }
//   getSalary (){
//     return parseInt(this.#e);
//   }
// }

// let userOne = new User(5,"osama",5000);
// console.log(userOne.getSalary() * 0.3)

// class employee extends User {
//      constructor(id, username, eSalary) {
//       super(id, username, eSalary);
//   }
// }

// let employeeOne = new employee(12,"osos",2500);

// console.log(employeeOne.getSalary() * 0.3)


/*
  Prototype
  - Introduction
  - Prototypes are the mechanism by which JavaScript objects
    inherit features from one another.
*/

// class User {
//   constructor(id, username) {
//     this.i = id;
//     this.u = username;
//   }
//   sayHello() {
//     return `Hello ${this.u}`;
//   }
// }

// let userOne = new User(100, "Elzero");
// console.log(userOne.u);

// console.log(User.prototype);

// let str = "ahmed";

// console.log(String.prototype)

/*
  Prototype
  - Add To Prototype Chain
  - Extend Built In Constructors Features
*/

// class User {
//   constructor(id, username) {
//     this.i = id;
//     this.u = username;
//   }
//   sayHello() {
//     return `Hello ${this.u}`;
//   }
// }

// let userOne = new User(100, "ahmed");
// console.log(userOne.u);
// console.log(User.prototype);
// console.log(userOne);

// User.prototype.sayWelcome = function (){
//     return `Welcome ${this.u}`;
// }
// console.log(userOne.sayWelcome());

// Object.prototype.love = "ahmed osama";

// console.log(Object.prototype.love);

// String.prototype.addDot = function (){
//     return `.${this}.`
// }

// let strOne = "ahmed";

// console.log(strOne.addDot())

/*
  Object Meta Data And Descriptor
  - writable
  - enumerable
  - configurable [Cannot Delete Or Reconfigure]
*/

// const myObject = {
//   a: 1,
//   b: 2,
// };

// Object.defineProperty(myObject,"c" , {
//     writable : true,
//     enumerable : true,
//     configurable : false,
//     value : 3,
// });

// Object.defineProperty(myObject,"c" , {
//     writable : true,
//     enumerable : false,
//     configurable : false,
//     value : 5,
// });


// for (let pro in myObject){
//     console.log(myObject[pro])
// }

// console.log(delete myObject.c)


// console.log(myObject)

