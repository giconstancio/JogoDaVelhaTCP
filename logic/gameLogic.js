const winningCombinations = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Linhas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Colunas
  [0, 4, 8], [2, 4, 6]             // Diagonais
];

function isValidMove(board, position, currentTurn, playerId) {
  if (currentTurn !== playerId) return false;
  if (position < 0 || position > 8 || board[position] !== null) return false;
  return true;
}

function validateVictory(board, playerId) {
  return winningCombinations.some(combination => {
    return combination.every(index => board[index] === playerId);
  });
}

function verifyDraw(board) {
  return board.every(cell => cell !== null);
}

module.exports = {
  isValidMove,
  validateVictory,
  verifyDraw
};