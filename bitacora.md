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

## MiniReto 5: Ordenar a mano — Bubble Sort

### 1. Traza de las dos primeras pasadas sobre los años de la muestra

Arreglo inicial de años: `[1967, 1924, 2006, 2004, 1999, 2007, 1988, 2002]`
- **Después de pasada 1:** `[1924, 1967, 2004, 1999, 2006, 1988, 2002, 2007]`
- **Después de pasada 2:** `[1924, 1967, 1999, 2004, 1988, 2002, 2006, 2007]`

### 2. Mediciones con `1.000` libros (sin salida temprana vs. con salida temprana)

| Estado inicial (`n = 1.000`) | Sin salida temprana (comp. / interc.) | Con salida temprana (comp. / interc.) |
| :--- | :--- | :--- |
| Aleatorio | `[dato]` / `[dato]` | `[dato]` / `[dato]` |
| Ya ordenado | `[dato]` / `[dato]` | `999` / `0` |
| Invertido | `[dato]` / `[dato]` | `[dato]` / `[dato]` |

### 3. Relación con mejor caso y peor caso $O(n^2)$

- **Mejor caso con salida temprana (arreglo ya ordenado):** hace $n - 1$ comparaciones (`999` para `n = 1.000`) y `0` intercambios en una sola pasada ($O(n)$).
- **Peor caso $O(n^2)$ (arreglo invertido):** en cada pasada se realizan comparaciones e intercambios sobre casi todo el arreglo, escalando de forma cuadrática conforme crece $n$.

## MiniReto 5: Ordenar a mano — Bubble Sort

### 1. Traza de las dos primeras pasadas sobre los años de la muestra

Arreglo inicial de años: `[1967, 1924, 2006, 2004, 1999, 2007, 1988, 2002]`
- **Después de pasada 1:** `[1924, 1967, 2004, 1999, 2006, 1988, 2002, 2007]`
- **Después de pasada 2:** `[1924, 1967, 1999, 2004, 1988, 2002, 2006, 2007]`

### 2. Mediciones con `1.000` libros (sin salida temprana vs. con salida temprana)

| Estado inicial (`n = 1.000`) | Sin salida temprana (comp. / interc.) | Con salida temprana (comp. / interc.) |
| :--- | :--- | :--- |
| Aleatorio | `[dato]` / `[dato]` | `[dato]` / `[dato]` |
| Ya ordenado | `[dato]` / `[dato]` | `999` / `0` |
| Invertido | `[dato]` / `[dato]` | `[dato]` / `[dato]` |

### 3. Mejor caso con salida temprana vs. peor caso $O(n^2)$

- **Mejor caso (ya ordenado con salida temprana):** en la primera pasada no ocurre ningún intercambio, el algoritmo se detiene y realiza $n - 1$ comparaciones (`999` para `n = 1.000`) y `0` intercambios, comportándose de forma lineal $O(n)$.
- **Peor caso $O(n^2)$ (arreglo invertido):** en cada pasada se realizan comparaciones e intercambios sobre casi todo el arreglo; el total de comparaciones es $\frac{n(n - 1)}{2}$ (`499.500` para `n = 1.000`), creciendo cuadráticamente al aumentar `n`.

## MiniReto 6: Selección e inserción

### 1. Trazas sobre `[2006, 1967, 2004, 1924, 1999]`

#### Selection Sort
- **Inicial:** `[2006, 1967, 2004, 1924, 1999]`
- **Vuelta 1 (`i = 0`, mínimo `1924`):** `[1924, 1967, 2004, 2006, 1999]`
- **Vuelta 2 (`i = 1`, mínimo `1967`):** `[1924, 1967, 2004, 2006, 1999]`
- **Vuelta 3 (`i = 2`, mínimo `1999`):** `[1924, 1967, 1999, 2006, 2004]`
- **Vuelta 4 (`i = 3`, mínimo `2004`):** `[1924, 1967, 1999, 2004, 2006]`

#### Insertion Sort
- **Inicial:** `[2006, 1967, 2004, 1924, 1999]`
- **Paso 1 (`i = 1`, inserta `1967`):** `[1967, 2006, 2004, 1924, 1999]`
- **Paso 2 (`i = 2`, inserta `2004`):** `[1967, 2004, 2006, 1924, 1999]`
- **Paso 3 (`i = 3`, inserta `1924`):** `[1924, 1967, 2004, 2006, 1999]`
- **Paso 4 (`i = 4`, inserta `1999`):** `[1924, 1967, 1999, 2004, 2006]`

### 2. Mediciones con `2.000` libros en cuatro estados

| Estado (`n = 2.000`) | Bubble Sort (comp. / interc.) | Selection Sort (comp. / interc.) | Insertion Sort (comp. / interc.) |
| :--- | :--- | :--- | :--- |
| Aleatorio | `[dato]` / `[dato]` | `1999000` / `[dato]` | `[dato]` / `[dato]` |
| Ordenado | `1999` / `0` | `1999000` / `0` | `1999` / `0` |
| Invertido | `1999000` / `1999000` | `1999000` / `1000` | `1999000` / `1999000` |
| Casi ordenado | `[dato]` / `[dato]` | `1999000` / `[dato]` | `[dato]` / `[dato]` |

### 3. Análisis comparativo

- **¿Cuál hace menos intercambios?** **Selection Sort**, porque realiza como máximo un intercambio por cada posición externa (a lo sumo $n - 1 = 1999$ intercambios, e incluso menos si el mínimo ya está en su sitio).
- **¿Cuál aprovecha mejor los datos casi ordenados?** **Insertion Sort**, porque solo desplaza hacia la izquierda los elementos desordenados y corta el ciclo interno apenas encuentra uno menor o igual.
- **¿Cuál hace siempre la misma cantidad de comparaciones sin importar los datos?** **Selection Sort**, porque siempre recorre todo el subarreglo restante para garantizar que encontró el mínimo ($\frac{n(n - 1)}{2} = 1.999.000$ comparaciones para `n = 2.000`).
- **¿Por qué los tres son $O(n^2)$ en el peor caso aunque sus mediciones difieran?** Porque cuando los datos están en orden inverso, los tres ejecutan dos ciclos anidados proporcionales a $n$, realizando del orden de $\frac{n(n - 1)}{2}$ operaciones; las diferencias constantes (como menos intercambios en Selection o menos desplazamientos en datos favorables para Insertion) no cambian el orden de crecimiento cuadrático en el peor escenario.

## MiniReto 7: Orden por autor y título — comparadores y estabilidad

### 1. Resultado del experimento en dos pasos (primero `porTitulo`, luego `porAutor`)

- **Bubble Sort (estable):** mantiene los títulos ordenados dentro de cada autor (`Laura Restrepo`: *Delirio*, *Dulce compañía*, *La novia oscura*; `Mario Mendoza`: *Buda Blues*, *Cobro de sangre*).
- **Insertion Sort (estable):** mantiene exactamente el mismo orden alfabético interno porque solo desplaza elementos estrictamente mayores (`comparar(copia[j], actual) > 0`).
- **Selection Sort (inestable):** desordena los títulos de `Mario Mendoza`, dejando *Cobro de sangre* antes que *Buda Blues*.

### 2. Traza de por qué Selection Sort rompe el orden interno

1. **Estado tras ordenar por `porTitulo`:**
   - `[0]` Mario Mendoza — *Buda Blues*
   - `[1]` Mario Mendoza — *Cobro de sangre*
   - `[2]` Laura Restrepo — *Delirio*
   - `[3]` Laura Restrepo — *Dulce compañía*
   - `[4]` Laura Restrepo — *La novia oscura*
2. **Primera vuelta de Selection Sort (`i = 0`) ordenando solo por `porAutor`:**
   - El algoritmo busca el primer autor mínimo alfabéticamente y encuentra `Laura Restrepo` en el índice `2` (*Delirio*).
   - Intercambia `idx 0` (`Mario Mendoza — Buda Blues`) con `idx 2` (`Laura Restrepo — Delirio`).
   - Como resultado, *Buda Blues* pasa al índice `2`, quedando **después** de *Cobro de sangre* (`idx 1`), rompiendo el suborden previo por título.

### 3. Definición de estabilidad y ejemplo en la red de bibliotecas

- **Definición:** un algoritmo de ordenamiento es **estable** cuando conserva el orden relativo original entre registros que tienen el mismo valor en la clave por la que se ordena.
- **Ejemplo en la red Libro Abierto:** si los bibliotecarios tienen el catálogo previamente ordenado por año de publicación (del más antiguo al más reciente) y luego lo ordenan por sede o por autor, un algoritmo estable garantiza que las obras de un mismo autor sigan apareciendo en orden cronológico sin tener que escribir un comparador compuesto nuevo.

## MiniReto 8: Libro Abierto v0.2 — laboratorio de ordenamiento

### 1. Crecimiento del tiempo al duplicar `n` y relación con $O(n^2)$

- Al duplicar el tamaño de entrada `n` (por ejemplo de `500` a `1.000`, de `1.000` a `2.000` o de `2.000` a `4.000`), la cantidad total de comparaciones en los escenarios cuadráticos pasa de $\frac{n(n-1)}{2}$ a aproximadamente $4 \times \frac{n(n-1)}{2}$.
- Por ello, en los estados exigentes (como `invertido` o `aleatorio` en Bubble Sort, Selection Sort e Insertion Sort), el tiempo de ejecución tiende a multiplicarse cerca de **4 veces** cada vez que se duplica `n`, confirmando el comportamiento cuadrático $O(n^2)$ frente al ordenamiento nativo del motor (`sort`), mucho más rápido en volúmenes crecientes.

### 2. Recomendaciones por proceso en la red de bibliotecas

- **Reordenamiento nocturno de 10.000 libros:** **No usar** Bubble Sort, Selection Sort ni Insertion Sort en producción. Para `10.000` registros, $O(n^2)$ implica decenas de millones de comparaciones/operaciones en los casos exigentes; conviene usar algoritmos más eficientes como `sort` del lenguaje o algoritmos $O(n \log n)$ (como Merge Sort / Quick Sort que se abordan en la siguiente etapa).
- **Inserción diaria de libros nuevos al catálogo:** **Insertion Sort** (o mantener ordenado e insertar en posición) es el más adecuado entre los algoritmos básicos cuando el catálogo ya viene casi ordenado y se añaden pocos libros nuevos, porque realiza pocos desplazamientos y se acerca a un comportamiento lineal en escenarios favorables.
- **Listas pequeñas de exhibición (20 libros):** **Cualquiera de los tres algoritmos básicos** (`bubbleSort`, `selectionSort` o `insertionSort`) es viable porque para $n = 20$ el número total de comparaciones es muy reducido ($\frac{20 \times 19}{2} = 190$ como máximo), siendo **Insertion Sort** o **Bubble Sort** (con salida temprana) buenas opciones si además interesa conservar estabilidad.

## MiniReto 9: Divide y vencerás — Merge Sort

### 1. Árbol de divisiones y mezclas sobre `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`

- **Nivel 0 (raíz):** `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`
- **Nivel 1 (mitades):**
  - Izquierda: `[2006, 1967, 2004, 1924]`
  - Derecha: `[1999, 2007, 1988, 2002]`
- **Nivel 2 (cuartos):**
  - `[2006, 1967]` y `[2004, 1924]`
  - `[1999, 2007]` y `[1988, 2002]`
- **Nivel 3 (hojas de 1 elemento):** `[2006]`, `[1967]`, `[2004]`, `[1924]`, `[1999]`, `[2007]`, `[1988]`, `[2002]`
- **Mezcla nivel 2:** `[1967, 2006]`, `[1924, 2004]`, `[1999, 2007]`, `[1988, 2002]`
- **Mezcla nivel 1:** `[1924, 1967, 2004, 2006]` y `[1988, 1999, 2002, 2007]`
- **Mezcla final (nivel 0):** `[1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]`

### 2. Comparaciones frente a $n \cdot \log_2(n)$ y estabilidad

- Para `1.000`, `10.000` y `100.000` libros, el conteo de comparaciones de `mergeSort` se mantiene por debajo de $n \cdot \log_2(n)$, con crecimiento $O(n \log n)$ y memoria adicional $O(n)$.
- **Estabilidad:** al repetir el experimento de dos pasos del MiniReto 7 (primero `porTitulo`, luego `porAutor`) con `mergeSort`, se conserva el orden de los títulos dentro de cada autor porque `mezclar` usa `<= 0` y prioriza el subarreglo izquierdo ante empates.

## MiniReto 10: Quick Sort y el pivote

### 1. Traza de la primera partición sobre `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`

- **Pivote inicial (último elemento):** `2002`.
- Al recorrer de `0` a `6` comparando cada elemento con `2002` y mover los menores o iguales a la zona izquierda, los valores `<= 2002` (`1967, 1924, 1999, 1988`) quedan a la izquierda del pivote, `2002` queda colocado en su posición definitiva y los mayores (`2006, 2004, 2007`) quedan a la derecha.

### 2. Efecto del pivote en `10.000` libros ordenados y estabilidad

- **Pivote fijo (último elemento) en datos ya ordenados:** como el arreglo ya está ordenado, el último elemento es el máximo de cada subrango; cada partición deja un lado vacío y el otro con `k - 1` elementos, generando $\frac{n(n-1)}{2} = 49.995.000$ comparaciones ($O(n^2)$) y profundidad recursiva alta.
- **Pivote aleatorio:** al elegir el pivote al azar en cada subrango, evita particiones sistemáticamente desbalanceadas en datos ordenados y recupera el comportamiento promedio $O(n \log_2 n)$.
- **Estabilidad:** Quick Sort con partición en el lugar **no es estable**; al intercambiar elementos a distancia (`arr[i]` con `arr[j]` o con el pivote), puede cambiar el orden relativo entre registros con igual clave (como se observa en el experimento de autor y título).

### 3. Comparación: Merge Sort vs. Quick Sort

| Aspecto | Merge Sort | Quick Sort (pivote fijo) | Quick Sort (pivote aleatorio) |
| :--- | :--- | :--- | :--- |
| Mejor caso | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ |
| Caso promedio | $O(n \log n)$ | $O(n \log n)$ | $O(n \log n)$ |
| Peor caso | $O(n \log n)$ | $O(n^2)$ | $O(n^2)$ (muy improbable) |
| Memoria adicional | $O(n)$ | $O(\log n)$ a $O(n)$ (pila) | $O(\log n)$ promedio (pila) |
| Estabilidad | Sí (estable) | No (inestable) | No (inestable) |

## MiniReto 11: Los más prestados y el autocompletar

### 1. Top-K: `topPrestados` ($O(n \log n)$) vs. `topPrestadosSeleccion` ($O(k \cdot n)$)

- En `10.000` libros, para `k = 10`, `topPrestadosSeleccion` realiza solo `10` pasadas parciales (orden $O(k \cdot n)$ con $k$ muy pequeño), mientras que para `k = 5.000` requiere miles de pasadas y millones de comparaciones, donde `topPrestados` con `mergeSort` ($O(n \log n)$) resulta más conveniente y predecible.

### 2. Autocompletar con búsqueda binaria y casos borde

- **Complejidad $O(\log n + k)$:** `primeraPosicionPrefijo` localiza el primer candidato en el arreglo ordenado por título en $O(\log n)$ y el recorrido posterior lee como máximo `k` (`max`) coincidencias contiguas en $O(k)$ sin escanear todo el catálogo.
- **Casos borde documentados:**
  - **Prefijo frecuente (ej. `"la "` o `"caminos"`):** retorna hasta `max` títulos coincidentes ordenados alfabéticamente.
  - **Prefijo con un solo resultado:** encuentra el índice inicial y corta al ver que el siguiente título ya no empieza con el prefijo.
  - **Prefijo sin resultados:** devuelve `[]` de forma inmediata sin recorrer el resto.
  - **Cadena vacía (`""`):** se valida como entrada vacía y retorna `[]` para evitar sugerir todo el catálogo sin criterio.

  ## MiniReto 12: Libro Abierto v1.0 — cierre y resumen de la semana

### Resumen de los 12 MiniRetos

1. **MiniReto 1 (Estantería digital):** modelo de libro con ISBN como texto (`string`), generador de catálogos con unicidad por `Set` y script exploratorio.
2. **MiniReto 2 (Búsqueda lineal):** implementación de búsquedas por título, autor y palabra, análisis de casos y traza de *"Delirio"*.
3. **MiniReto 3 (Búsqueda binaria):** ordenamiento por ISBN, versiones iterativa y recursiva, trazas y comparación hasta `1.000.000` de registros.
4. **MiniReto 4 (Libro Abierto v0.1):** buscador integrado, copias repetidas de ISBN, `primeraPosicionIsbn` y tabla de decisión.
5. **MiniReto 5 (Bubble Sort):** ordenamiento por año, salida temprana, trazas de pasadas y mediciones en tres estados.
6. **MiniReto 6 (Selección e inserción):** `selectionSort`, `insertionSort`, generador `casiOrdenado` y comparativa en cuatro estados.
7. **MiniReto 7 (Comparadores y estabilidad):** `porAutorYTitulo`, `invertir`, experimento de dos pasos y traza de inestabilidad.
8. **MiniReto 8 (Libro Abierto v0.2):** laboratorio de rendimiento con verificación automática, análisis del factor $\approx 4\times$ al duplicar `n` y recomendaciones.
9. **MiniReto 9 (Merge Sort):** `mezclar` y `mergeSort` recursivo estable, árbol de ejecución y comparación con $n \cdot \log_2(n)$.
10. **MiniReto 10 (Quick Sort):** partición de Lomuto, demostración del peor caso $O(n^2)$ con pivote fijo en datos ordenados, pivote aleatorio y tabla comparativa.
11. **MiniReto 11 (Más prestados y autocompletar):** `topPrestados` vs. `topPrestadosSeleccion` y `autocompletar` con búsqueda binaria ($O(\log n + k)$) y casos borde.
12. **MiniReto 12 (Libro Abierto v1.0):** integración completa en `src/catalogo.js` sin `.sort()`, laboratorio de 5 algoritmos hasta `100.000` libros y documentación final.
