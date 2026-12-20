let num=20;
if(num%10===0){
    console.log("Good");
}else{
    console.log("Bad");
}
let name=prompt("Enter your name:"); 
let age=prompt("Enter your age:"); 
alert(`${name} is ${age} years old.`);

let quarter=3;
switch(quarter){
    case 1:
        console.log("January,February,March");
        break;
    case 2:
        console.log("April,May,June");
        break;    
    case 3:
        console.log("July,August,September");
        break;    
    case 4:
        console.log("October,November,December");
        break; 
    default:
        console.log("Invalid Number.");    

}
let str="Aryan Pingale";
if(((str[0]=='A')||(str[0]=='a')) && (str.length>5)){
    console.log("Golden");
}else{
    console.log("Not a Golden");
}

let a=1;
let b=3;
let c=5;
if(a>b&&a>>c){
    console.log(`${a} is large.`);
}else if(b>a&&b>c){
    console.log(`${b} is large.`);
}else{
    console.log(`${c} is large.`);
}

let num1=32;
let num2=47852;
if((num1%10)==(num2%10)){
    console.log("Last digit is same.");
}else{
    console.log("Last digit is not same.");
}
    