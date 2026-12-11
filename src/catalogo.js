// src/catalogo.js
const { generarCatalogo } = require("./generador");
const {
  buscarPorTitulo,
  buscarPorAutor,
  buscarPorIsbn,
  primeraPosicionIsbn,
  autocompletar,
} = require("./busqueda");
const {
  porAnio,
  porAutor,
  porPrestamosDesc,
  mergeSort,
  topPrestados,
} = require("./ordenamiento");

function crearCatalogoV1(libros) {
  const ordenadosPorIsbn = mergeSort(libros, (a, b) => a.isbn.localeCompare(b.isbn)).ordenado;
  const ordenadosPorTitulo = mergeSort(libros, (a, b) =>
    a.titulo.localeCompare(b.titulo, "es", { sensitivity: "base" })
  ).ordenado;

  return {
    total: libros.length,
    ordenadosPorIsbn,
    ordenadosPorTitulo,
    buscarTitulo: (titulo) => buscarPorTitulo(libros, titulo),
    buscarAutor: (autor) => buscarPorAutor(libros, autor),
    buscarIsbn: (isbn) => buscarPorIsbn(ordenadosPorIsbn, isbn),
    buscarIsbnConCopias: (isbn) => primeraPosicionIsbn(ordenadosPorIsbn, isbn),
    sugerirTitulos: (prefijo, max = 5) => autocompletar(ordenadosPorTitulo, prefijo, max),
    rankingMasPrestados: (k = 10) => topPrestados(libros, k),
    exhibicionPorAnio: (limite = 10) => mergeSort(libros, porAnio).ordenado.slice(0, limite),
    inventarioPorAutor: (limite = 10) => mergeSort(libros, porAutor).ordenado.slice(0, limite),
  };
}

function ejecutarDemostracion() {
  const catalogoDatos = generarCatalogo(10000, { copiasRepetidas: 3 });
  const app = crearCatalogoV1(catalogoDatos);

  const muestraTitulo = catalogoDatos[50].titulo;
  const muestraAutor = catalogoDatos[50].autor;
  const muestraIsbnCopias = catalogoDatos[0].isbn;

  console.log("=== LIBRO ABIERTO v1.0 — DEMOSTRACIÓN INTEGRADA ===");
  console.log("1. Consulta por título:", app.buscarTitulo(`  ${muestraTitulo.toUpperCase()}  `));
  console.log("2. Consulta por autor (total encontrados):", app.buscarAutor(muestraAutor).resultados.length);
  console.log("3. Consulta por ISBN (con copias):", app.buscarIsbnConCopias(muestraIsbnCopias));

  console.log("\n4. Top 10 libros más prestados:");
  console.table(
    app.rankingMasPrestados(10).map((l, idx) => ({
      puesto: idx + 1,
      titulo: l.titulo,
      autor: l.autor,
      prestamos: l.prestamos,
    }))
  );

  console.log("5. Autocompletar (3 ejemplos):");
  console.log("Prefijo 'ca':", app.sugerirTitulos("ca", 5).map((l) => l.titulo));
  console.log("Prefijo 'niebla':", app.sugerirTitulos("niebla", 5).map((l) => l.titulo));
  console.log("Prefijo 'xyz-no-existe':", app.sugerirTitulos("xyz-no-existe", 5).map((l) => l.titulo));

  console.log("\n6. Exhibición por año (primeros 8 más antiguos):");
  console.table(
    app.exhibicionPorAnio(8).map((l) => ({
      anio: l.anio,
      titulo: l.titulo,
      isbn: l.isbn,
    }))
  );
}

ejecutarDemostracion();