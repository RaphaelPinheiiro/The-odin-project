/* 
algoritmo: Rock, paper and scissors

funcao getComputerChoice(): caractere

  var

   contador: inteiro
   randomComputerChoice: inteiro
   computerChoice: caractere

  inicio

   contador <- 0

   enquanto (contador <= CHOICES) faca
    contador <- contador + 1
   fimenquanto 

  fimfuncao

var

 CHOICES: vetor [1..3] de caractere

inicio

 CHOICES[0] <- "Rock"
 CHOICES[1] <- "Paper"
 CHOICES[2] <- "Scissors" 

fimalgoritmo
*/

/* Rock, paper and scissors  */

const CHOICES = ["Rock", "Paper", "Scissors"];

function getComputerChoice() {
  for (let i = 0; i < CHOICES.length; i++) {
    const randomComputerChoice = Math.floor(Math.random(i) * CHOICES.length);
    const computerChoice = CHOICES[randomComputerChoice];
    return computerChoice;
  }
}

let scoreHuman = 0;
let scoreComputer = 0;

const buttonChoice = document.querySelectorAll(".js-buttonChoice");

for (let button of buttonChoice) {
  button.addEventListener("click", () => {
    const humanChoice = button.textContent;
    const computerChoice = getComputerChoice();

    const textHumanChoice = document.querySelector(".js-humanChoice");
    textHumanChoice.textContent = `Human: ${humanChoice}`;

    const textComputerChoice = document.querySelector(".js-computerChoice");
    textComputerChoice.textContent = `Computer: ${computerChoice}`;

    const scoreGame = document.querySelector(".js-score");

    switch (true) {
      case humanChoice === "Rock" && computerChoice === "Paper":
        scoreComputer++;
        break;
      case humanChoice === "Rock" && computerChoice === "Scissors":
        scoreHuman++;
        break;
      case humanChoice === "Paper" && computerChoice === "Rock":
        scoreHuman++;
        break;
      case humanChoice === "Paper" && computerChoice === "Scissors":
        scoreComputer++;
        break;
      case humanChoice === "Scissors" && computerChoice === "Rock":
        scoreComputer++;
        break;
      case humanChoice === "Scissors" && computerChoice === "Paper":
        scoreHuman++;
        break;
    }

    scoreGame.textContent = `${scoreHuman} - ${scoreComputer}`;
  });
}
