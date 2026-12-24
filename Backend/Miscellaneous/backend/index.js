const express=require("express");
const app=express();

let port=8080;

app.use(express.urlencoded({extended:true}));//this is the standard line in code for handling post requests and parse post request data from the url 
app.use(express.json()); // this is also standard line in code for handling post requests and parse post reqest data from the json files

app.listen(port,()=>{
    console.log("Port is listening: ",port);
})

app.get("/register",(req,res)=>{
    let {username,password}=req.query;
    res.send(`Getting GET response ,Welcome ${username}`);
})
app.post("/register",(req,res)=>{
    console.log(req.body);//to get data input in the form in index.html 
    let{username,password}=req.body;
    res.send(`Getting POST response ,Welcome ${username}`);
})