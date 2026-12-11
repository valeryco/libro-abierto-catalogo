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

module.exports = {
  porAnio,
  bubbleSort,
};