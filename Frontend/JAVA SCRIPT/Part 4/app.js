let i;
let j;
for ( i=1;i<=5;i++){
    console.log(i);
}


for (i=5;i>=1;i--){
    console.log(i);
}
// Odd numbers 
for(i=1;i<=15;i=i+2){
    console.log(i);
}
for(i=1;i<=15;i++){
    if(i%2!=0){
        console.log(i);
    }
}
// Even numbers
for(i=2;i<=10;i=i+2){
    console.log(i);
}
for(i=1;i<=10;i++){
    if(i%2==0){
        console.log(i);
    }
}
//table of 5
n=prompt("Enter the number of table you want:");
for (i=1;i<=10;i++){
    console.log(i*n);
}
// nested for loop

for( i=1;i<=3;i++){
    for( j=1;j<=3;j++){
        console.log(j);
    }
}

//while loop
let k=0;

while(k<=20){
    console.log(k);
    k++;
}

