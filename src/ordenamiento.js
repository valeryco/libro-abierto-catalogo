// src/ordenamiento.js
function porAnio(a, b) {
  return a.anio - b.anio;
}

function bubbleSort(arreglo, comparar = porAnio, opciones = {}) {
  const { salidaTemprana = true } = opciones;
  const copia = [...arreglo];
  let comparaciones = 0;
  let intercambios = 0;

  for (let i = 0; i < copia.length - 1; i++) {
    let huboIntercambio = false;

    for (let j = 0; j < copia.length - 1 - i; j++) {
      comparaciones++;
      if (comparar(copia[j], copia[j + 1]) > 0) {
        [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
        intercambios++;
        huboIntercambio = true;
      }
    }

    if (salidaTemprana && !huboIntercambio) {
      break;
    }
  }

  return {
    ordenado: copia,
    comparaciones,
    intercambios,
  };
}
function selectionSort(arreglo, comparar = porAnio) {
  const copia = [...arreglo];
  let comparaciones = 0;
  let intercambios = 0;

  for (let i = 0; i < copia.length - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < copia.length; j++) {
      comparaciones++;
      if (comparar(copia[j], copia[minIdx]) < 0) {
        minIdx = j;
      }
    }

    if (minIdx !== i) {
      [copia[i], copia[minIdx]] = [copia[minIdx], copia[i]];
      intercambios++;
    }
  }

  return {
    ordenado: copia,
    comparaciones,
    intercambios,
  };
}

function insertionSort(arreglo, comparar = porAnio) {
  const copia = [...arreglo];
  let comparaciones = 0;
  let intercambios = 0;

  for (let i = 1; i < copia.length; i++) {
    const actual = copia[i];
    let j = i - 1;

    while (j >= 0) {
      comparaciones++;
      if (comparar(copia[j], actual) > 0) {
        copia[j + 1] = copia[j];
        intercambios++;
        j--;
      } else {
        break;
      }
    }

    copia[j + 1] = actual;
  }

  return {
    ordenado: copia,
    comparaciones,
    intercambios,
  };
}
const opcionesTexto = { sensitivity: "base" };

function porAutor(a, b) {
  return a.autor.localeCompare(b.autor, "es", opcionesTexto);
}

function porTitulo(a, b) {
  return a.titulo.localeCompare(b.titulo, "es", opcionesTexto);
}

function porAutorYTitulo(a, b) {
  return porAutor(a, b) || porTitulo(a, b);
}

function porPrestamosDesc(a, b) {
  return b.prestamos - a.prestamos;
}

function invertir(comparar) {
  return function (a, b) {
    return comparar(b, a);
  };
}

function mezclar(izquierda, derecha, comparar = porAnio) {
  const resultado = [];
  let i = 0;
  let j = 0;
  let comparaciones = 0;

  while (i < izquierda.length && j < derecha.length) {
    comparaciones++;
    if (comparar(izquierda[i], derecha[j]) <= 0) {
      resultado.push(izquierda[i]);
      i++;
    } else {
      resultado.push(derecha[j]);
      j++;
    }
  }

  while (i < izquierda.length) {
    resultado.push(izquierda[i]);
    i++;
  }

  while (j < derecha.length) {
    resultado.push(derecha[j]);
    j++;
  }

  return { resultado, comparaciones };
}

function mergeSort(arreglo, comparar = porAnio) {
  if (arreglo.length <= 1) {
    return {
      ordenado: [...arreglo],
      comparaciones: 0,
      intercambios: 0,
    };
  }

  const medio = Math.floor(arreglo.length / 2);
  const izqRes = mergeSort(arreglo.slice(0, medio), comparar);
  const derRes = mergeSort(arreglo.slice(medio), comparar);
  const mixRes = mezclar(izqRes.ordenado, derRes.ordenado, comparar);

  return {
    ordenado: mixRes.resultado,
    comparaciones: izqRes.comparaciones + derRes.comparaciones + mixRes.comparaciones,
    intercambios: mixRes.resultado.length,
  };
}

module.exports = {
  porAnio,
  porAutor,
  porTitulo,
  porAutorYTitulo,
  porPrestamosDesc,
  invertir,
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  mezclar
};