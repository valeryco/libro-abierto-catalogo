# Bitácora — Libro Abierto (Semana 3 · Día 1)

## MiniReto 1: Estantería digital — modelo de datos y generador

### 1. Por qué el ISBN se guarda como texto (`string`) y no como número (`number`)

- Los ISBN de 13 dígitos (como `"9789584295125"`) son **identificadores**, no cantidades sobre las que se sumen o promedien valores.
- En JavaScript, `Number.MAX_SAFE_INTEGER` es `9007199254740991` (16 dígitos), pero guardar códigos como números puede provocar pérdida de precisión en enteros grandes, eliminación accidental de ceros a la izquierda en otros códigos o confusión semántica al operar matemáticamente.
- Como cadena de texto (`string`), se preserva intacta la secuencia de dígitos y se puede comparar lexicográficamente o con `localeCompare`.

### 2. Verificación de unicidad de ISBN (`n = 10.000`)

*(Completa aquí en el Paso 4 cómo verificaste que no haya ISBN repetidos con un `Set`.)*

### 3. Consultas que hará la red de bibliotecas

#### Evidencia de ejecución (`n = 10.000`)

- **Total de libros generados:** `10000`
- **Rango de años:** `1900` a `2026`
- **Total de préstamos en la muestra generada:** `2486683`
- **Comprobación de unicidad:** se registró cada ISBN en un `Set` (`isbnsVistos`) y se verificó `isbnsVistos.has(isbn)` antes de agregar el libro al catálogo, evitando duplicados entre los 10.000 registros.

#### Consultas previstas para la red de bibliotecas

- **Por título:** puede devolver uno o varios libros (o `null` si no existe); en esta primera versión `buscarPorTitulo` retorna el primer libro coincidente con el título exacto normalizado.
- **Por autor:** devuelve **varios** libros (todos los títulos asociados al autor buscado, o un arreglo vacío si no hay coincidencias).
- **Por ISBN:** identifica un ejemplar o edición específica; devuelve **uno** en catálogos sin duplicados, aunque en el MiniReto 4 se contemplan copias repetidas en distintas sedes.

## Avance — MiniReto 2 (Búsqueda lineal)

- Implementación de `buscarPorTitulo`, `buscarPorAutor` y `buscarPorPalabra` en `src/busqueda.js` usando ciclos `for` y normalización de texto (sin usar `.find()`, `.filter()`, `.indexOf()` ni `.includes()` sobre arreglos).
- Pruebas de comparaciones y traza de `"Delirio"` integradas en `src/explorar.js`.
