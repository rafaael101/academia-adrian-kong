// ID del curso
export const ID_PYTHON = "python";

// --- 🤖 PREGUNTAS DE PYTHON (GENERADAS POR IA - 10 PREGUNTAS SECUENCIALES) ---
export const preguntasPython = [
    // --- UNIDAD 1: Lenguaje de programación interpretado ---

    // 1.1 Concepto de lenguaje de programación interpretado.
    {
        pregunta: "¿Qué es un 'lenguaje de programación interpretado'?",
        opciones: { A: "Un lenguaje que se traduce (compila) a un archivo .exe *antes* de la ejecución.", B: "Un lenguaje que es 'traducido' (interpretado) *línea por línea* durante la ejecución.", C: "Un lenguaje que solo usa el paradigma Orientado a Objetos.", D: "Un lenguaje que solo se usa para matemáticas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El 'intérprete' lee y ejecuta el código al mismo tiempo. (A) es un lenguaje 'compilado' (ej. C++). (C) y (D) son falsos.",
        unidad: 1, orden: 1, subtema: "1.1 Concepto de lenguaje interpretado", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la principal *desventaja* de un lenguaje interpretado (como Python) vs. uno compilado (como C++)?",
        opciones: { A: "Es 'menos portable' (difícil de mover a otro OS).", B: "La 'velocidad de ejecución' es (generalmente) más lenta.", C: "El 'ciclo de desarrollo' es más lento (más difícil de probar).", D: "No soporta Orientación a Objetos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La traducción en tiempo real (interpretación) añade una sobrecarga. (A) es falso (son *más* portables). (C) es falso (es *más rápido*). (D) es falso.",
        unidad: 1, orden: 2, subtema: "1.1 Concepto de lenguaje interpretado", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de un lenguaje interpretado (como Python)?",
        opciones: { A: "La 'velocidad de ejecución' es la más rápida.", B: "La 'portabilidad' (el mismo script corre en cualquier OS con el intérprete) y 'facilidad de depuración'.", C: "Usa menos memoria RAM que un lenguaje compilado.", D: "Crea archivos .exe pequeños." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es más lento). (C) es falso (suele usar más RAM). (D) es falso (no crea .exe nativos).",
        unidad: 1, orden: 3, subtema: "1.1 Concepto de lenguaje interpretado", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "El 'intérprete' de Python lee el código fuente (.py) y lo compila primero a...",
        opciones: { A: "Código Máquina (nativo).", B: "Lenguaje Ensamblador.", C: "'Bytecode' (.pyc), que luego es ejecutado por la 'Máquina Virtual de Python' (PVM).", D: "Código Java (.class)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Python es 'compilado' (a Bytecode) y *luego* 'interpretado' (por la PVM). (A) es C++. (B) es un paso intermedio. (D) es Java.",
        unidad: 1, orden: 4, subtema: "1.1 Concepto de lenguaje interpretado", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué significa que Python sea un lenguaje 'Multi-Paradigma'?",
        opciones: { A: "Que solo es 'Interpretado'.", B: "Que *soporta* varios estilos (paradigmas) de programación (ej. Procedural, OOP y Funcional).", C: "Que solo es 'Orientado a Objetos'.", D: "Que solo es 'Funcional'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es la implementación. (C) y (D) son falsos (soporta ambos).",
        unidad: 1, orden: 5, subtema: "1.1 Concepto de lenguaje interpretado", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2. Objetos y estructuras de datos.
    {
        pregunta: "En Python, la frase 'todo es un...' es fundamental.",
        opciones: { A: "Objeto.", B: "Variable.", C: "Función.", D: "Módulo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). A diferencia de Java/C#, en Python *todo* (números, strings, listas, funciones, clases) es un 'objeto' (una instancia).",
        unidad: 1, orden: 6, subtema: "1.2 Objetos y estructuras de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué es una 'Estructura de Datos'?",
        opciones: { A: "Un 'algoritmo' (ej. QuickSort).", B: "Un 'paradigma' (ej. OOP).", C: "Una 'forma de organizar y almacenar datos' (ej. Listas, Diccionarios).", D: "Un 'tipo de dato' (ej. int)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es un algoritmo (opera sobre la estructura). (B) es un paradigma. (D) es un tipo (que usa la estructura).",
        unidad: 1, orden: 7, subtema: "1.2 Objetos y estructuras de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué es un objeto 'Mutable' (Mutable)?",
        opciones: { A: "Un objeto que *NO puede* ser modificado después de ser creado (ej. Tupla, String).", B: "Un objeto que *SÍ puede* ser modificado después de ser creado (ej. Lista, Diccionario).", C: "Un objeto que es 'público'.", D: "Un objeto que es 'rápido'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Inmutable'. (C) y (D) son incorrectos.",
        unidad: 1, orden: 8, subtema: "1.2 Objetos y estructuras de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué es un objeto 'Inmutable' (Immutable)?",
        opciones: { A: "Un objeto que *NO puede* ser modificado después de ser creado (ej. Tupla, String).", B: "Un objeto que *SÍ puede* ser modificado después de ser creado (ej. Lista, Diccionario).", C: "Un objeto que es 'privado'.", D: "Un objeto que es 'lento'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Mutable'. (C) y (D) son incorrectos.",
        unidad: 1, orden: 9, subtema: "1.2 Objetos y estructuras de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál de las siguientes estructuras de datos es 'Mutable'?",
        opciones: { A: "Tupla (tuple).", B: "Cadena (str).", C: "Lista (list).", D: "Entero (int)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son 'Inmutables'.",
        unidad: 1, orden: 10, subtema: "1.2 Objetos y estructuras de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.1 Tipos de datos.
    {
        pregunta: "¿Qué es el 'Tipado Dinámico' (Dynamic Typing) de Python?",
        opciones: { A: "Que las variables *no tienen* tipo.", B: "Que el 'tipo' (ej. int) está ligado al 'objeto' (valor), no a la 'variable' (nombre).", C: "Que el 'tipo' se debe 'declarar' (ej. `int x = 5;`).", D: "Que el 'tipo' se comprueba en 'compilación'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (ej. `x = 5` (x apunta a un int), `x = 'hola'` (x ahora apunta a un str)). (A) es falso (sí tienen tipo). (C) y (D) es 'Tipado Estático' (Java/C).",
        unidad: 1, orden: 11, subtema: "1.2.1 Tipos de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué es el 'Tipado Fuerte' (Strong Typing) de Python?",
        opciones: { A: "Que Python 'convierte' (coerciona) tipos automáticamente (ej. `5 + '3'` = 8).", B: "Que Python 'prohíbe' operaciones entre tipos incompatibles (ej. `5 + '3'` = TypeError).", C: "Que es 'Tipado Estático'.", D: "Que es 'Tipado Débil'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Tipado Débil' (JavaScript). (C) es falso (es Dinámico). (D) es lo opuesto.",
        unidad: 1, orden: 12, subtema: "1.2.1 Tipos de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué función se usa para 'obtener' el tipo de dato de una variable `x`?",
        opciones: { A: "type(x)", B: "typeof(x)", C: "x.type()", D: "get_type(x)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es JavaScript. (C) y (D) son incorrectos.",
        unidad: 1, orden: 13, subtema: "1.2.1 Tipos de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál de los siguientes *NO* es un tipo de dato 'nativo' (built-in) de Python?",
        opciones: { A: "list", B: "dict", C: "tuple", D: "Array (Array nativo)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). 'Array' (nativo) no existe; se usa 'list' (lista). (Existe `array.array` y `numpy.array`, pero no son 'built-in' básicos). (A), (B) y (C) son nativos.",
        unidad: 1, orden: 14, subtema: "1.2.1 Tipos de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué es 'None' en Python?",
        opciones: { A: "Es el número 0.", B: "Es un string vacío `''`.", C: "Es un objeto 'singleton' que representa la 'ausencia de valor' (similar a 'null').", D: "Es un error." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es un tipo de dato propio (`NoneType`). (A), (B) y (D) son falsos.",
        unidad: 1, orden: 15, subtema: "1.2.1 Tipos de datos", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.2 Números.
    {
        pregunta: "¿Cuáles son los 3 tipos de datos numéricos principales en Python?",
        opciones: { A: "int, float, complex", B: "int, double, decimal", C: "number, long, short", D: "int, string, bool" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) `double` no es un tipo en Python (es solo `float`). (C) son de C/Java. (D) incluye no numéricos.",
        unidad: 1, orden: 16, subtema: "1.2.2 Números", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "El tipo 'int' (entero) en Python 3...",
        opciones: { A: "Tiene un 'límite' (max/min) de 64 bits.", B: "Tiene 'precisión ilimitada' (limitado solo por la RAM).", C: "Es lo mismo que 'float'.", D: "Es 'inmutable'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (En Python 2 existían `int` y `long`, en Python 3 solo `int` ilimitado). (A) es falso (C/Java). (C) es falso. (D) es cierto, pero (B) es la característica clave.",
        unidad: 1, orden: 17, subtema: "1.2.2 Números", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "El tipo 'float' (flotante) en Python...",
        opciones: { A: "Representa 'números enteros' (sin decimales).", B: "Representa 'números de punto flotante de doble precisión' (64 bits).", C: "Representa 'texto' (cadenas).", D: "Representa 'números complejos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'int'. (C) es 'str'. (D) es 'complex'.",
        unidad: 1, orden: 18, subtema: "1.2.2 Números", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace el operador `**` (doble asterisco)?",
        opciones: { A: "Multiplicación.", B: "División.", C: "Exponenciación (potencia).", D: "División Entera (Floor)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. `2 ** 3` es 8). (A) es `*`. (B) es `/`. (D) es `//`.",
        unidad: 1, orden: 19, subtema: "1.2.2 Números", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace el operador `//` (doble barra)?",
        opciones: { A: "División 'normal' (flotante).", B: "Exponenciación (potencia).", C: "División 'Entera' (Floor Division), trunca el decimal.", D: "Módulo (residuo)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. `7 // 2` es 3). (A) es `/` (ej. `7 / 2` es 3.5). (B) es `**`. (D) es `%` (ej. `7 % 2` es 1).",
        unidad: 1, orden: 20, subtema: "1.2.2 Números", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.3 Asignación de variables.
    {
        pregunta: "¿Cuál es la sintaxis correcta para asignar el valor 5 a la variable 'x'?",
        opciones: { A: "int x = 5;", B: "x = 5", C: "x := 5", D: "let x = 5" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es C/Java (tipado estático). (C) es (Go/Pascal, o 'walrus' en Python 3.8+). (D) es JavaScript/Rust.",
        unidad: 1, orden: 21, subtema: "1.2.3 Asignación de variables", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si ejecutas `x = 10` y luego `x = 'hola'`, ¿qué sucede?",
        opciones: { A: "Da un error (`TypeError`), 'x' es `int`.", B: "La variable 'x' (que es solo un 'nombre') 'apunta' ahora al objeto 'string' (Tipado Dinámico).", C: "El string 'hola' se convierte en el número 10.", D: "'x' sigue valiendo 10." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las *variables* no tienen tipo, los *objetos* sí. (A) sería en Tipado Estático (Java/C). (C) y (D) son falsos.",
        unidad: 1, orden: 22, subtema: "1.2.3 Asignación de variables", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál de los siguientes *NO* es un nombre de variable válido en Python?",
        opciones: { A: "mi_variable", B: "MiVariable", C: "_mi_variable", D: "1_variable" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). Los nombres de variables *no pueden* comenzar con un número. (A), (B) y (C) son válidos.",
        unidad: 1, orden: 23, subtema: "1.2.3 Asignación de variables", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Python es 'Case-Sensitive' (sensible a mayúsculas)?",
        opciones: { A: "No, `miVar` y `MiVar` son la misma variable.", B: "Sí, `miVar` y `MiVar` son dos variables *diferentes*.", C: "Solo en las funciones.", D: "Solo en los strings." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (ej. Visual Basic no es case-sensitive). (C) y (D) son falsos.",
        unidad: 1, orden: 24, subtema: "1.2.3 Asignación de variables", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace la asignación múltiple `a, b = 10, 20`?",
        opciones: { A: "Asigna 10 a `a` y 20 a `b` (desempaquetado).", B: "Da un error de sintaxis.", C: "Asigna 10 a `a` y `b`.", D: "Asigna la tupla `(10, 20)` a `a`, y `b` queda nulo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un 'desempaquetado de tupla' (Tuple unpacking). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 25, subtema: "1.2.3 Asignación de variables", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.4 Cadenas.
    {
        pregunta: "¿Qué es una 'Cadena' (String) (`str`) en Python?",
        opciones: { A: "Una secuencia 'Mutable' (modificable) de caracteres.", B: "Una secuencia 'Inmutable' (no modificable) de caracteres Unicode.", C: "Un 'tipo de dato' numérico.", D: "Un 'contenedor' de 'Listas'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (son Inmutables). (C) es `int`/`float`. (D) es falso.",
        unidad: 1, orden: 26, subtema: "1.2.4 Cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es una forma *válida* de definir una cadena?",
        opciones: { A: "Solo con comillas simples (ej. `'hola'`).", B: "Solo con comillas dobles (ej. `\"hola\"`).", C: "Con comillas simples (`'...'`) o comillas dobles (`\"...\"`).", D: "Solo con paréntesis (ej. `(hola)`)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son incompletos. (D) es una tupla (o un error).",
        unidad: 1, orden: 27, subtema: "1.2.4 Cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cómo se definen las 'cadenas multilínea' (multiline strings)?",
        opciones: { A: "Usando 'comillas triples' (ej. `\"\"\"...\"\"\"` o `'''...'''`).", B: "No es posible, Python no soporta multilínea.", C: "Usando `//` al inicio de cada línea.", D: "Usando `( ... )`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) son comentarios. (D) es una tupla.",
        unidad: 1, orden: 28, subtema: "1.2.4 Cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Las cadenas son 'Inmutables'. ¿Qué significa esto?",
        opciones: { A: "Que *sí* se pueden modificar (ej. `s[0] = 'H'`).", B: "Que *no* se pueden modificar; cualquier 'cambio' (ej. `s.lower()`) crea una *nueva* cadena.", C: "Que solo pueden contener letras (no números).", D: "Que son 'Case-Sensitive'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Mutable' (ej. Listas). (C) y (D) son falsos.",
        unidad: 1, orden: 29, subtema: "1.2.4 Cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si `s = 'hola'`, ¿qué pasa si se ejecuta `s[0] = 'H'`?",
        opciones: { A: "`s` se convierte en `'Hola'`.", B: "Da un error (`TypeError`), porque el objeto `str` es 'inmutable'.", C: "Da un error (`IndexError`).", D: "`s` se convierte en `'H'`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (el índice 0 sí existe). (D) es falso.",
        unidad: 1, orden: 30, subtema: "1.2.4 Cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.5 Operaciones con cadenas.
    {
        pregunta: "¿Qué es la 'Concatenación' de cadenas?",
        opciones: { A: "Es 'sumar' (juntar) dos cadenas usando el operador `+`.", B: "Es 'restar' cadenas (`-`).", C: "Es 'dividir' cadenas (`/`).", D: "Es 'obtener' el tipo (`type()`)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. `'hola' + ' ' + 'mundo'`). (B), (C) y (D) son incorrectos.",
        unidad: 1, orden: 31, subtema: "1.2.5 Operaciones con cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace el operador `*` (asterisco) con una cadena y un entero?",
        opciones: { A: "Da un error (`TypeError`).", B: "Realiza la 'repetición' (ej. `'A' * 3` es `'AAA'`).", C: "Realiza 'multiplicación' (ej. `'3' * 3` es 9).", D: "Realiza 'exponenciación'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (requiere `int('3') * 3`). (D) es `**`.",
        unidad: 1, orden: 32, subtema: "1.2.5 Operaciones con cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué función se usa para 'obtener la longitud' (número de caracteres) de una cadena `s`?",
        opciones: { A: "s.length()", B: "s.len()", C: "len(s)", D: "length(s)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). `len()` es una función 'built-in'. (A) es Java/JS. (B) y (D) no existen.",
        unidad: 1, orden: 33, subtema: "1.2.5 Operaciones con cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En `s = 'Python'`, ¿qué es el 'Indexing' (Indexación)?",
        opciones: { A: "Es 'obtener' un carácter usando su 'posición' (ej. `s[0]` es 'P').", B: "Es 'dividir' la cadena (Split).", C: "Es 'juntar' la cadena (Join).", D: "Es 'contar' la cadena (Len)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otras operaciones.",
        unidad: 1, orden: 34, subtema: "1.2.5 Operaciones con cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En `s = 'Python'`, ¿qué es el 'Slicing' (Rebanado)?",
        opciones: { A: "Es 'obtener' un *sub-string* (subcadena) usando `[inicio:fin]` (ej. `s[1:4]` es 'yth').", B: "Es 'obtener' un solo carácter (Indexing).", C: "Es 'repetir' la cadena.", D: "Es 'invertir' la cadena." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Indexing. (C) es `*`. (D) se puede hacer con slicing (`s[::-1]`).",
        unidad: 1, orden: 35, subtema: "1.2.5 Operaciones con cadenas", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.5.1 Propiedades de las cadenas y métodos
    {
        pregunta: "La propiedad fundamental de las cadenas (`str`) en Python es que son:",
        opciones: { A: "Mutables (se pueden cambiar).", B: "Inmutables (no se pueden cambiar).", C: "Numéricas.", D: "Booleanas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (son las Listas). (C) y (D) son falsos.",
        unidad: 1, orden: 36, subtema: "1.2.5.1 Propiedades y métodos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace el método `s.upper()`?",
        opciones: { A: "Modifica `s` a mayúsculas.", B: "Retorna una *nueva* cadena con `s` en mayúsculas (porque `s` es inmutable).", C: "Retorna 'True' si `s` está en mayúsculas.", D: "Da un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es `s.isupper()`. (D) es falso.",
        unidad: 1, orden: 37, subtema: "1.2.5.1 Propiedades y métodos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace el método `s.split(delimitador)`?",
        opciones: { A: "'Junta' una lista en una cadena.", B: "'Divide' una cadena en una *lista* de subcadenas, usando el 'delimitador'.", C: "'Reemplaza' el delimitador.", D: "'Busca' el delimitador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `\"a,b\".split(',')` -> `['a', 'b']`). (A) es `delimitador.join(lista)`. (C) es `s.replace()`. (D) es `s.find()`.",
        unidad: 1, orden: 38, subtema: "1.2.5.1 Propiedades y métodos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace el método `s.find(sub)`?",
        opciones: { A: "Retorna 'True' si 'sub' está en 's'.", B: "Retorna el 'índice' (posición) de la *primera* aparición de 'sub' (o -1 si no la encuentra).", C: "Retorna el 'índice' de 'sub' (o un 'error' si no la encuentra).", D: "'Divide' la cadena en 'sub'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es el operador `in`. (C) es el método `s.index()`. (D) es `s.split()`.",
        unidad: 1, orden: 39, subtema: "1.2.5.1 Propiedades y métodos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué hace el método `delimitador.join(lista)`?",
        opciones: { A: "'Divide' una cadena en una lista.", B: "'Junta' (concatena) los elementos de una 'lista' de strings, usando el 'delimitador' entre ellos.", C: "'Busca' el delimitador en la lista.", D: "Da un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `\"-\".join(['a', 'b'])` -> `'a-b'`). (A) es `s.split()`. (C) y (D) son falsos.",
        unidad: 1, orden: 40, subtema: "1.2.5.1 Propiedades y métodos", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.6 Listas.
    {
        pregunta: "¿Qué es una 'Lista' (list) en Python?",
        opciones: { A: "Una secuencia 'Inmutable' (no modificable) (Tupla).", B: "Una secuencia 'Mutable' (modificable) y 'ordenada' de objetos.", C: "Una colección 'no ordenada' de objetos 'únicos' (Conjunto).", D: "Un 'mapeo' (mapping) de 'clave-valor' (Diccionario)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es `tuple`. (C) es `set`. (D) es `dict`.",
        unidad: 1, orden: 41, subtema: "1.2.6 Listas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la sintaxis para 'crear' una lista?",
        opciones: { A: "Con paréntesis `(1, 2, 3)` (Tupla).", B: "Con corchetes `[1, 2, 3]`.", C: "Con llaves `{1, 2, 3}` (Conjunto).", D: "Con comillas `\"1, 2, 3\"` (Cadena)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Tupla. (C) es Conjunto. (D) es Cadena.",
        unidad: 1, orden: 42, subtema: "1.2.6 Listas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si `L = [10, 20, 30]`, ¿qué hace la operación `L[0] = 5`?",
        opciones: { A: "Da un error (`TypeError`), porque las listas son inmutables.", B: "Modifica la lista 'in-place'. `L` ahora es `[5, 20, 30]` (Mutable).", C: "Crea una *nueva* lista.", D: "Añade el 5 al final: `[10, 20, 30, 5]`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (son mutables). (C) es falso. (D) es `L.append(5)`.",
        unidad: 1, orden: 43, subtema: "1.2.6 Listas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué método se usa para 'añadir' un elemento al *final* de una lista `L`?",
        opciones: { A: "L.add(5)", B: "L.push(5)", C: "L.append(5)", D: "L.insert(5, -1)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es para `set`. (B) es JavaScript. (D) es sintaxis incorrecta.",
        unidad: 1, orden: 44, subtema: "1.2.6 Listas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué método se usa para 'eliminar' el *último* elemento de una lista `L` y 'retornarlo'?",
        opciones: { A: "L.pop()", B: "L.remove_last()", C: "L.delete(-1)", D: "L.pop_last()" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). `L.pop(i)` saca por índice; `L.pop()` (sin índice) saca el último (LIFO). (B), (C) y (D) no existen.",
        unidad: 1, orden: 45, subtema: "1.2.6 Listas", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.7 Diccionarios.
    {
        pregunta: "¿Qué es un 'Diccionario' (dict) en Python?",
        opciones: { A: "Una secuencia 'Inmutable' (Tupla).", B: "Una secuencia 'Mutable' y 'ordenada' (Lista).", C: "Una colección 'no ordenada' de 'únicos' (Conjunto).", D: "Un 'mapeo' (mapping) 'mutable' de pares 'Clave-Valor' (Key-Value)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es `tuple`. (B) es `list`. (C) es `set`.",
        unidad: 1, orden: 46, subtema: "1.2.7 Diccionarios", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la sintaxis para 'crear' un diccionario?",
        opciones: { A: "Con paréntesis `('a', 1)`.", B: "Con corchetes `['a', 1]`.", C: "Con llaves y 'dos puntos' `{ 'a': 1, 'b': 2 }`.", D: "Con llaves y 'comas' `{ 'a', 1, 'b', 2 }`." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Tupla. (B) es Lista. (D) es Conjunto (si los elementos son únicos).",
        unidad: 1, orden: 47, subtema: "1.2.7 Diccionarios", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si `d = { 'nombre': 'Ana', 'edad': 20 }`, ¿cómo se accede al valor 'Ana'?",
        opciones: { A: "d[0]", B: "d['nombre']", C: "d.nombre", D: "d.get(0)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Se accede por 'clave', no por 'índice'. (A) da `KeyError`. (C) no es la sintaxis estándar (aunque es posible con objetos). (D) es incorrecto.",
        unidad: 1, orden: 48, subtema: "1.2.7 Diccionarios", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si `d = { 'a': 1 }` y se ejecuta `d['b'] = 2`, ¿qué sucede?",
        opciones: { A: "Da un error, la clave 'b' no existe.", B: "El diccionario se 'muta' (cambia) a `{ 'a': 1, 'b': 2 }`.", C: "Crea un *nuevo* diccionario (es inmutable).", D: "Reemplaza 'a': `{ 'b': 2 }`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los diccionarios son 'mutables'. (A) es falso (así es como se *añaden*). (C) es falso. (D) es falso.",
        unidad: 1, orden: 49, subtema: "1.2.7 Diccionarios", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la restricción *principal* para las 'Claves' (Keys) de un diccionario?",
        opciones: { A: "Deben ser 'mutables' (ej. una lista).", B: "Deben ser 'inmutables' y 'hashables' (ej. string, número, tupla).", C: "Deben ser 'strings' solamente.", D: "Deben ser 'enteros' (int) solamente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (una `list` no puede ser clave). (C) y (D) son falsos (pueden serlo, pero no son los únicos).",
        unidad: 1, orden: 50, subtema: "1.2.7 Diccionarios", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.8 Tuplas.
    {
        pregunta: "¿Qué es una 'Tupla' (tuple) en Python?",
        opciones: { A: "Una secuencia 'Inmutable' (no modificable) y 'ordenada'.", B: "Una secuencia 'Mutable' (modificable) y 'ordenada' (Lista).", C: "Una colección 'no ordenada' de 'únicos' (Conjunto).", D: "Un 'mapeo' (mapping) de 'clave-valor' (Diccionario)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es `list`. (C) es `set`. (D) es `dict`.",
        unidad: 1, orden: 51, subtema: "1.2.8 Tuplas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la sintaxis para 'crear' una tupla?",
        opciones: { A: "Con paréntesis `(1, 2, 3)`.", B: "Con corchetes `[1, 2, 3]`.", C: "Con llaves `{1, 2, 3}`.", D: "Con comillas `\"1, 2, 3\"`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Lista. (C) es Conjunto. (D) es Cadena.",
        unidad: 1, orden: 52, subtema: "1.2.8 Tuplas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si `t = (10, 20, 30)`, ¿qué hace la operación `t[0] = 5`?",
        opciones: { A: "Da un error (`TypeError`), porque las tuplas son inmutables.", B: "Modifica la tupla. `t` ahora es `(5, 20, 30)`.", C: "Crea una *nueva* tupla.", D: "Añade el 5 al final." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) y (D) son falsos.",
        unidad: 1, orden: 53, subtema: "1.2.8 Tuplas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuándo se prefiere usar una 'Tupla' en lugar de una 'Lista'?",
        opciones: { A: "Cuando los datos *necesitan* ser 'modificados' (mutados).", B: "Cuando los datos *no deben* ser modificados (inmutabilidad), o se usarán como 'claves' de diccionario.", C: "Nunca, las listas siempre son mejores.", D: "Cuando los datos no están ordenados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es para Listas. (C) es falso. (D) es falso (las tuplas sí están ordenadas).",
        unidad: 1, orden: 54, subtema: "1.2.8 Tuplas", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la sintaxis correcta para una tupla de *un solo* elemento (ej. el número 5)?",
        opciones: { A: "(5)", B: "(5,)", C: "[5]", D: "{5}" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se necesita la 'coma al final' (trailing comma). (A) `(5)` es interpretado como el *número* 5 (operador de agrupación). (C) es Lista. (D) es Conjunto.",
        unidad: 1, orden: 55, subtema: "1.2.8 Tuplas", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.9 Conjuntos.
    {
        pregunta: "¿Qué es un 'Conjunto' (set) en Python?",
        opciones: { A: "Una secuencia 'Inmutable' (Tupla).", B: "Una secuencia 'Mutable' y 'ordenada' (Lista).", C: "Una colección 'mutable', 'no ordenada' y de elementos *únicos* (sin duplicados).", D: "Un 'mapeo' (mapping) de 'clave-valor' (Diccionario)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es `tuple`. (B) es `list`. (D) es `dict`.",
        unidad: 1, orden: 56, subtema: "1.2.9 Conjuntos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la sintaxis para 'crear' un conjunto (set)?",
        opciones: { A: "Con paréntesis `(1, 2, 3)`.", B: "Con corchetes `[1, 2, 3]`.", C: "Con llaves `{1, 2, 3}`.", D: "Con llaves y 'dos puntos' `{'a': 1}`." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Tupla. (B) es Lista. (D) es Diccionario.",
        unidad: 1, orden: 57, subtema: "1.2.9 Conjuntos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si se ejecuta `s = {10, 20, 10, 30}`, ¿cuál es el resultado de `s`?",
        opciones: { A: "{10, 20, 10, 30}", B: "[10, 20, 10, 30]", C: "{10, 20, 30}", D: "Da un error." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Los 'duplicados' (el segundo 10) se 'eliminan' automáticamente. (A) y (B) son falsos. (D) es falso.",
        unidad: 1, orden: 58, subtema: "1.2.9 Conjuntos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es el *uso principal* de un conjunto (set)?",
        opciones: { A: "Almacenar datos en 'orden' de inserción.", B: "Almacenar 'pares clave-valor'.", C: "Pruebas de 'pertenencia' (membership testing) (ej. `if x in s:`) y 'eliminar duplicados'.", D: "Almacenar datos que 'no se pueden cambiar' (inmutables)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es `list` (o `dict` 3.7+). (B) es `dict`. (D) es `tuple`.",
        unidad: 1, orden: 59, subtema: "1.2.9 Conjuntos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cómo se crea un conjunto (set) *vacío*?",
        opciones: { A: "{}", B: "set()", C: "[]", D: "()" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) `{}` crea un *diccionario* vacío. (C) es lista vacía. (D) es tupla vacía.",
        unidad: 1, orden: 60, subtema: "1.2.9 Conjuntos", tituloUnidad: "Lenguaje de programación interpretado"
    },

    // 1.2.10 Booleanos.
    {
        pregunta: "¿Qué es un 'Booleano' (bool) en Python?",
        opciones: { A: "Un 'tipo de dato' numérico (entero).", B: "Un 'tipo de dato' de texto (string).", C: "Un 'tipo de dato' que representa 'Verdadero' o 'Falso'.", D: "Un 'tipo de dato' de lista." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es `int`. (B) es `str`. (D) es `list`.",
        unidad: 1, orden: 61, subtema: "1.2.10 Booleanos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuáles son las *únicas* dos palabras clave (keywords) para los valores Booleanos?",
        opciones: { A: "true, false", B: "True, False", C: "1, 0", D: "YES, NO" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Python es 'Case-Sensitive', la mayúscula inicial es obligatoria). (A) es JavaScript/Java. (C) son `int` (aunque `bool` hereda de `int`). (D) es incorrecto.",
        unidad: 1, orden: 62, subtema: "1.2.10 Booleanos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Qué valor retorna la expresión `5 > 3`?",
        opciones: { A: "True", B: "False", C: "5", D: "3" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Los 'operadores de comparación' (`>`, `<`, `==`, `!=`) siempre retornan un Booleano. (B), (C) y (D) son falsos.",
        unidad: 1, orden: 63, subtema: "1.2.10 Booleanos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En un contexto Booleano (ej. un `if`), ¿cómo se evalúa el número `0` (cero)?",
        opciones: { A: "Como 'True' (Truthy).", B: "Como 'False' (Falsy).", C: "Da un `TypeError`.", D: "Depende del contexto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). `0`, `None`, `[]`, `{}`, `()` y `\"\"` son 'Falsy'. (A) es falso (todos los demás números son 'Truthy'). (C) y (D) son falsos.",
        unidad: 1, orden: 64, subtema: "1.2.10 Booleanos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En un contexto Booleano (ej. un `if`), ¿cómo se evalúa una cadena *vacía* `''`?",
        opciones: { A: "Como 'True' (Truthy).", B: "Como 'False' (Falsy).", C: "Da un `TypeError`.", D: "Depende del contexto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (cualquier cadena *no vacía* (ej. `\"hola\"`) es 'Truthy'). (C) y (D) son falsos.",
        unidad: 1, orden: 65, subtema: "1.2.10 Booleanos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    // --- UNIDAD 2: Expresiones declarativas ---

    // 2.1 Operadores de comparación
    {
        pregunta: "¿Qué es un 'Operador de Comparación'?",
        opciones: { A: "Un operador que 'asigna' un valor (ej. `=`).", B: "Un operador que 'compara' dos valores y retorna un 'Booleano' (True/False).", C: "Un operador que 'combina' booleanos (ej. `and`, `or`).", D: "Un operador que 'realiza' matemáticas (ej. `+`, `-`)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `==`, `!=`, `>`, `<`). (A) es 'asignación'. (C) es 'lógico'. (D) es 'aritmético'.",
        unidad: 2, orden: 66, subtema: "2.1 Operadores de comparación", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué retorna la expresión `10 == '10'` en Python?",
        opciones: { A: "True", B: "False", C: "TypeError", D: "SyntaxError" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Python tiene 'Tipado Fuerte' (Strong Typing), un `int` (10) *no es igual* a un `str` ('10'). (A) es falso (esto pasaría en 'Tipado Débil' como JavaScript).",
        unidad: 2, orden: 67, subtema: "2.1 Operadores de comparación", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Cuál es el operador para 'Diferente de' (Not Equal)?",
        opciones: { A: "<>", B: "!=", C: "NOT ==", D: "Todos los anteriores (A y B)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) `<>` es una sintaxis *obsoleta* de Python 2, no se usa en Python 3. (C) es sintaxis inválida.",
        unidad: 2, orden: 68, subtema: "2.1 Operadores de comparación", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "Los operadores `is` e `is not`... ¿qué comparan?",
        opciones: { A: "Comparan el 'valor' (ej. `10 == 10.0` es True).", B: "Comparan la 'identidad' (si son el *mismo objeto* en memoria).", C: "Son sinónimos de `==` y `!=`.", D: "Comparan el 'tipo' (ej. `type(10) == type(10.0)`)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). `is` compara `id(a) == id(b)`. (A) es `==`. (C) es falso (ej. `a = [1]; b = [1];` `a == b` es True, pero `a is b` es False). (D) es incorrecto.",
        unidad: 2, orden: 69, subtema: "2.1 Operadores de comparación", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué retorna la expresión `5 >= 5`?",
        opciones: { A: "True", B: "False", C: "5", D: "SyntaxError" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El operador `>=` significa 'Mayor O Igual'. 5 es 'igual' a 5. (B), (C) y (D) son falsos.",
        unidad: 2, orden: 70, subtema: "2.1 Operadores de comparación", tituloUnidad: "Expresiones declarativas"
    },

    // 2.1.1 Operadores lógicos.
    {
        pregunta: "¿Cuáles son los tres 'Operadores Lógicos' (Boolean Operators) en Python?",
        opciones: { A: "IF, ELSE, ELIF", B: "AND, OR, NOT", C: "&&, ||, !", D: "TRY, CATCH, FINALLY" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Se escriben como palabras. (A) son 'declaraciones' de control. (C) es la sintaxis de C/Java/JS. (D) es manejo de excepciones.",
        unidad: 2, orden: 71, subtema: "2.1.1 Operadores lógicos", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué retorna la expresión `True and False`?",
        opciones: { A: "True", B: "False", C: "True and False", D: "SyntaxError" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El operador `and` solo retorna `True` si *ambos* lados son `True`. (A), (C) y (D) son falsos.",
        unidad: 2, orden: 72, subtema: "2.1.1 Operadores lógicos", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué retorna la expresión `True or False`?",
        opciones: { A: "True", B: "False", C: "True or False", D: "SyntaxError" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El operador `or` retorna `True` si *al menos uno* de los lados es `True`. (B), (C) y (D) son falsos.",
        unidad: 2, orden: 73, subtema: "2.1.1 Operadores lógicos", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué retorna la expresión `not True`?",
        opciones: { A: "True", B: "False", C: "None", D: "SyntaxError" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El operador `not` 'invierte' el valor Booleano. (A), (C) y (D) son falsos.",
        unidad: 2, orden: 74, subtema: "2.1.1 Operadores lógicos", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "Python usa 'Evaluación de Cortocircuito' (Short-circuit). ¿Qué retorna `True or mi_funcion_costosa()`?",
        opciones: { A: "`True` (y *no* llama a `mi_funcion_costosa()`).", B: "`True` (y *sí* llama a `mi_funcion_costosa()`).", C: "`False` (y *no* llama a `mi_funcion_costosa()`).", D: "Da un error." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). En `or`, si el primer valor es `True`, Python *sabe* que el resultado es `True` y *no* evalúa el segundo lado (cortocircuito). (B) es 'Ansioso' (Eager). (C) y (D) son falsos.",
        unidad: 2, orden: 75, subtema: "2.1.1 Operadores lógicos", tituloUnidad: "Expresiones declarativas"
    },

    // 2.2 Declaraciones
    {
        pregunta: "¿Qué es una 'Declaración' (Statement) o 'Sentencia'?",
        opciones: { A: "Una 'expresión' que 'retorna un valor' (ej. `5 + 3`).", B: "Una 'instrucción' (comando) que 'realiza una acción' (ej. `if`, `while`, `x = 5`).", C: "Un 'comentario' (ej. `# esto`).", D: "Un 'tipo de dato' (ej. `int`)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la 'orden'. (A) es una 'Expresión'. (C) es un comentario. (D) es un tipo.",
        unidad: 2, orden: 76, subtema: "2.2 Declaraciones", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "La 'Declaración de Asignación' (Assignment Statement) (ej. `x = 10`) ...",
        opciones: { A: "Es una 'expresión' (retorna un valor).", B: "Es una 'declaración' (produce un 'efecto secundario': ligar 'x' a 10).", C: "Es una 'declaración de control' (if/while).", D: "Es una 'declaración de tipo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (en Python, a diferencia de C, la asignación *no* es una expresión). (C) y (D) son falsos.",
        unidad: 2, orden: 77, subtema: "2.2 Declaraciones", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué son las 'Declaraciones de Control de Flujo' (Control Flow Statements)?",
        opciones: { A: "Son `int`, `str`, `list`.", B: "Son `def` (definir función) y `class` (definir clase).", C: "Son `if`, `for`, `while` (declaraciones que alteran el flujo secuencial).", D: "Son `import` y `from`." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) son tipos. (B) son definiciones. (D) son importaciones.",
        unidad: 2, orden: 78, subtema: "2.2 Declaraciones", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "En Python, ¿cómo se 'delimitan' (agrupan) los bloques de código (suites)?",
        opciones: { A: "Con 'llaves' `{ ... }` (como en C/Java).", B: "Con 'paréntesis' `( ... )`.", C: "Con 'Indentación' (espacios o tabs).", D: "Con `begin` y `end` (como en Pascal)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La indentación (espaciado) *es* sintaxis en Python. (A), (B) y (D) son falsos.",
        unidad: 2, orden: 79, subtema: "2.2 Declaraciones", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "La declaración `pass`...",
        opciones: { A: "Termina un bucle (como 'break').", B: "Es un 'placeholder' (marcador de posición) que 'no hace nada'.", C: "Salta a la siguiente iteración (como 'continue').", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se usa donde la sintaxis *requiere* un bloque, pero *no* quieres hacer nada (ej. `if x > 10: pass`). (A) es 'break'. (C) es 'continue'.",
        unidad: 2, orden: 80, subtema: "2.2 Declaraciones", tituloUnidad: "Expresiones declarativas"
    },

    // 2.2.1 IF, ELIF y ELSE.
    {
        pregunta: "¿Qué tipo de 'estructura de control' es `if/elif/else`?",
        opciones: { A: "Secuencia (Sequence).", B: "Iteración (Repetición).", C: "Selección (Decisión).", D: "Asignación." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Permite 'seleccionar' qué bloque ejecutar. (A) es secuencial. (B) es `for`/`while`. (D) es `=`.",
        unidad: 2, orden: 81, subtema: "2.2.1 IF, ELIF y ELSE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "La cláusula 'elif' (Else If) es:",
        opciones: { A: "Obligatoria en todo 'if'.", B: "Opcional, y permite 'anidar' otra condición si la primera (`if`) es falsa.", C: "Es lo mismo que 'else'.", D: "Es lo mismo que 'if'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) 'else' es el final. (D) 'if' es el inicio.",
        unidad: 2, orden: 82, subtema: "2.2.1 IF, ELIF y ELSE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "La cláusula 'else' se ejecuta...",
        opciones: { A: "Si el 'if' es 'True'.", B: "Si *todas* las condiciones anteriores ('if' y 'elif') son 'False'.", C: "Siempre se ejecuta.", D: "Si el 'elif' es 'True'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 2, orden: 83, subtema: "2.2.1 IF, ELIF y ELSE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué es el 'Operador Ternario' (Ternary Operator) en Python?",
        opciones: { A: "`condicion ? valor_si_true : valor_si_false` (C/Java).", B: "`valor_si_true if condicion else valor_si_false`.", C: "`if (condicion) { ... } else { ... }`.", D: "No existe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una forma 'inline' (en una línea) de `if/else`. (A) es la sintaxis de C/Java/JS. (C) es la declaración, no el operador.",
        unidad: 2, orden: 84, subtema: "2.2.1 IF, ELIF y ELSE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué se usa en Python en lugar de la declaración 'switch' (Selección Múltiple)?",
        opciones: { A: "Se usa `if/elif/elif/.../else`.", B: "Se usa `select/case`.", C: "No se puede hacer selección múltiple.", D: "Se usa `match/case` (en Python 3.10+)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). (A) es la forma 'clásica' (antes de 3.10). (D) `match/case` (Structural Pattern Matching) es la versión moderna (similar a 'switch'). (B) y (C) son falsos.",
        unidad: 2, orden: 85, subtema: "2.2.1 IF, ELIF y ELSE", tituloUnidad: "Expresiones declarativas"
    },

    // 2.2.2 FOR
    {
        pregunta: "¿Qué tipo de 'estructura de control' es `for`?",
        opciones: { A: "Selección (Decisión).", B: "Iteración (Repetición).", C: "Secuencia.", D: "Asignación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un 'bucle' (loop). (A) es `if`. (C) es secuencial. (D) es `=`.",
        unidad: 2, orden: 86, subtema: "2.2.2 FOR", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "El bucle 'for' en Python (ej. `for item in lista:`) es un...",
        opciones: { A: "Bucle 'controlado por contador' (como en C: `for(i=0; i<N; i++)`).", B: "Bucle 'basado en colección' (foreach) (itera *sobre* los elementos).", C: "Bucle 'condicional' (como 'while').", D: "Bucle 'infinito'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un 'for-each'. (A) es el 'for' de C/Java. (C) es 'while'. (D) es `while True`.",
        unidad: 2, orden: 87, subtema: "2.2.2 FOR", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "Para 'simular' un bucle `for(i=0; i<5; i++)` (controlado por contador) en Python, ¿qué se usa?",
        opciones: { A: "Se usa `for i in 5:`.", B: "Se usa `for i in range(5):`.", C: "Se usa `while i < 5:` (y se maneja `i` manualmente).", D: "B y C son correctos." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (B) `range(5)` (que genera `[0, 1, 2, 3, 4]`) es la forma 'Pythónica'. (C) es la forma 'manual' (imperativa). (A) es sintaxis inválida.",
        unidad: 2, orden: 88, subtema: "2.2.2 FOR", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué hace la declaración `break` dentro de un bucle `for`?",
        opciones: { A: "Termina (rompe) el bucle 'inmediatamente'.", B: "Salta a la 'siguiente iteración' del bucle.", C: "No hace nada (`pass`).", D: "Termina el 'programa' (exit)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'continue'. (C) es 'pass'. (D) es `sys.exit()`.",
        unidad: 2, orden: 89, subtema: "2.2.2 FOR", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué hace la declaración `continue` dentro de un bucle `for`?",
        opciones: { A: "Termina (rompe) el bucle 'inmediatamente'.", B: "Salta (ignora el resto del bloque) a la 'siguiente iteración' del bucle.", C: "No hace nada (`pass`).", D: "Termina el 'programa' (exit)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'break'. (C) es 'pass'. (D) es `sys.exit()`.",
        unidad: 2, orden: 90, subtema: "2.2.2 FOR", tituloUnidad: "Expresiones declarativas"
    },

    // 2.3.3 WHILE
    {
        pregunta: "¿Qué tipo de 'estructura de control' es `while`?",
        opciones: { A: "Selección (Decisión).", B: "Iteración (Repetición).", C: "Secuencia.", D: "Asignación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un 'bucle' (loop). (A) es `if`. (C) es secuencial. (D) es `=`.",
        unidad: 2, orden: 91, subtema: "2.3.3 WHILE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "El bucle 'while' (ej. `while (cond):`) es un...",
        opciones: { A: "Bucle 'pre-prueba' (la condición se checa *antes*).", B: "Bucle 'post-prueba' (la condición se checa *después*).", C: "Bucle 'basado en colección' (foreach).", D: "Bucle 'controlado por contador'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Si la condición es `False` al inicio, el bucle *nunca* se ejecuta. (B) es `do-while` (que no existe en Python). (C) es `for`. (D) es `for/range`.",
        unidad: 2, orden: 92, subtema: "2.3.3 WHILE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué es un 'bucle infinito' (infinite loop)?",
        opciones: { A: "Un bucle `for item in lista:`.", B: "Un bucle `while True:` (o `while (condicion)` donde la condición *nunca* es `False`).", C: "Un bucle `if True:`.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es finito (termina con la lista). (C) no es un bucle. (D) no es un error, es un patrón (que debe tener un `break` interno).",
        unidad: 2, orden: 93, subtema: "2.3.3 WHILE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "En un bucle `while`, ¿es *responsabilidad* del programador asegurar que la condición eventualmente se vuelva `False`?",
        opciones: { A: "No, el bucle `while` lo hace automáticamente.", B: "Sí, el programador *debe* modificar la condición (ej. `i += 1`) dentro del bucle (o usar `break`).", C: "No, `while` es solo para colecciones.", D: "Sí, usando `continue`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (es `for`). (D) es falso (`continue` no termina el bucle).",
        unidad: 2, orden: 94, subtema: "2.3.3 WHILE", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "La cláusula `else` en un bucle `while` (ej. `while... else:`) se ejecuta:",
        opciones: { A: "Siempre, después de cada iteración.", B: "Cuando el bucle termina *normalmente* (la condición es `False`).", C: "Solo si el bucle es 'roto' (terminated) por un `break`.", D: "Nunca, `else` no es válido en `while`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (D) es falso (sí es válido). (C) es lo opuesto (si hay `break`, el `else` *no* se ejecuta). (A) es falso.",
        unidad: 2, orden: 95, subtema: "2.3.3 WHILE", tituloUnidad: "Expresiones declarativas"
    },

    // 2.3.4 Listas de Comprensión.
    {
        pregunta: "¿Qué es una 'Lista de Comprensión' (List Comprehension)?",
        opciones: { A: "Es una forma 'declarativa' y 'concisa' de crear una 'Lista' (a menudo desde otra lista).", B: "Es un bucle `for` normal (multilínea).", C: "Es un bucle `while`.", D: "Es una 'Clase' (OOP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es 'azúcar sintáctica' (syntax sugar) para un bucle `for` de `append`. (B) y (C) son 'imperativos'. (D) es falso.",
        unidad: 2, orden: 96, subtema: "2.3.4 Listas de Comprensión", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Cuál es la sintaxis de una Lista de Comprensión?",
        opciones: { A: `(expresion for item in iterable)`, B: `[expresion for item in iterable]`, C: `{expresion for item in iterable}`, D: `lambda item: expresion` },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es un 'Generador' (Generator Expression). (C) es un 'Set' o 'Dict' Comprehension. (D) es una 'Lambda'.",
        unidad: 2, orden: 97, subtema: "2.3.4 Listas de Comprensión", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué produce la expresión `[x * 2 for x in [1, 2, 3]]`?",
        opciones: { A: "[1, 2, 3]", B: "[2, 4, 6]", C: "Da un error.", D: "6" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es equivalente a la función 'map'. (A) es la lista original. (C) es falso. (D) sería 'reduce' (suma).",
        unidad: 2, orden: 98, subtema: "2.3.4 Listas de Comprensión", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Cómo se añade una 'condición' (filtro) a una Lista de Comprensión?",
        opciones: { A: "Usando `elif`.", B: "Usando `else`.", C: "Añadiendo un `if` al final (ej. `... for x in L if x > 5`).", D: "No se puede." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son sintaxis inválida. (D) es falso.",
        unidad: 2, orden: 99, subtema: "2.3.4 Listas de Comprensión", tituloUnidad: "Expresiones declarativas"
    },
    {
        pregunta: "¿Qué produce `[x for x in [1, 2, 3, 4] if x % 2 == 0]`?",
        opciones: { A: "[1, 3]", B: "[2, 4]", C: "[1, 2, 3, 4]", D: "Da un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es equivalente a la función 'filter' (filtra por números pares). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 100, subtema: "2.3.4 Listas de Comprensión", tituloUnidad: "Expresiones declarativas"
    },
    // --- UNIDAD 3: Métodos y funciones ---

    // 3.1 Métodos.
    {
        pregunta: "¿Cuál es la diferencia *clave* entre un 'Método' y una 'Función' en Python?",
        opciones: { A: "No hay diferencia, son sinónimos.", B: "Un 'Método' es una función que 'pertenece' a un 'objeto' (Clase).", C: "Un 'Método' usa `return` y una 'Función' no.", D: "Un 'Método' usa `def` y una 'Función' no." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `mi_lista.append()` es un método; `len()` es una función). (A) es falso. (C) es falso. (D) es falso (ambos usan `def`).",
        unidad: 3, orden: 101, subtema: "3.1 Métodos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Cómo se 'invoca' (llama) a un método?",
        opciones: { A: "Solo con el nombre del método (ej. `append(5)`).", B: "Usando la 'notación de punto' (dot notation) sobre un 'objeto' (ej. `mi_lista.append(5)`).", C: "Usando la palabra clave `call`.", D: "Usando `def`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es para funciones (o si se está *dentro* de la clase). (C) y (D) son falsos.",
        unidad: 3, orden: 102, subtema: "3.1 Métodos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué es `self` (el primer parámetro) en la definición de un método de instancia?",
        opciones: { A: "Es una 'palabra clave' (keyword) opcional.", B: "Es una 'referencia' al 'objeto' (instancia) sobre el cual se está llamando el método.", C: "Es una 'referencia' a la 'Clase'.", D: "Es el 'valor de retorno' del método." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). `self` es el 'objeto' mismo. (A) es falso (es una convención, pero es el primer parámetro obligatorio). (C) es `cls` (para métodos de clase). (D) es `return`.",
        unidad: 3, orden: 103, subtema: "3.1 Métodos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Los métodos de un objeto (instancia) pueden 'mutar' (modificar)...",
        opciones: { A: "El 'estado' (atributos) de *ese* objeto (usando `self`).", B: "El 'estado' de *otros* objetos (si tienen acceso).", C: "Variables globales.", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Aunque (A) es su propósito *principal* (Encapsulamiento), un método es una función y puede (aunque no debería) afectar (B) y (C).",
        unidad: 3, orden: 104, subtema: "3.1 Métodos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En Python, los 'métodos' (como `mi_lista.append()`) son...",
        opciones: { A: "Tipos primitivos (como 'int').", B: "'Objetos' (de tipo 'method') que también son 'ciudadanos de primera clase'.", C: "Solo 'comentarios'.", D: "Variables globales." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). En Python, 'todo es un objeto', incluyendo los métodos. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 105, subtema: "3.1 Métodos", tituloUnidad: "Métodos y funciones"
    },

    // 3.1.1 Objetos
    {
        pregunta: "¿Qué es un 'Objeto' (Object) en Python?",
        opciones: { A: "Es la 'plantilla' (Clase).", B: "Es una 'instancia' de una 'Clase' (la entidad concreta en memoria).", C: "Es un tipo de dato primitivo.", D: "Es un paradigma de programación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Si 'Clase' es el plano, 'Objeto' es la casa. (A) es la Clase. (C) es primitivo (aunque en Python los primitivos *también* son objetos). (D) es OOP.",
        unidad: 3, orden: 106, subtema: "3.1.1 Objetos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Un objeto encapsula (combina) dos cosas:",
        opciones: { A: "Estado (Atributos) y Comportamiento (Métodos).", B: "Clases y Subclases.", C: "Variables y Constantes.", D: "Herencia y Polimorfismo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El objeto *tiene* estado (datos) y *sabe hacer* cosas (métodos). (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 107, subtema: "3.1.1 Objetos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Cómo 'interactúa' un objeto con el mundo exterior?",
        opciones: { A: "Exponiendo sus 'atributos' (datos) como 'public'.", B: "A través de su 'interfaz' (sus 'métodos' públicos).", C: "Usando 'Herencia'.", D: "Usando 'variables globales'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es una mala práctica (rompe el encapsulamiento). (C) es una relación. (D) es una mala práctica.",
        unidad: 3, orden: 108, subtema: "3.1.1 Objetos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "El 'Comportamiento' (Behavior) de un objeto está definido por...",
        opciones: { A: "Sus 'Atributos' (estado).", B: "Sus 'Métodos' (las acciones que puede realizar).", C: "El 'Constructor'.", D: "La 'Herencia'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `depositar()`, `retirar()`). (A) es el estado. (C) es inicialización. (D) es una relación.",
        unidad: 3, orden: 109, subtema: "3.1.1 Objetos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "El 'Estado' (State) de un objeto está definido por...",
        opciones: { A: "Sus 'Métodos' (comportamiento).", B: "Los 'valores actuales' de sus 'Atributos' (variables de instancia).", C: "Su 'Clase'.", D: "Su 'Constructor'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. el 'estado' de un objeto 'Persona' es `nombre=\"Ana\"` y `edad=25`). (A) es el comportamiento. (C) es la plantilla. (D) inicializa el estado.",
        unidad: 3, orden: 110, subtema: "3.1.1 Objetos", tituloUnidad: "Métodos y funciones"
    },

    // 3.2 Funciones.
    {
        pregunta: "¿Qué es una 'Función' (Function)?",
        opciones: { A: "Un 'bloque de código' 'reutilizable' al que se le da un 'nombre' (ej. `mi_funcion()`).", B: "Un 'bloque de código' que 'pertenece' a un objeto (Método).", C: "Un 'bucle' (ej. `while`).", D: "Una 'variable' (ej. `x = 5`)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es un 'Método'. (C) es Iteración. (D) es Asignación.",
        unidad: 3, orden: 111, subtema: "3.2 Funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Cuál es la palabra clave (keyword) para *definir* una función?",
        opciones: { A: "function", B: "def", C: "fun", D: "method" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `def mi_funcion():`). (A) es JavaScript. (C) es Kotlin/Swift. (D) es incorrecto.",
        unidad: 3, orden: 112, subtema: "3.2 Funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de usar funciones?",
        opciones: { A: "Hacer el código más 'lento'.", B: "Hacer el código más 'largo'.", C: "La 'Abstracción' (ocultar complejidad) y la 'Reutilización' (DRY - Don't Repeat Yourself).", D: "Eliminar la necesidad de 'variables'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (hay una sobrecarga mínima, pero (C) es la ventaja). (B) es falso (lo hace más corto). (D) es falso.",
        unidad: 3, orden: 113, subtema: "3.2 Funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En Python, las funciones son 'Ciudadanos de Primera Clase' (First-Class Citizens). ¿Qué significa?",
        opciones: { A: "Que son 'superiores' a las Clases.", B: "Que pueden ser 'tratadas como datos' (asignadas a variables, pasadas como argumentos).", C: "Que solo pueden ser 'globales'.", D: "Que solo pueden ser 'privadas'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `mi_var = mi_funcion`). (A) es falso. (C) y (D) son falsos.",
        unidad: 3, orden: 114, subtema: "3.2 Funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Cuál es la diferencia entre `mi_funcion` y `mi_funcion()`?",
        opciones: { A: "No hay diferencia.", B: "`mi_funcion` es el 'objeto' función; `mi_funcion()` es la 'invocación' (llamada) a la función.", C: "`mi_funcion` es la 'invocación'; `mi_funcion()` es el 'objeto'.", D: "`mi_funcion` es un error." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) y (C) son falsos. (D) es falso (se puede asignar: `x = mi_funcion`).",
        unidad: 3, orden: 115, subtema: "3.2 Funciones", tituloUnidad: "Métodos y funciones"
    },

    // 3.2.1 Bloque de instrucciones.
    {
        pregunta: "¿Qué es un 'Bloque de Instrucciones' (Suite)?",
        opciones: { A: "Es la 'primera línea' de una función (el `def`).", B: "Es el 'cuerpo' (body) de una función (las líneas de código *dentro* de ella).", C: "Es el 'nombre' de la función.", D: "Es el 'valor de retorno' (return)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es la 'cabecera' (header). (C) es el 'identificador'. (D) es el 'retorno'.",
        unidad: 3, orden: 116, subtema: "3.2.1 Bloque de instrucciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En Python, ¿cómo se 'delimita' (define) un bloque de instrucciones?",
        opciones: { A: "Con 'llaves' `{ ... }`.", B: "Con 'paréntesis' `( ... )`.", C: "Con 'Indentación' (espacios/tabs) después de un 'dos puntos' (`:`).", D: "Con `begin` y `end`." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es C/Java/JS. (B) es para tuplas/llamadas. (D) es Pascal.",
        unidad: 3, orden: 117, subtema: "3.2.1 Bloque de instrucciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "La 'indentación' (sangría) en Python es...",
        opciones: { A: "Opcional (solo por 'estilo').", B: "Obligatoria (es parte de la 'sintaxis' del lenguaje).", C: "Solo para 'comentarios'.", D: "Solo para 'clases'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (es la regla en C/Java, pero no en Python). (C) y (D) son falsos.",
        unidad: 3, orden: 118, subtema: "3.2.1 Bloque de instrucciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Un bloque de instrucciones 'vacío' (que no hace nada) debe usar la palabra clave:",
        opciones: { A: "empty", B: "null", C: "void", D: "pass" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (Ej. `def mi_funcion(): pass`). (A) y (C) no existen. (B) es `None` (un valor, no una declaración).",
        unidad: 3, orden: 119, subtema: "3.2.1 Bloque de instrucciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Un bloque de instrucciones (ej. en una función) define un nuevo...",
        opciones: { A: "Alcance (Scope).", B: "Tipo de dato.", C: "Paradigma.", D: "Objeto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Las variables definidas *dentro* del bloque (función) son 'locales' a ese alcance. (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 120, subtema: "3.2.1 Bloque de instrucciones", tituloUnidad: "Métodos y funciones"
    },

    // 3.2.2. Estructura de la función.
    {
        pregunta: "¿Cuáles son las 3 partes principales de la 'estructura' (definición) de una función?",
        opciones: { A: "La palabra clave `def`, el 'nombre' y los 'paréntesis' `()`.", B: "El 'nombre', los 'parámetros' y el 'tipo de retorno'.", C: "La 'cabecera' (header: `def`, nombre, params), el 'dos puntos' (`:`) y el 'cuerpo' (body/bloque).", D: "El `if`, el `elif` y el `else`." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son *parte* de la 'cabecera', pero falta el 'cuerpo'. (D) es una declaración de control.",
        unidad: 3, orden: 121, subtema: "3.2.2 Estructura de la función", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "La 'cabecera' (header) o 'firma' (signature) de una función es:",
        opciones: { A: "El 'bloque' (cuerpo) indentado.", B: "La 'primera línea' (ej. `def mi_funcion(a, b):`).", C: "El 'comentario' (docstring) `\"\"\"...\"\"\"`.", D: "La 'sentencia' `return`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es el 'cuerpo'. (C) es la 'documentación'. (D) es el 'retorno'.",
        unidad: 3, orden: 122, subtema: "3.2.2 Estructura de la función", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué es un 'Docstring' (String de Documentación)?",
        opciones: { A: "Es un 'comentario' (`#`) que explica la función.", B: "Es una 'cadena multilínea' (`\"\"\"...\"\"\"`) opcional, colocada *justo después* de la cabecera, que documenta la función.", C: "Es el 'nombre' de la función.", D: "Es un 'error'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es un 'comentario' (ignorado por el intérprete), (B) es un 'docstring' (se guarda en `mi_funcion.__doc__`). (C) y (D) son falsos.",
        unidad: 3, orden: 123, subtema: "3.2.2 Estructura de la función", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En la estructura `def mi_funcion(a) -> int:`, ¿qué significa `-> int`?",
        opciones: { A: "Es un 'Type Hint' (pista de tipo) que 'sugiere' que la función *retornará* un `int`.", B: "Es un 'parámetro' de entrada.", C: "Es un 'error' de sintaxis.", D: "Es una 'asignación'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Python *no* lo fuerza, es solo una 'pista'). (B) es `(a)`. (C) es falso (es sintaxis válida). (D) es `=`.",
        unidad: 3, orden: 124, subtema: "3.2.2 Estructura de la función", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En la estructura `def mi_funcion(a: str):`, ¿qué significa `a: str`?",
        opciones: { A: "Es un 'Type Hint' (pista de tipo) que 'sugiere' que el argumento `a` *debería ser* un `str`.", B: "Es un 'valor por defecto' (default value).", C: "Es un 'error' de sintaxis.", D: "Es una 'conversión' (casting)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) sería `a='default'`. (C) es falso. (D) sería `str(a)`.",
        unidad: 3, orden: 125, subtema: "3.2.2 Estructura de la función", tituloUnidad: "Métodos y funciones"
    },

    // 3.2.2.1 Argumentos de entrada.
    {
        pregunta: "¿Cuál es la diferencia entre 'Parámetro' (Parameter) y 'Argumento' (Argument)?",
        opciones: { A: "Son sinónimos.", B: "'Parámetro' es el 'nombre' en la *definición* (ej. `def f(x)`); 'Argumento' es el 'valor' en la *llamada* (ej. `f(10)`).", C: "'Argumento' es el 'nombre' en la *definición*; 'Parámetro' es el 'valor' en la *llamada*.", D: "'Parámetro' es `*args`; 'Argumento' es `**kwargs`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (aunque se usan indistintamente). (C) es al revés. (D) son tipos de parámetros/argumentos.",
        unidad: 3, orden: 126, subtema: "3.2.2.1 Argumentos de entrada", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En `def f(a, b):` y la llamada `f(10, 20)`, ¿qué tipo de argumentos son 10 y 20?",
        opciones: { A: "Argumentos de Palabra Clave (Keyword).", B: "Argumentos Posicionales (Positional).", C: "Argumentos por Defecto (Default).", D: "Argumentos `*args`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Se asignan por 'posición' (10 -> a, 20 -> b). (A) sería `f(a=10, b=20)`. (C) es en la definición. (D) es incorrecto.",
        unidad: 3, orden: 127, subtema: "3.2.2.1 Argumentos de entrada", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En `def f(a, b):` y la llamada `f(b=20, a=10)`, ¿qué tipo de argumentos son?",
        opciones: { A: "Argumentos de Palabra Clave (Keyword).", B: "Argumentos Posicionales (Positional).", C: "Argumentos por Defecto (Default).", D: "Es un error." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El 'nombre' (keyword) importa, no la 'posición'. (B) sería `f(10, 20)`. (C) es en la definición. (D) es falso.",
        unidad: 3, orden: 128, subtema: "3.2.2.1 Argumentos de entrada", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué es un 'Argumento por Defecto' (Default Argument)?",
        opciones: { A: "Es `def f(a, b)`.", B: "Es `def f(a=10, b=20)` (un valor por defecto si el llamador *no* lo envía).", C: "Es `f(a=10, b=20)`.", D: "Es `def f(*args)`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) son posicionales. (C) es una llamada (keyword). (D) es arbitrario.",
        unidad: 3, orden: 129, subtema: "3.2.2.1 Argumentos de entrada", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "En `def f(*args)` (Argumentos Arbitrarios), ¿qué es `*args`?",
        opciones: { A: "Es una 'Tupla' (tuple) que 'empaqueta' todos los argumentos 'posicionales' extra.", B: "Es un 'Diccionario' (dict) que 'empaqueta' todos los argumentos 'keyword' extra.", C: "Es un error.", D: "Es un argumento por defecto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es `**kwargs`. (C) y (D) son falsos.",
        unidad: 3, orden: 130, subtema: "3.2.2.1 Argumentos de entrada", tituloUnidad: "Métodos y funciones"
    },

    // 3.2.2.1 Retorno de argumentos. (Duplicado, interpretado como 'Valores de Retorno')
    {
        pregunta: "¿Qué palabra clave (keyword) se usa para 'enviar' un valor *desde* la función *hacia* el llamador?",
        opciones: { A: "def", B: "pass", C: "return", D: "yield" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'definir'. (B) es 'no hacer nada'. (D) es para 'generadores'.",
        unidad: 3, orden: 131, subtema: "3.2.2.1 Retorno de argumentos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué sucede si una función *no* tiene una declaración `return` explícita?",
        opciones: { A: "Da un error (`SyntaxError`).", B: "Retorna `0` (cero).", C: "Retorna `True`.", D: "Retorna `None` (implícitamente)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son falsos.",
        unidad: 3, orden: 132, subtema: "3.2.2.1 Retorno de argumentos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Si se ejecuta `return 10, 20`, ¿qué retorna *realmente* la función?",
        opciones: { A: "Solo el primer valor (10).", B: "Solo el último valor (20).", C: "Una 'Tupla' (tuple) que contiene `(10, 20)`.", D: "Da un error (`SyntaxError`)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Esta es la forma 'Pythónica' de retornar múltiples valores. (A), (B) y (D) son falsos.",
        unidad: 3, orden: 133, subtema: "3.2.2.1 Retorno de argumentos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué sucede en el 'flujo' del programa cuando se ejecuta la línea `return`?",
        opciones: { A: "La función 'termina' (sale) *inmediatamente*.", B: "La función 'continúa' ejecutando el resto del bloque.", C: "La función 'pausa' (como `continue`).", D: "La función 'imprime' (print) el valor." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (código 'inalcanzable'). (C) es falso. (D) es falso (`return` no es `print`).",
        unidad: 3, orden: 134, subtema: "3.2.2.1 Retorno de argumentos", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "La diferencia entre `print(x)` y `return x` es:",
        opciones: { A: "No hay diferencia.", B: "`print` 'muestra' el valor en la consola; `return` 'entrega' el valor al código que llamó.", C: "`print` es para números; `return` es para strings.", D: "`print` es 'rápido'; `return` es 'lento'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una confusión común de principiantes. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 135, subtema: "3.2.2.1 Retorno de argumentos", tituloUnidad: "Métodos y funciones"
    },

    // 3.2.3 Llamado de funciones.
    {
        pregunta: "¿Cuál es la sintaxis para 'llamar' (invocar) a una función `mi_funcion`?",
        opciones: { A: "def mi_funcion()", B: "mi_funcion", C: "mi_funcion()", D: "call mi_funcion()" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'definición'. (B) es 'referencia' (el objeto función). (D) es sintaxis inválida.",
        unidad: 3, orden: 136, subtema: "3.2.3 Llamado de funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Si `def f(a, b): return a + b;`, ¿qué retorna `f(5, 10)`?",
        opciones: { A: "5", B: "10", C: "15", D: "f(5, 10)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). 5 es 'argumento posicional' para 'a', 10 para 'b'. (A), (B) y (D) son falsos.",
        unidad: 3, orden: 137, subtema: "3.2.3 Llamado de funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Si `def f(a, b): return a - b;`, ¿qué retorna `f(b=10, a=5)`?",
        opciones: { A: "15", B: "5", C: "-5", D: "Da un error (`TypeError`)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Son 'argumentos de palabra clave' (keyword), el orden no importa (`a` es 5, `b` es 10). (D) es falso.",
        unidad: 3, orden: 138, subtema: "3.2.3 Llamado de funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Si `def f(a, b=10): return a + b;`, ¿qué retorna `f(5)`?",
        opciones: { A: "Da un `TypeError` (falta 'b').", B: "Da un `SyntaxError`.", C: "15", D: "5" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). `a` toma 5 (posicional), y `b` usa su 'valor por defecto' (10). (A) y (B) son falsos. (D) es falso.",
        unidad: 3, orden: 139, subtema: "3.2.3 Llamado de funciones", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "El 'Call Stack' (Pila de Llamadas) es...",
        opciones: { A: "Una 'estructura de datos' (LIFO) que usa el intérprete para 'rastrear' qué función está 'activa'.", B: "Una 'lista' de todas las funciones del programa.", C: "Un 'diccionario' de funciones.", D: "Un error." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Cuando `f()` llama a `g()`, `g()` se 'apila' (push) sobre `f()`. (B), (C) y (D) son falsos.",
        unidad: 3, orden: 140, subtema: "3.2.3 Llamado de funciones", tituloUnidad: "Métodos y funciones"
    },

    // 3.3 Declaraciones anidadas y alcance.
    {
        pregunta: "¿Qué es una 'Función Anidada' (Nested Function)?",
        opciones: { A: "Una función que llama a otra.", B: "Una función que es 'definida' (`def`) *dentro* de otra función.", C: "Una función que se llama a sí misma (Recursión).", D: "Un 'método' (dentro de una clase)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'invocación'. (C) es 'recursión'. (D) es 'método'.",
        unidad: 3, orden: 141, subtema: "3.3 Declaraciones anidadas y alcance", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "Una función anidada (interna) *solo* es 'visible' (Scope)...",
        opciones: { A: "Globalmente (en todo el archivo).", B: "*Dentro* de la función 'externa' (Enclosing) que la define.", C: "En ningún lado (es un error).", D: "En el 'módulo' (archivo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (D) son falsos (es 'local' a la función externa). (C) es falso.",
        unidad: 3, orden: 142, subtema: "3.3 Declaraciones anidadas y alcance", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué es la 'Regla LEGB' (LEGB Rule) del 'Alcance' (Scope) en Python?",
        opciones: { A: "Local, Enclosing, Global, Built-in.", B: "Local, Estático, Global, Booleano.", C: "Lista, Encapsulamiento, Gramática, Bloque.", D: "Let, Else, Get, Break." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es el 'orden' en que Python 'busca' una variable. (B), (C) y (D) son falsos.",
        unidad: 3, orden: 143, subtema: "3.3 Declaraciones anidadas y alcance", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué hace la palabra clave `global` (ej. `global x`)?",
        opciones: { A: "'Declara' que una variable `x` *dentro* de una función se refiere al 'alcance (scope) global'.", B: "'Crea' una nueva variable 'local' `x`.", C: "'Declara' que `x` se refiere al 'alcance adjunto' (Enclosing).", D: "'Imprime' `x`." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es el comportamiento por defecto (si se asigna). (C) es `nonlocal`. (D) es `print()`.",
        unidad: 3, orden: 144, subtema: "3.3 Declaraciones anidadas y alcance", tituloUnidad: "Métodos y funciones"
    },
    {
        pregunta: "¿Qué hace la palabra clave `nonlocal` (ej. `nonlocal x`)?",
        opciones: { A: "Se refiere al alcance 'Global'.", B: "Se refiere al alcance 'Local'.", C: "Se refiere al 'alcance adjunto' (Enclosing) *más cercano* (excluyendo el global).", D: "Es un sinónimo de `global`." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Se usa *solo* en 'funciones anidadas'. (A) es `global`. (B) es el defecto. (D) es falso.",
        unidad: 3, orden: 145, subtema: "3.3 Declaraciones anidadas y alcance", tituloUnidad: "Métodos y funciones"
    }
];