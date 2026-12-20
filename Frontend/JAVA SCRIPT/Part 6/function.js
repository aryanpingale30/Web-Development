let  multipleGreet=function(greet,n){
    for(let i=1;i<=n;i++){
        greet();
    }
}
let greet=function(){
    console.log("Hello");
}
multipleGreet(greet,33);
//practice question
function evenOrOddFactory(request){
    if(request=="Even"){
        return function(n){
            console.log((n%2==0));
        }
    }else if(request=="Odd"){
        return function(n){
            console.log(!(n%2==0));
        }
    }else{
        console.log("Invalid request");
    }
}
let request="Odd";
let f=evenOrOddFactory(request);
console.log(f);