import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  setDirection,
  step,
  placeFood,
} from './snakeLogic.js';

test('snake moves forward by one cell', () => {
  const initial = createInitialState(8);
  const next = step(initial, () => 0);
  assert.deepEqual(next.snake[0], { x: initial.snake[0].x + 1, y: initial.snake[0].y });
  assert.equal(next.snake.length, initial.snake.length);
});

test('snake grows and score increases after eating food', () => {
  const initial = {
    size: 8,
    snake: [{ x: 2, y: 2 }, { x: 1, y: 2 }],
    direction: 'right',
    pendingDirection: 'right',
    food: { x: 3, y: 2 },
    score: 0,
    gameOver: false,
  };

  const next = step(initial, () => 0);
  assert.equal(next.snake.length, 3);
  assert.equal(next.score, 1);
  assert.notDeepEqual(next.food, initial.food);
});

test('snake cannot reverse direction instantly', () => {
  const initial = createInitialState(8);
  const attempted = setDirection(initial, 'left');
  assert.equal(attempted.pendingDirection, 'right');
});

test('snake dies on wall collision', () => {
  const initial = {
    size: 4,
    snake: [{ x: 3, y: 1 }, { x: 2, y: 1 }],
    direction: 'right',
    pendingDirection: 'right',
    food: { x: 0, y: 0 },
    score: 0,
    gameOver: false,
  };

  const next = step(initial, () => 0);
  assert.equal(next.gameOver, true);
});

test('food placement avoids snake body', () => {
  const snake = [
    { x: 0, y: 0 },
    { x: 1, y: 0 },
    { x: 2, y: 0 },
  ];
  const food = placeFood(4, snake, () => 0);
  assert.notEqual(`${food.x},${food.y}`, '0,0');
  assert.notEqual(`${food.x},${food.y}`, '1,0');
  assert.notEqual(`${food.x},${food.y}`, '2,0');
});
