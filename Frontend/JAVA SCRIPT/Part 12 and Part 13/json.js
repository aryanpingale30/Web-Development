// let jsonRes='{"fact":"Among many other diseases, cats can suffer from anorexia, senility, feline AIDS and acne.","length":89}';
//to convert the json response data which is in string in to object as js can't access string we use the following method of JSON
// let validRes=JSON.parse(jsonRes);
// console.log(validRes);
//our first request using javaScript
// let url="https://catfact.ninja/fact";
// fetch(url)
// .then((res)=>{
//     console.log(res);
//     return res.json();
// }).then((data)=>{
//     console.log(data.fact);
//     return fetch(url);
// }).then((res)=>{
//     console.log(res);
//     return res.json();
// }).then((data2)=>{
//     console.log(data2.fact);
// })
// .catch((err)=>{
//     console.log(err);
// })


// using async and await 
// let url="https://catfact.ninja/fact";
// async function getFacts(){
//     try{
//         let res=await fetch(url);
//         let data=await res.json();
//         console.log(data.fact);
//     }catch(err){
//         console.log(err);
//     }
//     console.log("Aryan");
// }

//using axios with async and await
// let url="https://catfact.ninja/fact";
// async function getFacts(){
//     try{
//         let res=await axios.get(url);
//         console.log(res.data.fact);
//     }catch(err){
//         console.log(err);
//     }
//     console.log("Aryan");
// }

//print on browser
let btn=document.querySelector("button");
let para=document.querySelector("p");
let url="https://catfact.ninja/fact";
async function getFacts(){
    try{
        let res=await axios.get(url);
        let fact=res.data.fact;
        para.innerHTML=`<b>${fact}</b>`;
    }catch(err){
        console.log(err);
    }
    console.log("Aryan");
}
btn.addEventListener("click",getFacts);

