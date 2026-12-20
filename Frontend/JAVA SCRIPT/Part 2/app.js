// console.log("Hello World!");
// let a=10;
// let b=5;
// let total=`The Total Price is:${a+b} rupees.`
// console.log(total)
// console.log(`The Total Price is:${a+b} rupees`)
// Arithmetic Operators
// let a=2;
// let b=3;
// console.log(a+b);
// console.log(a-b);
// console.log(a*b);
// console.log(a/b);
// console.log(a%b);
// console.log(a**b);
// Comparison Operators
// let age=18;
// console.log(age>=18);
// let age=18;
// if(age>=18){
//     console.log(`Your age is ${age} .So, You are valid for voting.`)
// }
// let marks=45;
// if(marks>=33){
//     console.log("Pass")
//     if(marks>=80){
//         console.log("O");
//     }else{
//         console.log("A");
//     }
// }else{
//     console.log("Better luck next time.")
// }
let str="aryan";
if(str[0]=='a'&& str.length>3){
    console.log("Good String.")
}
else{
    console.log("Not a Good String.")
}
let day=3;
switch(day){
    case 1:console.log("Monday");
            break;
    case 2:console.log("Tuesday")
            break;
    case 3:console.log("Wednesday")
            break;
    case 4:console.log("Thursday")
            break;
    case 5:console.log("Friday")
            break;
    case 6:console.log("Saturday")
            break;
    case 7:console.log("Sunday")
            break;
    default:console.log("Invalid Input")            

}
// alert("Something went wrong!");
// console.error("This is unexpected error.")
// console.warn("This is the warning message.")
let firstName=prompt("Enter Your First Name:"); 
let lastName=prompt("Enter Your Last Name:");
alert(`Welcome ${firstName} ${lastName} !`);