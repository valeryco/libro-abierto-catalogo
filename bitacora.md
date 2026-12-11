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
- Si nos detuviéramos en la primera coincidencia, perderíamos el resto de obras del autor. Por eso `buscarPorAutor` evalúa todos los elementos (`8` comparaciones en la muestra de 8 libros; `n` en general).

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

| Tamaño (`n`) | Primero — Mejor caso $O(1)$ | Medio — Caso intermedio | Último (con retorno temprano si hay título repetido antes) | No existe — Peor caso $O(n)$ |
| :--- | :--- | :--- | :--- | :--- |
| `100` | `1` | `51` | `100` | `100` |
| `1.000` | `1` | `11` | `30` | `1.000` |
| `10.000` | `1` | `120` | `4` | `10.000` |

- **Mejor caso $O(1)$:** el libro está en el índice `0`; toma **1 comparación** sin importar el tamaño del catálogo.
- **Caso promedio:** cuando el libro existe y su posición es uniforme, tiende a crecer de forma lineal con $n$; al haber títulos generados por combinación de listas limitadas, un título puede aparecer antes del índice consultado y activar el retorno temprano.
- **Peor caso $O(n)$:** cuando el libro no existe (o su única ocurrencia está al final), se revisan los `n` elementos (`100`, `1.000` y `10.000`).

---

## MiniReto 3: Buscar en orden — búsqueda binaria

### 1. Traza sobre la muestra de 8 libros ordenada por ISBN

Arreglo `muestraOrdenada` (índices `0` a `7`):
- `0`: `9789584264879` — *Rosario Tijeras*
- `1`: `9789584270344` — *El olvido que seremos*
- `2`: `9789584276049` — *La casa de las dos palmas*
- `3`: `9789584295125` — *Cien años de soledad*
- `4`: `9789587047462` — *Delirio*
- `5`: `9789587434477` — *Satanás*
- `6`: `9789588886121` — *La vorágine*
- `7`: `9789588948485` — *Los ejércitos*

#### Caso A: ISBN existente (`9789584270344` — *"El olvido que seremos"*)

| Paso | `inicio` | `fin` | `medio` | ISBN en `medio` | Comparación con `9789584270344` | Siguiente acción |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `0` | `7` | `3` | `9789584295125` | `actual > objetivo` (`9789584295125` va después) | `fin = medio - 1` (`fin = 2`) |
| 2 | `0` | `2` | `1` | `9789584270344` | `actual === objetivo` | Encontrado en índice `1` (2 comparaciones; igual en iterativa y recursiva) |

#### Caso B: ISBN inexistente (`9789999999999`)

| Paso | `inicio` | `fin` | `medio` | ISBN en `medio` | Comparación con `9789999999999` | Siguiente acción |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `0` | `7` | `3` | `9789584295125` | `actual < objetivo` | `inicio = medio + 1` (`inicio = 4`) |
| 2 | `4` | `7` | `5` | `9789587434477` | `actual < objetivo` | `inicio = medio + 1` (`inicio = 6`) |
| 3 | `6` | `7` | `6` | `9789588886121` | `actual < objetivo` | `inicio = medio + 1` (`inicio = 7`) |
| 4 | `7` | `7` | `7` | `9789588948485` | `actual < objetivo` | `inicio = medio + 1` (`inicio = 8`) → `inicio > fin`, retorna `null` (4 comparaciones) |

### 2. Comparación búsqueda lineal vs. búsqueda binaria

| Tamaño (`n`) | Comparaciones lineal (prueba) | Comparaciones binaria (prueba) | $\log_2(n)$ teórico | Máximo pasos binaria |
| :--- | :--- | :--- | :--- | :--- |
| `1.000` | `65` | `10` | `9.97` | `10` |
| `10.000` | `65` | `14` | `13.29` | `14` |
| `1.000.000` | `790479` | `20` | `19.93` | `20` |

- Con `1.000.000` de libros, la búsqueda binaria realizó **20 comparaciones** (nunca supera 20), frente a `790479` en la prueba lineal (y hasta `1.000.000` en el peor caso teórico).

### 3. Por qué la búsqueda binaria falla en un catálogo sin ordenar

- En la muestra sin ordenar, al buscar el ISBN `9789587434477` (que sí existe), la búsqueda binaria devolvió `{ libro: null, comparaciones: 3 }` porque el arreglo no estaba ordenado por ISBN y el algoritmo descartó la mitad donde estaba el registro.

## MiniReto 4: Libro Abierto v0.1 — el buscador

### 1. Copias repetidas de ISBN y `primeraPosicionIsbn`

- Al insertar copias con el mismo ISBN y ordenar por ISBN, quedan contiguas.
- `primeraPosicionIsbn` ajusta `fin = medio - 1` al encontrar una coincidencia para localizar la primera ocurrencia, y luego avanza hacia la derecha para contar todas las copias disponibles en las sedes.

### 2. Tabla de decisión de algoritmos

| Tipo de consulta | ¿Datos ordenados por ese campo? | Algoritmo elegido | Complejidad temporal | Justificación |
| :--- | :--- | :--- | :--- | :--- |
| Título exacto (`titulo`) | No | Búsqueda lineal con retorno temprano | $O(n)$ peor caso / $O(1)$ mejor caso | El catálogo no está ordenado por título; corta al hallar la primera coincidencia. |
| Autor (`autor`) | No | Búsqueda lineal exhaustiva | $O(n)$ | Un autor puede tener múltiples libros; debe revisar todo el catálogo. |
| Palabra en título (`palabra`) | No | Búsqueda lineal con verificación de subcadena | $O(n)$ | Requiere inspeccionar el texto del título de cada libro. |
| ISBN (`isbn`) | Sí (copia ordenada por ISBN) | Búsqueda binaria iterativa | $O(\log_2 n)$ | Reduce el rango a la mitad en cada paso sobre una clave ordenada única. |
| ISBN con copias (`isbn-copias`) | Sí (copia ordenada por ISBN) | Búsqueda binaria de primera ocurrencia + recorrido derecho | $O(\log_2 n + k)$ | Ubica el inicio del bloque de copias en tiempo logarítmico y cuenta las `k` copias contiguas. |

## MiniReto 4: Libro Abierto v0.1 — el buscador

### 1. Evidencia del reporte (`10.000` libros + `3` copias repetidas = `10003` registros)

- **Título normalizado (`"  TIEMPOS EN MEDIODÍA  "`):** encontrado (`"Tiempos en Mediodía"`) en `251` comparaciones con búsqueda lineal y retorno temprano.
- **Autor (`"Julián Ríos"`):** `175` coincidencias en `10003` comparaciones (recorrido exhaustivo).
- **Palabra (`"Niebla"`):** `1267` títulos coincidentes en `10003` comparaciones (recorrido exhaustivo + coincidencia en cadena).
- **ISBN (`"9782858023035"`):** encontrado (`"Lluvias del Sur (Sede 3)"`) en `11` comparaciones con búsqueda binaria iterativa.
- **ISBN con copias (`"9782858023035"`):** primera ocurrencia en el índice `2824` y `4` copias contadas hacia la derecha en `18` comparaciones totales.
- **ISBN inexistente (`"9780000000000"`):** no encontrado (`null`) en `13` comparaciones.

### 2. Tabla de decisión de algoritmos

| Tipo de consulta | ¿Datos ordenados por ese campo? | Algoritmo elegido | Complejidad temporal | Justificación |
| :--- | :--- | :--- | :--- | :--- |
| Título exacto (`titulo`) | No | Búsqueda lineal con retorno temprano | $O(n)$ peor caso / $O(1)$ mejor caso | El catálogo no está ordenado por título; corta al hallar la primera coincidencia. |
| Autor (`autor`) | No | Búsqueda lineal exhaustiva | $O(n)$ | Un autor puede tener múltiples libros; debe revisar todo el catálogo. |
| Palabra en título (`palabra`) | No | Búsqueda lineal con verificación de subcadena | $O(n)$ | Requiere inspeccionar el texto del título de cada libro. |
| ISBN (`isbn`) | Sí (copia ordenada por ISBN) | Búsqueda binaria iterativa | $O(\log_2 n)$ | Reduce el rango a la mitad en cada paso sobre una clave ordenada única. |
| ISBN con copias (`isbn-copias`) | Sí (copia ordenada por ISBN) | Búsqueda binaria de primera ocurrencia + recorrido derecho | $O(\log_2 n + k)$ | Ubica el inicio del bloque de copias en tiempo logarítmico y cuenta las `k` copias contiguas. |