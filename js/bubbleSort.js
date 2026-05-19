class BubbleSort {
    constructor() {
        this.comparacionesAsc = 0;
        this.comparacionesDesc = 0;
        this.pasosBusqueda = 0;
    }

    ordenarAscendente(arr) {
        this.comparacionesAsc = 0;
        let n = arr.length;
        let arrayOrdenado = [...arr];
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                this.comparacionesAsc++;
                if (arrayOrdenado[j] > arrayOrdenado[j + 1]) {
                    // Intercambiar
                    [arrayOrdenado[j], arrayOrdenado[j + 1]] = 
                    [arrayOrdenado[j + 1], arrayOrdenado[j]];
                }
            }
        }
        
        return arrayOrdenado;
    }

    ordenarDescendente(arr) {
        this.comparacionesDesc = 0;
        let n = arr.length;
        let arrayOrdenado = [...arr];
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                this.comparacionesDesc++;
                if (arrayOrdenado[j] < arrayOrdenado[j + 1]) {
                    // Intercambiar
                    [arrayOrdenado[j], arrayOrdenado[j + 1]] = 
                    [arrayOrdenado[j + 1], arrayOrdenado[j]];
                }
            }
        }
        
        return arrayOrdenado;
    }

    buscarNumero(arr, numero) {
        this.pasosBusqueda = 0;
        
        for (let i = 0; i < arr.length; i++) {
            this.pasosBusqueda++;
            if (arr[i] === numero) {
                return {
                    encontrado: true,
                    posicion: i,
                    pasos: this.pasosBusqueda
                };
            }
        }
        
        return {
            encontrado: false,
            posicion: -1,
            pasos: this.pasosBusqueda
        };
    }

    getComparacionesAsc() {
        return this.comparacionesAsc;
    }

    getComparacionesDesc() {
        return this.comparacionesDesc;
    }
}