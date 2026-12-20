let btn=document.createElement("button");
let inp=document.createElement("input");
let body=document.querySelector("body");
body.append(btn);
body.append(inp);
btn.innerText="Click me!";
inp.setAttribute("placeholder","username");
btn.setAttribute("id","btn");
let btn1=document.querySelector("#btn");
btn1.classList.add("paint");
let h1=document.createElement("h1");
body.prepend(h1);
h1.innerHTML="<u>DOM Practice</u>";
h1.classList.add("heading");
let p=document.createElement("p");
body.append(p);
p.innerHTML="Apna College <b>Delta</b> Practice";

