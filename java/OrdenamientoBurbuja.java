import java.util.ArrayList;
import java.util.Arrays;
import java.util.Scanner;

/**
 * Programa de Ordenamiento Burbuja con búsqueda secuencial
 * Permite ingresar N números enteros y ordenarlos de forma
 * ascendente y descendente
 */
public class OrdenamientoBurbuja {
    private int[] arreglo;
    private int comparacionesAsc;
    private int comparacionesDesc;
    private int pasosBusqueda;

    public OrdenamientoBurbuja(int[] arreglo) {
        this.arreglo = arreglo;
        this.comparacionesAsc = 0;
        this.comparacionesDesc = 0;
        this.pasosBusqueda = 0;
    }

    /**
     * Ordena el arreglo de forma ascendente usando el algoritmo de burbuja
     * @return arreglo ordenado ascendentemente
     */
    public int[] ordenarAscendente() {
        int n = arreglo.length;
        int[] ordenado = arreglo.clone();
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                comparacionesAsc++;
                if (ordenado[j] > ordenado[j + 1]) {
                    // Intercambiar elementos
                    int temp = ordenado[j];
                    ordenado[j] = ordenado[j + 1];
                    ordenado[j + 1] = temp;
                }
            }
        }
        return ordenado;
    }

    /**
     * Ordena el arreglo de forma descendente usando el algoritmo de burbuja
     * @return arreglo ordenado descendentemente
     */
    public int[] ordenarDescendente() {
        int n = arreglo.length;
        int[] ordenado = arreglo.clone();
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                comparacionesDesc++;
                if (ordenado[j] < ordenado[j + 1]) {
                    // Intercambiar elementos
                    int temp = ordenado[j];
                    ordenado[j] = ordenado[j + 1];
                    ordenado[j + 1] = temp;
                }
            }
        }
        return ordenado;
    }

    /**
     * Busca un número en el arreglo original
     * @param numero número a buscar
     * @return posición del número o -1 si no se encuentra
     */
    public int buscarNumero(int numero) {
        pasosBusqueda = 0;
        
        for (int i = 0; i < arreglo.length; i++) {
            pasosBusqueda++;
            if (arreglo[i] == numero) {
                return i;
            }
        }
        return -1;
    }

    // Métodos getter
    public int getComparacionesAsc() {
        return comparacionesAsc;
    }

    public int getComparacionesDesc() {
        return comparacionesDesc;
    }

    public int getPasosBusqueda() {
        return pasosBusqueda;
    }

    /**
     * Método principal que ejecuta el programa
     */
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Integer> listaNumeros = new ArrayList<>();
        
        System.out.println("╔════════════════════════════════════════╗");
        System.out.println("║   PROGRAMA DE ORDENAMIENTO BURBUJA    ║");
        System.out.println("╚════════════════════════════════════════╝");
        System.out.println();
        
        while (true) {
            System.out.print("Ingrese un número entero (0 para terminar): ");
            int numero = scanner.nextInt();
            
            if (numero == 0 && !listaNumeros.isEmpty()) {
                break;
            } else if (numero == 0) {
                System.out.println("Debe ingresar al menos un número.");
                continue;
            }
            
            listaNumeros.add(numero);
            
            // Convertir ArrayList a array
            int[] arreglo = listaNumeros.stream()
                .mapToInt(Integer::intValue)
                .toArray();
            
            OrdenamientoBurbuja ob = new OrdenamientoBurbuja(arreglo);
            
            // Realizar ordenamientos
            int[] ascendente = ob.ordenarAscendente();
            int[] descendente = ob.ordenarDescendente();
            
            // Mostrar resultados de ordenamiento
            System.out.println("\n📊 RESULTADOS DEL ORDENAMIENTO:");
            System.out.println("Ascendente:  " + Arrays.toString(ascendente));
            System.out.println("Descendente: " + Arrays.toString(descendente));
            System.out.println("Comparaciones (Asc):  " + ob.getComparacionesAsc());
            System.out.println("Comparaciones (Desc): " + ob.getComparacionesDesc());
            
            // Búsqueda de números
            System.out.print("\n🔍 Ingrese número a buscar: ");
            int buscar = scanner.nextInt();
            int posicion = ob.buscarNumero(buscar);
            
            if (posicion != -1) {
                System.out.println("✓ Número " + buscar + " encontrado en posición " + (posicion + 1));
                System.out.println("  Pasos realizados: " + ob.getPasosBusqueda());
            } else {
                System.out.println("✗ Número " + buscar + " no encontrado");
                System.out.println("  Pasos realizados: " + ob.getPasosBusqueda());
            }
            
            System.out.println("\n" + "═".repeat(40) + "\n");
        }
        
        System.out.println("¡Gracias por usar el programa!");
        scanner.close();
    }
}