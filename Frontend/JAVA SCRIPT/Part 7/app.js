const student={
    name:"Aryan",
    age:18,
    math:90,
    phy:91,
    chem:80,
    getAvg(){
        let avg=(this.math+this.phy+this.chem)/3;
        console.log(avg);
    }
}
//try and catch
console.log("Hello");
console.log("Hello");
try{
    console.log(a);
}catch(e){
    console.log("Errorrrrrrr......a is not defined");
    console.log(e);

}

console.log("Hello");
console.log("Hello");
console.log("Hello");

//Arrow function
const sum=(a,b)=>{
    console.log(a+b);
};
const cube=(n)=>{ // it can be written without () like "const cube=n=>" like that in case of single argument
    console.log(n**3);
};
//in case of no argument
const hello=()=>{
    console.log("Hello world!");
};
//Arrow function(Implicit return)
const mul=(a,b)=>(a*b);
//setTimeout funciton
console.log("Hi there!");
setTimeout(()=>{
    console.log("Coding world");
},4000);
console.log("Welcome to");
//setInterval function
console.log("hiiii");
let id=setInterval(()=>{
    console.log("Coding world!");
},2000);
console.log("welcome");
//to stop this setInterval use Id with clearInterval
let id2=setInterval(()=>{
    console.log("Coding world!");
},2000);
console.log("welcome");
console.log(id);
clearInterval(id);
//this with Arrow function
const stud={
    name:"aryan",
    marks:99,
    prop:this,//global scope
    getname:function(){
        console.log(this);// calling function's scope
    },
    getmarks:()=>{
        console.log(this);//parent's scope
    }
};