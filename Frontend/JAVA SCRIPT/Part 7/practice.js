//arrow function that returns square of number n
let square=(n)=>(n*n);
console.log(square(2));
//setInterval functions which prints"Hello world" 5 times with 2s interval
let id=setInterval(()=>{
    console.log("Hello World")
},2000);
setTimeout(()=>{
    clearInterval(id);
    console.log("Clear interval ran");
},10000);
// Qs1. Write an arrow function named arrayAverage that accepts an array of numbers and returns the average of those numbers.
const arr=[2,3,1,9,4];
let sum=0,avg;
let arrayAverage=(arr)=>{

    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    avg=sum/arr.length;
    return avg;
};
console.log(arrayAverage(arr));

// Qs2. Write an arrow function named isEven() that takes a single number as argument and returns if it is even or not.
let isEven=(n)=>{
    if(n%2==0){
        return "Even";
    }
    else{
        return "Odd";
    }
};
console.log(isEven(55));
