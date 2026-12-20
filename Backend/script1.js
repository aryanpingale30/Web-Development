//export  other files of same directory
// const someValue=require("./math");
// console.log(someValue);
// const math=require("./math");
// console.log(math.PI);


//export files from other directory

// const info=require("./Fruits");//name of that directory(folder) and requires data only from file with name index.js(pointer file)
// console.log(info);
// console.log(info[0]);
// console.log(info[1]);
// console.log(info[2]);

//using {import}
import {sum} from "./math.js";
console.log(sum(1,3));