# Libro Abierto — Catálogo v1.0

Motor de búsqueda y ordenamiento para el catálogo unificado de las bibliotecas comunitarias del Valle de Aburrá, desarrollado en JavaScript como producto final de la **Semana 3 (Algoritmia 2 · Sesiones 10, 11 y 12)**.

Implementa desde cero algoritmos de búsqueda (lineal y binaria) y de ordenamiento (Bubble Sort, Selection Sort, Insertion Sort, Merge Sort y Quick Sort), sin depender de `Array.prototype.sort` ni de métodos de búsqueda de arreglos en la aplicación principal.

## Estructura del proyecto

```text
libro-abierto-catalogo/
├── src/
│   ├── muestra.js
│   ├── generador.js
│   ├── busqueda.js
│   ├── ordenamiento.js
│   ├── explorar.js
│   ├── catalogo.js
│   └── laboratorio.js
├── bitacora.md
└── README.md
```

## Requisitos

- Node.js instalado
- Git

## Cómo ejecutar

```bash
# Demostración completa del catálogo v1.0 (búsquedas, Top 10 préstamos, autocompletar y exhibición por año)
node src/catalogo.js

# Laboratorio comparativo de los 5 algoritmos hasta 100.000 libros
node src/laboratorio.js

# Exploración, trazas y pruebas individuales por MiniReto
node src/explorar.js
```

## Algoritmos implementados en Libro Abierto v1.0

| Algoritmo | Complejidad temporal | Memoria adicional | Estabilidad | Uso en Libro Abierto |
| :--- | :--- | :--- | :--- | :--- |
| Búsqueda lineal | $O(n)$ (mejor caso $O(1)$ con retorno temprano) | $O(1)$ | N/A | Búsquedas por título exacto, autor y palabra clave en datos sin ordenar por esos campos. |
| Búsqueda binaria | $O(\log_2 n)$ | $O(1)$ iterativa / $O(\log n)$ recursiva | N/A | Consulta por ISBN, conteo de copias contiguas (`primeraPosicionIsbn`) y ubicación de prefijos en `autocompletar`. |
| Bubble Sort | $O(n^2)$ (mejor caso $O(n)$ con salida temprana) | $O(1)$ | Estable | Línea base de ordenamiento básico y verificación de salida temprana. |
| Selection Sort | $O(n^2)$ siempre | $O(1)$ | Inestable | Referencia de mínimo número de intercambios y demostración experimental de inestabilidad. |
| Insertion Sort | $O(n^2)$ (mejor caso $O(n)$) | $O(1)$ | Estable | Escenarios con datos casi ordenados o colecciones pequeñas. |
| Merge Sort | $O(n \log n)$ en todos los casos | $O(n)$ | Estable | Ordenamiento principal de copias del catálogo (por ISBN, título, año y préstamos) y cálculo de `topPrestados`. |
| Quick Sort | $O(n \log n)$ promedio / $O(n^2)$ peor caso pivote fijo | $O(\log n)$ promedio | Inestable | Alternativa de ordenamiento en el lugar (con pivote aleatorio) para equipos con memoria limitada. |

## Decisiones técnicas

- **Reordenamiento nocturno de 10.000 a 100.000+ libros:** usar `mergeSort` (que ordenó `100.000` libros en `~63 ms` en estado aleatorio manteniendo estabilidad) o `quickSortAleatorio` (`~72 ms` en el lugar si se prioriza menor consumo de memoria), descartando algoritmos $O(n^2)$ cuyo costo crece cuadráticamente.
- **Inserción diaria de libros nuevos al catálogo:** para lotes pequeños sobre un catálogo ya ordenado, `insertionSort` aprovecha el orden previo (`1.25 ms` frente a `78.75 ms` de Bubble Sort y `73.73 ms` de Selection Sort con `10.000` libros casi ordenados), mientras que para reordenar grandes volúmenes se prefiere `mergeSort`.
- **Listas pequeñas de exhibición (20 libros):** cualquier algoritmo resulta instantáneo para $n = 20$; `mergeSort` o `insertionSort` preservan además la estabilidad cuando se encadenan criterios de orden.

## Evolución por MiniRetos

- **MiniReto 1 (Estantería digital):** modelado de `src/muestra.js` con ISBN como `string`, generador de catálogos (`generarCatalogo`) con unicidad mediante `Set` en `src/generador.js` y script exploratorio en `src/explorar.js`.
- **MiniReto 2 (Búsqueda lineal):** `buscarPorTitulo`, `buscarPorAutor` y `buscarPorPalabra` en `src/busqueda.js` con conteo de comparaciones y normalización de texto.
- **MiniReto 3 (Búsqueda binaria):** `ordenarPorIsbn`, `buscarPorIsbn` (iterativa) y `buscarPorIsbnRecursivo` en `src/busqueda.js`, verificadas hasta `1.000.000` de libros.
- **MiniReto 4 (Libro Abierto v0.1):** buscador integrado en `src/catalogo.js`, soporte de copias repetidas de ISBN y `primeraPosicionIsbn`.
- **MiniReto 5 (Bubble Sort):** `porAnio` y `bubbleSort` con salida temprana en `src/ordenamiento.js`.
- **MiniReto 6 (Selección e inserción):** `selectionSort`, `insertionSort` y generador `casiOrdenado` para evaluar el impacto del estado inicial.
- **MiniReto 7 (Comparadores y estabilidad):** `porAutor`, `porTitulo`, `porAutorYTitulo`, `porPrestamosDesc`, `invertir` y prueba experimental de estabilidad.
- **MiniReto 8 (Libro Abierto v0.2):** laboratorio de rendimiento en `src/laboratorio.js` con verificación automática de orden.
- **MiniReto 9 (Merge Sort):** `mezclar` y `mergeSort` recursivo estable en $O(n \log n)$.
- **MiniReto 10 (Quick Sort y pivote):** partición en el lugar con pivote fijo y pivote aleatorio (`quickSort`, `quickSortAleatorio`).
- **MiniReto 11 (Top-K y autocompletar):** `topPrestados` vs. `topPrestadosSeleccion` y `autocompletar` con búsqueda binaria ($O(\log n + k)$).
- **MiniReto 12 (Libro Abierto v1.0):** integración completa sin `.sort()` del lenguaje, laboratorio final de 5 algoritmos hasta `100.000` libros y documentación de producto.