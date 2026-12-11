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

function ordenarPorIsbn(libros) {
  return [...libros].sort((a, b) => a.isbn.localeCompare(b.isbn));
}

function buscarPorIsbn(librosOrdenados, isbn) {
  const objetivo = String(isbn).trim();
  let inicio = 0;
  let fin = librosOrdenados.length - 1;
  let comparaciones = 0;

  while (inicio <= fin) {
    const medio = Math.floor((inicio + fin) / 2);
    comparaciones++;

    const actual = librosOrdenados[medio].isbn;
    const cmp = actual.localeCompare(objetivo);

    if (cmp === 0) {
      return { libro: librosOrdenados[medio], comparaciones };
    }
    if (cmp < 0) {
      inicio = medio + 1;
    } else {
      fin = medio - 1;
    }
  }

  return { libro: null, comparaciones };
}

function buscarPorIsbnRecursivo(librosOrdenados, isbn, inicio = 0, fin = librosOrdenados.length - 1, comparaciones = 0) {
  const objetivo = String(isbn).trim();

  if (inicio > fin) {
    return { libro: null, comparaciones };
  }

  const medio = Math.floor((inicio + fin) / 2);
  const nuevasComparaciones = comparaciones + 1;
  const actual = librosOrdenados[medio].isbn;
  const cmp = actual.localeCompare(objetivo);

  if (cmp === 0) {
    return { libro: librosOrdenados[medio], comparaciones: nuevasComparaciones };
  }
  if (cmp < 0) {
    return buscarPorIsbnRecursivo(librosOrdenados, objetivo, medio + 1, fin, nuevasComparaciones);
  }
  return buscarPorIsbnRecursivo(librosOrdenados, objetivo, inicio, medio - 1, nuevasComparaciones);
}
function primeraPosicionIsbn(librosOrdenados, isbn) {
  const objetivo = String(isbn).trim();
  let inicio = 0;
  let fin = librosOrdenados.length - 1;
  let comparaciones = 0;
  let primeraIdx = -1;

  while (inicio <= fin) {
    const medio = Math.floor((inicio + fin) / 2);
    comparaciones++;

    const cmp = librosOrdenados[medio].isbn.localeCompare(objetivo);

    if (cmp === 0) {
      primeraIdx = medio;
      fin = medio - 1; // Sigue buscando hacia la izquierda por si hay copias anteriores
    } else if (cmp < 0) {
      inicio = medio + 1;
    } else {
      fin = medio - 1;
    }
  }

  let copias = 0;
  if (primeraIdx !== -1) {
    let idx = primeraIdx;
    while (idx < librosOrdenados.length) {
      comparaciones++;
      if (librosOrdenados[idx].isbn.localeCompare(objetivo) === 0) {
        copias++;
        idx++;
      } else {
        break;
      }
    }
  }

  return {
    indicePrimera: primeraIdx,
    libro: primeraIdx !== -1 ? librosOrdenados[primeraIdx] : null,
    copias,
    comparaciones,
  };
}
function normalizarSinTildes(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

function primeraPosicionPrefijo(titulosOrdenados, prefijo) {
  const objetivo = normalizarSinTildes(prefijo);
  if (objetivo.length === 0) return 0;

  let inicio = 0;
  let fin = titulosOrdenados.length - 1;
  let indice = titulosOrdenados.length;

  while (inicio <= fin) {
    const medio = Math.floor((inicio + fin) / 2);
    const tituloActual = normalizarSinTildes(titulosOrdenados[medio].titulo);

    if (tituloActual.localeCompare(objetivo, "es", { sensitivity: "base" }) >= 0) {
      indice = medio;
      fin = medio - 1;
    } else {
      inicio = medio + 1;
    }
  }

  return indice;
}

function autocompletar(librosOrdenadosPorTitulo, prefijo, max = 10) {
  const objetivo = normalizarSinTildes(prefijo);
  if (!objetivo || max <= 0 || librosOrdenadosPorTitulo.length === 0) {
    return [];
  }

  const inicioIdx = primeraPosicionPrefijo(librosOrdenadosPorTitulo, objetivo);
  const sugerencias = [];

  for (let i = inicioIdx; i < librosOrdenadosPorTitulo.length && sugerencias.length < max; i++) {
    const tituloNorm = normalizarSinTildes(librosOrdenadosPorTitulo[i].titulo);
    if (tituloNorm.startsWith(objetivo)) {
      sugerencias.push(librosOrdenadosPorTitulo[i]);
    } else {
      break;
    }
  }

  return sugerencias;
}

module.exports = {
  buscarPorTitulo,
  buscarPorAutor,
  buscarPorPalabra,
  ordenarPorIsbn,
  buscarPorIsbn,
  buscarPorIsbnRecursivo,
  primeraPosicionIsbn,
  normalizarSinTildes,
  primeraPosicionPrefijo,
  autocompletar,
};