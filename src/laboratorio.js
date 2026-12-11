// src/laboratorio.js
const { performance } = require("perf_hooks");
const { generarCatalogo, casiOrdenado } = require("./generador");
const {
  porAnio,
  bubbleSort,
  selectionSort,
  insertionSort,
  mergeSort,
  quickSortAleatorio,
} = require("./ordenamiento");

function estaOrdenado(arreglo, comparar = porAnio) {
  for (let i = 0; i < arreglo.length - 1; i++) {
    if (comparar(arreglo[i], arreglo[i + 1]) > 0) {
      return false;
    }
  }
  return true;
}

function medirAlgoritmo(fnOrdenar, datos, comparar) {
  const inicio = performance.now();
  const resultado = fnOrdenar(datos, comparar);
  const fin = performance.now();

  return {
    ok: estaOrdenado(resultado.ordenado, comparar),
    comparaciones: resultado.comparaciones,
    intercambios: resultado.intercambios,
    tiempoMs: Number((fin - inicio).toFixed(2)),
  };
}

function medirNativeSort(datos, comparar) {
  const copia = [...datos];
  const inicio = performance.now();
  copia.sort(comparar);
  const fin = performance.now();

  return {
    ok: estaOrdenado(copia, comparar),
    tiempoMs: Number((fin - inicio).toFixed(2)),
  };
}

function ejecutarLaboratorioV1() {
  const tamanios = [1000, 10000, 100000];
  const filas = [];

  for (const n of tamanios) {
    const base = generarCatalogo(n);
    const ordenado = mergeSort(base, porAnio).ordenado;
    const invertido = [...ordenado].reverse();
    const casi = casiOrdenado(n, Math.max(5, Math.floor(n * 0.01)));

    const escenarios = [
      { estado: "aleatorio", datos: base },
      { estado: "ordenado", datos: ordenado },
      { estado: "invertido", datos: invertido },
      { estado: "casi_ordenado", datos: casi },
    ];

    const incluirBasicos = n <= 10000;

    for (const { estado, datos } of escenarios) {
      const m = medirAlgoritmo(mergeSort, datos, porAnio);
      const q = medirAlgoritmo(quickSortAleatorio, datos, porAnio);
      const nat = medirNativeSort(datos, porAnio);

      let b = null;
      let s = null;
      let ins = null;

      if (incluirBasicos) {
        b = medirAlgoritmo((d, cmp) => bubbleSort(d, cmp, { salidaTemprana: true }), datos, porAnio);
        s = medirAlgoritmo(selectionSort, datos, porAnio);
        ins = medirAlgoritmo(insertionSort, datos, porAnio);
      }

      const checks = [m.ok, q.ok, nat.ok];
      if (incluirBasicos) checks.push(b.ok, s.ok, ins.ok);

      filas.push({
        n,
        estado,
        check: checks.every(Boolean) ? "OK" : "FALLA",
        bubbleMs: incluirBasicos ? b.tiempoMs : "N/A (>10k)",
        selectionMs: incluirBasicos ? s.tiempoMs : "N/A (>10k)",
        insertionMs: incluirBasicos ? ins.tiempoMs : "N/A (>10k)",
        mergeMs: m.tiempoMs,
        mergeComp: m.comparaciones,
        quickRandMs: q.tiempoMs,
        quickRandComp: q.comparaciones,
        nativeSortMs: nat.tiempoMs,
      });
    }
  }

  console.log("=== Laboratorio Completo Libro Abierto v1.0 (5 algoritmos) ===");
  console.table(filas);
}

ejecutarLaboratorioV1();