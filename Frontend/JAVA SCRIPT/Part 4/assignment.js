let arr=[1,2,3,4,5,6,2,3];
let num=2;
for(i=0;i<arr.length;i++){
    if(arr[i]==num){
        arr.splice(i,1);
    }
}
console.log(arr);
let number=287152;
let count=0;

while(number!=0){
    // let fig=number%10;
    count++;
    number=Math.floor(number/10);
}
console.log(count);
let num2=prompt("Enter the number to find factorial:");
let fact=1;
for(let i=num2;i>0;i--){
    fact=fact*i;
}
console.log(`Factorial of ${num2} is ${fact}`);
let numArray=[32,45,83,9,120];
let largeNumber=0;
for(i=0;i<numArray.length;i++){
    if(largeNumber<numArray[i]){
        largeNumber=numArray[i];
    }
}
console.log(largeNumber);
