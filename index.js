const displayWinOrLose = document.getElementById('displayWinOrLoss');
const displayScores = document.getElementById('displayScores');
const rock = document.getElementById('rock');
const paper = document.getElementById('paper');
const scissors = document.getElementById('scissors');
if (rock !== null) {
    rock.addEventListener('click', function () {
        choosingRock();
    });
}
if (paper !== null) {
    paper.addEventListener('click', function () {
        choosingPaper();
    });
}
if (scissors !== null) {
    scissors.addEventListener('click', function () {
        choosingScissors();
    });
}
function randomComputerChoice(max) {
    return Math.floor(Math.random() * max + 1);
}
let userScores = 0;
let computerScores = 0;
function choosingRock() {
    if (displayWinOrLose === null || !(displayWinOrLose instanceof HTMLElement)) {
        throw new Error("displayWinOrLose input not found");
    }
    if (displayScores === null || !(displayScores instanceof HTMLElement)) {
        throw new Error("displayScores not found");
    }
    let computerNumber = randomComputerChoice(3);
    if (computerNumber === 2) {
        displayWinOrLose.textContent = "You win! rock beats scissors";
        userScores++;
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
    else if (computerNumber === 1) {
        displayWinOrLose.textContent = "You lose! paper beats rock";
        computerScores++;
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
    else {
        displayWinOrLose.textContent = "It's a tie!";
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
}
function choosingPaper() {
    let computerNumber = randomComputerChoice(3);
    if (displayWinOrLose === null || !(displayWinOrLose instanceof HTMLElement)) {
        throw new Error("displayWinOrLose input not found");
    }
    if (displayScores === null || !(displayScores instanceof HTMLElement)) {
        throw new Error("displayScores not found");
    }
    if (computerNumber === 3) {
        displayWinOrLose.textContent = "You win! paper beats rock";
        userScores++;
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
    else if (computerNumber === 2) {
        displayWinOrLose.textContent = "You lose! scissors beats paper";
        computerScores++;
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
    else {
        displayWinOrLose.textContent = "It's a tie!";
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
}
function choosingScissors() {
    if (displayWinOrLose === null || !(displayWinOrLose instanceof HTMLElement)) {
        throw new Error("displayWinOrLose input not found");
    }
    if (displayScores === null || !(displayScores instanceof HTMLElement)) {
        throw new Error("displayScores not found");
    }
    let computerNumber = randomComputerChoice(3);
    if (computerNumber === 1) {
        displayWinOrLose.textContent = "You win! scissors beats paper";
        userScores++;
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
    else if (computerNumber === 3) {
        displayWinOrLose.textContent = "You lose! rock beats scissors";
        computerScores++;
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
    else {
        displayWinOrLose.textContent = "It's a tie!";
        displayScores.textContent = "Your Score: " + userScores + " Computer Score: " + computerScores;
    }
}
export {};
//# sourceMappingURL=index.js.map