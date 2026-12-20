//Qs1. Square and sum the array elements using the arrow function and then find the average of the array
let nums = [1, 2, 3, 4, 5];
const square = nums.map((num) => num * num);
console.log(square);
let sum = square.reduce((acc, cur) => acc + cur, 0);
let avg = sum / nums.length;
console.log(avg);
//Qs2.Create a new array using the map function whose each element is equal to the original element plus 5
let num1 = nums.map((n)=>{
    return n+5;
});
console.log(num1);
//Qs3. Create a new array whose elements are in uppercase of words present in the original array.
let arr=["aryan","omkar","sujit"];
let newArr=arr.map((n)=>{
    return n.toUpperCase();
});
console.log(newArr);