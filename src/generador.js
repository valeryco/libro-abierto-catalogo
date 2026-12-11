// src/generador.js
const sustantivos = ["Caminos", "Sombras", "Ríos", "Cartas", "Puertas", "Espejos", "Voces", "Montañas", "Tiempos", "Lluvias"];
const complementos = ["de Niebla", "del Sur", "en el Alba", "de Papel", "Olvidados", "de Cristal", "en Mediodía", "Sin Tiempo"];
const nombres = ["Elena", "Mateo", "Sofía", "Julián", "Camila", "Tomás", "Valeria", "Andrés"];
const apellidos = ["Restrepo", "Gómez", "Mendoza", "Arango", "Salazar", "Ríos", "Vélez", "Castaño"];

function aleatorioEntero(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generarIsbn13() {
  const prefijo = "978";
  const cuerpo = String(aleatorioEntero(0, 999999999)).padStart(9, "0");
  const base12 = `${prefijo}${cuerpo}`;
  let suma = 0;

  for (let i = 0; i < base12.length; i++) {
    const digito = Number(base12[i]);
    suma += i % 2 === 0 ? digito : digito * 3;
  }

  const digitoControl = (10 - (suma % 10)) % 10;
  return `${base12}${digitoControl}`;
}

function generarCatalogo(n, opciones = {}) {
  const { copiasRepetidas = 0 } = opciones;
  const catalogo = [];
  const isbnsVistos = new Set();

  while (catalogo.length < n) {
    const isbn = generarIsbn13();
    if (isbnsVistos.has(isbn)) {
      continue;
    }
    isbnsVistos.add(isbn);

    const titulo = `${sustantivos[aleatorioEntero(0, sustantivos.length - 1)]} ${complementos[aleatorioEntero(0, complementos.length - 1)]}`;
    const autor = `${nombres[aleatorioEntero(0, nombres.length - 1)]} ${apellidos[aleatorioEntero(0, apellidos.length - 1)]}`;
    const anio = aleatorioEntero(1900, 2026);
    const prestamos = aleatorioEntero(0, 500);

    catalogo.push({ isbn, titulo, autor, anio, prestamos });
  }

  if (copiasRepetidas > 0 && catalogo.length > 0) {
    const base = catalogo[0];
    for (let i = 0; i < copiasRepetidas; i++) {
      catalogo.push({
        isbn: base.isbn,
        titulo: `${base.titulo} (Sede ${i + 2})`,
        autor: base.autor,
        anio: base.anio,
        prestamos: aleatorioEntero(0, 500),
      });
    }
  }

  return catalogo;
}

function casiOrdenado(n, cambios = 10) {
  const catalogo = generarCatalogo(n).sort((a, b) => a.anio - b.anio);
  const inicioFinal = Math.max(0, n - Math.max(cambios * 2, 2));

  for (let i = 0; i < cambios; i++) {
    const idxA = aleatorioEntero(inicioFinal, n - 1);
    const idxB = aleatorioEntero(0, n - 1);
    [catalogo[idxA], catalogo[idxB]] = [catalogo[idxB], catalogo[idxA]];
  }

  return catalogo;
}

module.exports = {
    generarCatalogo,
    casiOrdenado,
};