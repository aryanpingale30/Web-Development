// const sum= (a,b)=> a+b;
// const mul= (a,b)=> a*b;
// const g=9.8;
// const PI=3.14;
// module.exports=123;
//First way
// let obj={
//     sum:sum,
//     mul:mul,
//     g:g,
//     PI:PI
// };
// module.exports=obj;
//second way
// module.exports={
//     sum:sum,
//     mul:mul,
//     g:g,
//     PI:PI
// };
//third way
// module.exports.sum= (a,b)=> a+b;
// module.exports.mul= (a,b)=> a*b;
// module.exports.g=9.8;
// module.exports.PI=3.14;
//fourth way
// exports.sum= (a,b)=> a+b;
// exports.mul= (a,b)=> a*b;
// exports.g=9.8;
// exports.PI=3.14;
//but exports =5; is not possible



// using "import" 
export const mul= (a,b)=> a*b;
export const sum= (a,b)=> a+b;
export const g=9.8;
export const PI=3.14;

