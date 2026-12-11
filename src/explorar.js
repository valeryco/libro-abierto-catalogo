// src/explorar.js
const { generarCatalogo } = require("./generador");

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