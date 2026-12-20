// let smallImg=document.getElementsByClassName("oldImg");
// for(i=0;i<smallImg.length;i++){
//     console.log(smallImg[i].src);

// }
// console.dir(document.querySelector("h1"));
// console.dir(document.querySelector("#description"));
// console.dir(document.querySelector(".oldImg"));
// console.dir(document.querySelectorAll("div a"));
// let links=document.querySelectorAll("div a");
// console.log(links);
// for(i=0;i<links.length;i++){
//     links[i].style.color="yellow";
// }
// for(link of links){
//     link.style.color="orange";
// }
// let box=document.querySelector("div");
// box.classList.add("yellowbg");
let para1=document.createElement("p");
para1.innerText="Hey I'm red";
let body=document.querySelector("body");
body.prepend(para1);
para1.classList.add("red");
let heading=document.createElement("h3");
body.prepend(heading);
heading.innerText="I'm blue h3";
heading.classList.add("blue");
let div=document.createElement("div");
body.prepend(div);
div.classList.add("division");
let h1=document.createElement("h1");
div.append(h1);
h1.innerText="I'm in div";
let para2=document.createElement("p");
div.append(para2);
para2.innerText="ME TOO!";
