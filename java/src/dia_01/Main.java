package dia_01;

import java.util.ArrayList;
import java.util.Arrays;

public class Main {
/*
 * Santa has received a list of gifts, but some are defective. A gift is defective if its name 
 * contains the # character.

Help Santa by writing a function that takes a list of gift names and returns a new list 
that only contains the non-defective gifts.

const gifts1 = ['car', 'doll#arm', 'ball', '#train']
const good1 = filterGifts(gifts1)
console.log(good1)
// ['car', 'ball']

const gifts2 = ['#broken', '#rusty']
const good2 = filterGifts(gifts2)
console.log(good2)
// []

const gifts3 = []
const good3 = filterGifts(gifts3)
console.log(good3)
// []
 * 
 * 
 * */
	public static void main(String[] args) {
		// TODO Auto-generated method stub
		String[] cadena_1 = {"car", "doll#arm", "ball", "#train"};
		String[] cadena_2 = {"#broken","#rusty"};
		String[] cadena_3 = {};
		ArrayList<String> lista = new ArrayList<>();
		
		// array 1
		System.out.print("Primera lista de palabras: ");
		
		int cont = 0;
		for(String w: cadena_1) {
			if(cont == cadena_1.length-1) {
				System.out.print(w + ".\n");
			} else {
				System.out.print(w + ", ");
			}
			
			cont++;
		}
		
		
		
		arreglarArray(cadena_1, lista);
		
		lista.clear();
		System.out.println();
		
		// array 2
		System.out.print("Segunda lista de palabras: ");

		
		cont = 0;
		for(String w: cadena_2) {
			if(cont == cadena_2.length-1) {
				System.out.print(w + ".\n");
			} else {
				System.out.print(w + ", ");
			}
			
			cont++;
		}
		
		arreglarArray(cadena_2, lista);
		
		lista.clear();
		System.out.println();
		
		// array 3
		System.out.print("Tercera lista de palabras: ");

		cont = 0;
		for(String w: cadena_3) {
			if(cont == cadena_3.length-1) {
				System.out.print(w + ".\n");
			} else {
				System.out.print(w + ", ");
			}
			
			cont++;
		}
				
		arreglarArray(cadena_3, lista);
		
		
	}
	
	
	public static boolean revisarCharArray(char[] letras, char valor) {
		
		for(int i = 0; i < letras.length; i++) {
			if(letras[i] == valor) {
				return true;
			}
		}
		
		return false;
	}
	
	public static void arreglarArray(String[] cadena, ArrayList<String> lista) {
		
		
		for(int i = 0; i < cadena.length; i++) {
			
			if(!revisarCharArray(cadena[i].toCharArray(), '#')) {
				
				lista.add(cadena[i]);
				
			}
		}
		try {
			if(lista.get(0) == null) {
				System.out.println();
			}
			
			System.out.print("Lista arreglada: ");
			
			for(int i = 0; i < lista.size(); i++) {
				if(i == lista.size()-1) {
					System.out.print(lista.get(i) + ".\n");
				} else {
					System.out.print(lista.get(i) + ", ");
				}
				
			}
		}catch(Exception e) {
			System.out.println("Vacia");
		}
		
		
		
	}
	

}
