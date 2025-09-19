
const paper = document.getElementById('paper');
const scissors = document.getElementById('scissors');
const rock = document.getElementById('rock');
const displayWinOrLose = document.getElementById('displayWinOrLoss');
const displayScores = document.getElementById('displayScores');

function randomComputerChoice (max){
    return Math.floor(Math.random() * max + 1);
}

let userScores = 0;
let computerScores = 0;

function choosingRock () {
    let computerNumber = randomComputerChoice(3);
    if (computerNumber === 2) {
        displayWinOrLose.innerHTML = "You win! rock beats scissors";
        userScores++;
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    } else if (computerNumber === 1 ) {
        displayWinOrLose.innerHTML = "You lose! paper beats rock";
        computerScores++
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    } else {
        displayWinOrLose.innerHTML = "It's a tie!";
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    }
}



function choosingPaper (){
    let computerNumber = randomComputerChoice(3);
    if(computerNumber === 3){
        displayWinOrLose.innerHTML = "You win! paper beats rock";
        userScores++;
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    }else if (computerNumber === 2){
        displayWinOrLose.innerHTML = "You lose! scissors beats paper";
        computerScores++
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    } else {
        displayWinOrLose.innerHTML = "It's a tie!";
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;

    }
}

function choosingScissors (){
    let computerNumber = randomComputerChoice(3);
    if(computerNumber === 1){
        displayWinOrLose.innerHTML = "You win! scissors beats paper";
        userScores++;
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    }else if (computerNumber === 3){
        displayWinOrLose.innerHTML = "You lose! rock beats scissors";
        computerScores++
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    } else {
        displayWinOrLose.innerHTML = "It's a tie!";
        displayScores.innerHTML = "Your Score: " + userScores + " Computer Score: " + computerScores ;
    }
}







