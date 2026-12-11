// src/catalogo.js
const { generarCatalogo } = require("./generador");
const {
  buscarPorTitulo,
  buscarPorAutor,
  buscarPorPalabra,
  ordenarPorIsbn,
  buscarPorIsbn,
  primeraPosicionIsbn,
} = require("./busqueda");

function crearBuscadorCatalogo(libros) {
  const librosOrdenadosPorIsbn = ordenarPorIsbn(libros);

  function consultar(tipo, valor) {
    switch (tipo) {
      case "titulo": {
        const res = buscarPorTitulo(libros, valor);
        return {
          consulta: `titulo: "${valor}"`,
          algoritmo: "Búsqueda lineal con retorno temprano",
          encontrados: res.libro ? 1 : 0,
          detalle: res.libro ? res.libro.titulo : null,
          comparaciones: res.comparaciones,
        };
      }
      case "autor": {
        const res = buscarPorAutor(libros, valor);
        return {
          consulta: `autor: "${valor}"`,
          algoritmo: "Búsqueda lineal exhaustiva",
          encontrados: res.resultados.length,
          detalle: `${res.resultados.length} libro(s)`,
          comparaciones: res.comparaciones,
        };
      }
      case "palabra": {
        const res = buscarPorPalabra(libros, valor);
        return {
          consulta: `palabra: "${valor}"`,
          algoritmo: "Búsqueda lineal + coincidencia en cadena",
          encontrados: res.resultados.length,
          detalle: `${res.resultados.length} título(s)`,
          comparaciones: res.comparaciones,
        };
      }
      case "isbn": {
        const res = buscarPorIsbn(librosOrdenadosPorIsbn, valor);
        return {
          consulta: `isbn: "${valor}"`,
          algoritmo: "Búsqueda binaria iterativa",
          encontrados: res.libro ? 1 : 0,
          detalle: res.libro ? res.libro.titulo : null,
          comparaciones: res.comparaciones,
        };
      }
      case "isbn-copias": {
        const res = primeraPosicionIsbn(librosOrdenadosPorIsbn, valor);
        return {
          consulta: `isbn-copias: "${valor}"`,
          algoritmo: "Búsqueda binaria primera ocurrencia + conteo derecha",
          encontrados: res.copias,
          detalle: res.libro ? `Primera en idx ${res.indicePrimera} (${res.copias} copia(s))` : "No encontrado",
          comparaciones: res.comparaciones,
        };
      }
      default:
        throw new Error(`Tipo de consulta no soportado: ${tipo}`);
    }
  }

  return {
    total: libros.length,
    librosOrdenadosPorIsbn,
    consultar,
  };
}

// Ejecución principal: node src/catalogo.js
const catalogo = generarCatalogo(10000, { copiasRepetidas: 3 });
const buscador = crearBuscadorCatalogo(catalogo);

const isbnConCopias = catalogo[0].isbn;
const tituloEjemplo = catalogo[250].titulo;
const autorEjemplo = catalogo[250].autor;

const reporte = [
  buscador.consultar("titulo", `  ${tituloEjemplo.toUpperCase()}  `),
  buscador.consultar("autor", autorEjemplo),
  buscador.consultar("palabra", "Niebla"),
  buscador.consultar("isbn", isbnConCopias),
  buscador.consultar("isbn-copias", isbnConCopias),
  buscador.consultar("isbn", "9780000000000"),
];

console.log("=== Reporte Libro Abierto v0.1 (10.000 libros + 3 copias repetidas) ===");
console.table(reporte);