let todo=[];
let operation=prompt("Enter what you want to perform:");
while(true){
    if(operation=="quit"){
        console.log("Thanks for visiting.");
        break;
    }else if(operation=="list"){
        console.log("===================");
        for(i=0;i<todo.length;i++){
            console.log(i, todo[i]);
        }
        console.log("===================");
    }else if(operation=="add"){
        let task=prompt("Enter task you want to add:");
        todo.push(task);
        console.log("Task added.");
    }else if(operation=="delete"){
        let del=prompt("Enter the index of the item you want to delete from the todo:");
        todo.splice(del,1);
    }
    else{
        console.log("Invalid Input!");
    }
    operation=prompt("Enter what you want to perform:");
}