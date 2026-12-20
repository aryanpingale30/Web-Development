let str="abcdabcdefgggh";
function uniqueString(str){
    let str2="";
    for(let i=0;i<=str.length;i++){
        let currChar=str[i];
        if(str2.indexof(currChar)=="false"){

            str2=str[i];
        }
    }
    return str2;
}
let text=uniqueString(str);
console.log(text);