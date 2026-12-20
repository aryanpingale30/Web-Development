function greeting(){
    console.log("Hello");
}
function userName(){
    console.log("Aryan Pingale");
    console.log("Welcome to our Service");
}
for(let i=0;i<=5;i++){
    greeting();
}
userName();
//practice question
function rollDice(){
    let result=Math.floor(Math.random()*6)+1;
    console.log(result);
}
rollDice();
// Functions with arguments
function userInfo(name,age){
    console.log(`Hello ${name}`);
    if(age>=18){
        console.log("You are elligible for voting");
    }
    else{
        console.log("You are not elligible");
    }
}
let name=prompt("Enter your name:");
let age=prompt("Enter your age:");
userInfo(name,age);
//practice question
function averageNumber(a,b,c){
    return(a+b+c)/3;
}
console.log(averageNumber(2,3,6));
//practice question
// let n=prompt("Enter number:");
// function table(num){
//     for(let i=1;i<=10;i++){
//     console.log(num*i);
// }
// }
// table(n);
let n=prompt("Ente any number:");
function sum(n){
    let sum=0;
    for(let i=1;i<=n;i++){
        sum=sum+i;
    }
    console.log(sum);
}
sum(n);
let arr=["Hi","Aryan","Pingale"];
function concat(arr){
    let result;
    for(let i=0;i<=arr.length;i++){
        result+=arr[i];
    }
    return result;
}
console.log(concat(arr));
let s=function(a,b){
    return a+b;
}
s(2,3);