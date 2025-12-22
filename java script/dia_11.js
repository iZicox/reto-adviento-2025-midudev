/**
 * @param {string[]} warehouse - The warehouse layout
 * @returns {number} The count of unwatched gifts
 */
function findUnsafeGifts(warehouse) {
  let warehouseArray=[];

  for(let i = 0; i < warehouse.length; i++){
    warehouseArray [i] = [];
    for(let j = 0; j < warehouse[i].length; j++){
      warehouseArray[i][j] = warehouse[i].charAt(j);
    }
  }

  const directions = [[-1, 0], [0, 1], [1, 0], [0, -1]]
  let response = 0;

  for(let i = 0; i < warehouseArray.length; i++){
    for(let j = 0; j < warehouseArray[i].length; j++){
      let char = warehouseArray[i][j];
      if(char == '*') {
        const is_protected = directions.some(dir => 
          warehouse?.at(i + dir[0])?.at(j + dir[1]) == "#"
        )

        if(!is_protected) response++
      }
    }
  }
  return response

}