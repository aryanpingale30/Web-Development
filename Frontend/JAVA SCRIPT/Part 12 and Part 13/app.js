//Async Functions
//async keyword
// async function greet(){
//     throw "404 page not found";
//     return "hello";
// }
// greet()
// .then((result)=>{
//     console.log("Success: ",result);
// })
// .catch((error)=>{
//     console.log("Failure: ",error);
// })

//await keyword

function hello(){
    return new Promise((resolve,reject)=>{
        
        setTimeout(()=>{
            let num=Math.floor(Math.random()*10)+1;
            console.log(num);
            resolve();
        },1000);
        
    });
}

async function demo(){
    await hello();
    await hello();
    await hello();
}

//handling rejections using await
// to do this we use try() and catch() in our async function to maintain the flow of program
async function demo(){
    try{
        await hello();
        await hello();
        await hello();
    }catch(err){
        console.log(err);
    }
    let n=5;
    console.log(n);
}
