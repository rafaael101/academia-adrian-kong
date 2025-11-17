// ID del curso
export const ID_PYTHON = "python";

// --- 🤖 PREGUNTAS DE PYTHON (GENERADAS POR IA - 10 PREGUNTAS SECUENCIALES) ---
export const preguntasPython = [
    {
        pregunta: "¿Cuál es la característica principal de un 'lenguaje de programación interpretado'?",
        opciones: { A: "Se compila a código máquina antes de ejecutarse.", B: "Se ejecuta línea por línea por otro programa (intérprete).", C: "Solo funciona en sistemas operativos Windows.", D: "Requiere declaración estricta de tipos de variables." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un lenguaje interpretado (B) es procesado por un intérprete que lee y ejecuta el código línea por línea. (A) es incorrecta, eso describe un lenguaje compilado. (C) es incorrecta, Python es multiplataforma. (D) es incorrecta, Python usa tipado dinámico.",
        unidad: 1, orden: 1, subtema: "1.1 Concepto de lenguaje de programación interpretado.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En Python, ¿cuál es el concepto fundamental detrás de 'Objetos y estructuras de datos'?",
        opciones: { A: "Todo en Python es un objeto, incluyendo números y cadenas.", B: "Los objetos solo pueden ser creados usando 'clases'.", C: "Las estructuras de datos no son objetos.", D: "Solo las listas y diccionarios son objetos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. En Python, todo es un objeto (A). Esto significa que cada valor (un número, una cadena, una lista) tiene un tipo y puede tener atributos y métodos asociados. (B) es incorrecta, puedes tener objetos literales sin definir una clase. (C) y (D) son incorrectas por la misma razón.",
        unidad: 1, orden: 2, subtema: "1.2 Objetos y estructuras de datos.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un 'tipo de dato' básico (primitivo) en Python?",
        opciones: { A: "int (entero)", B: "float (flotante)", C: "str (cadena)", D: "array (arreglo)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. 'array' (D) no es un tipo de dato básico incorporado (requiere importación). (A), (B), y (C) son incorrectos porque 'int', 'float', y 'str' son tipos básicos fundamentales en Python.",
        unidad: 1, orden: 3, subtema: "1.2.1 Tipos de datos.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En Python, ¿cuál es el tipo de dato para 'Números' enteros (ej. 5) y números de punto flotante (ej. 5.0)?",
        opciones: { A: "Ambos son 'number'.", B: "Ambos son 'int'.", C: "'int' y 'float', respectivamente.", D: "'integer' y 'double', respectivamente." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Python distingue entre números enteros ('int') y números con decimales ('float') (C). (A) es incorrecta, 'number' no es un tipo de Python. (B) es incorrecta, 5.0 es float. (D) es incorrecta, 'integer' y 'double' son de otros lenguajes.",
        unidad: 1, orden: 4, subtema: "1.2.2 Números.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la sintaxis correcta para la 'Asignación de variables' en Python?",
        opciones: { A: "let mi_variable = 10;", B: "int mi_variable = 10;", C: "mi_variable = 10", D: "$mi_variable = 10;" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Python utiliza tipado dinámico y asignación simple (`mi_variable = 10`) (C). (A) es incorrecta, 'let' es de JavaScript. (B) es incorrecta, 'int' es de lenguajes de tipado estático como C# o Java. (D) es incorrecta, '$' es de PHP o shell.",
        unidad: 1, orden: 5, subtema: "1.2.3 Asignación de variables.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En Python, ¿qué característica principal tienen las 'Cadenas' (strings)?",
        opciones: { A: "Son mutables (se pueden cambiar después de crearlas).", B: "Solo pueden definirse con comillas dobles (\").", C: "Son inmutables (no se pueden cambiar después de crearlas).", D: "No pueden contener números." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las cadenas en Python son inmutables (C), lo que significa que no se pueden cambiar sus caracteres internos una vez creadas. (A) es incorrecta, eso describe a las listas. (B) es incorrecta, pueden usar comillas simples o dobles. (D) es incorrecta, pueden contener números.",
        unidad: 1, orden: 6, subtema: "1.2.4 Cadenas.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si tienes `cadena1 = 'Hola'` y `cadena2 = 'Mundo'`, ¿qué resultado da la 'Operación con cadenas' `cadena1 + ' ' + cadena2`?",
        opciones: { A: "Error: no se pueden sumar cadenas.", B: "'Hola Mundo'", C: "['Hola', ' ', 'Mundo']", D: "'HolaMundo'" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador '+' (B) se usa para la concatenación de cadenas. (A) es incorrecta, sí se pueden sumar (concatenar). (C) es incorrecta, eso sería una lista. (D) es incorrecta porque faltaría el espacio que también se concatenó.",
        unidad: 1, orden: 7, subtema: "1.2.5 Operaciones con cadenas.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Dada la cadena `s = 'python'`, ¿qué 'Propiedad de las cadenas y método' usarías para obtener 'PYTHON'?",
        opciones: { A: "s.toUpperCase()", B: "s.upper()", C: "s.capitalize()", D: "s.toUpper()" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El método `.upper()` (B) devuelve una copia de la cadena en mayúsculas. (A) es incorrecta, `toUpperCase()` es de JavaScript. (C) es incorrecta, `.capitalize()` solo pone la primera letra en mayúscula. (D) es incorrecta, `toUpper()` no es un método de Python.",
        unidad: 1, orden: 8, subtema: "1.2.5.1 Propiedades de las cadenas y métodos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es una característica clave de las 'Listas' en Python (ej. `[1, 'a', 3.0]`)?",
        opciones: { A: "Son inmutables.", B: "Solo pueden contener un tipo de dato.", C: "Son mutables y pueden contener múltiples tipos de datos.", D: "Se definen con llaves {}." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las listas (C) son la estructura de datos más flexible, siendo mutables (se pueden cambiar) y heterogéneas (pueden mezclar tipos). (A) es incorrecta, son mutables (las tuplas son inmutables). (B) es incorrecta, pueden contener múltiples tipos. (D) es incorrecta, las llaves {} son para diccionarios.",
        unidad: 1, orden: 9, subtema: "1.2.6 Listas.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cómo se almacenan los datos dentro de los 'Diccionarios' en Python?",
        opciones: { A: "Como una secuencia ordenada de índices (0, 1, 2...).", B: "En pares de clave-valor (ej. {'nombre': 'Ana'}).", C: "Solo como valores únicos, sin orden.", D: "Como una lista inmutable." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los diccionarios (B) son colecciones que almacenan datos en pares de 'clave: valor'. (A) es incorrecta, eso es una lista. (C) es incorrecta, eso es un conjunto (set). (D) es incorrecta, eso es una tupla.",
        unidad: 1, orden: 10, subtema: "1.2.7 Diccionarios.", tituloUnidad: "Lenguaje de programación interpretado"
    }
];