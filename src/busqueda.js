// src/busqueda.js
function normalizarTexto(texto) {
  return String(texto).trim().toLowerCase();
}

function buscarPorTitulo(libros, titulo) {
  const objetivo = normalizarTexto(titulo);
  let comparaciones = 0;

  for (let i = 0; i < libros.length; i++) {
    comparaciones++;
    if (normalizarTexto(libros[i].titulo) === objetivo) {
      return { libro: libros[i], comparaciones };
    }
  }

  return { libro: null, comparaciones };
}

function buscarPorAutor(libros, autor) {
  const objetivo = normalizarTexto(autor);
  const resultados = [];
  let comparaciones = 0;

  for (let i = 0; i < libros.length; i++) {
    comparaciones++;
    if (normalizarTexto(libros[i].autor) === objetivo) {
      resultados.push(libros[i]);
    }
  }

  return { resultados, comparaciones };
}

function buscarPorPalabra(libros, palabra) {
  const objetivo = normalizarTexto(palabra);
  const resultados = [];
  let comparaciones = 0;

  for (let i = 0; i < libros.length; i++) {
    comparaciones++;
    if (normalizarTexto(libros[i].titulo).includes(objetivo)) {
      resultados.push(libros[i]);
    }
  }

  return { resultados, comparaciones };
}

module.exports = {
  buscarPorTitulo,
  buscarPorAutor,
  buscarPorPalabra,
};