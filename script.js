let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

let genCompChoice = ()=>{
    const options =["Rock" , "Paper" ,"Scissors"];
    const rndInx = Math.floor(Math.random() * 3);
    return options[rndInx];
}

const drawGame = ()=>{
    msg.innerText = "Game draw , Play again";
    msg.style.background = "#06202B";
}

const showWinner =(userWin ,userChoice ,compChoice)=>{
    if(userWin){
        userScore++ ;
        userScorePara.innerText = userScore;
        msg.innerText = `Your ${userChoice} win from ${compChoice}` ;
        msg.style.background = "Green";
    } else {
        compScore++ ;
        compScorePara.innerText = compScore;
        msg.innerText = `${compChoice} win from your ${userChoice}`;
        msg.style.background = "Red";
        
    }
    
}

const playGame = (userChoice) => {
    console.log("you select" , userChoice);
    const compChoice = genCompChoice();
    console.log("comp select " ,compChoice);
    
    if(userChoice === compChoice){
        drawGame()
     } else {
        let userWin = true ;
        if( userChoice === "Rock"){
            userWin = compChoice === "Scissors" ? true : false ;                
        } else if (userChoice === "Paper"){
            userWin = compChoice === "Rock" ? true : false ;
        } else{
           userWin = compChoice === "Paper" ? true : false ; 
        }        
        showWinner(userWin ,userChoice ,compChoice);
     }
    
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id")
        playGame(userChoice);
    })
    
})   