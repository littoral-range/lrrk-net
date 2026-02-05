export const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

const OPPOSITE_DIRECTION = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left',
};

export function createInitialState(size = 16) {
  const center = Math.floor(size / 2);
  const snake = [
    { x: center, y: center },
    { x: center - 1, y: center },
  ];

  return {
    size,
    snake,
    direction: 'right',
    pendingDirection: 'right',
    food: placeFood(size, snake, () => Math.random()),
    score: 0,
    gameOver: false,
  };
}

export function setDirection(state, nextDirection) {
  if (!DIRECTIONS[nextDirection]) return state;
  if (OPPOSITE_DIRECTION[state.direction] === nextDirection) return state;
  return { ...state, pendingDirection: nextDirection };
}

export function step(state, random = Math.random) {
  if (state.gameOver) return state;

  const direction =
    OPPOSITE_DIRECTION[state.direction] === state.pendingDirection
      ? state.direction
      : state.pendingDirection;

  const move = DIRECTIONS[direction];
  const nextHead = {
    x: state.snake[0].x + move.x,
    y: state.snake[0].y + move.y,
  };

  if (isWallCollision(nextHead, state.size)) {
    return { ...state, direction, gameOver: true };
  }

  const grows = nextHead.x === state.food.x && nextHead.y === state.food.y;
  const bodyToCheck = grows ? state.snake : state.snake.slice(0, -1);
  if (isSnakeCollision(nextHead, bodyToCheck)) {
    return { ...state, direction, gameOver: true };
  }

  const snake = [nextHead, ...state.snake];
  if (!grows) {
    snake.pop();
  }

  return {
    ...state,
    direction,
    pendingDirection: direction,
    snake,
    food: grows ? placeFood(state.size, snake, random) : state.food,
    score: grows ? state.score + 1 : state.score,
  };
}

export function placeFood(size, snake, random = Math.random) {
  const occupied = new Set(snake.map((cell) => `${cell.x},${cell.y}`));
  const freeCells = [];

  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (!occupied.has(`${x},${y}`)) {
        freeCells.push({ x, y });
      }
    }
  }

  if (freeCells.length === 0) {
    return null;
  }

  const index = Math.floor(random() * freeCells.length);
  return freeCells[index];
}

export function isWallCollision(position, size) {
  return (
    position.x < 0 ||
    position.y < 0 ||
    position.x >= size ||
    position.y >= size
  );
}

export function isSnakeCollision(position, snake) {
  return snake.some((cell) => cell.x === position.x && cell.y === position.y);
}
