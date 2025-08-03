document.addEventListener("DOMContentLoaded", () => {
  const board = Array(9).fill("");
  let currentPlayer = "X";
  let gameActive = true;
  let gameMode = "player-vs-player";

  const gameStatus = document.getElementById("gameStatus");
  const resetButton = document.getElementById("resetButton");
  const cells = document.querySelectorAll(".cell");
  const modeSelectors = document.querySelectorAll('input[name="game-mode"]');

  const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  function updateStatus(message) {
    gameStatus.textContent = message;
  }

  function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`Player ${currentPlayer}'s Turn`);
  }

  function checkForWin() {
    return winningCombinations.some(([a, b, c]) => {
      return board[a] && board[a] === board[b] && board[a] === board[c];
    });
  }

  function checkForDraw() {
    return board.every(cell => cell !== "");
  }

  function handleCellClick(e) {
    const index = e.target.dataset.cellIndex;

    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    e.target.classList.add(currentPlayer.toLowerCase());

    if (checkForWin()) {
      updateStatus(`Player ${currentPlayer} Wins!`);
      gameActive = false;
      return;
    }

    if (checkForDraw()) {
      updateStatus("It's a Draw!");
      gameActive = false;
      return;
    }

    switchPlayer();

    if (gameMode === "player-vs-ai" && currentPlayer === "O") {
      setTimeout(aiMove, 400);
    }
  }

  function aiMove() {
    const emptyCells = board.map((val, idx) => (val === "" ? idx : null)).filter(idx => idx !== null);
    const choice = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const cell = document.querySelector(`.cell[data-cell-index="${choice}"]`);

    if (cell) cell.click();
  }

  function resetGame() {
    for (let i = 0; i < 9; i++) board[i] = "";
    currentPlayer = "X";
    gameActive = true;
    cells.forEach(cell => {
      cell.textContent = "";
      cell.classList.remove("x", "o");
    });
    updateStatus("Player X's Turn");
  }

  cells.forEach(cell => cell.addEventListener("click", handleCellClick));
  resetButton.addEventListener("click", resetGame);
  modeSelectors.forEach(radio =>
    radio.addEventListener("change", e => {
      gameMode = e.target.value;
      resetGame();
    })
  );
});
