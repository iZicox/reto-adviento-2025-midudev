/*

//rectangulo apoyado a la izquierda
let result = "";
for (let i = 0; i < 5; i++) {
    for (let j = 0; j <= i; j++) {
        result += "*";
    }
    result += "\n";
}
console.log(result);

// rectangulo invertido apoyado a la izquierda
result = "";
for (let i = 5; i > 0; i--) {
    for (let j = 0; j < i; j++) {
        result += "*";
    }
    result += "\n";
}
console.log(result);

// rectangulo apoyado a la derecha
result = "";
for (let i = 0; i < 5; i++){
    for(let j = 4; j > i; j--){
        result += " ";
    }
    for(let k = 0; k <= i; k++){
        result += "*";
    }
    result += "\n";
}
console.log(result);

// rectangulo invertido apoyado a la derecha
result = "";
for(let i = 0; i < 5; i++){
    for(let j = 0; j < i; j++){
        result += " ";
    }
    for(let k = 5; k > i; k--){
        result += "*";
    }
    result += "\n";
}
console.log(result);
*/


//triangulo incremental por 2

result = "";
let cont = 1;
let aux = 5
for(let i = 1; i < 10; i+=2){
    for(let k = 0; k <= aux; k++){
        result += " ";
    }
    aux--;
    for(let j = 1; j <= i; j++){
       
            if(cont%2 === 0){
            result += "o"
            } else {
            result += "*";
            }
      cont++;
        
        
    }
    result += "\n";
}
console.log(result);


/**
    *
   ***
  *****
 *******
*********
 * 
 */
//     *
//    o*o
//   *o*o*
//  o*o*o*o
// *o*o*o*o*
//     #
/***
 * 
 * Expected:
"    *
   o*o
  *o*o*
 o*o*o*o
*o*o*o*o*
    #"
Actual:
"     *
    o*o
   *o*o*
  o*o*o*o
 *o*o*o*o*
     #"
 * 
 */