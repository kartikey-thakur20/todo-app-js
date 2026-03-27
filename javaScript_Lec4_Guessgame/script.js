const max = prompt("Enter the maximum number :");
const random = Math.floor(Math.random()*max)+1;
let guess = prompt("Guess the number");

while(true){
    if(guess=="quit"){
        console.log("Quit the app :");
        break;
    }
    if(guess == random){
        console.log("you guess the correct number :");
        break;
    }else if(guess <random){
        console.log("guessed number is too small try again");
         guess =  prompt("wrong guess try again:");
    }else{
         guess =  prompt("wrong guess, your number is too big ,try again:");
    }
    }
    

