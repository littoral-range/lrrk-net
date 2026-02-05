import { createInitialState, setDirection, step } from './snakeLogic.js';

const TICK_MS = 140;
const keyDirection = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  w: 'up',
  s: 'down',
  a: 'left',
  d: 'right',
};

const gridEl = document.querySelector('#grid');
const scoreEl = document.querySelector('#score');
const statusEl = document.querySelector('#status');
const restartEl = document.querySelector('#restart');
const controlButtons = document.querySelectorAll('[data-direction]');

let state = createInitialState(16);
let timerId;

function start() {
  render();
  clearInterval(timerId);
  timerId = setInterval(() => {
    state = step(state);
    render();
    if (state.gameOver || state.food === null) {
      clearInterval(timerId);
    }
  }, TICK_MS);
}

function restart() {
  state = createInitialState(16);
  start();
}

function render() {
  const { size, snake, food, score, gameOver } = state;
  gridEl.style.setProperty('--size', size);
  scoreEl.textContent = String(score);

  if (gameOver) {
    statusEl.textContent = 'Game over. Press restart to play again.';
  } else if (food === null) {
    statusEl.textContent = 'You win! Board is full.';
  } else {
    statusEl.textContent = '';
  }

  const snakeSet = new Set(snake.map(({ x, y }) => `${x},${y}`));
  const cells = [];

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const isFood = food && food.x === x && food.y === y;
      const classes = ['cell'];
      if (snakeSet.has(`${x},${y}`)) classes.push('snake');
      if (isFood) classes.push('food');
      cells.push(`<div class="${classes.join(' ')}"></div>`);
    }
  }

  gridEl.innerHTML = cells.join('');
}

function handleDirection(direction) {
  state = setDirection(state, direction);
}

document.addEventListener('keydown', (event) => {
  const direction = keyDirection[event.key.toLowerCase?.() ?? event.key];
  if (!direction) return;
  event.preventDefault();
  handleDirection(direction);
});

restartEl.addEventListener('click', restart);
controlButtons.forEach((button) => {
  button.addEventListener('click', () => {
    handleDirection(button.dataset.direction);
  });
});

start();
