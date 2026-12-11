// src/explorar.js
const { generarCatalogo } = require("./generador");
const { muestraLibros } = require("./muestra");
const { buscarPorTitulo, buscarPorAutor, buscarPorPalabra } = require("./busqueda");

const catalogo = generarCatalogo(10000);

console.log("Primeros 5 libros generados:");
console.log(catalogo.slice(0, 5));

let anioMasAntiguo = catalogo[0].anio;
let anioMasReciente = catalogo[0].anio;
let totalPrestamos = 0;

for (let i = 0; i < catalogo.length; i++) {
  const libro = catalogo[i];
  if (libro.anio < anioMasAntiguo) anioMasAntiguo = libro.anio;
  if (libro.anio > anioMasReciente) anioMasReciente = libro.anio;
  totalPrestamos += libro.prestamos;
}

console.log({
  totalLibros: catalogo.length,
  anioMasAntiguo,
  anioMasReciente,
  totalPrestamos,
});

// Pruebas del MiniReto 2: búsqueda lineal
console.log("\nTraza 'Delirio' en muestra (8 libros):");
console.log(buscarPorTitulo(muestraLibros, "Delirio"));

for (const n of [100, 1000, 10000]) {
  const subCatalogo = catalogo.slice(0, n);
  const primero = subCatalogo[0].titulo;
  const medio = subCatalogo[Math.floor(n / 2)].titulo;
  const ultimo = subCatalogo[n - 1].titulo;

  console.log(`\n=== Búsqueda lineal por título (n = ${n}) ===`);
  console.log("Primero (mejor caso):", buscarPorTitulo(subCatalogo, primero).comparaciones);
  console.log("Medio:", buscarPorTitulo(subCatalogo, medio).comparaciones);
  console.log("Último:", buscarPorTitulo(subCatalogo, ultimo).comparaciones);
  console.log("No existe (peor caso):", buscarPorTitulo(subCatalogo, "Título Inexistente XYZ").comparaciones);
}

console.log("\nEjemplo buscarPorAutor en muestra:");
console.log(buscarPorAutor(muestraLibros, "Laura Restrepo"));

console.log("\nEjemplo buscarPorPalabra ('años') en muestra:");
console.log(buscarPorPalabra(muestraLibros, "años"));

// Pruebas del MiniReto 3: búsqueda binaria y comparación con lineal
const { ordenarPorIsbn, buscarPorIsbn, buscarPorIsbnRecursivo } = require("./busqueda");

const muestraOrdenada = ordenarPorIsbn(muestraLibros);
const isbnExistente = muestraOrdenada[1].isbn; // Un ISBN presente en la muestra ordenada
const isbnInexistente = "9789999999999";

console.log("\n--- Muestra ordenada por ISBN ---");
console.log(muestraOrdenada.map((l, idx) => ({ idx, isbn: l.isbn, titulo: l.titulo })));

console.log("\nIterativa vs Recursiva (ISBN existente):", {
  iterativa: buscarPorIsbn(muestraOrdenada, isbnExistente),
  recursiva: buscarPorIsbnRecursivo(muestraOrdenada, isbnExistente),
});

console.log("Iterativa vs Recursiva (ISBN inexistente):", {
  iterativa: buscarPorIsbn(muestraOrdenada, isbnInexistente),
  recursiva: buscarPorIsbnRecursivo(muestraOrdenada, isbnInexistente),
});

// Demostración de fallo en catálogo SIN ordenar
const isbnEnMuestraDesordenada = muestraLibros[muestraLibros.length - 1].isbn;
console.log("Binaria en muestra SIN ordenar (debería fallar/dar null):", {
  isbnBuscado: isbnEnMuestraDesordenada,
  resultado: buscarPorIsbn(muestraLibros, isbnEnMuestraDesordenada),
});

// Comparación lineal vs binaria para 1.000, 10.000 y 1.000.000
const catalogoMillon = generarCatalogo(1000000);
const catalogoMillonOrdenado = ordenarPorIsbn(catalogoMillon);

for (const n of [1000, 10000, 1000000]) {
  const subDesordenado = catalogoMillon.slice(0, n);
  const subOrdenado = ordenarPorIsbn(subDesordenado);
  const objetivo = subOrdenado[subOrdenado.length - 1].isbn; // Último elemento en arreglo ordenado

  // Contar comparaciones lineales sobre subDesordenado buscando el mismo ISBN
  let compLineal = 0;
  for (let i = 0; i < subDesordenado.length; i++) {
    compLineal++;
    if (subDesordenado[i].isbn === objetivo) break;
  }

  const resBinaria = buscarPorIsbn(subOrdenado, objetivo);
  const log2Max = Math.floor(Math.log2(n)) + 1;

  console.log(`\nTamaño n = ${n}:`);
  console.log({
    comparacionesLineal: compLineal,
    comparacionesBinaria: resBinaria.comparaciones,
    cotaTeoricaLog2: Number(Math.log2(n).toFixed(2)),
    pasosMaximosEstimados: log2Max,
  });
}

// Prueba MiniReto 5: Bubble Sort con 1.000 libros (sin vs con salida temprana)
const { porAnio, bubbleSort } = require("./ordenamiento");

const base1000 = generarCatalogo(1000);
const ordenado1000 = [...base1000].sort(porAnio);
const invertido1000 = [...ordenado1000].reverse();

const estadosBubble = [
  { estado: "Aleatorio", datos: base1000 },
  { estado: "Ya ordenado", datos: ordenado1000 },
  { estado: "Invertido", datos: invertido1000 },
];

const tablaBubble = [];
for (const { estado, datos } of estadosBubble) {
  const sinSalida = bubbleSort(datos, porAnio, { salidaTemprana: false });
  const conSalida = bubbleSort(datos, porAnio, { salidaTemprana: true });
  tablaBubble.push({
    estado,
    sinSalidaTemprana: `${sinSalida.comparaciones} comp / ${sinSalida.intercambios} interc`,
    conSalidaTemprana: `${conSalida.comparaciones} comp / ${conSalida.intercambios} interc`,
  });
}

console.log("\n=== Bubble Sort (1.000 libros) ===");
console.table(tablaBubble);

// Prueba MiniReto 6: Bubble, Selection e Insertion Sort con 2.000 libros
const { casiOrdenado } = require("./generador");
const { selectionSort, insertionSort } = require("./ordenamiento");

const aleatorio2000 = generarCatalogo(2000);
const ordenado2000 = [...aleatorio2000].sort(porAnio);
const invertido2000 = [...ordenado2000].reverse();
const casiOrdenado2000 = casiOrdenado(2000, 10);

const estados2000 = [
  { estado: "Aleatorio", datos: aleatorio2000 },
  { estado: "Ordenado", datos: ordenado2000 },
  { estado: "Invertido", datos: invertido2000 },
  { estado: "Casi ordenado", datos: casiOrdenado2000 },
];

const tabla2000 = [];
for (const { estado, datos } of estados2000) {
  const b = bubbleSort(datos, porAnio);
  const s = selectionSort(datos, porAnio);
  const ins = insertionSort(datos, porAnio);

  tabla2000.push({
    estado,
    bubble: `${b.comparaciones} comp / ${b.intercambios} interc`,
    selection: `${s.comparaciones} comp / ${s.intercambios} interc`,
    insertion: `${ins.comparaciones} comp / ${ins.intercambios} interc`,
  });
}

console.log("\n=== Comparativa 3 algoritmos (2.000 libros) ===");
console.table(tabla2000);

// Prueba MiniReto 7: comparadores compuestos, invertir y experimento de estabilidad
const {
  porAutor,
  porTitulo,
  porAutorYTitulo,
  porPrestamosDesc,
  invertir,
} = require("./ordenamiento");

const inventarioEstabilidad = [
  { autor: "Laura Restrepo", titulo: "Delirio", anio: 2004 },
  { autor: "Mario Mendoza", titulo: "Cobro de sangre", anio: 2004 },
  { autor: "Laura Restrepo", titulo: "Dulce compañía", anio: 1995 },
  { autor: "Mario Mendoza", titulo: "Buda Blues", anio: 2009 },
  { autor: "Laura Restrepo", titulo: "La novia oscura", anio: 1999 },
];

console.log("\n--- Orden directo con porAutorYTitulo ---");
console.log("Bubble:", bubbleSort(inventarioEstabilidad, porAutorYTitulo).ordenado.map((l) => `${l.autor} - ${l.titulo}`));
console.log("Selection:", selectionSort(inventarioEstabilidad, porAutorYTitulo).ordenado.map((l) => `${l.autor} - ${l.titulo}`));
console.log("Insertion:", insertionSort(inventarioEstabilidad, porAutorYTitulo).ordenado.map((l) => `${l.autor} - ${l.titulo}`));

console.log("\n--- Experimento en 2 pasos (1. porTitulo, 2. porAutor) ---");
for (const [nombre, fn] of [
  ["Bubble Sort", bubbleSort],
  ["Selection Sort", selectionSort],
  ["Insertion Sort", insertionSort],
]) {
  const paso1 = fn(inventarioEstabilidad, porTitulo).ordenado;
  const paso2 = fn(paso1, porAutor).ordenado;
  console.log(nombre, "->", paso2.map((l) => `${l.autor} - ${l.titulo}`));
}

console.log("\n--- Muestra ordenada de más reciente a más antiguo con invertir(porAnio) ---");
console.log(insertionSort(muestraLibros, invertir(porAnio)).ordenado.map((l) => `${l.anio} - ${l.titulo}`));

console.log("\n--- Muestra ordenada por préstamos descendentes (porPrestamosDesc) ---");
console.log(insertionSort(muestraLibros, porPrestamosDesc).ordenado.map((l) => `${l.prestamos} - ${l.titulo}`));

// Prueba MiniReto 9: Merge Sort (mezcla, árbol conceptual, comparaciones vs n*log2(n), estabilidad y 4000 libros)
const { mezclar, mergeSort } = require("./ordenamiento");

console.log("\n--- Prueba mezclar() ---");
console.log(mezclar([1924, 1967, 2004, 2006], [1988, 1999, 2002, 2007], (a, b) => a - b));

console.log("\n--- Árbol / ordenamiento años muestra con mergeSort ---");
console.log(mergeSort([2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002], (a, b) => a - b).ordenado);

for (const n of [1000, 10000, 100000]) {
  const datos = generarCatalogo(n);
  const res = mergeSort(datos, porAnio);
  const cota = Number((n * Math.log2(n)).toFixed(0));
  console.log(`MergeSort n=${n}: comparaciones=${res.comparaciones}, n*log2(n)=~${cota}`);
}