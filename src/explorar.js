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