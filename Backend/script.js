// let n=5;
// for(let i=0;i<=n;i++){
//     console.log("hello , ",i);
// }
// console.log("Aryan");
// console.log(process.argv);
let name=process.argv;
for(let i=2;i<name.length;i++){
    console.log("hello, ",name[i]);
}