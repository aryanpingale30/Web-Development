// function one(){
//     return 1;
// }
// function two(){
//     return one()+one();
// }
// function three(){
//     let ans=two()+one();
//     console.log(ans);
// }
// three();

// Callback Hell!!!!
let h1=document.querySelector("h1");
function colorChange(color,delay, nextColorChange){
    setTimeout(()=>{
        h1.style.color=color;
        if(nextColorChange) nextColorChange();
    },delay);
}
colorChange("red",1000,()=>{
    colorChange("green",1000,()=>{

        colorChange("orange",1000);
    });
    
});

//Promises
// function saveToDb(data,success,failure){
//     let internetSpeed=Math.floor((Math.random())*10)+1;
//     if(internetSpeed>4){
//         success();
//     }else{
//         failure();
//     }
// }
// saveToDb("Aryan",()=>{
//     console.log("Data is Stored:");
//     saveToDb("Pingale",()=>{
//     console.log("Data 1 is Stored:");
//         saveToDb("Rajendra",()=>{
//     console.log("Data 2 is Stored:");
    
// },()=>{
//     console.log("Weak Connection,Data 2 is not Stored");
    
// })
// },()=>{
//     console.log("Weak Connection,Data 1 is not Stored");
    
// })
// },()=>{
//     console.log("Weak Connection,Data is not Stored");
    
// })







// function saveToDb(data){
//     return new Promise((resolve,reject)=>{
//     let internetSpeed=Math.floor((Math.random())*10)+1;
//     if(internetSpeed>4){
//         resolve("Success:Data Stored");
//     }else{
//         reject("Failure:Weak Connection");
//     }
//     })
// }


// saveToDb("Aryan")
// .then((result)=>{
//     console.log("Data 1 saved");
//     console.log(result);
//     return saveToDb("Rajendra");
// })
// .then((result)=>{
//     console.log("Data 2 saved");
//     console.log(result);
//     return saveToDb("Pingale");
// })
// .then((result)=>{
//     console.log("Data 3 saved");
//     console.log(result);
// })
// .catch((error)=>{
//     console.log("Data not saved");
//     console.log(error);
// })
// let request=saveToDb("Aryan");
// request.then(()=>{
//     console.log("Promise was resolved");
// })
// .catch(()=>{
//     console.log("Promise was rejected");

// })