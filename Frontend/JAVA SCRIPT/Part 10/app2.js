// let inp=document.querySelector("input");
// // inp.addEventListener("keydown",function(){
// //     console.log("key pressend");
// // })
// inp.addEventListener("keyup",function(){
//     console.log("key released");
// })
let form=document.querySelector("form");
form.addEventListener("submit",function(event){
    event.preventDefault();
    alert("form submitted");
    // let user=document.querySelector("#user");
    // // console.dir(inp);
    // let pass=document.querySelector("#pass");
    let user=this.elements[0];//form.elements[0]
    let pass=this.elements[1];//form.elements[1]
    console.log(user.value);
    console.log(pass.value);
    

})