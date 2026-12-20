let arr=[10,20,30,40,50,61];
console.log(arr.every((n)=>{
    return n%10==0;
}));
//min number in an array
let arr2=[2,3,1,];
let min=arr2.reduce((res,n)=>{
    if(res<n){
        return res;
    }else{
        return n;
    }
});
console.log(min);