let num=prompt("Enter any max number:");
let random=Math.floor(Math.random()*num)+1;
let gnum=prompt(`Guess any number between 1 to ${num}(Enter "Quit" to stop)`);
while(true){
    if(gnum=="Quit"){
        break;
    }
    else if(random==gnum){
        gnum=prompt("You Guess correct number.");
        break;
    }else{
        gnum=prompt("Wrong guess!,Try again.");
    }
}