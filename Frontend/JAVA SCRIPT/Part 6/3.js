let country=["Australia","Germany","United States of America","India The Nation of variety"];
function long(country){
    let str="";
    for(let i=0;i<country.length;i++){
        if(str.length<country[i].length){
            str=country[i];
        }
    }
    return str;
}
let myCountry=long(country);
console.log(myCountry);