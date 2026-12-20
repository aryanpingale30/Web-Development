//Method of an array

//1.forEach function
let arr=[1,2,3,4,5];
arr.forEach((element)=>{
    console.log(element);
});
let arr2=[{
    name:"aryan",
    marks:2
},{
    name:"sujit",
    marks:3
},{name:"omkar",
    marks:4
}];
arr2.forEach((student)=>{
    console.log(student.name);
    console.log(student.marks);
});
//2.Map function
let num=[1,2,3,4,5];
let num2=num.map((n)=>( n*2));
console.log(num2);
//3.Filter function
let steps=[1,2,3,4,5,6,7,8,9,10];
let steps2=steps.filter((s)=>{
    return s%2==0;
});
console.log(steps2);
//4.Every function
let step=[2,4,6,8.11];
let step2=step.every((s1)=>{ //where s1 is callback
    return s1%2==0;
});
console.log(step2);
//5.Some function
let ste=[3,7,9,10];
let ste2=ste.some((s2)=>{
    return s2%2==0;
});
console.log(ste2);
//6.Reduce method
let number=[1,2,3,4];
let finalVal=number.reduce((res,n)=>{
    return res+n;
});
console.log(finalVal);
//spread
let ar=[1,2,3,4,5];
let newAr=[...ar];
console.log(newAr);
let a="hello";
let newA=[...a];
console.log(newA);
console.log([...ar,...a]);
//spread with object literals
let object={
    email:"abc@gmail.com",
    name:"gonsalvis"
};
let objectCpy={...object,id:1234};
console.log(objectCpy);
let objAr={...ar};//it converts arr into object with index of each element as it's key value
let objA={...a};
console.log(objAr);
console.log(objA);
//Destructuring
let names=["Aryan","Omkar","sujit","praful","sumit","Arpan"];
let [winner,runnerup,...others]=names;
console.log(winner);
console.log(runnerup);
console.log(others);
//Destructuring for object literals
let ob={
    name:'aryan',
    email:"abc@gmail.com",
}
let{name, email:id}=ob; //in this object it finds firs key name and prints it then it finds for key email and stores that in new variable id
console.log(name);
console.log(id);
