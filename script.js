const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 600;

const backgroundMusic = document.getElementById('backgroundMusic');
const jumpSound = document.getElementById('jumpSound');
const collisionSound = document.getElementById('collisionSound');
const gameOverScreen = document.getElementById('gameOver');
const scoreDisplay = document.getElementById('score');

let bird = { x: 50, y: 300, radius: 15, velocity: 0 };
let pipes = [];
let gravity = 0.2;
let jump = -5;
let pipeGap = 150;
let pipeSpeed = 2;
let isGameRunning = false;
let score = 0;

// Load images
const backgroundImage = new Image();
backgroundImage.src = 'images/background.png';
const birdImage = new Image();
birdImage.src = 'bird.png';
const pipeTopImage = new Image();
pipeTopImage.src = 'pipe-top.png';
const pipeBottomImage = new Image();
pipeBottomImage.src = 'pipe-bottom.png';

function createPipe() {
  const topHeight = Math.random() * (canvas.height - pipeGap - 100) + 50;
  return { x: canvas.width, top: topHeight, bottom: topHeight + pipeGap };
}

function startGame() {
  bird.y = 300;
  bird.velocity = 0;
  pipes = [createPipe()];
  score = 0;
  isGameRunning = true;
  gameOverScreen.style.display = 'none';
  backgroundMusic.play();
  requestAnimationFrame(gameLoop);
}

function restartGame() {
  startGame();
}

canvas.addEventListener('touchstart', () => {
  if (isGameRunning) {
    bird.velocity = jump;
    jumpSound.play();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && isGameRunning) {
    bird.velocity = jump;
    jumpSound.play();
  }
});

function endGame() {
  isGameRunning = false;
  backgroundMusic.pause();
  collisionSound.play();
  gameOverScreen.style.display = 'flex';
  scoreDisplay.textContent = `Score: ${score}`;
}

function gameLoop() {
  if (!isGameRunning) return;

  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Update bird
  bird.velocity += gravity;
  bird.y += bird.velocity;
  ctx.drawImage(birdImage, bird.x - bird.radius, bird.y - bird.radius, bird.radius * 2, bird.radius * 2);

  // Update pipes
  pipes.forEach((pipe, index) => {
    pipe.x -= pipeSpeed;
    ctx.drawImage(pipeTopImage, pipe.x, pipe.top - pipeTopImage.height, 50, pipeTopImage.height);
    ctx.drawImage(pipeBottomImage, pipe.x, pipe.bottom, 50, canvas.height - pipe.bottom);

    // Check collision
    if (
      bird.x + bird.radius > pipe.x &&
      bird.x - bird.radius < pipe.x + 50 &&
      (bird.y - bird.radius < pipe.top || bird.y + bird.radius > pipe.bottom)
    ) {
      endGame();
    }

    // Remove pipes off-screen
    if (pipe.x + 50 < 0) {
      pipes.splice(index, 1);
      pipes.push(createPipe());
      score++;
    }
  });

  // Check for ground and ceiling collision
  if (bird.y + bird.radius > canvas.height || bird.y - bird.radius < 0) {
    endGame();
  }

  // Draw score
  ctx.fillStyle = 'black';
  ctx.font = '20px Arial';
  ctx.fillText(`Score: ${score}`, 10, 20);

  requestAnimationFrame(gameLoop);
}

// Start the game when the user clicks "Start"
startGame();

