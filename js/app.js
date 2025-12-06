/*-------------------------------- Constants --------------------------------*/

// all the possible ways to win
const winningCombos = [
  [0, 1, 2], // top row
  [3, 4, 5], // middle row
  [6, 7, 8], // bottom row
  [0, 3, 6], // left column
  [1, 4, 7], // middle column
  [2, 5, 8], // right column
  [0, 4, 8], // diagonal top left to bottom right
  [2, 4, 6]  // diagonal top right to bottom left
];

/*---------------------------- Variables (state) ----------------------------*/

let board;    // the game board
let turn;     // whose turn it is (X or O)
let winner;   // if someone won
let tie;      // if it's a tie

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.getElementById('message');
const resetBtnEl = document.getElementById('reset');

/*-------------------------------- Functions --------------------------------*/

function init() {
  // start with empty board
  board = ['', '', '', '', '', '', '', '', ''];
  turn = 'X';  // X goes first
  winner = false;
  tie = false;
  
  render();
}

function render() {
  updateBoard();
  updateMessage();
}

function updateBoard() {
  // update each square on the page to match the board array
  board.forEach((cell, index) => {
    const squareEl = squareEls[index];
    if (cell === 'X') {
      squareEl.textContent = 'X';
    } else if (cell === 'O') {
      squareEl.textContent = 'O';
    } else {
      squareEl.textContent = '';  // empty square
    }
  });
}

function updateMessage() {
  // show different messages based on game state
  if (winner === false && tie === false) {
    messageEl.textContent = `It's ${turn}'s turn`;
  } else if (winner === false && tie === true) {
    messageEl.textContent = "It's a tie!";
  } else {
    messageEl.textContent = `${turn} wins!`;  // turn will be the winner since they just played
  }
}

function placePiece(index) {
  // put the current player's piece on the board
  board[index] = turn;
}

function checkForWinner() {
  // check all the winning combinations
  winningCombos.forEach((combo) => {
    const firstPos = board[combo[0]];
    const secondPos = board[combo[1]];
    const thirdPos = board[combo[2]];
    
    // if all three positions have the same value (and it's not empty), we have a winner!
    if (firstPos !== '' && firstPos === secondPos && firstPos === thirdPos) {
      winner = true;
    }
  });
}

function checkForTie() {
  // if someone already won, no need to check for tie
  if (winner === true) {
    return;
  }
  
  // if there are no empty spaces left, it's a tie
  if (board.includes('')) {
    tie = false;
  } else {
    tie = true;
  }
}

function switchPlayerTurn() {
  // don't switch if game is over
  if (winner === true) {
    return;
  }
  
  // flip between X and O
  if (turn === 'X') {
    turn = 'O';
  } else {
    turn = 'X';
  }
}

function handleClick(event) {
  // get which square was clicked
  const squareIndex = parseInt(event.target.id);
  
  // can't click on a square that's already taken
  if (board[squareIndex] === 'X' || board[squareIndex] === 'O') {
    return;
  }
  
  // can't click if game is already over
  if (winner === true) {
    return;
  }
  
  // do all the game logic
  placePiece(squareIndex);
  checkForWinner();
  checkForTie();
  switchPlayerTurn();
  render();  // update the display
}

/*----------------------------- Event Listeners -----------------------------*/

// add click listeners to all the squares
squareEls.forEach((square) => {
  square.addEventListener('click', handleClick);
});

// reset button
resetBtnEl.addEventListener('click', init);

// start the game
init();

