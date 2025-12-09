package dia_07;

public class Main {
	/**
	 * ¡Es hora de decorar el árbol de Navidad 🎄! Escribe una función que reciba:

height → la altura del árbol (número de filas).
ornament → el carácter del adorno (por ejemplo, "o" o "@").
frequency → cada cuántas posiciones de asterisco aparece el adorno.
El árbol se dibuja con asteriscos *, pero cada frequency posiciones, el asterisco se reemplaza por el adorno.

El conteo de posiciones empieza en 1, desde la copa hasta la base, de izquierda a derecha. Si frequency es 2, los adornos aparecen en las posiciones 2, 4, 6, etc.

El árbol debe estar centrado y tener un tronco # de una línea al final.

🧩 Ejemplos
drawTree(5, 'o', 2)
//     *
//    o*o
//   *o*o*
//  o*o*o*o
// *o*o*o*o*
//     #

drawTree(3, '@', 3)
//   *
//  *@*
// *@**@
//   #

drawTree(4, '+', 1)
//    +
//   +++
//  +++++
// +++++++
//    #*/

	public static void main(String[] args) {
		// TODO Auto-generated method stub
		String resultado = "";
		for(int i = 0; i < 5; i++) {
			for(int j = 5; j > i; j--) {
				resultado += " ";
			}
			for(int k = 0; k <= i; k++) {
				resultado += "*";
				
			}
			resultado += "\n";
		}
		System.out.println(resultado);
	}
	

}
