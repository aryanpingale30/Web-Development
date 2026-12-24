// let arr=[1,2,3];
// arr.sayHello=()=>{ // this arr.sayHello creates a object inside an array
//     console.log("hello arr");
// }


//factory functions(this is not use as much in coding just to know about this)

// function personMaker(name ,age){
//     const person={
//         name:name,
//         age:age,
//         talk(){
//             console.log(`Hi,My name is ${this.name}`);
//         }
//     };
//     return person;
// }
// let p1=personMaker("aryan",19);
// let p2=personMaker("sujit",20);

//New operators

//Constructors -dosen't return anything and start with capital
// function Person(name ,age){
//     this.name=name;
//     this.age=age;
// }

// Person.prototype.talk=function(){
//     console.log(`My name is ${this.name}`);
// }

// let p1=new Person("Aryan",19);
// let p2=new Person("Omkar",20);

//Calsses

// class Person{
//     constructor(name,age){
//         this.name=name;
//         this.age=age;
//     }
//     talk(){
//         console.log(`My name is ${this.name}`);
//     }
// }


//Inheritance

class Box {
    constructor(name, l, b) {
        this.name = name;
        this.l = l;
        this.b = b;
    }

    area() {
        let area = this.l * this.b;
        console.log(`Box area is ${area}`);
    }
}

class Square extends Box {
    constructor(a) {
        super("square", a, a);
    }

    area() {
        let area = this.l * this.b;
        console.log(`Square area is ${area}`);
    }
}

let sq1 = new Square(4);
sq1.area();