const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("start-btn");

let score = 0;
let timeLeft = 30;
let gameInterval;
let boxInterval;

function startGame() {
  score = 0;
  timeLeft = 30;
  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;

  startBtn.disabled = true;
  gameArea.innerHTML = "";

  gameInterval = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);


  boxInterval = setInterval(spawnBox, 800);
}

function spawnBox() {
  const box = document.createElement("div");
  box.classList.add("box");

  const x = Math.random() * (gameArea.clientWidth - 40);
  const y = Math.random() * (gameArea.clientHeight - 40);

  box.style.left = `${x}px`;
  box.style.top = `${y}px`;


  box.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    box.remove();
  });

  gameArea.appendChild(box);


  setTimeout(() => {
    if (gameArea.contains(box)) box.remove();
  }, 1500);
}

function endGame() {
  clearInterval(gameInterval);
  clearInterval(boxInterval);
  gameArea.innerHTML = `<h2>Game Over! 🎉</h2><p>Your score: ${score}</p>`;
  startBtn.disabled = false;
}

startBtn.addEventListener("click", startGame);
