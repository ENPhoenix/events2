import '../css/style.css';
import goblinImage from '../assets/goblin.png';

const GRID_SIZE = 16;
const MAX_MISSES = 5;

class Grid {
  constructor(container) {
    this.container = container;
    this.cells = [];
    this.createGrid();
  }

  createGrid() {
    for (let i = 0; i < GRID_SIZE; i += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.index = i;
      this.container.append(cell);
      this.cells.push(cell);
    }
  }
}

class Goblin {
  constructor(grid, onClick, onTimeout, game) {
    this.grid = grid;
    this.onClick = onClick;
    this.onTimeout = onTimeout;
    this.game = game; // Сохраняем ссылку на игру
    this.currentCell = null;
    this.timeout = null;
    this.previousIndex = -1;
  }

  move() {
    // Проверка на завершение игры перед перемещением
    if (this.game && this.game.gameOver) return;

    this.remove();
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * this.grid.cells.length);
    } while (randomIndex === this.previousIndex);
    this.previousIndex = randomIndex;
    this.currentCell = this.grid.cells[randomIndex];
    const img = document.createElement('img');
    img.src = goblinImage;
    img.alt = 'Goblin';
    img.className = 'character';
    img.addEventListener('click', () => {
      this.onClick();
      clearTimeout(this.timeout);
      this.remove();
      // Проверка перед следующим перемещением
      if (!this.game.gameOver) {
        this.move();
      }
    });
    this.currentCell.append(img);
    this.timeout = setTimeout(() => {
      this.onTimeout();
      // Проверка перед следующим перемещением
      if (!this.game.gameOver) {
        this.move();
      }
    }, 1000);
  }

  remove() {
    if (this.currentCell && this.currentCell.firstChild) {
      this.currentCell.firstChild.remove();
    }
    this.currentCell = null;
  }
}

class Game {
  constructor() {
    this.score = 0;
    this.misses = 0;
    this.gameOver = false;
    this.grid = new Grid(document.getElementById('game'));
    // Передаем this (игру) в конструктор Goblin
    this.goblin = new Goblin(
      this.grid,
      this.onScore.bind(this),
      this.onTimeout.bind(this),
      this,
    );
    this.scoreEl = document.getElementById('score');
    this.missesEl = document.getElementById('misses');
    this.modal = document.getElementById('modal');
    this.modalMessage = document.getElementById('modal-message');
    this.restartBtn = document.getElementById('restart-btn');
    this.restartBtn.addEventListener('click', this.reset.bind(this));
    this.start();
  }

  start() {
    this.goblin.move();
  }

  onScore() {
    this.score += 1;
    this.updateDisplay();
  }

  onTimeout() {
    // Проверка на завершение игры
    if (this.gameOver) return;
    this.misses += 1;
    this.updateDisplay();
    if (this.misses >= MAX_MISSES) {
      this.endGame();
    }
  }

  endGame() {
    this.gameOver = true;
    clearTimeout(this.goblin.timeout);
    this.modalMessage.textContent = `Игра окончена! Счёт: ${this.score}`;
    this.modal.style.display = 'block';
  }

  reset() {
    this.score = 0;
    this.misses = 0;
    this.gameOver = false;
    clearTimeout(this.goblin.timeout);
    this.goblin.remove();
    this.updateDisplay();
    this.modal.style.display = 'none';
    this.start();
  }

  updateDisplay() {
    this.scoreEl.textContent = `Счет: ${this.score}`;
    this.missesEl.textContent = `Пропуски: ${this.misses}`;
  }
}

new Game();
