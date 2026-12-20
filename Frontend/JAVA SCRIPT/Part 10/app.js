// let btn=document.querySelectorAll("button");
// // btn.onclick=function(){
// //     alert("button clicked!");
// // }
// function cick(){
//     alert("hello");
// }
// function cick2(){
//     alert("Aryan Pingale");
// }
// for(b of btn){
//     // b.onclick=cick;
//     b.addEventListener("click",cick);
//     b.addEventListener("click",cick2);
// }
let btn=document.querySelector("button");
let h3=document.querySelector("h3");
let div=document.querySelector("div");
btn.addEventListener("click",function(){
    h3.innerText=randomColor();
    div.style.backgroundColor=randomColor(); 
})
function randomColor(){
    let red=Math.floor(Math.random()*255);
    let green=Math.floor(Math.random()*255);
    let blue=Math.floor(Math.random()*255);
    let color=`rgb(${red},${green},${blue})`;
    return color;
}