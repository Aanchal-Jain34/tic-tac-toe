let player0 = "0";
let playerX = "x";
let currentPlayer = player0;
//               0   1   2   3   4   5   6   7   8
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let gameCells;
let winningCombinations = [
    [0, 1, 2], // Row 1
    [3, 4, 5], // Row 2
    [6, 7, 8], // Row 3
    [0, 3, 6], // Column 1
    [1, 4, 7], // Column 2
    [2, 5, 8], // Column 3
    [0, 4, 8], // Diagonal 1
    [2, 4, 6]  // Diagonal 2
];

let gameover = false;
let restartGameButton;
 //document.querySelectorAll(".game-cell");
//let gameRestartButton = document.getElementById("game-restart-button");

window.onload = function() {
    gameCells = document.getElementsByClassName("game-cell");
    for (let cell of gameCells) {
        cell.addEventListener("click", placeCell);
    }
    restartGameButton = document.getElementById("game-restart-button");
    restartGameButton.addEventListener("click", restartGame);
}
function placeCell(){
    if (gameover) {
       // alert("Game over. Please restart the game.");
        return;
    }
    const index = parseInt(this.getAttribute("data-cell-index"));
    if (gameBoard[index] !== "") {
       // alert("Cell already occupied. Please choose another cell.");
        return;
    }
    this.innerText = currentPlayer;
    gameBoard[index] = currentPlayer;
    //change player
    currentPlayer = currentPlayer === player0 ? playerX : player0;
    //check winner
    checkWinner();

}
function checkWinner() {
    for (let wincombination of winningCombinations) {
        let a = gameBoard[wincombination[0]];
        let b = gameBoard[wincombination[1]];
        let c = gameBoard[wincombination[2]];
        if (a !== "" && a === b && b === c) {
            //update styling of winning cells
            for (let i = 0; i < gameBoard.length; i++) {
                if (wincombination.includes(i)) {
                    gameCells[i].classList.add("winning-cell");
                }
            }
            gameover = true;
           // alert(`Player ${a} wins!`);
            return;
        } 
    }
}  

function restartGame() {
    showWinner("a");
    gameover = true;
    return

    gameBoard = ["", "", "", "", "", "", "", "", ""];
    for (let cell of gameCells) {
        cell.innerText = "";
        cell.classList.remove("winning-cell");
    }
}    

let popup = document.getElementById("popup");
let winnerText = document.getElementById("winnerText");
function showWinner(winner) {
    winnerText.innerText = winner + ` wins!`;
    popup.style.display = "flex";
    
    
}
if (boxes[a].innerText !== "" && boxes[a].innerText === boxes[b].innerText && boxes[a].innerText === boxes[c].innerText) {
    showWinner(boxes[a].innerText);
}