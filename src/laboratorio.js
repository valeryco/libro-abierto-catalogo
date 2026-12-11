// src/laboratorio.js
const { performance } = require("perf_hooks");
const { generarCatalogo, casiOrdenado } = require("./generador");
const {
  porAnio,
  bubbleSort,
  selectionSort,
  insertionSort,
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

  const ok = estaOrdenado(resultado.ordenado, comparar);
  return {
    estadoOrden: ok ? "OK" : "FALLA",
    comparaciones: resultado.comparaciones,
    intercambios: resultado.intercambios,
    tiempoMs: Number((fin - inicio).toFixed(3)),
  };
}

function medirNativeSort(datos, comparar) {
  const copia = [...datos];
  const inicio = performance.now();
  copia.sort(comparar);
  const fin = performance.now();

  const ok = estaOrdenado(copia, comparar);
  return {
    estadoOrden: ok ? "OK" : "FALLA",
    tiempoMs: Number((fin - inicio).toFixed(3)),
  };
}

function construirEscenarios(n) {
  const base = generarCatalogo(n);
  const ordenado = [...base].sort(porAnio);
  const invertido = [...ordenado].reverse();
  const casi = casiOrdenado(n, Math.max(5, Math.floor(n * 0.01)));

  return [
    { estado: "aleatorio", datos: base },
    { estado: "ordenado", datos: ordenado },
    { estado: "invertido", datos: invertido },
    { estado: "casi_ordenado", datos: casi },
  ];
}

function ejecutarLaboratorio() {
  const tamanios = [500, 1000, 2000, 4000];
  const filas = [];

  for (const n of tamanios) {
    const escenarios = construirEscenarios(n);

    for (const { estado, datos } of escenarios) {
      const b = medirAlgoritmo((d, cmp) => bubbleSort(d, cmp, { salidaTemprana: true }), datos, porAnio);
      const s = medirAlgoritmo(selectionSort, datos, porAnio);
      const ins = medirAlgoritmo(insertionSort, datos, porAnio);
      const nat = medirNativeSort(datos, porAnio);

      const chequeo = [b.estadoOrden, s.estadoOrden, ins.estadoOrden, nat.estadoOrden].includes("FALLA")
        ? "FALLA"
        : "OK";

      filas.push({
        n,
        estado,
        check: chequeo,
        bubbleComp: b.comparaciones,
        bubbleInterc: b.intercambios,
        bubbleMs: b.tiempoMs,
        selectionComp: s.comparaciones,
        selectionInterc: s.intercambios,
        selectionMs: s.tiempoMs,
        insertionComp: ins.comparaciones,
        insertionInterc: ins.intercambios,
        insertionMs: ins.tiempoMs,
        sortMs: nat.tiempoMs,
      });
    }
  }

  console.log("=== Laboratorio de Ordenamiento — Libro Abierto v0.2 ===");
  console.table(filas);
}

ejecutarLaboratorio();