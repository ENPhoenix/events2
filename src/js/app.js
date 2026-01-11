import '../css/style.css';
import goblinImage from '../assets/goblin.png';

class Grid {
  constructor(container) {
    this.container = container;
    this.cells = [];
    this.createGrid();
  }

  createGrid() {
    for (let i = 0; i < 16; i += 1) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.index = i;
      this.container.appendChild(cell);
      this.cells.push(cell);
    }
  }
}

class Goblin {
  constructor(grid, onClick, onMiss) {
    this.grid = grid;
    this.onClick = onClick;
    this.onMiss = onMiss;
    this.currentCell = null;
    this.timeout = null;
  }

  move() {
    this.remove();
    const randomIndex = Math.floor(Math.random() * this.grid.cells.length);
    this.currentCell = this.grid.cells[randomIndex];
    const img = document.createElement('img');
    img.src = goblinImage;
    img.alt = 'Goblin';
    img.className = 'character';
    img.addEventListener('click', () => {
      this.onClick();
      clearTimeout(this.timeout);
      this.remove();
      this.timeout = setTimeout(() => this.move(), 1000);
    });
    this.currentCell.appendChild(img);
    this.timeout = setTimeout(() => {
      this.onMiss();
      this.move();
    }, 1000);
  }

  remove() {
    if (this.currentCell && this.currentCell.firstChild) {
      this.currentCell.removeChild(this.currentCell.firstChild);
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
    this.goblin = new Goblin(this.grid, this.onScore.bind(this), this.onMiss.bind(this));
    this.scoreEl = document.getElementById('score');
    this.missesEl = document.getElementById('misses');
    this.interval = null;
    this.start();
  }

  start() {
    this.goblin.move();
  }

  onScore() {
    this.score += 1;
    this.updateDisplay();
  }

  onMiss() {
    this.misses += 1;
    this.updateDisplay();
    if (this.misses >= 5) {
      this.endGame();
    }
  }

  endGame() {
    clearInterval(this.interval);
    alert(`Игра окончена! Счёт: ${this.score}`);
    this.reset();
  }

  reset() {
    this.score = 0;
    this.misses = 0;
    this.gameOver = false;
    this.updateDisplay();
    this.start();
  }

  updateDisplay() {
    this.scoreEl.textContent = `Счет: ${this.score}`;
    this.missesEl.textContent = `Пропуски: ${this.misses}`;
  }
}

new Game();
