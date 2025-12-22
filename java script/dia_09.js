/**
 * @param {string} board - Represent the board situation
 * @param {string} moves - Movement direction
 * @returns {'fail' | 'crash' | 'success'}
 */
function moveReno(board, moves) {
  //variables
  const robotRenoSymbol = '@';
  const successSymbol = '*';
  const obstacleSymbol = '#';

  //convertir board en array
  const boardArray = [];
  const rows = board.trim().split('\n').filter(row => row !== '');
  rows.forEach(row => boardArray.push(row.split('')));

  //ubicacion reno
  let renoRowIndex = boardArray.findIndex(row => row.includes(robotRenoSymbol));
  let renoColIndex = boardArray[renoRowIndex].findIndex(col => col === robotRenoSymbol);
  
  // movimientos
  const moveArray = moves.toLowerCase().split("");
  const movementsOperations = {
    "u": () => renoRowIndex--,
    "r": () => renoColIndex++,
    "d": () => renoRowIndex++,
    "l": () => renoColIndex--
  };

  for(let i = 0; i < moveArray.length; i++){
    const moveType = moveArray[i];
    movementsOperations[moveType]();

    if (renoRowIndex < 0 || renoRowIndex >= boardArray.length || renoColIndex < 0 || renoColIndex >= boardArray[0].length) return "crash";

    const characterFound = boardArray[renoRowIndex]?.[renoColIndex];

    if(!characterFound || characterFound === obstacleSymbol) return "crash";
    if(characterFound === successSymbol) return "success";
  }
  return 'fail';
}