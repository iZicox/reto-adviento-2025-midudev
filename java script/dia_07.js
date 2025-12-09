function arbol(height, ornament, frequency) {
    let result = "";
    let contOrnament = 1;
    let aux = height;
    for(let i = 1; i < (height*2); i+=2){
        for(let k = 2; k <= aux; k++){
            result += " ";
        }
        aux--;
        for(let j = 1; j <= i; j++){
        
                if(contOrnament % frequency === 0){
                result += ornament;
                } else {
                result += "*";
                }
        contOrnament++;  
        }
        result += "\n";
    }
    for(let i = 1; i < height; i++){
        result += " ";
    }
    result += "#";
    return result;
}
console.log(arbol(3,"@", 3));
//     *
//    o*o
//   *o*o*
//  o*o*o*o
// *o*o*o*o*
//     #
//1,3,5,7,9