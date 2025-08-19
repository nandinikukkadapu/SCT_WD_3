let board = Array(9).fill("");
let currentplayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;
let scoreDraw = 0;

const statusDisplay = document.getElementById("status");
const cells = document.querySelectorAll(".cell");
const scoreXDisplay = document.getElementById("scoreX");
const scoreODisplay = document.getElementById("scoreO");
const scoreDrawDisplay = document.getElementById("scoreDraw");

// Optional audio elements (add these to HTML if using)
const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

const winningConditions = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6]             // diagonals
];

function handleCellClick(e) {
  const index = Number(e.target.dataset.index); // ensure it's a number
  if (board[index] !== "" || !gameActive) return;

  clickSound?.play(); // optional
  board[index] = currentplayer;
  e.target.textContent = currentplayer;

  const winningCombo = checkWinner();
  if (winningCombo) {
    highlightWinningCells(winningCombo);
    statusDisplay.textContent = `Player ${currentplayer} wins!`;
    winSound?.play(); // optional
    updateScore(currentplayer);
    gameActive = false;
    return;
  }

  if (board.every(cell => cell !== "")) {
    statusDisplay.textContent = "It's a draw!";
    drawSound?.play(); // optional
    scoreDraw++;
    scoreDrawDisplay.textContent = scoreDraw;
    gameActive = false;
    return;
  }

  currentplayer = currentplayer === "X" ? "O" : "X";
  statusDisplay.textContent = `Player ${currentplayer}'s turn`;
}

function checkWinner() {
  for (const condition of winningConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function highlightWinningCells(indices) {
  indices.forEach(index => {
    cells[index].classList.add("win");
  });
}

function updateScore(winner) {
  if (winner === "X") {
    scoreX++;
    scoreXDisplay.textContent = scoreX;
  } else {
    scoreO++;
    scoreODisplay.textContent = scoreO;
  }
}

function resetGame() {
  board = Array(9).fill("");
  currentplayer = "X";
  gameActive = true;
  statusDisplay.textContent = "Player X's turn";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
statusDisplay.textContent = "Player X's turn";
