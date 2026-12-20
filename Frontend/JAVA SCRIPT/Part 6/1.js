let arr=[2,3,5,9,6,7];
function largeNumber(arr,n){
    for(let i=0;i<=arr.length;i++){
        if(arr[i]>n){
            console.log(arr[i]);
        }
    }
}
largeNumber(arr,4);