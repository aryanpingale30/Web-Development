// const favMovie="Super30";
// let guess=prompt("Guess favourite movie:");
// while((guess!=favMovie)&&(guess!="quit")){
//     guess=prompt("Wrong Guess,please try again:");
// }
// if(guess==favMovie){
//     console.log("Correct guess!");
// }else{
//     console.log("You quit");
// }
let i=0;
while(i<=5){
    if(i===3){
        break;
    }
    console.log(i);
    i++;
}
// let fruits=["mango","apple","banana","watermelon","papaya"];
// for(i=0;i<fruits.length;i++){
//     console.log(i,fruits[i]);
// }
let workout=[["dumbell press","peck dec fly","incline dumbell press"],["squats","leg extension","leg rpess"]];
for(i=0;i<workout.length;i++){
    console.log(`List# ${i}`);
    for(j=0;j<workout[i].length;j++){
        console.log(workout[i][j]);
    }
}
for(exercise of workout){
    for(set of exercise){
        console.log(set);
    }
}
let fruits=["mango","apple","banana","watermelon","papaya"];
for(fruit of fruits){
    console.log(fruit);
}

