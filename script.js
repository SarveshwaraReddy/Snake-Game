const board = document.querySelector(".board");
let startbtn = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
let startgamemodal = document.querySelector(".start-game");
let gameovermodal = document.querySelector(".game-over");
let restart = document.querySelector(".btn-restart");

let highScoreElement = document.querySelector("#high-score");
let scoreElement = document.querySelector("#score");
let timeElement = document.querySelector("#time");

const blockSize = 60;

let highScore = localStorage.getItem("highScore") || 0;
let score = 0;
let time = `00-00`;

highScoreElement.innerText = highScore;

let cols = Math.floor(board.clientWidth / blockSize);
let rows = Math.floor(board.clientHeight / blockSize);

let intervelID = null;
let timerIntervelId = null;

let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

board.innerHTML = "";

let blocks = [];
let snake = [
  {
    x: 1,
    y: 3,
  },
];

let direction = "down";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    let block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    blocks[`${row} - ${col}`] = block;
  }
}

function render() {
  let head = null;
  blocks[`${food.x} - ${food.y}`].classList.add("food");

  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  }

  // Wall Collison Logic
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(intervelID);
    modal.style.display = "flex";
    startgamemodal.style.display = "none";
    gameovermodal.style.display = "flex";
    return;
  }
// Self-collision: check if head hits any body segment
const hitSelf = snake.some(segment => head.x === segment.x && head.y === segment.y);
if (hitSelf) {
  clearInterval(intervelID);
  modal.style.display = "flex";
  startgamemodal.style.display = "none";
  gameovermodal.style.display = "flex";clearInterval(intervelID);
  clearInterval(timerIntervelId);
  return;
}
  // Food Consume Logic
  if (head.x == food.x && head.y == food.y) {
    blocks[`${food.x} - ${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x} - ${food.y}`].classList.add("food");
    snake.unshift(head);
    score += 10;
    scoreElement.innerText = score;

    if (score > highScore) {
      highScore = score;
      localStorage.setItem("highScore", highScore.toString());
    }
  }

  snake.forEach((segment) => {
    blocks[`${segment.x} - ${segment.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();
  snake.forEach((segment) => {
    blocks[`${segment.x} - ${segment.y}`].classList.add("fill");
  });
}
//start button
startbtn.addEventListener("click", () => {
  modal.style.display = "none";
  intervelID = setInterval(() => {
    render();
  }, 300);
  timerIntervelId = setInterval(() => {
    let [min, sec] = time.split("-").map(Number);

    if (sec == 59) {
      min += 1;
      sec = 0;
    } else {
      sec += 1;
    }

    time = `${min}-${sec}`;
    timeElement.innerText = time;
  }, 1000);
});

//Restart Button
restart.addEventListener("click", restartGame);

function restartGame() {
  blocks[`${food.x} - ${food.y}`].classList.remove("food");
  snake.forEach((segment) => {
    direction = "down";
    blocks[`${segment.x} - ${segment.y}`].classList.remove("fill");
  });

  score = 0;
  time = `00-00`;
  scoreElement.innerText = score;
  timeElement.innerText = time;
  highScoreElement.innerText = highScore;

  modal.style.display = "none";
  snake = [{ x: 1, y: 3 }];
  food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
  };
  intervelID = setInterval(() => {
    render();
  }, 300);
}

addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    direction = "up";
  } else if (event.key === "ArrowRight") {
    direction = "right";
  } else if (event.key === "ArrowLeft") {
    direction = "left";
  } else if (event.key === "ArrowDown") {
    direction = "down";
  }
});
