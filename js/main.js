// Variables globales
let numeros = [];
const bubbleSort = new BubbleSort();

// Partículas 3D mejoradas
function crearParticulas() {
    const particlesContainer = document.querySelector('.particles');
    for (let i = 0; i < 80; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = particle.style.height = Math.random() * 8 + 2 + 'px';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = Math.random() * 25 + 15 + 's';
        particlesContainer.appendChild(particle);
    }
}

// Inicialización
window.addEventListener('load', () => {
    crearParticulas();
    inicializarCanvas();
    dibujarCirculos();
    generarDiagramaFlujo();
});

// Código Java
const codigoJava = `import java.util.ArrayList;
import java.util.Arrays;
import java.util.Scanner;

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

    public int[] ordenarAscendente() {
        int n = arreglo.length;
        int[] ordenado = arreglo.clone();
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                comparacionesAsc++;
                if (ordenado[j] > ordenado[j + 1]) {
                    int temp = ordenado[j];
                    ordenado[j] = ordenado[j + 1];
                    ordenado[j + 1] = temp;
                }
            }
        }
        return ordenado;
    }

    public int[] ordenarDescendente() {
        int n = arreglo.length;
        int[] ordenado = arreglo.clone();
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                comparacionesDesc++;
                if (ordenado[j] < ordenado[j + 1]) {
                    int temp = ordenado[j];
                    ordenado[j] = ordenado[j + 1];
                    ordenado[j + 1] = temp;
                }
            }
        }
        return ordenado;
    }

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

    public int getComparacionesAsc() {
        return comparacionesAsc;
    }

    public int getComparacionesDesc() {
        return comparacionesDesc;
    }

    public int getPasosBusqueda() {
        return pasosBusqueda;
    }

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        ArrayList<Integer> listaNumeros = new ArrayList<>();
        
        System.out.println("=== PROGRAMA DE ORDENAMIENTO BURBUJA ===");
        System.out.println("Ingrese números (0 para terminar):");
        
        while (true) {
            System.out.print("Número: ");
            int numero = scanner.nextInt();
            
            if (numero == 0 && !listaNumeros.isEmpty()) break;
            if (numero == 0) continue;
            
            listaNumeros.add(numero);
            int[] arreglo = listaNumeros.stream()
                .mapToInt(Integer::intValue)
                .toArray();
            
            OrdenamientoBurbuja ob = new OrdenamientoBurbuja(arreglo);
            
            System.out.println("\\nAscendente: " + 
                Arrays.toString(ob.ordenarAscendente()));
            System.out.println("Descendente: " + 
                Arrays.toString(ob.ordenarDescendente()));
            System.out.println("Comparaciones Asc: " + 
                ob.getComparacionesAsc());
            System.out.println("Comparaciones Desc: " + 
                ob.getComparacionesDesc());
            
            System.out.print("\\nBuscar número: ");
            int buscar = scanner.nextInt();
            int pos = ob.buscarNumero(buscar);
            
            if (pos != -1) {
                System.out.println("Encontrado en posición: " + (pos + 1));
                System.out.println("Pasos: " + ob.getPasosBusqueda());
            } else {
                System.out.println("No encontrado");
            }
        }
        scanner.close();
    }
}`;

// Modal mejorado para números aleatorios
function agregarMultiples() {
    // Crear overlay
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    
    // Crear contenido del modal
    overlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <i class="fas fa-dice-d6"></i>
                <h3>Generar Números Aleatorios</h3>
                <p>Configure la cantidad de números a generar</p>
            </div>
            <div class="modal-body">
                <div class="modal-input-group">
                    <input type="number" class="modal-input" id="modalCantidad" 
                           placeholder="Cantidad" min="1" max="50" value="5">
                    <input type="number" class="modal-input" id="modalMin" 
                           placeholder="Mínimo" value="1">
                    <input type="number" class="modal-input" id="modalMax" 
                           placeholder="Máximo" value="100">
                </div>
                <div class="modal-actions">
                    <button class="btn btn-modal-primary" onclick="confirmarAleatorios()">
                        <i class="fas fa-check"></i> Generar
                    </button>
                    <button class="btn btn-modal-secondary" onclick="cerrarModal()">
                        <i class="fas fa-times"></i> Cancelar
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(overlay);
    
    // Focus en el input
    setTimeout(() => {
        document.getElementById('modalCantidad').focus();
    }, 100);
    
    // Cerrar con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') cerrarModal();
    });
    
    // Cerrar click fuera
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) cerrarModal();
    });
}

function confirmarAleatorios() {
    const cantidad = parseInt(document.getElementById('modalCantidad').value);
    const min = parseInt(document.getElementById('modalMin').value);
    const max = parseInt(document.getElementById('modalMax').value);
    
    if (isNaN(cantidad) || cantidad < 1 || cantidad > 50) {
        mostrarNotificacion('Ingrese una cantidad válida (1-50)', 'error');
        return;
    }
    
    for (let i = 0; i < cantidad; i++) {
        numeros.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    
    actualizarDisplay();
    dibujarCirculos();
    cerrarModal();
    mostrarNotificacion(`¡${cantidad} números aleatorios generados exitosamente!`, 'success');
}

function cerrarModal() {
    const overlay = document.querySelector('.modal-overlay');
    if (overlay) {
        overlay.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => overlay.remove(), 300);
    }
}

function agregarNumero() {
    const input = document.getElementById('numeroInput');
    const numero = parseInt(input.value);
    
    if (!isNaN(numero)) {
        numeros.push(numero);
        input.value = '';
        actualizarDisplay();
        dibujarCirculos();
        
        // Efecto de brillo en el botón
        const btn = document.querySelector('.btn-primary');
        btn.style.boxShadow = '0 0 30px rgba(139, 92, 246, 0.6)';
        setTimeout(() => {
            btn.style.boxShadow = '0 10px 30px rgba(139, 92, 246, 0.3)';
        }, 300);
    } else {
        mostrarNotificacion('Por favor ingrese un número válido', 'error');
    }
}

function actualizarDisplay() {
    const display = document.getElementById('numerosActuales');
    
    if (numeros.length === 0) {
        display.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-inbox"></i>
                <p>No hay números ingresados aún</p>
            </div>`;
        return;
    }
    
    display.innerHTML = numeros.map((num, index) => 
        `<div class="numero-tag" style="animation-delay: ${index * 0.05}s" 
              title="Posición ${index + 1}">${num}</div>`
    ).join('');
}

function ordenarAscendente() {
    if (numeros.length === 0) {
        mostrarNotificacion('Ingrese números primero', 'error');
        return;
    }
    
    if (numeros.length < 2) {
        mostrarNotificacion('Se necesitan al menos 2 números para ordenar', 'error');
        return;
    }
    
    const ascendente = bubbleSort.ordenarAscendente([...numeros]);
    mostrarResultado('ascendenteResult', ascendente, 'asc');
    document.getElementById('comparacionesAsc').innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; justify-content: center;">
            <i class="fas fa-chart-line" style="color: #f59e0b;"></i>
            <span>Total de <strong>comparaciones</strong> realizadas: 
                  <span style="color: #f59e0b; font-size: 1.3rem;">${bubbleSort.getComparacionesAsc()}</span></span>
        </div>`;
    
    generarPruebaEscritorio('ascendente');
    mostrarNotificacion('¡Ordenamiento ascendente completado!', 'success');
}

function ordenarDescendente() {
    if (numeros.length === 0) {
        mostrarNotificacion('Ingrese números primero', 'error');
        return;
    }
    
    if (numeros.length < 2) {
        mostrarNotificacion('Se necesitan al menos 2 números para ordenar', 'error');
        return;
    }
    
    const descendente = bubbleSort.ordenarDescendente([...numeros]);
    mostrarResultado('descendenteResult', descendente, 'desc');
    document.getElementById('comparacionesDesc').innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px; justify-content: center;">
            <i class="fas fa-chart-line" style="color: #f59e0b;"></i>
            <span>Total de <strong>comparaciones</strong> realizadas: 
                  <span style="color: #f59e0b; font-size: 1.3rem;">${bubbleSort.getComparacionesDesc()}</span></span>
        </div>`;
    
    generarPruebaEscritorio('descendente');
    mostrarNotificacion('¡Ordenamiento descendente completado!', 'success');
}

function mostrarResultado(elementId, array, tipo) {
    const element = document.getElementById(elementId);
    
    if (array.length === 0) {
        element.innerHTML = '<div class="empty-result"><p>No hay números para mostrar</p></div>';
        return;
    }
    
    let html = '<div class="vertical-list">';
    array.forEach((num, index) => {
        html += `
            <div class="vertical-item" style="animation: slideInLeft ${0.3 + index * 0.1}s ease">
                <span class="index-badge">[${index}]</span>
                <span class="number-badge ${tipo}">${num}</span>
                ${index < array.length - 1 ? '<i class="fas fa-chevron-down" style="color: rgba(255,255,255,0.3); margin-left: auto;"></i>' : ''}
            </div>`;
    });
    html += '</div>';
    
    element.innerHTML = html;
}

// Búsqueda mejorada con información detallada
function buscarNumero() {
    const input = document.getElementById('buscarInput');
    const numero = parseInt(input.value);
    
    if (isNaN(numero)) {
        mostrarNotificacion('Ingrese un número para buscar', 'error');
        return;
    }
    
    if (numeros.length === 0) {
        mostrarNotificacion('No hay números en el arreglo', 'error');
        return;
    }
    
    const resultado = bubbleSort.buscarNumero(numeros, numero);
    const resultadoDiv = document.getElementById('resultadoBusqueda');
    const pasosDiv = document.getElementById('pasosBusqueda');
    
    if (resultado.encontrado) {
        resultadoDiv.innerHTML = `
            <div class="search-found">
                <i class="fas fa-check-circle"></i>
                <div class="found-info">
                    <h3>¡Número Encontrado!</h3>
                    <p>El número <strong style="color: #10b981; font-size: 1.3rem;">${numero}</strong> 
                       fue localizado exitosamente</p>
                    <div class="found-details">
                        <div class="found-detail">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Posición: <strong>${resultado.posicion + 1}</strong></span>
                        </div>
                        <div class="found-detail">
                            <i class="fas fa-shoe-prints"></i>
                            <span>Pasos: <strong>${resultado.pasos}</strong></span>
                        </div>
                        <div class="found-detail">
                            <i class="fas fa-list-ol"></i>
                            <span>Índice: <strong>[${resultado.posicion}]</strong></span>
                        </div>
                    </div>
                </div>
            </div>`;
        
        pasosDiv.innerHTML = `
            <div style="text-align: center; padding: 1rem; background: rgba(16, 185, 129, 0.1); 
                 border-radius: 10px; margin-top: 1rem;">
                <i class="fas fa-info-circle" style="color: #10b981;"></i>
                La búsqueda secuencial recorrió <strong style="color: #f59e0b;">${resultado.pasos}</strong> 
                posición(es) para encontrar el número <strong>${numero}</strong>
            </div>`;
    } else {
        resultadoDiv.innerHTML = `
            <div class="search-not-found">
                <i class="fas fa-times-circle"></i>
                <div>
                    <h3>Número No Encontrado</h3>
                    <p>El número <strong style="color: #ef4444;">${numero}</strong> 
                       no existe en el arreglo actual</p>
                </div>
            </div>`;
        
        pasosDiv.innerHTML = `
            <div style="text-align: center; padding: 1rem; background: rgba(239, 68, 68, 0.1); 
                 border-radius: 10px; margin-top: 1rem;">
                <i class="fas fa-info-circle" style="color: #ef4444;"></i>
                Se recorrieron todas las <strong style="color: #f59e0b;">${resultado.pasos}</strong> 
                posiciones sin encontrar el número
            </div>`;
    }
    
    input.value = '';
}

// Visualización circular mejorada
function dibujarCirculos() {
    const canvas = document.getElementById('circleCanvas');
    if (!canvas) return;
    
    const visualizer = new Visualizer('circleCanvas');
    visualizer.dibujarCirculos(numeros);
}

function inicializarCanvas() {
    const canvas = document.getElementById('circleCanvas');
    if (canvas) {
        canvas.width = 700;
        canvas.height = 500;
    }
}

function mostrarCodigo() {
    const codigoPre = document.getElementById('codigoJava');
    const btnText = document.getElementById('btnCodigoText');
    
    if (!codigoPre.style.display || codigoPre.style.display === 'none') {
        codigoPre.textContent = codigoJava;
        codigoPre.style.display = 'block';
        btnText.textContent = 'Ocultar Código Java';
        
        // Animación de entrada
        codigoPre.style.animation = 'slideDown 0.5s ease';
        codigoPre.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        codigoPre.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => {
            codigoPre.style.display = 'none';
        }, 300);
        btnText.textContent = 'Mostrar Código Java';
    }
}

// Generar prueba de escritorio detallada
function generarPruebaEscritorio(tipo) {
    const pruebaDiv = document.getElementById('pruebaEscritorio');
    let prueba = '';
    
    prueba += '╔══════════════════════════════════════════════════════════════╗\n';
    prueba += '║         PRUEBA DE ESCRITORIO - DIAGRAMA DE FLUJO           ║\n';
    prueba += '╠══════════════════════════════════════════════════════════════╣\n';
    prueba += `║  Algoritmo: Ordenamiento Burbuja ${tipo === 'ascendente' ? 'Ascendente' : 'Descendente'}\n`;
    prueba += `║  Elementos: ${numeros.length} números\n`;
    prueba += '╚══════════════════════════════════════════════════════════════╝\n\n';
    
    if (tipo === 'ascendente') {
        prueba += generarPasosBurbuja([...numeros], 'asc');
    } else {
        prueba += generarPasosBurbuja([...numeros], 'desc');
    }
    
    pruebaDiv.innerHTML = `<pre>${prueba}</pre>`;
    
    // Scroll al inicio de la prueba
    pruebaDiv.scrollTop = 0;
}

function generarPasosBurbuja(arr, tipo) {
    let pasos = '';
    let array = [...arr];
    let n = array.length;
    let comparaciones = 0;
    
    pasos += '📊 ARREGLO ORIGINAL: [' + array.join(', ') + ']\n\n';
    pasos += '🔄 INICIANDO PROCESO DE ORDENAMIENTO...\n';
    pasos += '═'.repeat(60) + '\n\n';
    
    for (let i = 0; i < n - 1; i++) {
        pasos += `📍 PASADA N°${i + 1}:\n`;
        pasos += `   Estado actual: [${array.join(', ')}]\n`;
        
        for (let j = 0; j < n - i - 1; j++) {
            comparaciones++;
            let condicion = tipo === 'asc' ? 
                array[j] > array[j+1] : 
                array[j] < array[j+1];
            
            pasos += `   ├─ Comparación ${comparaciones}: `;
            pasos += `${array[j]} ${tipo === 'asc' ? '>' : '<'} ${array[j+1]}? `;
            
            if (condicion) {
                pasos += '✅ SÍ → Intercambiar\n';
                let temp = array[j];
                array[j] = array[j+1];
                array[j+1] = temp;
                pasos += `   │  Resultado: [${array.join(', ')}]\n`;
            } else {
                pasos += '❌ NO → Mantener posición\n';
            }
        }
        pasos += `   └─ Fin pasada ${i+1}: [${array.join(', ')}]\n\n`;
    }
    
    pasos += '═'.repeat(60) + '\n\n';
    pasos += `✅ RESULTADO FINAL: [${array.join(', ')}]\n\n`;
    pasos += '📈 ESTADÍSTICAS:\n';
    pasos += `   • Total de comparaciones: ${comparaciones}\n`;
    pasos += `   • Total de pasadas: ${n - 1}\n`;
    pasos += `   • Total de elementos: ${n}\n`;
    pasos += `   • Eficiencia: O(n²)\n`;
    
    return pasos;
}

function generarDiagramaFlujo() {
    const svg = document.getElementById('diagramaFlujo');
    if (!svg) return;

    // viewBox amplio para que todo el contenido quede dentro (hasta 1200 de alto)
    svg.setAttribute('viewBox', '0 0 800 1200');
    svg.style.width = '100%';
    svg.style.height = 'auto';
    svg.style.maxHeight = 'none';
    svg.style.display = 'block';
    
    svg.innerHTML = `
        <defs>
            <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="10" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#6c5ce7"/>
            </marker>
            <filter id="shadow">
                <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="rgba(0,0,0,0.3)"/>
            </filter>
        </defs>
        <!-- Fondo blanco para contraste -->
        <rect width="100%" height="100%" fill="rgba(255,255,255,0.95)"/>
        
        <!-- INICIO -->
        <ellipse cx="400" cy="50" rx="70" ry="30" fill="#8b5cf6" stroke="#6c5ce7" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="55" text-anchor="middle" fill="white" font-weight="bold">INICIO</text>
        
        <!-- Ingresar N números -->
        <rect x="250" y="110" width="300" height="60" rx="15" fill="#6366f1" stroke="#4f46e5" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="145" text-anchor="middle" fill="white" font-weight="bold">Ingresar N números</text>
        <line x1="400" y1="80" x2="400" y2="110" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        
        <!-- Almacenar -->
        <rect x="250" y="200" width="300" height="60" rx="15" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="235" text-anchor="middle" fill="white" font-weight="bold">Almacenar en arreglo</text>
        <line x1="400" y1="170" x2="400" y2="200" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        
        <!-- Decisión orden -->
        <polygon points="400,290 500,360 400,430 300,360" fill="#f59e0b" stroke="#d97706" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="355" text-anchor="middle" fill="white" font-weight="bold" font-size="12">¿Ascendente o</text>
        <text x="400" y="375" text-anchor="middle" fill="white" font-weight="bold" font-size="12">Descendente?</text>
        <line x1="400" y1="260" x2="400" y2="290" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        
        <!-- Rama ascendente -->
        <rect x="80" y="470" width="220" height="50" rx="10" fill="#10b981" stroke="#059669" stroke-width="2" filter="url(#shadow)"/>
        <text x="190" y="500" text-anchor="middle" fill="white" font-weight="bold">Bucle i=0..n-1 (Asc)</text>
        <path d="M 320 400 L 190 470" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="230" y="440" fill="#10b981" font-weight="bold" font-size="11">Ascendente</text>
        
        <!-- Rama descendente -->
        <rect x="500" y="470" width="220" height="50" rx="10" fill="#ef4444" stroke="#dc2626" stroke-width="2" filter="url(#shadow)"/>
        <text x="610" y="500" text-anchor="middle" fill="white" font-weight="bold">Bucle i=0..n-1 (Desc)</text>
        <path d="M 480 400 L 610 470" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="570" y="440" fill="#ef4444" font-weight="bold" font-size="11">Descendente</text>
        
        <!-- Bucle interno común -->
        <rect x="250" y="560" width="300" height="50" rx="10" fill="#06b6d4" stroke="#0891b2" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="590" text-anchor="middle" fill="white" font-weight="bold">Bucle j=0..n-i-1</text>
        <line x1="190" y1="520" x2="350" y2="560" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        <line x1="610" y1="520" x2="450" y2="560" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        
        <!-- Comparación -->
        <polygon points="400,640 480,680 400,720 320,680" fill="#fbbf24" stroke="#f59e0b" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="678" text-anchor="middle" fill="#333" font-weight="bold" font-size="11">¿Intercambiar?</text>
        <line x1="400" y1="610" x2="400" y2="640" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        
        <!-- Intercambiar -->
        <rect x="250" y="760" width="300" height="45" rx="10" fill="#ec4899" stroke="#db2777" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="787" text-anchor="middle" fill="white" font-weight="bold">Intercambiar elementos</text>
        <line x1="400" y1="720" x2="400" y2="760" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="420" y="745" fill="#333" font-weight="bold" font-size="11">SI</text>
        
        <!-- Mostrar resultado -->
        <rect x="250" y="840" width="300" height="45" rx="10" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="867" text-anchor="middle" fill="white" font-weight="bold">Mostrar arreglo ordenado</text>
        <line x1="400" y1="805" x2="400" y2="840" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        
        <!-- Búsqueda -->
        <polygon points="400,920 480,970 400,1020 320,970" fill="#14b8a6" stroke="#0d9488" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="965" text-anchor="middle" fill="white" font-weight="bold" font-size="11">¿Buscar?</text>
        <line x1="400" y1="885" x2="400" y2="920" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        
        <!-- Proceso búsqueda -->
        <rect x="250" y="1060" width="300" height="40" rx="10" fill="#0ea5e9" stroke="#0284c7" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="1080" text-anchor="middle" fill="white" font-weight="bold">Búsqueda secuencial</text>
        <line x1="400" y1="1020" x2="400" y2="1060" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="420" y="1045" fill="#333" font-weight="bold" font-size="11">SI</text>
        
        <!-- FIN -->
        <ellipse cx="400" cy="1150" rx="70" ry="30" fill="#ef4444" stroke="#dc2626" stroke-width="2" filter="url(#shadow)"/>
        <text x="400" y="1155" text-anchor="middle" fill="white" font-weight="bold">FIN</text>
        <line x1="400" y1="1100" x2="400" y2="1120" stroke="#6c5ce7" stroke-width="2" marker-end="url(#arrowhead)"/>
    `;
}

// Notificaciones mejoradas
function mostrarNotificacion(mensaje, tipo) {
    const notificacion = document.createElement('div');
    notificacion.className = `notificacion notificacion-${tipo}`;
    notificacion.innerHTML = `
        <i class="fas fa-${tipo === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${mensaje}
    `;
    
    notificacion.style.cssText = `
        background: ${tipo === 'success' ? 
            'linear-gradient(135deg, #10b981, #059669)' : 
            'linear-gradient(135deg, #ef4444, #dc2626)'};
        box-shadow: 0 20px 50px ${tipo === 'success' ? 
            'rgba(16, 185, 129, 0.4)' : 
            'rgba(239, 68, 68, 0.4)'};
    `;
    
    document.body.appendChild(notificacion);
    
    setTimeout(() => {
        notificacion.style.animation = 'slideOutRight 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        setTimeout(() => notificacion.remove(), 500);
    }, 3000);
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Enter en input de número
    document.getElementById('numeroInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') agregarNumero();
    });
    
    // Enter en input de búsqueda
    document.getElementById('buscarInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') buscarNumero();
    });
    
    // Smooth scroll para navegación
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
});

// Animaciones CSS adicionales
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-20px);
        }
    }
    
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0) rotate(0);
            opacity: 1;
        }
        to {
            transform: translateX(200%) rotate(10deg);
            opacity: 0;
        }
    }
    
    .empty-state {
        width: 100%;
        text-align: center;
        color: rgba(255, 255, 255, 0.3);
        padding: 3rem;
    }
    
    .empty-state i {
        font-size: 4rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    .empty-result {
        text-align: center;
        color: rgba(255, 255, 255, 0.3);
        padding: 2rem;
    }
`;
document.head.appendChild(styleSheet);
