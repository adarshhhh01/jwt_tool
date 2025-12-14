const board = document.querySelector(".board");
const blockHeight = 50;
const blockWidth = 50;
const startbutton = document.querySelector(".btn-start");
const modal = document.querySelector(".modal");
const startGameModel = document.querySelector(".start-game");
const RestartGameModal = document.querySelector(".restart-game");
const RestartButton = document.querySelector(".btn-restart");
const highScoreElement = document.querySelector("#high-score")
const scoreElement = document.querySelector('#score');
const timeElement = document.querySelector('#time')


const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);
let intervalId = null;
let timerIntervalId = null
let food = {
    x: Math.floor(Math.random() * rows),
    y: Math.floor(Math.random() * cols),
};
let score = 0;
let highScore = localStorage.getItem("highScore") || 0
const blocks = [];
let time = `00-00`
highScoreElement.innerHTML=highScore

let snake = [
    {
        x: 1,
        y: 3,
    },
];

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

    // blocks[`${food.x}-${food.y}`].classList.remove("food")
    // food = { x: Math.floor(Math.random() * rows), y: Math.floor(Math.random() * cols) }
    blocks[`${food.x}-${food.y}`].classList.add("food");

    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 };
    } else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 };
    } else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y };
    } else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y };
    }
    //wall collision
    if (head.x < 0 || head.x >= rows || head.y >= cols ||snake.some(seg => seg.x === head.x && seg.y === head.y)){
        clearInterval(intervalId);
        modal.style.display = "flex";
        startGameModel.style.display = "none";
        RestartGameModal.style.display = "flex";
        return;
    }
    //food consume here
    if (head.x === food.x && head.y === food.y) {
        blocks[`${food.x}-${food.y}`].classList.remove("food");
        food = {
            x: Math.floor(Math.random() * rows),
            y: Math.floor(Math.random() * cols),
        };
        snake.unshift(head);
        score+=10; 
        scoreElement.innerText =score


        if(score>highScore){
            highScore=score
            localStorage.setItem("highScore" , highScore.toString())
            highScoreElement.innerText= highScore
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



startbutton.addEventListener("click", () => {
    modal.style.display = "none";
    intervalId = setInterval(() => {
        render();
    }, 300);
    timerIntervalId = setInterval(()=>{
        let [min, sec] = time.split("-").map(Number);
        if(sec==59){
            min+=1
            sec=0
        }else{
            sec+=1
        }
        time = `${min}-${sec}`
        timeElement.innerText = time
    },1000)
});

RestartButton.addEventListener("click", RestartGame);

function RestartGame() {
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    snake.forEach((segment) => {
        blocks[`${segment.x}-${segment.y}`].classList.remove("fill");
    });
    modal.style.display = "none";
    snake = [
        {
            x: 1,
            y: 3,
        },
    ];
    score = 0
    time= `00:00`
    highScoreElement.innerHTML=highScore
    scoreElement.innerHTML = score
    timeElement.innerHTML = time
    food = {
        x: Math.floor(Math.random() * rows),
        y: Math.floor(Math.random() * cols),
    };
    intervalId = setInterval(() => {
        render();
    }, 100);
}



addEventListener("keydown", (event) => {
    if (event.key === "ArrowUp") {
        direction = "up";
    } else if (event.key === "ArrowDown") {
        direction = "down";
    } else if (event.key === "ArrowRight") {
        direction = "right";
    } else if (event.key === "ArrowLeft") {
        direction = "left";
    }
});
