//Write the logic to get the computer choice
//Write the logic to get the human choice
//Declare the players score variables
// Write the logic to play a single round
//Write the logic to play the entire game

let humanScore = 0;
let computerScore = 0;

function getComputerChoice()
{
    let compChoice = Math.floor(Math.random() * 3);
    if (compChoice === 1) return "rock";
    else if (compChoice === 2) return "paper";
    else return "scissors";
}

function getHumanChoice()
{
    let userChoice = prompt("Enter: ").toLowerCase();
    return userChoice;
}



function playRound(humanChoice, computerChoice)
{
    if (humanChoice === "paper" && computerChoice === "rock")
    {
        console.log("You Win! Paper beats Rock");
        humanScore++;
    }
    else if (humanChoice === "rock" && computerChoice === "paper")
    {
        console.log("You Lose! Paper beats Rock");
        computerScore++;
    }
    else if (humanChoice === "rock" && computerChoice === "scissors")
    {
        console.log("You Win! Rock beats Scissors");
        humanScore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "paper")
    {
        console.log("You Win! Scissor beats Paper");
        humanScore++;
    }
    else if (humanChoice === "scissors" && computerChoice === "rock")
    {
        console.log("You Lose! Rock beats Scissors");
        computerScore++;
    }
    else if (humanChoice === "paper" && computerChoice === "scissors")
    {
        console.log("You Lose! Scissor beats Paper");
        computerScore++;
    }
    else
    {
        console.log("Draw!");
    }
}


function playGame()
{
    for (let i = 0; i < 5; i++)
    {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    }
    if (humanScore > computerScore)
    {
        console.log("HUMAN WINS!");
    }
    else
    {
        console.log("COMPUTER WINS!");
    }
}

playGame();
