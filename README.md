# Libro Abierto — Catálogo v0.1

Motor de búsqueda para el catálogo unificado de cinco bibliotecas comunitarias del Valle de Aburrá (10.000 libros de prueba), desarrollado en JavaScript como parte de **Algoritmia 2 (Semana 3 · Día 1)**.

## Estructura del proyecto

```text
libro-abierto-catalogo/
├── src/
│   └── muestra.js
├── bitacora.md
└── README.md
```
## Avance — MiniReto 1 (Estantería digital)

- Modelado de referencia de 8 libros en `src/muestra.js` con `isbn` almacenado como `string`.
- Generador de catálogos (`generarCatalogo(n)`) en `src/generador.js` con control de unicidad mediante `Set` y códigos ISBN-13.
- Script de exploración en `src/explorar.js` verificado con `10000` libros (`anioMasAntiguo: 1900`, `anioMasReciente: 2026`, `totalPrestamos: 2486683`).

## Avance — MiniReto 2 (Búsqueda lineal)

- Implementación de `buscarPorTitulo`, `buscarPorAutor` y `buscarPorPalabra` en `src/busqueda.js` usando ciclos `for` y normalización de texto (sin usar `.find()`, `.filter()`, `.indexOf()` ni `.includes()` sobre arreglos).
- Pruebas de comparaciones y traza de `"Delirio"` integradas en `src/explorar.js`.