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

## MiniReto 2: Buscar sin orden — búsqueda lineal

### 1. Por qué `buscarPorAutor` recorre el catálogo completo

- Un mismo autor puede tener varios libros registrados en distintas posiciones del arreglo.
- Si nos detuviéramos en la primera coincidencia, perderíamos el resto de obras del autor. Por eso `buscarPorAutor` evalúa todos los elementos (`n` comparaciones).

### 2. Cuándo la búsqueda lineal es la única opción posible

- Cuando el arreglo **no está ordenado** por el campo consultado (como título, autor o palabra clave) y no se va a ordenar previamente.
- Cuando se buscan **coincidencias parciales** (como `buscarPorPalabra`, que revisa si el título contiene una subcadena) o **múltiples resultados** dispersos en la estructura.

### 3. Traza de `"Delirio"` en la muestra de 8 libros

| Paso | Índice (`i`) | Título evaluado | Coincide con `"delirio"` | Comparaciones acumuladas |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `0` | Cien años de soledad | No | 1 |
| 2 | `1` | La vorágine | No | 2 |
| 3 | `2` | El olvido que seremos | No | 3 |
| 4 | `3` | Delirio | Sí (retorna y corta el ciclo) | 4 |

### 4. Comparaciones de `buscarPorTitulo` (mejor, medio, peor caso y Big O)

| Tamaño (`n`) | Primero — Mejor caso $O(1)$ | Medio — Caso intermedio | Último — Peor caso $O(n)$ | No existe — Peor caso $O(n)$ |
| :--- | :--- | :--- | :--- | :--- |
| `100` | `1` | `51` | `31` | `100` |
| `1.000` | `1` | `114` | `94` | `1000` |
| `10.000` | `1` | `55` | `39` | `10000` |

- **Mejor caso $O(1)$:** el libro está en el índice `0`; toma **1 comparación** sin importar el tamaño del catálogo.
- **Caso promedio:** cuando el libro existe y su posición es uniforme, suele requerir alrededor de $n / 2$ comparaciones (crece linealmente, $O(n)$).
- **Peor caso $O(n)$:** el libro está al final o no existe, por lo que se revisan los `n` elementos.