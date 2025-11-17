// ID del curso
export const ID_PARADIGMAS = "paradigmas";

export const preguntasParadigmas = [
    // --- UNIDAD 1: Lenguajes de programación ---
    // 1.1 Historia y antecedentes
    {
        pregunta: "¿Cuál es considerado el *primer* lenguaje de programación de alto nivel?",
        opciones: { A: "C", B: "FORTRAN", C: "Ensamblador", D: "Ada" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). FORTRAN (FORmula TRANslation) fue desarrollado por IBM en los 50s para computación científica. (A) C es de los 70s. (C) Ensamblador es de bajo nivel. (D) Ada es de los 80s.",
        unidad: 1, orden: 1, subtema: "1.1 Historia y antecedentes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué lenguaje introdujo los conceptos fundamentales de la 'Programación Orientada a Objetos' (OOP)?",
        opciones: { A: "C++", B: "Simula", C: "Java", D: "Python" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Simula (desarrollado en Noruega en los 60s) introdujo clases, objetos y herencia. (A) y (C) popularizaron la OOP, pero Simula fue el pionero.",
        unidad: 1, orden: 2, subtema: "1.1 Historia y antecedentes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "La 'Máquina de Turing', conceptualizada por Alan Turing, es un modelo teórico que define:",
        opciones: { A: "Un lenguaje de programación.", B: "Un computador moderno.", C: "Los límites de lo que es 'computable' (computabilidad).", D: "La Programación Orientada a Objetos." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es la base teórica de las ciencias de la computación, no un lenguaje o máquina física. (A) y (B) son implementaciones. (D) es un paradigma.",
        unidad: 1, orden: 3, subtema: "1.1 Historia y antecedentes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿En qué 'generación' de lenguajes se clasifica el 'Lenguaje Ensamblador' (Assembly)?",
        opciones: { A: "Primera Generación (1GL - Lenguaje de Máquina).", B: "Segunda Generación (2GL).", C: "Tercera Generación (3GL - Alto Nivel).", D: "Cuarta Generación (4GL - Específicos)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 2GL (Ensamblador) usa mnemotécnicos (ej. 'ADD'). (A) 1GL son solo 0s y 1s. (C) 3GL son C, Java, etc. (D) 4GL es SQL, etc.",
        unidad: 1, orden: 4, subtema: "1.1 Historia y antecedentes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué lenguaje fue creado por Dennis Ritchie en los Laboratorios Bell en los 70s y sirvió como base para UNIX, C++ y Java?",
        opciones: { A: "BASIC", B: "COBOL", C: "Pascal", D: "C" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). C es uno de los lenguajes más influyentes de la historia. (A) fue para principiantes. (B) para negocios. (C) para enseñanza.",
        unidad: 1, orden: 5, subtema: "1.1 Historia y antecedentes", tituloUnidad: "Lenguajes de programación"
    },

    // 1.2 Niveles de descripción
    {
        pregunta: "¿Cuáles son los niveles principales para describir un lenguaje de programación?",
        opciones: { A: "Fácil, Medio y Difícil.", B: "Léxico, Sintaxis, Semántica y Pragmática.", C: "Compilado e Interpretado.", D: "Orientado a Objetos y Funcional." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Son los 4 niveles formales de descripción. (A) es subjetivo. (C) es implementación. (D) son paradigmas.",
        unidad: 1, orden: 6, subtema: "1.2 Niveles de descripción", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción define la 'forma' o 'estructura' correcta de las oraciones?",
        opciones: { A: "Léxico.", B: "Sintaxis.", C: "Semántica.", D: "Pragmática." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Sintaxis define la *gramática* (ej. 'if (cond) {...}'). (A) define las 'palabras'. (C) define el 'significado'. (D) define el 'contexto'.",
        unidad: 1, orden: 7, subtema: "1.2 Niveles de descripción", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción define el 'significado' de una oración sintácticamente correcta?",
        opciones: { A: "Léxico.", B: "Sintaxis.", C: "Semántica.", D: "Pragmática." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La Semántica define el 'significado' (ej. 'int x = 5 + 3;' *significa* 'asignar 8 a x'). (B) solo define la 'forma' (la oración está bien escrita).",
        unidad: 1, orden: 8, subtema: "1.2 Niveles de descripción", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción define las 'palabras' o 'tokens' válidos del lenguaje?",
        opciones: { A: "Léxico.", B: "Sintaxis.", C: "Semántica.", D: "Pragmática." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El Léxico define qué es un 'identificador', un 'número', un 'operador', etc. (B) define cómo se *combinan* esas palabras.",
        unidad: 1, orden: 9, subtema: "1.2 Niveles de descripción", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción define el 'uso' del lenguaje en un 'contexto' específico (ej. modismos, eficiencia)?",
        opciones: { A: "Léxico.", B: "Sintaxis.", C: "Semántica.", D: "Pragmática." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). La Pragmática es el 'uso práctico' (ej. por qué `i++` es más 'pragmático' que `i = i + 1` en un bucle for). (C) Semántica (significan lo mismo).",
        unidad: 1, orden: 10, subtema: "1.2 Niveles de descripción", tituloUnidad: "Lenguajes de programación"
    },

    // 1.2.1 Léxico y sintaxis
    {
        pregunta: "En la frase 'int x = 5;', ¿qué parte es el 'Análisis Léxico'?",
        opciones: { A: "Reconocer los 'tokens': 'int' (palabra clave), 'x' (identificador), '=' (operador), '5' (número), ';' (delimitador).", B: "Reconocer que la 'estructura' (tipo id = num ;) es una 'declaración válida'.", C: "Reconocer que '5' es de tipo 'int'.", D: "Reconocer que esto crea una variable." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'Lexer' (Analizador Léxico) solo 'tokeniza' (corta en palabras). (B) es 'Análisis Sintáctico'. (C) y (D) son 'Análisis Semántico'.",
        unidad: 1, orden: 11, subtema: "1.2.1 Léxico y sintaxis", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "En la frase 'int x = 5;', ¿qué parte es el 'Análisis Sintáctico'?",
        opciones: { A: "Reconocer los 'tokens' ('int', 'x', '=', '5', ';').", B: "Validar que la 'gramática' (tipo id = num ;) es una 'declaración válida' (creando un Árbol Sintáctico).", C: "Validar que el 'significado' (asignar 5 a x) es correcto.", D: "Ejecutar la asignación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'Parser' (Analizador Sintáctico) valida la 'forma' (gramática). (A) es Léxico. (C) es Semántico. (D) es Ejecución.",
        unidad: 1, orden: 12, subtema: "1.2.1 Léxico y sintaxis", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "La frase 'x 5 = int;' ¿En qué nivel falla?",
        opciones: { A: "Léxico (las palabras son válidas).", B: "Sintáctis (la gramática es incorrecta).", C: "Semántico (el significado es incorrecto).", D: "Pragmático (es ineficiente)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las 'palabras' (tokens) son válidas (Léxico OK), pero la 'oración' (gramática) no tiene sentido sintáctico. (C) Ni siquiera se llega a analizar el significado.",
        unidad: 1, orden: 13, subtema: "1.2.1 Léxico y sintaxis", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué herramienta formal se usa para definir la 'Sintaxis' (gramática) de un lenguaje?",
        opciones: { A: "Expresiones Regulares (RegEx).", B: "Gramáticas Libres de Contexto (ej. BNF - Backus-Naur Form).", C: "Un Diccionario.", D: "Un diagrama de flujo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Las Gramáticas (BNF) definen la Sintaxis (la 'forma'). (A) Las Expresiones Regulares se usan para definir el *Léxico* (las 'palabras'). (C) y (D) son incorrectos.",
        unidad: 1, orden: 14, subtema: "1.2.1 Léxico y sintaxis", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "El 'Analizador Léxico' (Lexer) y el 'Analizador Sintáctico' (Parser) son las primeras fases de un...",
        opciones: { A: "Compilador.", B: "Sistema Operativo.", C: "Procesador (CPU).", D: "Algoritmo de ordenamiento." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Son el 'frontend' de un compilador, encargados de 'entender' el código fuente. (B), (C) y (D) son incorrectos.",
        unidad: 1, orden: 15, subtema: "1.2.1 Léxico y sintaxis", tituloUnidad: "Lenguajes de programación"
    },

    // 1.2.2 Semántica
    {
        pregunta: "¿Qué es la 'Semántica' de un lenguaje?",
        opciones: { A: "Las reglas sobre 'punto y coma'.", B: "La gramática (forma) de las oraciones.", C: "El 'significado' de las oraciones.", D: "El estilo (indentación) del código." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La Semántica es el 'significado'. (A) y (B) son Sintaxis. (D) es Pragmática.",
        unidad: 1, orden: 16, subtema: "1.2.2 Semántica", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "La frase 'int x = \"hola\";' ¿En qué nivel falla?",
        opciones: { A: "Léxico (las palabras son válidas).", B: "Sintáctis (la forma 'tipo id = valor;' es válida).", C: "Semántico (el 'significado' es incorrecto: no se puede asignar un string a un int).", D: "Pragmático." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Léxicamente (A) y Sintácticamente (B) la oración es perfecta. Falla en el 'Análisis Semántico' (Type Checking), porque el *significado* de asignar un 'string' a un 'int' es inválido.",
        unidad: 1, orden: 17, subtema: "1.2.2 Semántica", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "El 'Type Checking' (Comprobación de Tipos) es la principal tarea del...",
        opciones: { A: "Análisis Léxico.", B: "Análisis Sintáctico.", C: "Análisis Semántico.", D: "Análisis Pragmático." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El Analizador Semántico se encarga de verificar que los tipos (int, string, bool) se usen de manera coherente. (A) y (B) ocurren antes.",
        unidad: 1, orden: 18, subtema: "1.2.2 Semántica", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "La frase 'x = 10;' (sin haber declarado 'x' antes). ¿En qué nivel falla?",
        opciones: { A: "Léxico.", B: "Sintáctico.", C: "Semántico (error de 'variable no declarada').", D: "Pragmático." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La sintaxis (id = num ;) es válida. El error es 'semántico': la variable 'x' no tiene 'significado' (no existe) en el contexto actual (scope).",
        unidad: 1, orden: 19, subtema: "1.2.2 Semántica", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "La 'Semántica Estática' vs 'Semántica Dinámica' se refiere a:",
        opciones: { A: "La Estática (ej. type checking) se comprueba *antes* de ejecutar (compilador); la Dinámica se comprueba *durante* la ejecución.", B: "Estática (código rápido); Dinámica (código lento).", C: "Estática (Java); Dinámica (C++).", D: "No hay diferencia." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (Ej. 'int x = 'hola';' es error de Semántica Estática). (Ej. 'división por cero' es error de Semántica Dinámica, solo se detecta al ejecutar). (B) y (C) son falsos.",
        unidad: 1, orden: 20, subtema: "1.2.2 Semántica", tituloUnidad: "Lenguajes de programación"
    },

    // 1.2.3 Pragmática
    {
        pregunta: "¿Qué es la 'Pragmática' de un lenguaje?",
        opciones: { A: "La gramática (Sintaxis).", B: "El significado (Semántica).", C: "El 'uso' del lenguaje en un contexto (ej. estilo, eficiencia, 'modismos').", D: "El léxico (palabras)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La Pragmática es el 'uso práctico' y el 'contexto'. (A) es Sintaxis. (B) es Semántica. (D) es Léxico.",
        unidad: 1, orden: 21, subtema: "1.2.3 Pragmática", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "Usar 'indentación' (sangría) para hacer el código más legible es un aspecto de:",
        opciones: { A: "Léxico.", B: "Sintaxis.", C: "Semántica.", D: "Pragmática." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). En la mayoría de lenguajes (Java/C), la indentación no afecta el 'significado' (Semántica), solo la 'legibilidad' (Pragmática). (B) En Python, esto es Sintaxis.",
        unidad: 1, orden: 22, subtema: "1.2.3 Pragmática", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "En C, usar 'i++' en lugar de 'i = i + 1' dentro de un bucle 'for' es un 'modismo' (idiom). ¿A qué nivel pertenece esto?",
        opciones: { A: "Léxico.", B: "Sintáctico.", C: "Semántico (ambos significan lo mismo).", D: "Pragmático (es la 'forma aceptada' por la comunidad)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). Semánticamente (C) son iguales. Pero 'pragmáticamente' (uso común), 'i++' es el modismo preferido. (A) y (B) son incorrectos.",
        unidad: 1, orden: 23, subtema: "1.2.3 Pragmática", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "Elegir un algoritmo 'QuickSort' (O(n log n)) en lugar de 'BubbleSort' (O(n^2)) para un array grande, es una decisión de:",
        opciones: { A: "Léxico.", B: "Sintaxis.", C: "Semántica (ambos ordenan).", D: "Pragmática (eficiencia)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Ambas soluciones son 'semánticamente' correctas (ordenan), pero una es 'pragmáticamente' (en uso práctico) mucho mejor. (A) y (B) son incorrectos.",
        unidad: 1, orden: 24, subtema: "1.2.3 Pragmática", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "Los 'comentarios' en el código (// ...) son un elemento puramente:",
        opciones: { A: "Pragmático.", B: "Léxico (es un token).", C: "Sintáctico.", D: "Semántico." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El compilador los ignora (no tienen semántica), solo sirven para el 'uso' humano (legibilidad). (B) es cierto (el lexer los identifica), pero su *propósito* es (A).",
        unidad: 1, orden: 25, subtema: "1.2.3 Pragmática", tituloUnidad: "Lenguajes de programación"
    },

    // 1.2.4 Compiladores e intérpretes
    {
        pregunta: "¿Qué hace un 'Compilador'?",
        opciones: { A: "Traduce *todo* el código fuente a código máquina (ej. .exe) *antes* de la ejecución.", B: "Traduce y ejecuta el código *línea por línea*.", C: "Es un editor de texto (IDE).", D: "Revisa la ortografía del código." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. C++, Java). (B) es un Intérprete. (C) y (D) son incorrectos.",
        unidad: 1, orden: 26, subtema: "1.2.4 Compiladores e intérpretes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué hace un 'Intérprete'?",
        opciones: { A: "Traduce todo el código a un .exe.", B: "Traduce y ejecuta el código *línea por línea* (o instrucción por instrucción).", C: "Solo revisa la sintaxis.", D: "Es lo mismo que un compilador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. Python, JavaScript). (A) es un Compilador. (C) es Análisis Sintáctico. (D) es falso.",
        unidad: 1, orden: 27, subtema: "1.2.4 Compiladores e intérpretes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de un lenguaje 'Compilado' (como C++)?",
        opciones: { A: "Es más flexible (permite 'hot swap').", B: "La 'velocidad de ejecución' es mucho mayor.", C: "Es más fácil de depurar (debug).", D: "Es multiplataforma (correr en todos lados)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El código máquina resultante es nativo y rápido. (A), (C) y (D) son ventajas típicas de los lenguajes interpretados.",
        unidad: 1, orden: 28, subtema: "1.2.4 Compiladores e intérpretes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de un lenguaje 'Interpretado' (como Python)?",
        opciones: { A: "La velocidad de ejecución es mayor.", B: "Es más 'portable' (multiplataforma) y tiene un ciclo de 'desarrollo/depuración' más rápido.", C: "Usa menos memoria.", D: "Genera un archivo .exe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El mismo script corre en cualquier OS que tenga el intérprete. (A) es falso (es más lento). (D) es de compiladores.",
        unidad: 1, orden: 29, subtema: "1.2.4 Compiladores e intérpretes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Cómo funciona 'Java' (un lenguaje híbrido)?",
        opciones: { A: "Es puramente compilado a código máquina.", B: "Es puramente interpretado.", C: "1. Compila a 'Bytecode' (intermedio); 2. La JVM (Máquina Virtual) 'interpreta' o 'compila-JIT' ese bytecode.", D: "Es un lenguaje de 2da generación." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es la estrategia 'Compile once, run anywhere' (Compila una vez, corre en todos lados). (A) y (B) son falsos. (D) es falso (es 3GL).",
        unidad: 1, orden: 30, subtema: "1.2.4 Compiladores e intérpretes", tituloUnidad: "Lenguajes de programación"
    },
    // --- UNIDAD 2: Elementos fundamentales de los lenguajes de programación ---

    // 2.1 Nombres y entorno
    {
        pregunta: "¿Qué es un 'nombre' (name) o 'identificador' en un lenguaje de programación?",
        opciones: { A: "Es el valor almacenado en memoria (ej. el número 5).", B: "Es la etiqueta (ej. 'x') que se usa para referirse a un objeto (variable, función, etc.).", C: "Es un tipo de dato (ej. 'int').", D: "Es un comentario en el código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El 'nombre' es la etiqueta simbólica. (A) es el 'valor' o 'binding'. (C) es el 'tipo'. (D) es un comentario.",
        unidad: 2, orden: 31, subtema: "2.1 Nombres y entorno", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'entorno' (environment) en el contexto de la ejecución?",
        opciones: { A: "Es el editor de texto (IDE) donde se programa.", B: "Es el sistema operativo.", C: "Es la 'tabla' (mapping) que asocia los 'nombres' (identificadores) con sus 'objetos' (valores/ubicaciones) en un punto de la ejecución.", D: "Es el código fuente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El 'entorno' (o 'contexto') es la 'memoria' del programa que sabe qué significa cada nombre. (A) y (B) son el entorno de desarrollo/operativo, no de ejecución.",
        unidad: 2, orden: 32, subtema: "2.1 Nombres y entorno", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'binding' (ligadura)?",
        opciones: { A: "Es el proceso de compilar el código.", B: "Es la 'asociación' entre un nombre (ej. 'x') y el objeto/valor al que se refiere (ej. 5).", C: "Es un error de sintaxis.", D: "Es una palabra clave (keyword)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un 'binding' es la conexión entre la etiqueta y la cosa. (A) es compilación. (C) y (D) son incorrectos.",
        unidad: 2, orden: 33, subtema: "2.1 Nombres y entorno", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "Las 'palabras clave' (keywords) como 'if', 'while' o 'int'...",
        opciones: { A: "Son nombres que el programador puede usar para sus variables.", B: "Son 'nombres reservados' por el lenguaje y no pueden ser usados como identificadores.", C: "Son parte de la semántica, no del léxico.", D: "Solo existen en lenguajes compilados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Están 'pre-ligadas' (pre-bound) por el lenguaje. (A) es falso. (C) son parte del léxico (tokens) y sintaxis (gramática). (D) es falso.",
        unidad: 2, orden: 34, subtema: "2.1 Nombres y entorno", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "La asociación (binding) entre un nombre y un tipo se llama 'type binding'. ¿Cuándo ocurre el 'type binding' en Java o C++ (estático)?",
        opciones: { A: "En tiempo de ejecución (dinámico).", B: "En tiempo de compilación (estático).", C: "Nunca, no tienen tipos.", D: "Solo cuando se imprime." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). En C++/Java, `int x;` liga 'x' al tipo 'int' en compilación. (A) es para lenguajes como Python/JavaScript.",
        unidad: 2, orden: 35, subtema: "2.1 Nombres y entorno", tituloUnidad: "Elementos fundamentales"
    },

    // 2.1.1 Nombres y objetos
    {
        pregunta: "¿Cuál es la diferencia entre un 'nombre' y un 'objeto'?",
        opciones: { A: "Son lo mismo.", B: "El 'nombre' (variable) es la etiqueta; el 'objeto' es la 'cosa' en memoria (el dato).", C: "El 'nombre' es el 'objeto' y el 'objeto' es el 'tipo'.", D: "El 'nombre' es 'int' y el 'objeto' es 'x'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `x = 5; y = x;`). Hay *dos nombres* ('x', 'y') pero *un solo objeto* (el 5, al que ambos apuntan). (A), (C) y (D) son incorrectos.",
        unidad: 2, orden: 36, subtema: "2.1.1 Nombres y objetos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En lenguajes como Python o Java, ¿qué es un 'objeto'?",
        opciones: { A: "Es solo un número.", B: "Es solo una variable.", C: "Es una 'instancia' de una 'clase' (o un tipo) que reside en la memoria.", D: "Es el nombre de la variable." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El objeto es el dato real en memoria (el 'paquete'). (B) y (D) son el 'nombre' que se refiere al objeto.",
        unidad: 2, orden: 37, subtema: "2.1.1 Nombres y objetos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'tiempo de vida' (lifetime) de un objeto?",
        opciones: { A: "El tiempo que el programador tarda en escribirlo.", B: "El tiempo durante el cual el objeto *existe* en la memoria (desde que se crea hasta que se destruye).", C: "El 'alcance' (scope) del nombre.", D: "El tiempo que tarda en compilar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el tiempo de vida del *dato*. (C) es el 'tiempo de vida' del *nombre*, que puede ser diferente.",
        unidad: 2, orden: 38, subtema: "2.1.1 Nombres y objetos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En la frase `x = 5; x = 10;`, ¿qué sucede?",
        opciones: { A: "El objeto '5' se transforma en el objeto '10'.", B: "El 'nombre' 'x', que apuntaba al 'objeto' 5, ahora 're-apunta' (re-binding) al 'objeto' 10.", C: "Se crea un nuevo nombre 'x' para el 10.", D: "Da un error, 'x' ya existe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los nombres (variables) son etiquetas que pueden cambiar de objeto. (A) es falso (los objetos (literales) son inmutables). (C) y (D) son falsos.",
        unidad: 2, orden: 39, subtema: "2.1.1 Nombres y objetos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'objeto anónimo'?",
        opciones: { A: "Un objeto que no tiene tipo.", B: "Un objeto (ej. creado con `new`) que existe en memoria pero no está asignado a ningún nombre (variable).", C: "Un objeto que no se puede usar.", D: "Un objeto con valor 0." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. `new Persona();` sin asignarlo `Persona p = ...`). Si no se pasa como argumento, se pierde (garbage). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 40, subtema: "2.1.1 Nombres y objetos", tituloUnidad: "Elementos fundamentales"
    },

    // 2.1.2 Entornos y bloques
    {
        pregunta: "¿Qué es un 'bloque' (block) de código?",
        opciones: { A: "Es el archivo .exe completo.", B: "Es una sección de código (generalmente entre llaves `{ ... }`) que define un nuevo 'entorno' (scope).", C: "Es un comentario.", D: "Es una función." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. el cuerpo de un 'if', 'for' o 'función'). (A) y (C) son falsos. (D) es un *tipo* de bloque, pero no el único.",
        unidad: 2, orden: 41, subtema: "2.1.2 Entornos y bloques", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "Si un 'bloque' (entorno) está anidado dentro de otro, ¿qué puede hacer el bloque interno?",
        opciones: { A: "Solo puede ver sus propios nombres.", B: "Puede ver sus nombres y también los nombres del 'entorno padre' (externo).", C: "No puede ver ningún nombre.", D: "Solo puede ver los nombres del 'entorno padre'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Esta es la base de las 'reglas de alcance' (scope). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 42, subtema: "2.1.2 Entornos y bloques", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "Si el 'bloque externo' (padre) define `int x = 5;` y el 'bloque interno' (hijo) define `int x = 10;`. ¿Qué sucede?",
        opciones: { A: "Da un error, 'x' ya existe.", B: "El 'x' interno (10) 'oculta' (shadowing) al 'x' externo (5) *solo* dentro del bloque interno.", C: "El 'x' externo (5) se sobrescribe y se vuelve 10 para siempre.", D: "El 'x' interno se ignora." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Esto se llama 'shadowing'. Al salir del bloque interno, 'x' vuelve a valer 5. (A) es falso en la mayoría de lenguajes. (C) y (D) son falsos.",
        unidad: 2, orden: 43, subtema: "2.1.2 Entornos y bloques", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En la mayoría de lenguajes (C, Java), una variable declarada *dentro* de un bloque (ej. un 'if') ...",
        opciones: { A: "Solo existe (su 'lifetime') mientras se ejecuta ese bloque.", B: "Existe para siempre (es global).", C: "Es visible en el bloque 'padre'.", D: "Es un error." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El bloque define el 'alcance' (scope) y el 'tiempo de vida' (lifetime) de la variable. (B) y (C) son falsos.",
        unidad: 2, orden: 44, subtema: "2.1.2 Entornos y bloques", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "El 'entorno global' (global environment) es:",
        opciones: { A: "El entorno que solo existe dentro de una función.", B: "El entorno 'más externo' del programa, visible (potencialmente) por todos los demás bloques.", C: "El entorno del sistema operativo.", D: "El entorno que no tiene nombres." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es un 'entorno local'. (C) y (D) son falsos.",
        unidad: 2, orden: 45, subtema: "2.1.2 Entornos y bloques", tituloUnidad: "Elementos fundamentales"
    },

    // 2.1.3 Reglas de alcance
    {
        pregunta: "¿Qué es el 'Alcance' (Scope) de un nombre?",
        opciones: { A: "Es el 'valor' del nombre.", B: "Es la 'región' del código donde ese nombre es 'visible' y se puede usar.", C: "Es el 'tipo' del nombre (int, string).", D: "Es el tiempo de vida (lifetime) del objeto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el 'tiempo de vida' del *nombre* (binding), no del *objeto* (D). (A) y (C) son incorrectos.",
        unidad: 2, orden: 46, subtema: "2.1.3 Reglas de alcance", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'Alcance Estático' (Static Scope) o 'Alcance Léxico'?",
        opciones: { A: "El alcance se determina por la 'jerarquía de llamadas' (quién llamó a quién) en *ejecución*.", B: "El alcance se determina por la 'estructura anidada' (bloques) del código fuente *antes* de ejecutarlo.", C: "Las variables solo pueden ser estáticas.", D: "Las variables nunca cambian." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Usado por C, Java, Python). El alcance depende de *dónde* escribiste el código (léxico). (A) es 'Alcance Dinámico'.",
        unidad: 2, orden: 47, subtema: "2.1.3 Reglas de alcance", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'Alcance Dinámico' (Dynamic Scope)?",
        opciones: { A: "El alcance se determina por la 'jerarquía de llamadas' (quién llamó a quién) en *ejecución*.", B: "El alcance se determina por la 'estructura anidada' (bloques) del código fuente.", C: "Las variables siempre pueden cambiar.", D: "Es el alcance usado por Java y C." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (Usado por Lisp original, Perl). El significado de 'x' depende de *quién* llamó a la función. (B) es 'Alcance Estático'. (D) es falso.",
        unidad: 2, orden: 48, subtema: "2.1.3 Reglas de alcance", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "La mayoría de los lenguajes modernos (C, C++, Java, Python, C#) usan:",
        opciones: { A: "Alcance Dinámico.", B: "Alcance Estático (Léxico).", C: "No usan alcance.", D: "Alcance Global solamente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Alcance Estático es mucho más predecible y fácil de entender que el Dinámico. (A) es raro. (C) y (D) son falsos.",
        unidad: 2, orden: 49, subtema: "2.1.3 Reglas de alcance", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "El 'Shadowing' (ocultamiento) ocurre cuando...",
        opciones: { A: "Una variable global es usada en una función.", B: "Un bloque interno declara un nombre que *ya existe* en un bloque externo.", C: "Se usa una variable que no existe.", D: "Se usa Alcance Dinámico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El nombre interno 'oculta' (hace inaccesible temporalmente) al externo. (A) es normal. (C) es error semántico. (D) es irrelevante.",
        unidad: 2, orden: 50, subtema: "2.1.3 Reglas de alcance", tituloUnidad: "Elementos fundamentales"
    },

    // 2.2 Administración de la memoria
    {
        pregunta: "¿Qué es 'El Montículo' (The Heap) en la administración de memoria?",
        opciones: { A: "La estructura de datos 'Heap' (Montículo).", B: "La región de memoria para 'variables locales' (LIFO).", C: "La región de memoria grande para 'alojamiento dinámico' (ej. `new` o `malloc`).", D: "El código ejecutable." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es la memoria 'larga' gestionada por el programador (o Garbage Collector). (A) es una estructura de datos, no una zona de memoria. (B) es 'La Pila' (The Stack).",
        unidad: 2, orden: 51, subtema: "2.2 Administración de la memoria", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es 'La Pila' (The Stack) en la administración de memoria?",
        opciones: { A: "La estructura de datos 'Stack' (Pila).", B: "La región de memoria (LIFO) para 'variables locales' y 'llamadas a función'.", C: "La región de memoria para 'alojamiento dinámico' (ej. `new`).", D: "La memoria estática (globales)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la memoria 'corta' y automática. (A) es un concepto relacionado, pero (B) es la zona de memoria. (C) es 'El Montículo' (The Heap).",
        unidad: 2, orden: 52, subtema: "2.2 Administración de la memoria", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'Recolector de Basura' (Garbage Collector - GC)?",
        opciones: { A: "Un programador que arregla bugs.", B: "Un sistema (ej. en C++) que obliga al programador a usar 'delete'.", C: "Un sistema (ej. en Java, Python) que *automáticamente* libera la memoria del 'Heap' que ya no está en uso.", D: "Un sistema que limpia 'La Pila' (The Stack)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Libera al programador de la gestión manual de memoria. (B) es 'gestión manual'. (D) La Pila se limpia sola (LIFO).",
        unidad: 2, orden: 53, subtema: "2.2 Administración de la memoria", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es una 'Fuga de Memoria' (Memory Leak)?",
        opciones: { A: "Cuando se usa una variable no declarada.", B: "Cuando se aloja memoria en el 'Heap' (ej. `new`) pero nunca se libera (y se pierde la referencia).", C: "Cuando 'La Pila' (The Stack) se llena (Stack Overflow).", D: "Cuando el programa es muy lento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el principal problema de la gestión manual (C++) y un riesgo si se mantienen referencias innecesarias (Java). (A) es error semántico. (C) es otro problema.",
        unidad: 2, orden: 54, subtema: "2.2 Administración de la memoria", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En C++, `new` aloja en 'El Montículo' (Heap). En Java, `new` aloja en...",
        opciones: { A: "La Pila (Stack).", B: "El Montículo (Heap).", C: "Memoria Estática.", D: "El Registro de la CPU." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). `new` (crear objetos) *siempre* va al Heap. (A) Las variables locales de Java que *apuntan* al objeto están en el Stack, pero el objeto en sí está en el Heap.",
        unidad: 2, orden: 55, subtema: "2.2 Administración de la memoria", tituloUnidad: "Elementos fundamentales"
    },

    // 2.3 Estructuras de control
    {
        pregunta: "¿Qué es una 'Estructura de Control'?",
        opciones: { A: "Un tipo de dato (como 'int').", B: "Una sentencia que 'dirige' el flujo de ejecución del programa (ej. 'if', 'while').", C: "Una variable global.", D: "Una función." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Controlan 'qué' se ejecuta y 'cuándo'. (A) y (C) son datos. (D) es un subprograma, aunque *usa* estructuras de control.",
        unidad: 2, orden: 56, subtema: "2.3 Estructuras de control", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Cuáles son las tres categorías fundamentales de estructuras de control (Teorema de la programación estructurada)?",
        opciones: { A: "Variables, Constantes y Punteros.", B: "Secuencia, Selección e Iteración.", C: "Clases, Objetos y Métodos.", D: "Pila, Cola y Montículo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Secuencia: una tras otra; Selección: 'if'; Iteración: 'while'). (A), (C) y (D) son otros conceptos.",
        unidad: 2, orden: 57, subtema: "2.3 Estructuras de control", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué estructura de control rompe el 'flujo estructurado' (Secuencia, Selección, Iteración)?",
        opciones: { A: "El 'if'.", B: "El 'while'.", C: "El 'goto' (salto incondicional).", D: "La 'secuencia'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El 'goto' permite saltar a cualquier línea, creando 'código espagueti'. (A), (B) y (D) son la base de la programación estructurada.",
        unidad: 2, orden: 58, subtema: "2.3 Estructuras de control", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "La 'Recursión' (una función que se llama a sí misma) es una forma de implementar...",
        opciones: { A: "Selección (if).", B: "Iteración (repetición).", C: "Secuencia.", D: "Variables globales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La recursión (junto a una 'Selección' (caso base)) es una alternativa a los bucles ('while'/'for') para lograr la repetición. (A), (C) y (D) son falsos.",
        unidad: 2, orden: 59, subtema: "2.3 Estructuras de control", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "El 'Teorema de la Programación Estructurada' (Böhm-Jacopini) dice que...",
        opciones: { A: "Cualquier algoritmo computable se puede implementar usando solo 'Secuencia', 'Selección' e 'Iteración'.", B: "Se necesita 'goto' para programas complejos.", C: "La 'Recursión' es más rápida que la 'Iteración'.", D: "Los lenguajes deben ser Orientados a Objetos." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es la base teórica que demuestra que el 'goto' (B) es innecesario. (C) es falso (suele ser más lenta). (D) es falso.",
        unidad: 2, orden: 60, subtema: "2.3 Estructuras de control", tituloUnidad: "Elementos fundamentales"
    },

    // 2.3.1 Expresiones
    {
        pregunta: "¿Qué es una 'Expresión' (Expression)?",
        opciones: { A: "Cualquier sentencia que termina en punto y coma.", B: "Una combinación de 'valores' (literales, variables) y 'operadores' que 'produce' (evalúa a) un nuevo valor.", C: "Una estructura de control (como 'if').", D: "Un tipo de dato." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. '5 + 3' evalúa a '8'. 'x > 10' evalúa a 'true'). (A) es un 'Comando' (Statement). (C) y (D) son incorrectos.",
        unidad: 2, orden: 61, subtema: "2.3.1 Expresiones", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una 'Expresión' (Expression) y un 'Comando' (Statement)?",
        opciones: { A: "No hay diferencia.", B: "Una Expresión 'evalúa a un valor' (ej. `x+5`); un Comando 'hace algo' (ej. `if (x)...` o `x=5;`).", C: "Las Expresiones usan números; los Comandos usan texto.", D: "Las Expresiones son cortas; los Comandos son largos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'Expresión' (produce valor). 'Comando' (produce un efecto). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 62, subtema: "2.3.1 Expresiones", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es la 'Precedencia de Operadores'?",
        opciones: { A: "Define el 'orden' en que se evalúan los operadores (ej. '*' antes que '+').", B: "Define si la 'a' va antes que la 'b'.", C: "Define qué operador es más rápido.", D: "Define si se usa 'if' o 'while'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. `5 + 3 * 2` evalúa a 11, no 16, por la precedencia). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 63, subtema: "2.3.1 Expresiones", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es la 'Asociatividad de Operadores'?",
        opciones: { A: "Es lo mismo que Precedencia.", B: "Define el orden si los operadores tienen *igual* precedencia (ej. 'a - b + c' es (a-b)+c, asociatividad Izquierda).", C: "Si los operadores se pueden sumar.", D: "Si la expresión es 'corta'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La asignación (`=`) es asociativa a Derecha (ej. `a=b=c` es `a=(b=c)`). (A) es falso.",
        unidad: 2, orden: 64, subtema: "2.3.1 Expresiones", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es la 'Evaluación de Cortocircuito' (Short-circuit Evaluation)?",
        opciones: { A: "Un error eléctrico.", B: "En 'A && B', si 'A' es falso, *no se evalúa* 'B'. En 'A || B', si 'A' es verdadero, *no se evalúa* 'B'.", C: "Evaluar 'B' antes que 'A'.", D: "Un 'goto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una optimización pragmática (ej. `if (puntero != null && puntero->valor == 5)`). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 65, subtema: "2.3.1 Expresiones", tituloUnidad: "Elementos fundamentales"
    },

    // 2.3.2 Comandos
    {
        pregunta: "¿Qué es un 'Comando' (Statement) o 'Sentencia'?",
        opciones: { A: "Una unidad de código que 'produce un valor' (ej. 5 + 3).", B: "Una unidad de código que 'realiza una acción' o 'produce un efecto' (ej. `x = 5;` o `if ...`).", C: "Un comentario.", D: "El nombre de una variable." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la 'orden' o 'instrucción'. (A) es una 'Expresión'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 66, subtema: "2.3.2 Comandos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "El 'Comando de Asignación' (Assignment Statement), ej. `x = 10;`, ¿qué hace?",
        opciones: { A: "Compara si 'x' es igual a 10 (Expresión).", B: "Produce un 'efecto secundario' (side effect): cambia el 'valor' (binding) del 'nombre' 'x'.", C: "Declara un nuevo tipo 'x'.", D: "Imprime 10." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el comando más fundamental. (A) sería `x == 10`. (C) es 'declaración'. (D) es 'print'.",
        unidad: 2, orden: 67, subtema: "2.3.2 Comandos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En lenguajes como C o Java, ¿cómo se separan los 'Comandos'?",
        opciones: { A: "Con saltos de línea (Indentación).", B: "Con un 'delimitador' (ej. punto y coma ';').", C: "Con comas ','.", D: "No se separan." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El ';' es el delimitador de comandos. (A) es la regla en Python (separador).",
        unidad: 2, orden: 68, subtema: "2.3.2 Comandos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "Un 'Comando Compuesto' (Compound Statement) es:",
        opciones: { A: "Un 'bloque' (`{ ... }`) que agrupa múltiples comandos en uno solo.", B: "Un comando muy difícil.", C: "Un 'if' anidado.", D: "Una expresión matemática." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. el cuerpo de un 'if' o 'while' es un comando compuesto). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 69, subtema: "2.3.2 Comandos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'Comando Vacío' (Empty Statement)?",
        opciones: { A: "Un error.", B: "Un comentario.", C: "Un 'punto y coma' solo (`;`) que no hace nada.", D: "Una variable sin valor." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es sintácticamente válido (ej. `while(condicion);` es un bucle infinito vacío). (A) es falso. (B) es un comentario. (D) es incorrecto.",
        unidad: 2, orden: 70, subtema: "2.3.2 Comandos", tituloUnidad: "Elementos fundamentales"
    },

    // 2.3.3 Secuencia
    {
        pregunta: "¿Qué es la 'Secuencia' (Sequence) como estructura de control?",
        opciones: { A: "Es ejecutar comandos en orden aleatorio.", B: "Es la ejecución de comandos 'uno tras otro', en el orden en que están escritos.", C: "Es un 'if' (Selección).", D: "Es un 'while' (Iteración)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la estructura de control 'por defecto'. (A) es falso. (C) y (D) son las otras estructuras.",
        unidad: 2, orden: 71, subtema: "2.3.3 Secuencia", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En la mayoría de lenguajes (C, Java, Python), el flujo de 'Secuencia' es:",
        opciones: { A: "De abajo hacia arriba.", B: "De derecha a izquierda.", C: "De arriba hacia abajo.", D: "Del medio hacia afuera." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el flujo de lectura natural. (A), (B) y (D) son incorrectos.",
        unidad: 2, orden: 72, subtema: "2.3.3 Secuencia", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En `x = 5; y = 10; z = x + y;`, ¿qué estructura de control se usa?",
        opciones: { A: "Solo Selección.", B: "Solo Iteración.", C: "Solo Secuencia.", D: "Iteración y Selección." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Los tres comandos se ejecutan uno tras otro. (A) (if) y (B) (while) no están presentes.",
        unidad: 2, orden: 73, subtema: "2.3.3 Secuencia", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Cómo se altera el flujo de 'Secuencia'?",
        opciones: { A: "No se puede alterar.", B: "Usando 'Comandos Vacíos' (';').", C: "Usando 'Estructuras de Control' (Selección, Iteración, Subprogramas).", D: "Usando 'Comentarios'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Un 'if' (Selección) o 'while' (Iteración) rompen la secuencia lineal. (A), (B) y (D) son falsos.",
        unidad: 2, orden: 74, subtema: "2.3.3 Secuencia", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "Un 'Comando Compuesto' (`{ ... }`) trata múltiples comandos como una *única* unidad de:",
        opciones: { A: "Secuencia.", B: "Iteración.", C: "Selección.", D: "Recursión." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. `if (c) { S1; S2; }`). El 'if' ve el bloque `{S1; S2;}` como *un solo* comando, que *internamente* es una secuencia. (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 75, subtema: "2.3.3 Secuencia", tituloUnidad: "Elementos fundamentales"
    },

    // 2.3.4 Selección
    {
        pregunta: "¿Qué es la 'Selección' (Selection) como estructura de control?",
        opciones: { A: "Ejecutar comandos uno tras otro (Secuencia).", B: "Repetir comandos (Iteración).", C: "Elegir 'cuál' camino de ejecución tomar, basado en una 'condición' (Expresión booleana).", D: "Llamar a una función." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es la 'bifurcación' (branching) del código. (A) es Secuencia. (B) es Iteración. (D) es Subprograma.",
        unidad: 2, orden: 76, subtema: "2.3.4 Selección", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Cuál es el comando de 'Selección' más fundamental?",
        opciones: { A: "El 'if-then-else'.", B: "El 'for'.", C: "El 'while'.", D: "La 'Secuencia'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la estructura de 'decisión'. (B) y (C) son 'Iteración'. (D) es Secuencia.",
        unidad: 2, orden: 77, subtema: "2.3.4 Selección", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'switch' (o 'case')?",
        opciones: { A: "Una forma de Iteración (bucle).", B: "Una forma de 'Selección Múltiple' (multi-way selection) basada en el valor de una expresión.", C: "Una forma de Secuencia.", D: "Una forma de 'goto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una alternativa a un 'if-else if-else if' anidado. (A) y (C) son falsos. (D) es incorrecto (aunque usa 'saltos' internos).",
        unidad: 2, orden: 78, subtema: "2.3.4 Selección", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "En un 'if (expresión) { ... }', ¿qué tipo de valor debe producir la 'expresión'?",
        opciones: { A: "Un valor 'Booleano' (Verdadero o Falso).", B: "Un valor 'Entero' (int).", C: "Un valor 'String' (texto).", D: "Un valor 'Nulo' (null)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La Selección *siempre* se basa en una condición booleana. (En C, (B) un 'int' 0 es 'falso' y !=0 es 'verdadero', pero conceptualmente es booleano).",
        unidad: 2, orden: 79, subtema: "2.3.4 Selección", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "El problema del 'dangling else' (else colgante) es un problema de:",
        opciones: { A: "Léxico.", B: "Sintaxis (ambigüedad gramatical en 'if-if-else').", C: "Semántica.", D: "Pragmática." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Ocurre en `if(A) if(B) S1; else S2;`. La gramática no sabe si el 'else' pertenece al 'if(A)' o al 'if(B)'. (La regla es: pertenece al 'if' más cercano).",
        unidad: 2, orden: 80, subtema: "2.3.4 Selección", tituloUnidad: "Elementos fundamentales"
    },

    // 2.3.5 Iteración
    {
        pregunta: "¿Qué es la 'Iteración' (Iteration) como estructura de control?",
        opciones: { A: "Elegir un camino (Selección).", B: "Ejecutar un 'bloque' de código repetidamente (un 'bucle' o 'loop').", C: "Ejecutar código en secuencia.", D: "Llamar a una función." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la 'repetición'. (A) es 'if'. (C) es Secuencia. (D) es Subprograma.",
        unidad: 2, orden: 81, subtema: "2.3.5 Iteración", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'bucle pre-prueba' (pre-test loop)?",
        opciones: { A: "Un bucle que ejecuta el cuerpo *antes* de checar la condición (ej. 'do-while').", B: "Un bucle que checa la condición *antes* de ejecutar el cuerpo (ej. 'while').", C: "Un 'if'.", D: "Un 'switch'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. 'while (cond) { ... }'). Si la condición es falsa, el cuerpo podría *nunca* ejecutarse. (A) es 'post-prueba'.",
        unidad: 2, orden: 82, subtema: "2.3.5 Iteración", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'bucle post-prueba' (post-test loop)?",
        opciones: { A: "Un bucle que ejecuta el cuerpo *antes* de checar la condición (ej. 'do-while').", B: "Un bucle que checa la condición *antes* de ejecutar el cuerpo (ej. 'while').", C: "Un 'for'.", D: "Un 'if'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. 'do { ... } while (cond);'). El cuerpo se ejecuta *al menos una vez*. (B) es 'pre-prueba'.",
        unidad: 2, orden: 83, subtema: "2.3.5 Iteración", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "Un bucle 'for' (ej. `for(i=0; i<10; i++)`) es un 'bucle controlado por contador' (counter-controlled loop) que es, fundamentalmente, un atajo para un:",
        opciones: { A: "do-while (post-prueba).", B: "while (pre-prueba).", C: "if-else.", D: "switch." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). `for(A; B; C) {S}` es (casi) lo mismo que `A; while(B) { S; C; }`. Es un bucle 'pre-prueba'. (A), (C) y (D) son falsos.",
        unidad: 2, orden: 84, subtema: "2.3.5 Iteración", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "Los comandos 'break' y 'continue' son...",
        opciones: { A: "Tipos de 'goto' estructurados (saltos) para la 'Iteración'.", B: "Tipos de 'Selección'.", C: "Tipos de 'Recursión'.", D: "Errores de sintaxis." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). 'break' (sale del bucle), 'continue' (salta a la siguiente iteración). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 85, subtema: "2.3.5 Iteración", tituloUnidad: "Elementos fundamentales"
    },

    // 2.3.6 Recursión
    {
        pregunta: "¿Qué es la 'Recursión' (Recursion)?",
        opciones: { A: "Es un bucle 'while'.", B: "Un subprograma (función) que se 'llama a sí mismo' directa o indirectamente.", C: "Es un bucle 'for'.", D: "Un error de 'goto'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una técnica de Iteración (repetición) alternativa a los bucles. (A) y (C) son Iteración, pero no Recursión. (D) es falso.",
        unidad: 2, orden: 86, subtema: "2.3.6 Recursión", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué dos componentes *debe* tener toda función recursiva para funcionar?",
        opciones: { A: "Un 'Caso Base' (que detiene la recursión) y un 'Caso Recursivo' (que se llama a sí mismo).", B: "Un bucle 'for' y un bucle 'while'.", C: "Un 'break' y un 'continue'.", D: "Una variable global y una local." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. Factorial: Caso Base: `fact(0) = 1`. Caso Recursivo: `fact(n) = n * fact(n-1)`). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 87, subtema: "2.3.6 Recursión", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué pasa si una función recursiva NO tiene un 'Caso Base' (Base Case)?",
        opciones: { A: "Funciona perfectamente.", B: "Devuelve 0.", C: "Causa una 'recursión infinita' que termina en un 'Stack Overflow' (desbordamiento de pila).", D: "El compilador da un error de sintaxis." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Cada llamada (sin retorno) consume memoria en 'La Pila' (The Stack) hasta que se agota. (A), (B) y (D) son falsos.",
        unidad: 2, orden: 88, subtema: "2.3.6 Recursión", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de la Recursión?",
        opciones: { A: "Es *siempre* más rápida y usa menos memoria que la Iteración (bucles).", B: "Puede resolver problemas complejos (ej. árboles, fractales) de forma 'elegante' y 'simple'.", C: "No necesita 'if' (Selección).", D: "Es más fácil de entender para principiantes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Su fortaleza es la 'claridad' en problemas recursivos. (A) es falso (suele ser *más lenta* y usar *más memoria* de Pila). (C) es falso (necesita un 'if' para el caso base). (D) es falso.",
        unidad: 2, orden: 89, subtema: "2.3.6 Recursión", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es la 'Recursión de Cola' (Tail Recursion)?",
        opciones: { A: "Es cuando la llamada recursiva *no* es la última operación.", B: "Es cuando la llamada recursiva es la *última operación* (y puede ser optimizada a un bucle 'while').", C: "Es cuando una función llama a la 'cola' de otra.", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Un compilador/intérprete puede optimizarla (TCO) para que no consuma 'Pila' (Stack). (A) es recursión normal. (C) y (D) son falsos.",
        unidad: 2, orden: 90, subtema: "2.3.6 Recursión", tituloUnidad: "Elementos fundamentales"
    },

    // 2.4 Subprogramas
    {
        pregunta: "¿Qué es un 'Subprograma'?",
        opciones: { A: "Es un programa que no funciona.", B: "Un bloque de código 'abstraído' (con un nombre) que realiza una tarea específica (ej. 'Función' o 'Procedimiento').", C: "Es un 'if' (Selección).", D: "Es un 'while' (Iteración)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la unidad fundamental de 'abstracción' y 'reutilización'. (A), (C) y (D) son falsos.",
        unidad: 2, orden: 91, subtema: "2.4 Subprogramas", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una 'Función' (Function) y un 'Procedimiento' (Procedure)?",
        opciones: { A: "No hay diferencia.", B: "Una 'Función' *retorna un valor* (ej. `int suma()`); un 'Procedimiento' *no retorna valor* (ej. `void imprimir()`).", C: "Las Funciones son cortas; los Procedimientos son largos.", D: "Las Funciones usan 'if'; los Procedimientos usan 'while'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la distinción clásica (aunque lenguajes como C/Java los llaman a todos 'métodos' o 'funciones', usando 'void' para (B)). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 92, subtema: "2.4 Subprogramas", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'Parámetro' (Parameter)?",
        opciones: { A: "Es el 'valor de retorno' de la función.", B: "Es el 'nombre local' (en la definición) que recibe el valor de entrada (ej. `void print(int x)` -> 'x' es el parámetro).", C: "Es el 'valor real' que se envía (en la llamada) (ej. `print(5)` -> '5' es el argumento).", D: "Una variable global." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el 'hueco' (placeholder) en la definición. (A) es el 'return'. (C) es el 'Argumento' (aunque a menudo se usan como sinónimos).",
        unidad: 2, orden: 93, subtema: "2.4 Subprogramas", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'Paso por Valor' (Pass-by-Value)?",
        opciones: { A: "Se envía una 'copia' del valor. La función *no puede* modificar la variable original.", B: "Se envía la 'dirección' (referencia) del valor. La función *sí puede* modificar la variable original.", C: "Es lo mismo que Paso por Referencia.", D: "Se pasa el nombre de la variable." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. C, Java (para primitivos)). (B) es 'Paso por Referencia' (Ej. C++ con `&`). (C) y (D) son falsos.",
        unidad: 2, orden: 94, subtema: "2.4 Subprogramas", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'Paso por Referencia' (Pass-by-Reference)?",
        opciones: { A: "Se envía una 'copia' del valor. La función *no puede* modificar la variable original.", B: "Se envía un 'alias' o 'dirección' (referencia) del valor. La función *sí puede* modificar la variable original.", C: "Es lo mismo que Paso por Valor.", D: "Se pasa el nombre de la variable." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. C++ `&`, Pascal `VAR`). (A) es 'Paso por Valor'. (C) y (D) son falsos.",
        unidad: 2, orden: 95, subtema: "2.4 Subprogramas", tituloUnidad: "Elementos fundamentales"
    },

    // 2.5 Tipos de datos
    {
        pregunta: "¿Qué es un 'Tipo de Dato' (Data Type)?",
        opciones: { A: "Un nombre (variable).", B: "Un valor (ej. 5).", C: "Una 'clasificación' que define los 'valores' posibles y las 'operaciones' permitidas (ej. 'int').", D: "Un subprograma." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. 'int' permite valores 1, 2... y operaciones +, -...). (A) y (B) son instancias. (D) es incorrecto.",
        unidad: 2, orden: 96, subtema: "2.5 Tipos de datos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'Tipo Primitivo' (Primitive Type)?",
        opciones: { A: "Un tipo 'compuesto' (como una Clase).", B: "Un tipo 'básico' (building block) del lenguaje (ej. 'int', 'bool', 'char').", C: "Un tipo que no se usa.", D: "Un 'puntero'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es un tipo 'compuesto' o 'estructurado'. (C) es falso. (D) es un tipo derivado.",
        unidad: 2, orden: 97, subtema: "2.5 Tipos de datos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es un 'Tipo Compuesto' (Composite Type) o 'Estructurado'?",
        opciones: { A: "Un 'int' o 'bool'.", B: "Un tipo construido a partir de otros tipos (ej. 'Array', 'Struct', 'Clase').", C: "Un tipo que no se puede usar.", D: "Un tipo de dato 'rápido'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'primitivo'. (C) y (D) son falsos.",
        unidad: 2, orden: 98, subtema: "2.5 Tipos de datos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'Tipado Estático' (Static Typing)?",
        opciones: { A: "Los tipos se comprueban en *tiempo de ejecución* (ej. Python).", B: "Los tipos se comprueban en *tiempo de compilación* (ej. Java, C++).", C: "No hay tipos.", D: "Los tipos nunca cambian." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Tipado Dinámico'. (C) es falso (ej. Lisp). (D) es 'inmutabilidad', no tipado.",
        unidad: 2, orden: 99, subtema: "2.5 Tipos de datos", tituloUnidad: "Elementos fundamentales"
    },
    {
        pregunta: "¿Qué es el 'Tipado Fuerte' (Strong Typing) vs 'Débil' (Weak Typing)?",
        opciones: { A: "Fuerte (Java/Python): prohíbe 'mezclar' tipos (ej. `5 + 'hola'` es error). Débil (C/JavaScript): 'convierte' (coercion) tipos (ej. `5 + 'hola'` = `'5hola'`).", B: "Fuerte (C++); Débil (Java).", C: "Fuerte (rápido); Débil (lento).", D: "No hay diferencia." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El 'Tipado Fuerte' es más estricto y seguro. (B) es al revés (Java es más fuerte que C++). (C) y (D) son falsos.",
        unidad: 2, orden: 100, subtema: "2.5 Tipos de datos", tituloUnidad: "Elementos fundamentales"
    },
    // --- UNIDAD 3: El paradigma orientado a objetos ---

    // 3.1 Conceptos fundamentales
    {
        pregunta: "¿Qué es un 'Paradigma de Programación'?",
        opciones: { A: "Es un lenguaje de programación específico (como Java).", B: "Es un 'estilo' o 'filosofía' fundamental para estructurar el código.", C: "Es un sinónimo de 'Algoritmo'.", D: "Es un editor de texto (IDE)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Un paradigma es un 'modelo' o 'estilo' (ej. Orientado a Objetos, Funcional, Procedural). (A) Java *implementa* un paradigma. (C) y (D) son incorrectos.",
        unidad: 3, orden: 101, subtema: "3.1 Conceptos fundamentales", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es la 'Programación Orientada a Objetos' (OOP)?",
        opciones: { A: "Un paradigma basado en 'funciones' puras.", B: "Un paradigma basado en 'objetos' que combinan 'estado' (datos) y 'comportamiento' (métodos).", C: "Un paradigma basado en 'comandos' secuenciales (goto).", D: "Un paradigma basado en 'hechos' lógicos (Prolog)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la definición central de la OOP. (A) es Programación Funcional. (C) es Programación Imperativa (no estructurada). (D) es Programación Lógica.",
        unidad: 3, orden: 102, subtema: "3.1 Conceptos fundamentales", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es una 'Clase' (Class) en OOP?",
        opciones: { A: "Es el 'objeto' en sí mismo (la instancia en memoria).", B: "Es el 'plano' o 'plantilla' (template) para crear objetos.", C: "Es una función que retorna un valor.", D: "Es una variable global." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Clase es la definición; el Objeto es la creación. (A) es el 'Objeto' o 'Instancia'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 103, subtema: "3.1 Conceptos fundamentales", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es un 'Objeto' (Object) en OOP?",
        opciones: { A: "Es el 'plano' o 'plantilla' (la definición).", B: "Es una 'instancia' (instance) de una 'Clase' que existe en memoria.", C: "Es un sinónimo de 'variable'.", D: "Es un tipo de dato primitivo (como 'int')." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Si 'Clase' es el plano de una casa, 'Objeto' es la casa construida. (A) es la 'Clase'. (C) es el 'nombre' que apunta al objeto. (D) es incorrecto.",
        unidad: 3, orden: 104, subtema: "3.1 Conceptos fundamentales", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es la 'Abstracción' (Abstraction) en OOP?",
        opciones: { A: "Es el proceso de 'ocultar' la implementación (Encapsulamiento).", B: "Es el proceso de 'exponer' solo las características *esenciales* y relevantes de un objeto.", C: "Es el proceso de 'heredar' (Herencia).", D: "Es el proceso de 'Sobrescritura' (Polimorfismo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. un 'Control Remoto' es una abstracción: expone 'botones' (esencial) y oculta 'circuitos' (no esencial)). (A) es Encapsulamiento, que *implementa* la Abstracción. (C) y (D) son otros pilares.",
        unidad: 3, orden: 105, subtema: "3.1 Conceptos fundamentales", tituloUnidad: "El paradigma orientado a objetos"
    },

    // 3.2 Aspectos de implementación
    {
        pregunta: "¿Qué es el 'Encapsulamiento' (Encapsulation)?",
        opciones: { A: "Es agrupar 'datos' (atributos) y 'métodos' (comportamiento) en una sola unidad (la Clase).", B: "Es definir la 'interfaz' (lo esencial) de un objeto (Abstracción).", C: "Es crear 'subclases' (Herencia).", D: "Es tener muchas formas (Polimorfismo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el pilar de 'agrupar'. A menudo incluye la 'ocultación de datos' (private). (B) es Abstracción. (C) es Herencia. (D) es Polimorfismo.",
        unidad: 3, orden: 106, subtema: "3.2 Aspectos de implementación", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es la 'Herencia' (Inheritance)?",
        opciones: { A: "Es ocultar los datos (Encapsulamiento).", B: "Es un mecanismo donde una 'subclase' (hijo) adquiere el 'estado' y 'comportamiento' de una 'superclase' (padre).", C: "Es la 'plantilla' para crear objetos (Clase).", D: "Es la 'instancia' de una clase (Objeto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el pilar de la 'reutilización' (relación 'ES-UN', ej. 'Perro' ES-UN 'Animal'). (A) es Encapsulamiento. (C) es Clase. (D) es Objeto.",
        unidad: 3, orden: 107, subtema: "3.2 Aspectos de implementación", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es un 'Constructor'?",
        opciones: { A: "Un método normal que retorna un valor.", B: "Un método especial (con el mismo nombre de la Clase) que se llama *automáticamente* al crear un 'objeto'.", C: "Un método para destruir objetos (Destructor).", D: "Un método 'static'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Su trabajo es 'inicializar' el estado (atributos) del objeto. (A) es un método. (C) es un Destructor (ej. C++). (D) es un método de clase.",
        unidad: 3, orden: 108, subtema: "3.2 Aspectos de implementación", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es un 'Modificador de Acceso' (ej. 'public', 'private', 'protected')?",
        opciones: { A: "Define el 'tipo de dato' (int, string).", B: "Implementa la 'Herencia'.", C: "Define la 'visibilidad' (quién puede ver/usar) de un atributo o método (implementa el Encapsulamiento).", D: "Define el 'valor' de un atributo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). 'private' (solo la clase), 'public' (todos), 'protected' (la clase y subclases). (A) es Tipo. (B) es Herencia. (D) es Asignación.",
        unidad: 3, orden: 109, subtema: "3.2 Aspectos de implementación", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es la palabra clave 'this' (o 'self' en Python)?",
        opciones: { A: "Es una variable global.", B: "Es una referencia (puntero) al 'objeto actual' (la instancia sobre la que se está ejecutando el método).", C: "Es el nombre de la Clase.", D: "Es el nombre del constructor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se usa para desambiguar (ej. `this.nombre = nombre;`) o pasar el objeto actual como parámetro. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 110, subtema: "3.2 Aspectos de implementación", tituloUnidad: "El paradigma orientado a objetos"
    },

    // 3.3 Polimorfismo y genéricos
    {
        pregunta: "¿Qué es el 'Polimorfismo' (Polymorphism)?",
        opciones: { A: "Es 'muchas formas'. Es la habilidad de un 'objeto' de ser tratado como una instancia de su 'superclase'.", B: "Es la 'herencia' (reutilizar código).", C: "Es el 'encapsulamiento' (ocultar datos).", D: "Es la 'abstracción' (interfaz simple)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. una lista de 'Animales' puede contener objetos 'Perro' y 'Gato', y `animal.hacerSonido()` funciona para ambos). (B), (C) y (D) son los otros pilares.",
        unidad: 3, orden: 111, subtema: "3.3 Polimorfismo y genéricos", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es la 'Sobrecarga' (Overloading) de métodos?",
        opciones: { A: "Es redefinir un método de la 'superclase' en la 'subclase'.", B: "Es tener *múltiples métodos* con el *mismo nombre* pero con *diferentes parámetros* (diferente firma) en la *misma clase*.", C: "Es un método que es muy lento.", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `sumar(int a, int b)` y `sumar(int a, int b, int c)`). Es Polimorfismo Estático. (A) es 'Sobrescritura' (Overriding). (C) y (D) son falsos.",
        unidad: 3, orden: 112, subtema: "3.3 Polimorfismo y genéricos", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es la 'Sobrescritura' (Overriding) de métodos?",
        opciones: { A: "Es tener métodos con el mismo nombre y *diferentes parámetros* en la *misma clase*.", B: "Es redefinir (dar nueva implementación) a un método de la 'superclase' en la 'subclase' (debe tener la misma firma).", C: "Es un método que es muy rápido.", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Superclase 'Animal' tiene `hacerSonido()`, Subclase 'Perro' lo *sobrescribe* como 'Guau'). Es Polimorfismo Dinámico. (A) es 'Sobrecarga' (Overloading).",
        unidad: 3, orden: 113, subtema: "3.3 Polimorfismo y genéricos", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué es la 'Ligadura Dinámica' (Dynamic Binding)?",
        opciones: { A: "Es decidir qué método `sumar(int, int)` usar en compilación (Sobrecarga).", B: "Es decidir qué método `hacerSonido()` (el de Perro o Gato) ejecutar en *tiempo de ejecución*, basado en el tipo *real* del objeto.", C: "Es un error.", D: "Es la 'Herencia'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el mecanismo que *hace posible* la Sobrescritura (Overriding) y el Polimorfismo. (A) es 'Ligadura Estática'. (C) y (D) son falsos.",
        unidad: 3, orden: 114, subtema: "3.3 Polimorfismo y genéricos", tituloUnidad: "El paradigma orientado a objetos"
    },
    {
        pregunta: "¿Qué son los 'Genéricos' (Generics en Java/C#) o 'Templates' (en C++)?",
        opciones: { A: "Son clases que no tienen métodos.", B: "Son clases o métodos que 'parametrizan' el 'tipo de dato' con el que trabajan (ej. `List<T>`).", C: "Son un sinónimo de Polimorfismo.", D: "Son un sinónimo de Herencia." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Permiten escribir código 'genérico' (ej. una `List<>`) que funciona para 'cualquier tipo' (ej. `List<String>` o `List<Integer>`) sin perder seguridad de tipos. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 115, subtema: "3.3 Polimorfismo y genéricos", tituloUnidad: "El paradigma orientado a objetos"
    },
    // --- UNIDAD 4: El paradigma funcional ---

    // 4.1 Conceptos fundamentales
    {
        pregunta: "¿Qué es el 'Paradigma Funcional' (FP)?",
        opciones: { A: "Un paradigma basado en 'objetos' que mutan su 'estado'.", B: "Un paradigma basado en la 'evaluación de funciones matemáticas puras' y la 'inmutabilidad' de datos.", C: "Un paradigma basado en 'comandos' secuenciales (imperativo).", D: "Un sinónimo de Programación Orientada a Objetos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La FP trata la computación como la evaluación de funciones matemáticas. (A) es OOP (Paradigma Orientado a Objetos). (C) es Imperativo. (D) es falso.",
        unidad: 4, orden: 116, subtema: "4.1 Conceptos fundamentales", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "¿Qué es una 'Función Pura' (Pure Function)?",
        opciones: { A: "Una función que no retorna ningún valor (void).", B: "Una función que *solo* depende de sus 'argumentos de entrada' y *no* tiene 'efectos secundarios' (side effects).", C: "Una función que siempre retorna 'true' o 'false'.", D: "Una función que modifica una variable global." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Dado el mismo input, *siempre* produce el mismo output y no modifica nada fuera de ella. (A) es un procedimiento. (D) es un 'efecto secundario', lo opuesto a una función pura.",
        unidad: 4, orden: 117, subtema: "4.1 Conceptos fundamentales", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "¿Qué es la 'Inmutabilidad' (Immutability)?",
        opciones: { A: "La idea de que los 'datos' (objetos, estructuras) *no pueden* ser modificados después de ser creados.", B: "La idea de que las variables pueden cambiar su valor (mutar).", C: "Es un sinónimo de 'variable global'.", D: "Es un tipo de bucle 'while'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Si quieres 'cambiar' algo, creas una *copia* nueva con el cambio. (B) es 'Mutabilidad' (el pilar de la programación imperativa/OOP). (C) y (D) son falsos.",
        unidad: 4, orden: 118, subtema: "4.1 Conceptos fundamentales", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "¿Qué es la 'Transparencia Referencial' (Referential Transparency)?",
        opciones: { A: "Es cuando una función es muy difícil de entender.", B: "Es la propiedad de que una 'llamada a función' (ej. `suma(2, 3)`) puede ser *reemplazada* por su 'valor' (ej. `5`) sin afectar el comportamiento.", C: "Es cuando una variable puede cambiar de tipo.", D: "Es un tipo de 'puntero'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es una consecuencia directa de usar 'Funciones Puras'. `suma(2, 3)` *siempre* será `5`. (A) es lo opuesto. (C) es tipado dinámico. (D) es incorrecto.",
        unidad: 4, orden: 119, subtema: "4.1 Conceptos fundamentales", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "En FP, se dice que las 'Funciones son ciudadanos de primera clase' (First-class citizens). ¿Qué significa esto?",
        opciones: { A: "Que son las únicas permitidas.", B: "Que las funciones pueden ser 'tratadas como datos' (asignadas a variables, pasadas como argumentos, retornadas por otras funciones).", C: "Que son más importantes que las Clases.", D: "Que solo pueden ser 'void'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el pilar que permite las 'Higher-Order Functions'. (A) es falso. (C) es una opinión. (D) es falso.",
        unidad: 4, orden: 120, subtema: "4.1 Conceptos fundamentales", tituloUnidad: "El paradigma funcional"
    },

    // 4.2 Evaluación
    {
        pregunta: "¿Qué es la 'Evaluación Ansiosa' (Eager Evaluation)?",
        opciones: { A: "Una expresión se evalúa *tan pronto* como se 'bindea' (asigna), incluso si no se usa.", B: "Una expresión se evalúa *solo cuando* su valor es realmente necesario.", C: "Es un error que ocurre cuando la evaluación es muy lenta.", D: "Es sinónimo de 'Recursión de Cola'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el modo de evaluación por defecto de (Java, C, Python). (Ej. `x = funcion_costosa();` se ejecuta *ahora*). (B) es 'Evaluación Perezosa'.",
        unidad: 4, orden: 121, subtema: "4.2 Evaluación", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "¿Qué es la 'Evaluación Perezosa' (Lazy Evaluation)?",
        opciones: { A: "Una expresión se evalúa *tan pronto* como se asigna.", B: "Una expresión (ej. una función) *no* se evalúa hasta que su resultado es *requerido*.", C: "Es cuando el programador es perezoso y no optimiza.", D: "Es un error de recursión." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el modo por defecto en lenguajes como Haskell. Permite trabajar con 'listas infinitas'. (A) es 'Evaluación Ansiosa'. (C) y (D) son falsos.",
        unidad: 4, orden: 122, subtema: "4.2 Evaluación", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "¿Qué es un 'Efecto Secundario' (Side Effect)?",
        opciones: { A: "Es el 'valor de retorno' de una función pura.", B: "Cualquier 'interacción' de una función con el 'mundo exterior' (ej. modificar una variable global, escribir en pantalla, leer un archivo).", C: "Un error de sintaxis.", D: "Un comentario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Programación Funcional Pura *evita* los efectos secundarios. (A) es lo opuesto. (C) y (D) son incorrectos.",
        unidad: 4, orden: 123, subtema: "4.2 Evaluación", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "En Programación Funcional, ¿qué se usa para la 'repetición' (iteración) en lugar de bucles 'for' o 'while' (que son mutables)?",
        opciones: { A: "La 'Recursión' (Recursion).", B: "El 'goto'.", C: "Variables globales.", D: "No se puede repetir código." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La recursión (junto con 'map', 'filter', etc.) es la forma 'funcional' de iterar sin mutar un 'contador' (como `i++`). (B) y (C) son imperativos. (D) es falso.",
        unidad: 4, orden: 124, subtema: "4.2 Evaluación", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "¿Qué es una 'Función de Orden Superior' (Higher-Order Function)?",
        opciones: { A: "Una función que es muy compleja o difícil.", B: "Una función que *toma otra función* como 'argumento' o *retorna una función* como 'resultado'.", C: "Una función que solo usa 'int'.", D: "Es sinónimo de 'Clase' en OOP." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `map`, `filter`, `reduce`). Esto es posible porque las funciones son 'ciudadanos de primera clase'. (A), (C) y (D) son falsos.",
        unidad: 4, orden: 125, subtema: "4.2 Evaluación", tituloUnidad: "El paradigma funcional"
    },

    // 4.3 Programación en un lenguaje funcional
    {
        pregunta: "¿Qué es una 'Función Lambda' (Lambda Function)?",
        opciones: { A: "Es una función recursiva.", B: "Es una 'función anónima' (sin nombre) definida 'en línea' (inline).", C: "Es una función que siempre retorna 0.", D: "Es una función 'pura'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `(x) => x * 2`). Son muy usadas para pasarlas a funciones de orden superior (map, filter). (A), (C) y (D) son falsos.",
        unidad: 4, orden: 126, subtema: "4.3 Programación en lenguaje funcional", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "La función de orden superior 'map' (mapear)...",
        opciones: { A: "Toma una lista y la 'filtra' (quita elementos).", B: "Toma una lista y la 'reduce' a un solo valor (ej. una suma).", C: "Toma una lista y 'aplica una función' a *cada* elemento, retornando una *nueva lista* del mismo tamaño.", D: "Toma una lista y la 'ordena'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `map([1,2,3], (x) => x*2)` -> `[2,4,6]`). (A) es 'filter'. (B) es 'reduce'. (D) es 'sort'.",
        unidad: 4, orden: 127, subtema: "4.3 Programación en lenguaje funcional", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "La función de orden superior 'filter' (filtrar)...",
        opciones: { A: "Toma una lista y 'aplica una función' a cada elemento.", B: "Toma una lista y la 'reduce' a un solo valor (ej. una suma).", C: "Toma una lista y retorna una *nueva lista* solo con los elementos que cumplen una 'condición' (predicado).", D: "Toma una lista y la 'ordena'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `filter([1,2,3], (x) => x > 1)` -> `[2,3]`). (A) es 'map'. (B) es 'reduce'. (D) es 'sort'.",
        unidad: 4, orden: 128, subtema: "4.3 Programación en lenguaje funcional", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "La función de orden superior 'reduce' (reducir) o 'fold'...",
        opciones: { A: "Toma una lista y 'aplica una función' a cada elemento.", B: "Toma una lista y la 'filtra' (quita elementos).", C: "Toma una lista y la 'combina' (acumula) en un *único valor*.", D: "Toma una lista y la 'invierte'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `reduce([1,2,3], (acc, x) => acc + x, 0)` -> `6`). (A) es 'map'. (B) es 'filter'. (D) es 'reverse'.",
        unidad: 4, orden: 129, subtema: "4.3 Programación en lenguaje funcional", tituloUnidad: "El paradigma funcional"
    },
    {
        pregunta: "¿Qué es un 'Cierre' (Closure)?",
        opciones: { A: "Es cuando un programa se cierra inesperadamente.", B: "Es un 'objeto' que combina una 'función' con su 'entorno léxico' (las variables 'libres' que capturó).", C: "Es un sinónimo de 'Clase'.", D: "Es una función 'lambda' que no toma argumentos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Permite a una función 'recordar' el entorno donde fue creada (ej. una función interna que usa variables de la función externa). (A) es 'crash'. (C) y (D) son falsos.",
        unidad: 4, orden: 130, subtema: "4.3 Programación en lenguaje funcional", tituloUnidad: "El paradigma funcional"
    },
    // --- UNIDAD 5: El paradigma lógico ---

    // 5.1 Conceptos fundamentales
    {
        pregunta: "¿Qué es el 'Paradigma Lógico' (PL)?",
        opciones: { A: "Un paradigma basado en 'objetos' que mutan su 'estado'.", B: "Un paradigma basado en la 'evaluación de funciones matemáticas puras'.", C: "Un paradigma 'declarativo' basado en 'hechos' (facts) y 'reglas' (rules) de lógica formal.", D: "Un paradigma basado en 'comandos' secuenciales (imperativo)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Se basa en la lógica de predicados. (A) es OOP. (B) es Funcional. (D) es Imperativo.",
        unidad: 5, orden: 131, subtema: "5.1 Conceptos fundamentales", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "¿Qué es un 'Hecho' (Fact) en programación lógica?",
        opciones: { A: "Una 'pregunta' que se le hace al sistema.", B: "Una 'declaración' que se asume como *verdadera* (ej. 'padre(juan, ana).').", C: "Una 'función' que retorna un valor.", D: "Una 'variable' que puede cambiar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la base del conocimiento (Knowledge Base). (A) es una 'Consulta' (Query). (C) es del paradigma funcional. (D) es del imperativo.",
        unidad: 5, orden: 132, subtema: "5.1 Conceptos fundamentales", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "¿Qué es una 'Regla' (Rule) en programación lógica?",
        opciones: { A: "Un 'hecho' que siempre es falso.", B: "Una 'pregunta' al sistema.", C: "Una forma de 'inferir' nuevos hechos a partir de otros (ej. 'abuelo(A,C) :- padre(A,B), padre(B,C).').", D: "Un objeto (OOP)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Una regla define una 'implicación'. (A) es falso. (B) es una 'Consulta'. (D) es OOP.",
        unidad: 5, orden: 133, subtema: "5.1 Conceptos fundamentales", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "¿Qué es una 'Consulta' (Query) en programación lógica?",
        opciones: { A: "Una 'declaración' de un hecho.", B: "Una 'regla' de inferencia.", C: "Una 'pregunta' que el sistema intenta 'probar' (demostrar) usando los hechos y reglas.", D: "Un error de sintaxis." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. `?- abuelo(juan, X).`). (A) es un Hecho. (B) es una Regla.",
        unidad: 5, orden: 134, subtema: "5.1 Conceptos fundamentales", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "El paradigma lógico es 'Declarativo', lo que significa que el programador...",
        opciones: { A: "Define el 'QUÉ' (hechos y reglas), no el 'CÓMO' (el algoritmo paso a paso).", B: "Define el 'CÓMO' (paso a paso), no el 'QUÉ'.", C: "Debe declarar todas las variables antes de usarlas.", D: "Debe usar 'clases' y 'objetos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'motor de inferencia' (el 'cómo') es trabajo del lenguaje (Prolog), no del programador. (B) es 'Imperativo'. (C) es 'tipado estático'. (D) es OOP.",
        unidad: 5, orden: 135, subtema: "5.1 Conceptos fundamentales", tituloUnidad: "El paradigma lógico"
    },

    // 5.2 Sintaxis y el modelo computacional
    {
        pregunta: "¿Cuál es el lenguaje de programación lógico más conocido?",
        opciones: { A: "Haskell (Funcional).", B: "C++ (OOP/Imperativo).", C: "Prolog (PROgramming in LOGic).", D: "Java (OOP)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Prolog es la implementación canónica del paradigma lógico. (A) es funcional puro. (B) y (D) son principalmente OOP/Imperativo.",
        unidad: 5, orden: 136, subtema: "5.2 Sintaxis y modelo computacional", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "¿Qué es la 'Unificación' (Unification)?",
        opciones: { A: "Es el proceso de 'compilar' el código.", B: "Es el proceso de 'probar' si dos términos (ej. una consulta y un hecho) pueden 'coincidir' (matching), asignando valores a las variables.", C: "Es sumar dos números.", D: "Es crear un objeto (OOP)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el 'motor' de Prolog. (Ej. `padre(juan, X)` unifica con `padre(juan, ana)` asignando `X = ana`). (A), (C) y (D) son falsos.",
        unidad: 5, orden: 137, subtema: "5.2 Sintaxis y modelo computacional", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "¿Qué es la 'Resolución' (Resolution)?",
        opciones: { A: "Es el 'algoritmo' (motor de inferencia) que usa Prolog para probar una consulta, usando 'Unificación' para aplicar las 'Reglas'.", B: "Es un error de sintaxis.", C: "Es un tipo de variable.", D: "Es la 'base de conocimiento'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). La Resolución (específicamente SLD-Resolution) es el 'cómo' computacional del paradigma. (B) y (C) son falsos. (D) es el 'qué' (los datos).",
        unidad: 5, orden: 138, subtema: "5.2 Sintaxis y modelo computacional", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "¿Qué es el 'Backtracking' (Retroceso)?",
        opciones: { A: "Es un error que detiene el programa.", B: "Es el mecanismo de 'búsqueda' (DFS) de Prolog. Si un camino falla, 'retrocede' (backtrack) y prueba otra regla/hecho.", C: "Es la tecla 'Backspace'.", D: "Es sinónimo de 'Unificación'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la forma en que Prolog 'explora' el árbol de soluciones. (A) es falso (es parte normal del flujo). (C) es falso. (D) es incorrecto (Unificación es matching, Backtracking es búsqueda).",
        unidad: 5, orden: 139, subtema: "5.2 Sintaxis y modelo computacional", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "En la sintaxis de Prolog, el operador ':-' (cuello y cuerpo) en una regla como `a :- b, c.` significa:",
        opciones: { A: "'a' Y 'b' Y 'c'.", B: "'a' O 'b' O 'c'.", C: "'a' ES VERDADERO *SI* 'b' ES VERDADERO *Y* 'c' ES VERDADERO.", D: "'a' ES VERDADERO *SI* 'b' ES VERDADERO *O* 'c' ES VERDADERO." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). `:-` significa 'si' (implicación). La `,` (coma) significa 'Y' (conjunción). (D) se usaría un `;` (punto y coma) para el 'O'.",
        unidad: 5, orden: 140, subtema: "5.2 Sintaxis y modelo computacional", tituloUnidad: "El paradigma lógico"
    },

    // 5.3 Programación en un lenguaje lógico
    {
        pregunta: "En Prolog, ¿cómo se define una 'variable'?",
        opciones: { A: "Empieza con un número (ej. `1var`).", B: "Empieza con una letra minúscula (ej. `variable`).", C: "Empieza con una letra Mayúscula o un guion bajo (ej. `Variable` o `_var`).", D: "No existen variables." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es una regla sintáctica clave. (B) es un 'átomo' (constante). (A) es inválido. (D) es falso.",
        unidad: 5, orden: 141, subtema: "5.3 Programación en lenguaje lógico", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "En Prolog, ¿cómo se define un 'átomo' (constante)?",
        opciones: { A: "Empieza con una letra Mayúscula (ej. `Atomo`).", B: "Empieza con una letra minúscula (ej. `atomo`) o va entre comillas simples (ej. `'Hola'`).", C: "Siempre es un número.", D: "No existen constantes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es una 'variable'. (C) los números son átomos, pero no los únicos. (D) es falso.",
        unidad: 5, orden: 142, subtema: "5.3 Programación en lenguaje lógico", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "En Prolog, la consulta `?- padre(juan, X).` significa:",
        opciones: { A: "¿Es Juan padre de X? (Sí/No).", B: "¿De quién es padre Juan? (Encuentra todos los X).", C: "¿Es X padre de Juan? (Encuentra todos los X).", D: "Es un error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Prolog intentará 'unificar' `X` con todos los átomos que satisfagan el hecho `padre(juan, ...)`. (A) sería `padre(juan, x)` (si x fuera átomo). (C) sería `padre(X, juan).`",
        unidad: 5, orden: 143, subtema: "5.3 Programación en lenguaje lógico", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "En Prolog, la consulta `?- abuelo(juan, ana).` ¿qué hace?",
        opciones: { A: "Asigna 'ana' como nieta de 'juan'.", B: "Pregunta '¿Quién es el abuelo de Ana?'", C: "Pregunta '¿Es Juan el abuelo de Ana?' y responde 'true.' (si lo puede probar) o 'false.' (si no puede).", D: "Define la regla 'abuelo'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Como no hay variables, es una pregunta de 'Sí/No'. El motor de resolución intentará probarla. (A) es un 'hecho'. (B) sería `abuelo(X, ana).`. (D) es una 'regla'.",
        unidad: 5, orden: 144, subtema: "5.3 Programación en lenguaje lógico", tituloUnidad: "El paradigma lógico"
    },
    {
        pregunta: "¿Cuál es un área de aplicación clásica de la Programación Lógica (Prolog)?",
        opciones: { A: "Desarrollo de 'drivers' de hardware (bajo nivel).", B: "Desarrollo web (Frontend, UI).", C: "'Sistemas Expertos' (IA), 'Procesamiento de Lenguaje Natural' (NLP) y 'Bases de Datos Relacionales'.", D: "Cálculos matemáticos de alta velocidad (HPC)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Su habilidad para manejar 'reglas' y 'consultas' lo hace ideal para IA y bases de datos (SQL se basa en lógica). (A) usa C/Ensamblador. (B) usa JavaScript. (D) usa C/Fortran.",
        unidad: 5, orden: 145, subtema: "5.3 Programación en lenguaje lógico", tituloUnidad: "El paradigma lógico"
    }
];