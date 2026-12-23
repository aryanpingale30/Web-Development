const express=require("express");
const app=express();
const path=require("path");// includes path package
let port=8080;

// app.use(express.static("public"));
app.use(express.static(path.join(__dirname,"public/css")));
app.use(express.static(path.join(__dirname,"public/js")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"/views"));// it helps us to run our index.js without any error in other directory 

app.get("/",(req,res)=>{
    res.render("home.ejs");
})
app.get("/hello",(req,res)=>{
    res.send("hello");
})
app.get("/rolldice",(req,res)=>{
    let roll=Math.floor(Math.random()*6)+1 ;
    res.render("rolldice.ejs",{roll});
})

app.listen(port,()=>{
    console.log("listening on port: ",port);
})

// app.get("/ig/:username",(req,res)=>{
//     const followers=["omkar","sujit","harsh","sumit","parful"];
//     let {username}=req.params;
//     // console.log(`Usernmae is ${username}`);
//     res.render( "instagram.ejs",{username,followers});
// })

//in this we have require data.json to use data of the data.json file 
app.get("/ig/:username",(req,res)=>{
    let {username}=req.params;
    const instaData=require("./data.json");
    let data=instaData[username];
    console.log(data);
    if(data){
        res.render( "instagram.ejs",{data});
    }else{
        res.render("error.ejs");
    }
    
})