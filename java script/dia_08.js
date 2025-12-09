/**
 * @param {string} toy - The toy to find the first unique one letter
 * @returns {string} The first unique letter in the toy
 */

function findUniqueToy(toy) {

  const minuscula = toy.toLowerCase()
  let result = "";

  if(toy.length === 1){return toy}

  function esRepetida(letra,palabra){
    let cont = 0
    for(let i = 0; i < palabra.length; i++){
      if(letra === palabra[i]){
        cont++;
        if(cont > 1){return true}
      }
    }
    return false
  }

  for(let i = 0; i < minuscula.length; i++){
    if(!esRepetida(minuscula[i],minuscula)){
      result += toy[i]
      return result
    }
  }
  console.log(toy.length)
  return ''
}

const palabras = {}



/*

Escribe una función que reciba un string y devuelva la primera letra que no se repite, ignorando mayúsculas y minúsculas al contar, pero devolviendo la letra tal como aparece en el string.

Si no hay ninguna, devuelve una cadena vacía ("").

Ejemplos:

findUniqueToy('Gift') // 'G'
// ℹ️ La G es la primera letra que no se repite
// y la devolvemos tal y como aparece

findUniqueToy('sS') // ''
// ℹ️ Las letras se repiten, ya que no diferencia mayúsculas

findUniqueToy('reindeeR') // 'i'
// ℹ️ La r se repite (aunque sea en mayúscula)
// y la e también, así que la primera es la 'i'

// Más casos:
findUniqueToy('AaBbCc') // ''
findUniqueToy('abcDEF') // 'a'
findUniqueToy('aAaAaAF') // 'F'
findUniqueToy('sTreSS') // 'T'
findUniqueToy('z') // 'z'
 */