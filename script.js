const board = document.querySelector(".board");
const modal = document.querySelector(".modal");
const startBtn = document.querySelector(".btn-start");
const startGame = document.querySelector(".start-game");
const gameOver = document.querySelector(".game-over");
const restartBtn = document.querySelector(".restart");
const highScoreElement = document.querySelector("#high-score")
const scoreElement = document.querySelector("#score")
const timeElement = document.querySelector("#time")

let highScore = localStorage.getItem("highScore") || 0
let score = 0;
let time = '00-00'

highScoreElement.innerText = highScore

const blockHeight = 50;
const blockWidth = 50;

const rows = Math.floor(board.clientHeight / blockHeight);
const cols = Math.floor(board.clientWidth / blockWidth);
let interval = null;
let timeInterval = null;

const blocks = [];
let snake = [
  {
    x: 1,
    y: 3,
  },
];
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};

let direction = "down";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    // block.innerText = `${row}-${col}`;
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
  let head = null;

  blocks[`${food.x}-${food.y}`].classList.add("food");

  if (direction === "left") {
    head = {
      x: snake[0].x,
      y: snake[0].y - 1,
    };
  } else if (direction === "right") {
    head = {
      x: snake[0].x,
      y: snake[0].y + 1,
    };
  } else if (direction === "down") {
    head = {
      x: snake[0].x + 1,
      y: snake[0].y,
    };
  } else if (direction === "up") {
    head = {
      x: snake[0].x - 1,
      y: snake[0].y,
    };
  }

// game-over logic
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    clearInterval(interval);

    modal.style.display = "flex";
    gameOver.style.display = "block";
    startGame.style.display = "none";
    return;
  }

//   Food consume logic
  if (head.x === food.x && head.y === food.y) {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);

    score += 10;
    scoreElement.innerText = score

    if(score > highScore) {
        highScore = score;
        localStorage.setItem("highScore", highScore.toString())
    }
  }

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
  });

  snake.unshift(head);
  snake.pop();

  snake.forEach((segment) => {
    blocks[`${segment.x}-${segment.y}`].classList.add("fill");
  });
}

// game-start logic
startBtn.addEventListener("click", () => {
  modal.style.display = "none";
  interval = setInterval(() => {
    render();
  }, 400);
});

restartBtn.addEventListener("click", restart);

// Restart logic
function restart() {
    blocks[`${food.x}-${food.y}`].classList.remove("food")
    snake.forEach((segment)=> {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill")
    })

    score = 0
    time = `00-00`;

    scoreElement.innerText = score
    highScoreElement.innerText = highScore
    timeElement.innerText = time

  modal.style.display = "none";
  direction = "down";
  snake = [
    {
      x: 1,
      y: 3,
    },
  ];
  food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    interval = setInterval(() => {
    render();
  }, 400);
}

timeInterval = setInterval(()=> {
  let [min, sec] = time.split("-").map(Number)

  if(sec == 59) {
    min += 1;
    sec = 0;
  }
  else {
    sec += 1;
  }

  time = `${min}-${sec}`
  timeElement.innerText = time
}, 1000)

addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    direction = "left";
  } else if (event.key === "ArrowRight") {
    direction = "right";
  } else if (event.key === "ArrowDown") {
    direction = "down";
  } else if (event.key === "ArrowUp") {
    direction = "up";
  }
});
