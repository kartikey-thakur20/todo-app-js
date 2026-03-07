let toDo = [];
let req = prompt("what do you want to add to your list :");
 while(true){
    if(req =="quit"){
    console.log("Quitting the app");
    break;
 }
 
if(req =="list"){
    console.log("----------");
    for( let i=0; i <toDo.length; i++){
        console.log(i ,toDo[i]);
    }
    console.log("-----------")
}else if(req =="add"){
    let task = prompt("Enter the new task which you want to add :");
    toDo.push(task);
    console.log("task added successfully :");
}else if(req=="delete"){
    let index = parseInt(prompt("Enter the index which you want to delete :"));
    toDo.splice(index,1);
    console.log("task deleted successfully :");
}else{
    console.log("Invalid request");
}
  req =prompt("Please enter your new request:");
}