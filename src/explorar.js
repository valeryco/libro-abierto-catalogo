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