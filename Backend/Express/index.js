const express=require("express");
const app=express();
// console.dir(express);
let port=8080; //8080 and 3000 this ports are use for creating custom servers
app.listen(port,()=>{
    console.log(`app is listening on port ${port}`);
})

//app.use() listens all the requests
// app.use((req,res)=>{
//     console.log("new incoming request");
//     // res.send("This is normal response");
//     // res.send({
//     //     name:"Apple",
//     //     color:"red"
//     // })
//     //html response
//     let code="<h1>Fruits</h1><ul><li>apple</li><li>mango</li></ul>";
//     res.send(code);
// })

//Routing
//app.get(route,callback)

// app.get("/",(req,res)=>{
//     res.send("You have reqested route path");
// })
// app.get("/gym",(req,res)=>{
//     res.send("You have reqested gym path");
// })
// app.get("/college",(req,res)=>{
//     res.send("You have reqested college path");
// })
// //for any other request which is not given by us we use /{*splat} for all other
// app.get("/{*splat}",(req,res)=>{
//     res.send("this page does not exits");
// })
// //app.post request
// app.post("/",(req,res)=>{
//     res.send("You have reqested post request root");
// })

// Path Parameters
// app.get("/",(req,res)=>{
//     res.send("You have reqested route path");
// })
// app.get("/:username/:id",(req,res)=>{
//     // console.log(req.params);
//     let {username,id}=req.params;
//     let code=`<h1>Welcome to the page of @${username}</h1>`;
//     res.send(code);
// })

// Query Strings
app.get("/search",(req,res)=>{
    console.log(req.query);
    let { query }=req.query;
    res.send(`Search for query ${query}`);
})
