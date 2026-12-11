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

module.exports = {
  porAnio,
  bubbleSort,
  selectionSort,
  insertionSort
};