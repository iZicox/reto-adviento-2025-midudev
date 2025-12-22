/**
 * @param {string} s - The string to check
 * @returns {number} The maximum depth of the magic
 */
function maxDepth(s) {
  let open = 0;
  let max = 0;
  let sArray = s.split("");

  for(let i = 0; i < sArray.length; i++ ){
    if(sArray[i] === "["){
      open++;
    }else{
      open--
    }

    if(open < 0) return -1;
    max = Math.max(open,max);
  }
  if(open != 0) return -1;

  return max
}