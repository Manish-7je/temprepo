// SECTION 1: Objects and OOPS Thinking (Foundation)
// 	1.	Create a user object that stores name and email and has a login method which prints “User logged in”.
let userObj={
    name:"shub",
    email:"shub@example.com",
    print:function(){
        return"user logged in"
    }
}
// 	2.	Imagine you now have 5 users.
// First, think how you would manage them without using a class.
// Then convert the same logic using a class and observe how the code becomes cleaner. Write code for both approaches.
const users = new Map();

users.set("user1", {
  name: "Alice",
  online: true
});

users.set("user2", {
  name: "Bob",
  online: false
});

// console.log(users.get("user1"));
//
const userss = {
  user1: {
    name: "Alice",
    age: 21
  },

  user2: {
    name: "Bob",
    age: 25
  },

  user3: {
    name: "Charlie",
    age: 30
  }
};

// console.log(users.user1);
// console.log(users["user2"]);
class usersss{
    constructor(name,email,age,gender){
        this.name=name;
        this.email=email;
        this.age=age;
        this.gender=gender;
    }
    print(){
       console.log( {name:this.name,
        email:this.email,
        age:this.age,
        gender:this.gender});
    }
}
let userA=new usersss("shub","email@example.com",21,"male");
let userB=new usersss("bipasha","email@example.com",21,"female");
let userC=new usersss("snax","email@example.com",21,"NOT-KNOWN");
let userD=new usersss("knox","email@example.com",21,"male");
let userE=new usersss("rexy","rexy@example.com",21,"male");

// 	3.	Create a product object that stores name and price and has a method which returns the final price after discount.
// class Products{
//   constructor(name,price){
//     this.name=name;
//     this.price=price;
//     this.discount_per=null;
//     this.finalPrice=price;

//   }
//   discount(discount){
//     this.discount_per=discount;
//     let discountAmount = (this.price*discount) / 100;
//     this.finalPrice = this.price - discountAmount;
//     return this;
//   }
// }
// let productA=new Products("shub",9000);
let products = {
  product1: {
    name: "laptop",
    price: 9000,
    discount_per: null,
    finalPrice: 9000,
    discount: function(val) {
      let finalamt = this.price - (this.price * val / 100);
      this.finalPrice=finalamt;
      this.discount_per=val;
    }
  },

  product2: {
    name: "radio",
    price: 10000,
    discount: function(val) {
      let finalamt = this.price - (this.price * val / 100);
      this.finalPrice=finalamt;
    }
  }
};


// let text = "Loading";
// let dots = "";

// setInterval(() => {

//     if (dots === "...") {
//         dots = "";
//     } else {
//         dots += ".";
//     }

//     console.log(text + dots);

// }, 500);




// The goal of this section is to understand why keeping data and behavior together makes code easier to manage.

// ⸻

// SECTION 2: Classes and Objects
// 	4.	Create a Car class with the following:
// brand
// speed
   class car{
    constructor(brand,speed){
      this.brand=brand;
      this.speed=speed;
    }
    drive(){
      return {brand:this.brand,speed:this.speed,name:this.name="shub"}
    }

   }
   
// a drive method that prints the car brand and speed
// a drive method that prints the car brand and speed
// 	5.	Create two different car objects from the same class and verify that their data is different.
let car1=new car("honda","200kmph");
let car2=new car("BMW","250kmph");
// 	6.	Answer this in your own words:
// If classes did not exist, how would you write this logic and what problems might occur when the project becomes large?


// ⸻

// SECTION 3: Constructor and this keyword
// 	7.	Create a Student class whose constructor accepts name and roll number.
// Add a method introduce that prints both values.
class Student{
  constructor(name,roll){
    this.name=name;
    this.roll=this.roll;

  }
  introduce(){
    return{name:this.name,roll_no:this.roll}
  }
}
let Student1=new Student();
console.log()
// 	8.	Inside the constructor, set values using this.
// Then try removing this and notice what error occurs and why.
class tRy{
  constructor(name,age){
    name=name;
    this.age=age;
  }
}
let try1=new tRy("shub",12)
// 	9.	Create an object with two methods:
// One method using a normal function
// One method using an arrow function
let objmethod={
 printThisFnc:function(){
  return this;
 },
  printThisarrowFnc:()=>{
  return this;
 }
}

// Inside both, print this and observe the difference.

// The goal is to clearly understand how this works and when it changes.

// ⸻

// SECTION 4: Constructor Functions and Prototypes
// 	10.	Create a User constructor function (do not use class syntax).
// before es6 (classed was introduced) there was a concept called constructor function 
// when we have contructor function what is the need of class class is more effective
function userFnc(name){
  this.name=name;
 this.login=function(){
  return"loggined";
 }
}

let fun=new userFnc();
let fun1=new userFnc(); 
// 	11.	Add a login method in two ways:
// First, inside the constructor
// Then, move the method to the prototype
userFnc.prototype.logout=function(){
  return "logout"
}
// 	12.	Create two User objects and compare their login methods using equality.
// Explain why the result is true or false.
 //fun.login==fun1.login  false
 //fun.logout==fun1.logout  true because of prototype
// The purpose here is to understand how prototypes help share behavior efficiently.

// ⸻

// SECTION 5: call, apply, bind
// 	13.	Create a function that prints this.name.
    function printThis(...args){
     console.log( this.name,...args)
     console.log();
    }
    let callobj={
      name:"shub"
    }
  printThis.call(callobj);
   printThis.apply(callobj, [1,2,3,4,5]);
   let newBindfun=printThis.bind(callobj,1,2,3,4);
// 	14.	Create an object that contains a name property.
// Use call to run the function using the object
// Use apply to run the function using the object
// Use bind to create a new function and then call it
let newobj={
  name:"subhodip",
  age:12,
  gender:"male"
}

function objcallprint(...arg){
console.log(this.name,this.age,...arg);
}
objcallprint.call(newobj);
objcallprint.apply(newobj,[{id:1,role:"cloud"},{id:2,role:"dcx"}]);
let newbindobjfun=objcallprint.bind(newobj,1,2,3,4,4,5);

// 	15.	Borrow a method from one object and run it for another object using call.
let newobj1={
  name:"shub",
  say:function(sec){
    console.log(`heool ${this.name} in am form `+sec);
  }

};
let newobj2={
  name:"shub2"
};
newobj1.say.call(newobj2,"cse6");
// Create two objects and borrow a method using call() to print another object's data.
let exampleNewobj1={
  name:"shub",
  say:function(){
    console.log(`i am ${this.name} `)
  }
}
let exampleNewobj2={
  name:"bipasha"
}
exampleNewobj1.say.call(exampleNewobj2);

// Use apply() to pass an array of numbers to a function that finds the maximum number.
let newMaxnumber
// Create a function introduce() and use bind() to permanently bind it to another object.
// Borrow a method from one student object and use it for a teacher object using call().
// Create a calculator object and use apply() to add numbers from an array.
// Use bind() to create a new function that always prints a fixed user's name.
// Create two car objects and borrow a start() method using call().
// Use call() to invoke a function with different employee objects.
// Create a function that prints full details (name, age, city) and invoke it using apply().
// Create a method in one object and execute it for three different objects using call().
// Use bind() inside setTimeout() to preserve this.
// Create a game player object and borrow its method for another player using call().
// Use apply() to multiply numbers stored inside an array.
// Create a reusable greeting function and attach different users using bind().
// Compare call(), apply(), and bind() with one example each.
// Create an object method and use call() to change the this reference dynamically.
// Use apply() with Math.max() and Math.min().
// Create a banking object and borrow its checkBalance() method for another account.
// Use bind() to delay execution of a function while keeping correct this.
// Create a method in one mobile object and use it for another mobile object using call().

// The goal is to understand how this can be manually controlled.


///////////////////
// SECTION 1: OOPS Thinking with Objects
// 	1.	Create an object called laptop that contains brand, price, and a start method that prints “Laptop started”.
// 	2.	Add one more method to the same object that increases the price by 10 percent.
// 	3.	Now imagine you need 10 laptops with same structure but different data.
// Write down (in words or code) what problems you will face if you keep using plain objects.

// ⸻

// SECTION 2: Classes and Objects (Reinforcement)
// 	4.	Create a class named Employee that stores:
// name
// salary

// Add a method showDetails that prints name and salary.
// 	5.	Create three employee objects from the same class and verify that modifying one employee does not affect the others.
// 	6.	Explain in your own words:
// Why is class considered a better option than writing similar objects again and again?

// ⸻

// SECTION 3: Constructor and Initialization
// 	7.	Create a class named BankAccount.
// Its constructor should accept accountHolderName and balance.
// 	8.	Inside the constructor, store both values using this.
// 	9.	Add a method deposit(amount) that increases the balance.
// 	10.	Create two bank accounts and deposit money into only one.
// Observe and explain why the second account is not affected.

// ⸻

// SECTION 4: Understanding this (Very Important)
// 	11.	Create an object named profile with a property username and a method printName that logs this.username.
// 	12.	Call the method normally and observe the output.
// 	13.	Store the method in a separate variable and call it.
// Observe what happens to this and explain why.
// 	14.	Modify the code so that this works correctly again.

// ⸻

// SECTION 5: Constructor Function and Prototype
// 	15.	Create a constructor function called Vehicle that accepts type and wheels.
// 	16.	Add a method describe inside the constructor and observe memory behavior when multiple objects are created.
// 	17.	Move the same method to Vehicle.prototype and repeat the test.
// 	18.	Explain why the prototype approach is preferred.

// ⸻

// SECTION 6: call Method Practice
// 	19.	Create a function showBrand that prints this.brand.
// 	20.	Create two different objects with brand values.
// 	21.	Use call to execute showBrand for both objects.
// 	22.	Explain what problem call is solving here.

// ⸻

// SECTION 7: apply Method Practice
// 	23.	Create a function introduce that accepts two arguments: city and role, and prints name, city, and role using this.name.
// 	24.	Create an object with a name property.
// 	25.	Use apply to call introduce using the object and an array of arguments.
// 	26.	Explain in simple words how apply differs from call.

// ⸻

// SECTION 8: bind Method Practice
// 	27.	Create a function greet that prints “Hello” followed by this.name.
// 	28.	Bind this function to an object and store the returned function in a variable.
// 	29.	Call the bound function later and observe the output.
// 	30.	Explain why bind is useful when functions are executed later or inside callbacks.