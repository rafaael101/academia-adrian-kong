// ID del curso
export const ID_PROGRAMACION_ESTRUCTURADA = "programacion-estructurada";

// Array de preguntas
export const preguntasProgramacionEstructurada = [
    // --- 1. Tipos de datos (10 Preguntas) ---
    {
        pregunta: "¿Qué define un 'tipo de dato' en programación?",
        opciones: { A: "El nombre de la variable.", B: "El conjunto de valores que una variable puede tomar y las operaciones que se pueden realizar sobre ella.", C: "La ubicación en memoria.", D: "El valor inicial." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El tipo de dato (ej. entero, flotante) determina cuánto espacio ocupa y qué se puede hacer con él (sumar, concatenar, etc.).",
        unidad: 1, orden: 1, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es el tipo de dato estándar en C para almacenar números enteros?",
        opciones: { A: "float", B: "char", C: "int", D: "double" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'int' es el tipo básico para números enteros (sin decimales).",
        unidad: 1, orden: 2, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué tipo de dato se utiliza para almacenar un solo carácter?",
        opciones: { A: "string", B: "char", C: "byte", D: "text" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'char' almacena un carácter individual (normalmente 1 byte, código ASCII).",
        unidad: 1, orden: 3, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es la diferencia principal entre `float` y `double`?",
        opciones: { A: "`float` es para enteros, `double` para decimales.", B: "`double` tiene el doble de precisión (y generalmente tamaño) que `float`.", C: "`float` no permite negativos.", D: "`double` es una palabra reservada para dos variables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `float` es precisión simple (usualmente 32 bits) y `double` es precisión doble (64 bits).",
        unidad: 1, orden: 4, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué operador se usa para conocer el tamaño en bytes de un tipo de dato?",
        opciones: { A: "length()", B: "size()", C: "sizeof()", D: "count()" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `sizeof(int)` devolvería, por ejemplo, 4 (dependiendo de la arquitectura).",
        unidad: 1, orden: 5, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es un tipo de dato 'void'?",
        opciones: { A: "Un tipo que contiene cualquier valor.", B: "Un tipo que indica la ausencia de tipo o valor (vacío).", C: "Un error de sintaxis.", D: "Un tipo de dato numérico grande." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se usa para funciones que no devuelven valor o para punteros genéricos.",
        unidad: 1, orden: 6, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es una 'constante' en programación?",
        opciones: { A: "Una variable que cambia frecuentemente.", B: "Un valor que no puede ser alterado por el programa durante su ejecución.", C: "Una función principal.", D: "Un tipo de bucle." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las constantes (definidas con `const` o `#define`) mantienen su valor fijo.",
        unidad: 1, orden: 7, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál de los siguientes es un nombre de variable (identificador) inválido en C?",
        opciones: { A: "mi_variable", B: "variable1", C: "1variable", D: "_variable" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los identificadores no pueden comenzar con un número.",
        unidad: 1, orden: 8, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es el tipo de dato `bool` (en C99 o con stdbool.h)?",
        opciones: { A: "Almacena texto.", B: "Almacena valores de verdad: `true` (1) o `false` (0).", C: "Almacena enteros grandes.", D: "No existe en C." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sirve para lógica booleana.",
        unidad: 1, orden: 9, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "Si asignas 3.9 a una variable `int`, ¿qué valor se almacena?",
        opciones: { A: "3.9", B: "4 (redondeado)", C: "3 (truncado)", D: "Error de compilación" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La conversión de flotante a entero trunca la parte decimal, no redondea.",
        unidad: 1, orden: 10, subtema: "1. Tipos de datos", tituloUnidad: "Programación Estructurada"
    },

    // --- 2. Expresiones aritméticas, lógicas y relacionales (10 Preguntas) ---
    {
        pregunta: "¿Cuál es el operador aritmético para obtener el residuo de una división?",
        opciones: { A: "/", B: "div", C: "%", D: "mod" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador módulo `%` devuelve el resto de la división entera.",
        unidad: 1, orden: 11, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "En la expresión `5 + 3 * 2`, ¿cuál es el resultado según la precedencia?",
        opciones: { A: "16", B: "11", C: "10", D: "13" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La multiplicación (`*`) tiene mayor precedencia que la suma (`+`). 3*2=6, luego 5+6=11.",
        unidad: 1, orden: 12, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué devuelve una expresión relacional (ej. `a > b`) en C?",
        opciones: { A: "El valor de a.", B: "El valor de b.", C: "1 si es verdadera, 0 si es falsa.", D: "Un error." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. En C no existía el tipo booleano original, las comparaciones devuelven enteros 1 o 0.",
        unidad: 1, orden: 13, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es el operador lógico para 'Y' (AND)?",
        opciones: { A: "&", B: "&&", C: "||", D: "AND" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `&&` es el operador lógico AND. (`&` es bitwise AND).",
        unidad: 1, orden: 14, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace el operador `!`?",
        opciones: { A: "Afirmación.", B: "Negación lógica (NOT).", C: "Factorial.", D: "Comparación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Invierte el valor de verdad: `!verdadero` es falso.",
        unidad: 1, orden: 15, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es el operador para 'diferente de'?",
        opciones: { A: "<>", B: "><", C: "!=", D: "==" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `!=` comprueba si dos valores no son iguales.",
        unidad: 1, orden: 16, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué significa la 'evaluación de cortocircuito' en `A && B`?",
        opciones: { A: "Que se evalúan ambos siempre.", B: "Si A es falso, B no se evalúa porque el resultado ya será falso.", C: "Si A es falso, el programa se detiene.", D: "Que es más lento." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una optimización importante y una característica lógica del lenguaje.",
        unidad: 1, orden: 17, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace el operador de incremento `++` (ej. `i++`)?",
        opciones: { A: "Suma 2 a la variable.", B: "Suma 1 a la variable.", C: "Duplica la variable.", D: "No hace nada." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Incrementa el valor de la variable en una unidad.",
        unidad: 1, orden: 18, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es el operador de asignación?",
        opciones: { A: "==", B: "===", C: ":=", D: "=" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `=` asigna valor. `==` compara igualdad.",
        unidad: 1, orden: 19, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es un 'casting' o conversión de tipos?",
        opciones: { A: "Crear una variable nueva.", B: "Forzar a una variable a comportarse como otro tipo de dato en una expresión.", C: "Borrar una variable.", D: "Imprimir en pantalla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ej. `(float) 5` convierte el entero 5 a 5.0.",
        unidad: 1, orden: 20, subtema: "2. Expresiones aritméticas, lógicas y relacionales", tituloUnidad: "Programación Estructurada"
    },

    // --- 3. Estructuras de control de selección (10 Preguntas) ---
    {
        pregunta: "¿Para qué sirve la estructura `if`?",
        opciones: { A: "Para repetir código.", B: "Para ejecutar un bloque de código solo si se cumple una condición.", C: "Para declarar variables.", D: "Para terminar el programa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la estructura de decisión básica.",
        unidad: 1, orden: 21, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace la cláusula `else`?",
        opciones: { A: "Define una nueva condición.", B: "Ejecuta un bloque de código si la condición del `if` fue falsa.", C: "Termina el `if`.", D: "Repite el `if`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Maneja el caso alternativo cuando la condición no se cumple.",
        unidad: 1, orden: 22, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Para qué sirve `else if`?",
        opciones: { A: "Para cerrar un `if`.", B: "Para evaluar una nueva condición si la anterior fue falsa (múltiples opciones).", C: "No existe en C.", D: "Para evaluar una condición si la anterior fue verdadera." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Permite encadenar múltiples condiciones excluyentes.",
        unidad: 1, orden: 23, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué estructura es ideal para elegir entre muchas opciones basadas en el valor de una sola variable?",
        opciones: { A: "if-else anidados", B: "switch-case", C: "while", D: "for" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `switch` es más limpia y eficiente para menús u opciones múltiples de una variable.",
        unidad: 1, orden: 24, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "En un `switch`, ¿qué hace la instrucción `break`?",
        opciones: { A: "Rompe la computadora.", B: "Detiene la ejecución del `switch` y sale de él, evitando que se ejecuten los casos siguientes.", C: "Reinicia el `switch`.", D: "Es opcional y no hace nada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sin `break`, ocurre el 'fall-through' (se ejecutan los siguientes casos).",
        unidad: 1, orden: 25, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "En un `switch`, ¿cuándo se ejecuta el bloque `default`?",
        opciones: { A: "Siempre.", B: "Nunca.", C: "Cuando el valor de la variable no coincide con ningún `case`.", D: "Al principio." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el equivalente al `else` final en una cadena de decisiones.",
        unidad: 1, orden: 26, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es el operador ternario?",
        opciones: { A: "Una operación con 3 variables.", B: "Una forma abreviada de escribir un `if-else` en una línea (`condicion ? valor_si : valor_no`).", C: "Un bucle de 3 pasos.", D: "Una suma de 3 números." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `x = (a > b) ? a : b;` asigna el mayor de los dos a x.",
        unidad: 1, orden: 27, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Es posible anidar sentencias `if` (un `if` dentro de otro)?",
        opciones: { A: "No, da error.", B: "Sí, y es común para condiciones complejas dependientes.", C: "Solo hasta 2 niveles.", D: "Sí, pero solo dentro de un `else`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El anidamiento es fundamental en programación estructurada.",
        unidad: 1, orden: 28, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "Si `if (x = 5)` se ejecuta, ¿qué sucede? (Nota: un solo igual)",
        opciones: { A: "Compara si x es 5.", B: "Asigna 5 a x, y como 5 es verdadero, ejecuta el bloque del if.", C: "Da error de compilación.", D: "No hace nada." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un error lógico común. `=` es asignación, que devuelve el valor asignado. `5` se evalúa como verdadero.",
        unidad: 1, orden: 29, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué tipo de datos puede evaluar un `switch` en C estándar?",
        opciones: { A: "Cualquiera.", B: "Solo enteros (`int`) y caracteres (`char`).", C: "Flotantes y dobles.", D: "Cadenas de texto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `switch` en C no soporta strings ni flotantes, solo tipos integrales.",
        unidad: 1, orden: 30, subtema: "3. Estructuras de control de selección", tituloUnidad: "Programación Estructurada"
    },

    // --- 4. Estructuras de control de iteración (10 Preguntas) ---
    {
        pregunta: "¿Cuál es la característica principal de un bucle `while`?",
        opciones: { A: "Se ejecuta un número fijo de veces.", B: "Evalúa la condición *antes* de ejecutar el cuerpo; puede no ejecutarse nunca.", C: "Evalúa la condición al final.", D: "Nunca se detiene." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un bucle de pre-condición.",
        unidad: 1, orden: 31, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿En qué se diferencia `do-while` de `while`?",
        opciones: { A: "No hay diferencia.", B: "`do-while` evalúa la condición *al final*, garantizando que el cuerpo se ejecute al menos una vez.", C: "`do-while` es más rápido.", D: "`do-while` no usa llaves." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un bucle de post-condición.",
        unidad: 1, orden: 32, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuáles son las tres partes de la cabecera de un bucle `for`?",
        opciones: { A: "Inicio, Fin, Paso.", B: "Inicialización, Condición, Actualización (incremento/decremento).", C: "Variable, Tipo, Valor.", D: "Condición 1, Condición 2, Condición 3." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ej: `for(int i=0; i<10; i++)`.",
        unidad: 1, orden: 33, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace la instrucción `break` dentro de un bucle?",
        opciones: { A: "Rompe la iteración actual y sigue con la siguiente.", B: "Termina el bucle inmediatamente y sale de él.", C: "Reinicia el bucle.", D: "Pausa el programa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se usa para salir prematuramente de un ciclo.",
        unidad: 1, orden: 34, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace la instrucción `continue` dentro de un bucle?",
        opciones: { A: "Termina el bucle.", B: "Salta el resto del código de la iteración actual y pasa a la siguiente evaluación/iteración.", C: "Continúa ejecutando el código normalmente.", D: "Sale del programa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ignora lo que queda del cuerpo del bucle por esta vez y vuelve arriba.",
        unidad: 1, orden: 35, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es un 'bucle infinito'?",
        opciones: { A: "Un bucle muy largo.", B: "Un bucle cuya condición de salida nunca se cumple.", C: "Un bucle `for`.", D: "Un error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El programa se queda atrapado ahí para siempre (o hasta que se fuerce el cierre).",
        unidad: 1, orden: 36, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cómo se escribe comúnmente un bucle infinito intencional con `while`?",
        opciones: { A: "while(false)", B: "while(1) o while(true)", C: "while(0)", D: "while(infinito)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Como 1 siempre es verdadero, el bucle nunca termina.",
        unidad: 1, orden: 37, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuándo es preferible usar un bucle `for` sobre un `while`?",
        opciones: { A: "Siempre.", B: "Cuando se conoce de antemano el número de iteraciones (ej. recorrer un arreglo de tamaño N).", C: "Nunca.", D: "Cuando la condición es compleja." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El `for` agrupa la lógica de control (inicio, fin, paso) en una línea, ideal para conteos.",
        unidad: 1, orden: 38, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué sucede si pones un punto y coma justo después del paréntesis de un `for`? Ej: `for(i=0;i<10;i++);`",
        opciones: { A: "Nada, es normal.", B: "El cuerpo del bucle se considera vacío; el bucle cuenta hasta 10 sin hacer nada y luego ejecuta el código siguiente una sola vez.", C: "Error de sintaxis.", D: "El bucle funciona igual." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El `;` termina la instrucción. El compilador cree que el bucle no tiene cuerpo.",
        unidad: 1, orden: 39, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué son los bucles anidados?",
        opciones: { A: "Bucles que no funcionan.", B: "Un bucle dentro del cuerpo de otro bucle.", C: "Bucles seguidos.", D: "Bucles con `if`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Común para recorrer matrices (filas y columnas).",
        unidad: 1, orden: 40, subtema: "4. Estructuras de control de iteración", tituloUnidad: "Programación Estructurada"
    },

    // --- 5.1 Diseño descendente, tareas y subtareas (10 Preguntas) ---
    {
        pregunta: "¿Qué es el 'Diseño Descendente' (Top-Down Design)?",
        opciones: { A: "Empezar a programar desde la última línea.", B: "Una técnica de resolución de problemas que descompone un problema grande en subproblemas más pequeños y manejables.", C: "Diseñar la interfaz gráfica primero.", D: "Diseñar de abajo hacia arriba." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se va de lo general (Top) a lo específico (Down).",
        unidad: 1, orden: 41, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es el 'refinamiento sucesivo'?",
        opciones: { A: "Escribir el código muchas veces.", B: "El proceso de detallar cada subproblema paso a paso hasta llegar a instrucciones de código.", C: "Pulir la pantalla.", D: "Compilar varias veces." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es parte del diseño descendente, dividiendo tareas en subtareas más finas.",
        unidad: 1, orden: 42, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es una ventaja principal de dividir un problema en subtareas?",
        opciones: { A: "El código es más largo.", B: "Facilita la comprensión, la codificación y la depuración del programa.", C: "La computadora corre más lento.", D: "No se usan variables." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Divide y vencerás'. Es más fácil arreglar una función pequeña que un programa monolítico.",
        unidad: 1, orden: 43, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué herramienta gráfica se usa comúnmente para representar el diseño descendente o la jerarquía de módulos?",
        opciones: { A: "Diagrama de flujo.", B: "Diagrama de estructura (Structure Chart).", C: "Gráfica de pastel.", D: "Histograma." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Muestra qué módulos llaman a cuáles.",
        unidad: 1, orden: 44, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cómo se implementan las 'subtareas' en programación estructurada?",
        opciones: { A: "Con bucles.", B: "Con funciones o procedimientos (módulos).", C: "Con variables.", D: "Con comentarios." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Cada subtarea lógica se convierte en una función.",
        unidad: 1, orden: 45, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "En el diseño descendente, ¿cuándo se escriben los detalles de bajo nivel (código)?",
        opciones: { A: "Al principio.", B: "Después de definir la estructura general y la lógica de los módulos.", C: "Nunca.", D: "Antes de entender el problema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Primero se planea, luego se codifica.",
        unidad: 1, orden: 46, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es la 'abstracción' en este contexto?",
        opciones: { A: "Hacer arte moderno.", B: "Ignorar los detalles complejos de cómo se hace algo para enfocarse en qué se hace.", C: "Escribir código difícil.", D: "Usar variables globales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Permite pensar en 'ordenar lista' como una acción, sin preocuparse en ese momento por el algoritmo de ordenamiento.",
        unidad: 1, orden: 47, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es el 'acoplamiento' entre módulos (se busca minimizarlo)?",
        opciones: { A: "Qué tan dependientes son dos módulos entre sí.", B: "Qué tan similares son.", C: "Qué tan rápido corren.", D: "Cuántas líneas tienen." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Se busca bajo acoplamiento: que un cambio en un módulo no rompa a los demás.",
        unidad: 1, orden: 48, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es la 'cohesión' de un módulo (se busca maximizarla)?",
        opciones: { A: "Que el módulo sea pegajoso.", B: "Que el módulo se enfoque en una única tarea bien definida.", C: "Que el módulo haga muchas cosas diferentes.", D: "Que sea grande." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un módulo con alta cohesión hace una sola cosa y la hace bien.",
        unidad: 1, orden: 49, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿El diseño descendente es exclusivo de la programación?",
        opciones: { A: "Sí.", B: "No, es una estrategia general de resolución de problemas aplicable a ingeniería, gestión, etc.", C: "Solo de matemáticas.", D: "Solo de arquitectura." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una forma lógica de atacar cualquier problema complejo.",
        unidad: 1, orden: 50, subtema: "5.1 Diseño descendente, tareas y subtareas", tituloUnidad: "Programación Estructurada"
    },

    // --- 5.2 Módulos (10 Preguntas) ---
    {
        pregunta: "¿Qué es un 'módulo' en programación?",
        opciones: { A: "Un chip de memoria.", B: "Una unidad de código autónoma e identificable (como una función) que realiza una tarea específica.", C: "Una variable.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el bloque constructivo de la programación estructurada.",
        unidad: 1, orden: 51, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es el beneficio de la reutilización de código mediante módulos?",
        opciones: { A: "Se escribe el código una vez y se llama muchas veces, reduciendo errores y esfuerzo.", B: "El programa se hace más lento.", C: "Se gasta más memoria.", D: "Es más difícil de leer." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Write once, use many times'.",
        unidad: 1, orden: 52, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es una 'variable local' en un módulo?",
        opciones: { A: "Una variable que se puede usar en todo el programa.", B: "Una variable declarada dentro del módulo que solo existe y es visible mientras ese módulo se ejecuta.", C: "Una variable constante.", D: "Una variable del sistema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Su ámbito (scope) está limitado al módulo.",
        unidad: 1, orden: 53, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es una 'variable global'?",
        opciones: { A: "Una variable declarada fuera de todos los módulos, visible por todos.", B: "Una variable de internet.", C: "Una variable local.", D: "Una variable muy grande." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Se debe evitar su uso excesivo porque rompe la independencia de los módulos.",
        unidad: 1, orden: 54, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "La definición de una función (módulo) en C incluye...",
        opciones: { A: "Solo el nombre.", B: "Tipo de retorno, nombre, parámetros y el cuerpo (código).", C: "Solo el código.", D: "Solo los parámetros." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Esa es la firma y cuerpo completos.",
        unidad: 1, orden: 55, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es el 'ámbito' (scope) de una variable?",
        opciones: { A: "Su tamaño en bytes.", B: "La región del código donde la variable es reconocida y accesible.", C: "Su valor.", D: "Su tipo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Define dónde 'vive' la variable (ej. local vs global).",
        unidad: 1, orden: 56, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué sucede con las variables locales cuando la función termina?",
        opciones: { A: "Se guardan en el disco.", B: "Se destruyen y su memoria se libera.", C: "Se vuelven globales.", D: "Mantienen su valor para la próxima vez." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son temporales (a menos que sean `static`).",
        unidad: 1, orden: 57, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es el 'ocultamiento de información' en módulos?",
        opciones: { A: "Poner contraseñas.", B: "Que los detalles internos de cómo funciona un módulo estén ocultos para el resto del programa.", C: "Borrar comentarios.", D: "Esconder el código." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Permite cambiar la implementación interna sin afectar a quienes usan el módulo.",
        unidad: 1, orden: 58, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es una 'llamada' a una función?",
        opciones: { A: "Gritar su nombre.", B: "La instrucción que transfiere el control de ejecución a ese módulo.", C: "Definir la función.", D: "Borrar la función." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ej. `calcularSuma();` es la llamada.",
        unidad: 1, orden: 59, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Por qué los módulos facilitan el mantenimiento?",
        opciones: { A: "No lo hacen.", B: "Porque si hay un error, se puede aislar en un solo módulo sin tener que revisar todo el programa.", C: "Porque el programa es más pequeño.", D: "Porque usan menos memoria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La modularidad localiza los problemas.",
        unidad: 1, orden: 60, subtema: "5.2 Módulos", tituloUnidad: "Programación Estructurada"
    },

    // --- 5.3 Parámetros y argumentos (10 Preguntas) ---
    {
        pregunta: "¿Cuál es la diferencia entre 'parámetro' y 'argumento'?",
        opciones: { A: "Son lo mismo.", B: "Parámetro es la variable en la definición de la función; Argumento es el valor real enviado al llamar la función.", C: "Parámetro es el valor real; Argumento es la variable.", D: "Argumento es numérico, Parámetro es texto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Parámetro (formal) en la firma; Argumento (actual) en la llamada.",
        unidad: 1, orden: 61, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué significa 'paso por valor'?",
        opciones: { A: "La función recibe una copia del valor del argumento; modificarlo no afecta la variable original.", B: "La función recibe la dirección de memoria.", C: "Se cobra por usar la variable.", D: "Se pasa la variable original." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. C usa paso por valor por defecto.",
        unidad: 1, orden: 62, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cómo se simula el 'paso por referencia' en C para modificar una variable original?",
        opciones: { A: "Usando `ref`.", B: "Pasando la dirección de memoria (un puntero) como argumento.", C: "No se puede.", D: "Usando variables globales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Pasas `&variable` y la función recibe `*puntero`.",
        unidad: 1, orden: 63, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "Si una función es `void saludo(char nombre[])`, ¿qué es `nombre`?",
        opciones: { A: "Un argumento.", B: "Un parámetro formal.", C: "Una variable global.", D: "Un valor de retorno." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el nombre de la variable que recibirá el dato.",
        unidad: 1, orden: 64, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué pasa si no coinciden los tipos de los argumentos con los parámetros?",
        opciones: { A: "El programa funciona bien.", B: "Puede haber errores de compilación o conversión implícita de datos (posible pérdida de información).", C: "La computadora se apaga.", D: "Se corrige solo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. C intenta convertir (ej. int a float), pero puede haber warnings.",
        unidad: 1, orden: 65, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Pueden los parámetros tener el mismo nombre que variables de otras funciones?",
        opciones: { A: "No, los nombres deben ser únicos en todo el programa.", B: "Sí, porque tienen ámbito local a su propia función.", C: "Solo si son de diferente tipo.", D: "Solo en funciones void." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El ámbito local aísla los nombres.",
        unidad: 1, orden: 66, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es un parámetro 'const' (ej. `const int x`)?",
        opciones: { A: "Un parámetro que debe ser constante.", B: "Una promesa de que la función no modificará el valor de ese parámetro.", C: "Un parámetro muy grande.", D: "Un parámetro opcional." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Protege el dato de cambios accidentales dentro de la función.",
        unidad: 1, orden: 67, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "Al pasar un arreglo a una función, ¿qué se pasa realmente?",
        opciones: { A: "Una copia de todo el arreglo.", B: "La dirección de memoria (puntero) del primer elemento.", C: "El tamaño del arreglo.", D: "Nada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los arreglos decaen a punteros al pasarse, por eficiencia.",
        unidad: 1, orden: 68, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuántos argumentos puedes pasar a una función?",
        opciones: { A: "Solo 1.", B: "Máximo 3.", C: "El número definido en su prototipo (o variable con `...`).", D: "Infinitos siempre." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Debe coincidir con la definición.",
        unidad: 1, orden: 69, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿El orden de los argumentos importa?",
        opciones: { A: "No.", B: "Sí, deben coincidir posicionalmente con los parámetros definidos.", C: "Solo si son números.", D: "El compilador los ordena." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El primer argumento va al primer parámetro, etc.",
        unidad: 1, orden: 70, subtema: "5.3 Parámetros y argumentos", tituloUnidad: "Programación Estructurada"
    },

    // --- 5.4 Resultados (valores de retorno) (10 Preguntas) ---
    {
        pregunta: "¿Qué palabra clave devuelve el resultado de una función?",
        opciones: { A: "back", B: "result", C: "return", D: "send" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `return valor;`.",
        unidad: 1, orden: 71, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuántos valores puede devolver una función estándar en C con `return`?",
        opciones: { A: "Ninguno.", B: "Exactamente uno.", C: "Múltiples valores separados por comas.", D: "Infinitos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. C solo permite un valor de retorno. Para devolver más, se usan punteros o estructuras.",
        unidad: 1, orden: 72, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué significa `void` como tipo de retorno?",
        opciones: { A: "Devuelve 0.", B: "Devuelve un error.", C: "La función no devuelve ningún valor.", D: "Devuelve un puntero." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un procedimiento que hace algo pero no entrega un dato de vuelta.",
        unidad: 1, orden: 73, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué pasa si una función declarada `int` no tiene `return`?",
        opciones: { A: "Error de compilación o comportamiento indefinido (basura).", B: "Devuelve 0 automáticamente.", C: "El programa se cierra.", D: "Nada." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es obligatorio retornar algo si prometiste un `int`.",
        unidad: 1, orden: 74, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Puedes usar una expresión en el return? Ej: `return a + b;`",
        opciones: { A: "No, solo variables.", B: "Sí, se evalúa la expresión y se devuelve el resultado.", C: "No, solo constantes.", D: "Solo si son enteros." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Cualquier expresión válida que resulte en el tipo correcto es aceptable.",
        unidad: 1, orden: 75, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Puede una función devolver otra función en C estándar?",
        opciones: { A: "Sí, directamente.", B: "No, pero puede devolver un puntero a función.", C: "Sí, usando `func`.", D: "Jamás." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. C maneja funciones como punteros.",
        unidad: 1, orden: 76, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué sucede con el código que está después de un `return` en la misma función?",
        opciones: { A: "Se ejecuta después.", B: "Se ejecuta antes.", C: "Es código inalcanzable (nunca se ejecuta).", D: "Da error." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `return` finaliza la función inmediatamente.",
        unidad: 1, orden: 77, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "Si `main` devuelve 0, ¿qué significa convencionalmente?",
        opciones: { A: "Error.", B: "Éxito / Terminación normal.", C: "Falso.", D: "Nada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El SO interpreta 0 como 'todo bien'.",
        unidad: 1, orden: 78, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Puede una función devolver una estructura (`struct`)?",
        opciones: { A: "No.", B: "Sí, devuelve una copia de la estructura.", C: "Solo si la estructura está vacía.", D: "Solo si es global." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es posible devolver estructuras completas por valor.",
        unidad: 1, orden: 79, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Es buena práctica usar el valor de retorno para indicar errores?",
        opciones: { A: "No, nunca.", B: "Sí, es común (ej. devolver -1 o NULL en caso de fallo).", C: "Solo en Java.", D: "El compilador lo hace solo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Muchas funciones de librería (como `fopen`) usan esta técnica.",
        unidad: 1, orden: 80, subtema: "5.4 Resultados (valores de retorno)", tituloUnidad: "Programación Estructurada"
    },

    // --- 6. Recursión (10 Preguntas) ---
    {
        pregunta: "¿Qué es una función recursiva?",
        opciones: { A: "Una función que no tiene fin.", B: "Una función que se llama a sí misma.", C: "Una función que llama a `main`.", D: "Una función matemática." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La recursión ocurre cuando una función se invoca dentro de su propio código.",
        unidad: 1, orden: 81, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es el 'caso base' en recursión?",
        opciones: { A: "La primera línea.", B: "La condición que detiene la recursión y evita un bucle infinito.", C: "La base de datos.", D: "El error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sin caso base, la función se llamaría eternamente hasta llenar la memoria.",
        unidad: 1, orden: 82, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué error ocurre si falta el caso base (o nunca se alcanza)?",
        opciones: { A: "Syntax Error.", B: "Stack Overflow (Desbordamiento de pila).", C: "Memory Leak.", D: "Segmentation Fault." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Cada llamada consume espacio en la pila; infinitas llamadas la llenan.",
        unidad: 1, orden: 83, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuál es un ejemplo clásico de problema recursivo?",
        opciones: { A: "Sumar dos números.", B: "Calcular el Factorial o la serie Fibonacci.", C: "Imprimir 'Hola'.", D: "Declarar una variable." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son problemas definidos en términos de sí mismos (n! = n * (n-1)!).",
        unidad: 1, orden: 84, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es la 'recursión indirecta'?",
        opciones: { A: "Función A llama a B, y B llama a A.", B: "Función A se llama a A.", C: "Función A llama a B.", D: "No existe." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. El ciclo recursivo involucra más de una función.",
        unidad: 1, orden: 85, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cualquier problema recursivo puede resolverse de forma iterativa (bucles)?",
        opciones: { A: "Sí, siempre.", B: "No, algunos son imposibles.", C: "Solo los matemáticos.", D: "Sí, pero siempre es más lento." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Teóricamente (Tesis Church-Turing), iteración y recursión son equivalentes en poder.",
        unidad: 1, orden: 86, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué desventaja suele tener la recursión frente a la iteración?",
        opciones: { A: "Es más difícil de escribir.", B: "Consume más memoria (overhead de la pila) y puede ser más lenta.", C: "Es menos elegante.", D: "No funciona en C." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El manejo de los marcos de pila consume recursos extra.",
        unidad: 1, orden: 87, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es la 'recursión de cola' (tail recursion)?",
        opciones: { A: "Recursión al principio.", B: "Cuando la llamada recursiva es la *última* acción que hace la función.", C: "Recursión lenta.", D: "Una cola de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es importante porque los compiladores pueden optimizarla para que no consuma pila extra.",
        unidad: 1, orden: 88, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "En `fact(n) = n * fact(n-1)`, ¿cuál es el paso recursivo?",
        opciones: { A: "`n *`", B: "`fact(n-1)`", C: "`fact(n)`", D: "`n-1`" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la parte donde la función se invoca con un problema más pequeño.",
        unidad: 1, orden: 89, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Cuándo es mejor usar recursión?",
        opciones: { A: "Siempre.", B: "Cuando el problema tiene una estructura recursiva natural (árboles, grafos, divide y vencerás) y la claridad es más importante que la micro-eficiencia.", C: "Nunca.", D: "En bucles simples." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mejora la legibilidad en algoritmos complejos.",
        unidad: 1, orden: 90, subtema: "6. Recursión", tituloUnidad: "Programación Estructurada"
    },

    // --- 7. Programas multiarchivo y compilación separada (10 Preguntas) ---
    {
        pregunta: "¿Para qué sirven los archivos de cabecera (`.h`)?",
        opciones: { A: "Para guardar código compilado.", B: "Para declarar prototipos de funciones, tipos de datos y constantes que se comparten entre varios archivos fuente.", C: "Para escribir el `main`.", D: "Son opcionales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Actúan como la 'interfaz' pública de un módulo.",
        unidad: 1, orden: 91, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace `#include \"archivo.h\"`?",
        opciones: { A: "Ejecuta el archivo.", B: "Copia y pega el contenido del archivo `.h` en el lugar de la directiva antes de compilar.", C: "Enlaza el código objeto.", D: "Crea un archivo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una directiva de preprocesador de sustitución de texto.",
        unidad: 1, orden: 92, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué son las 'guardas de inclusión' (`#ifndef`, `#define`, `#endif`)?",
        opciones: { A: "Seguridad contra virus.", B: "Mecanismo para evitar que un archivo de cabecera se incluya múltiples veces en el mismo archivo fuente, causando errores de redefinición.", C: "Comentarios.", D: "Variables globales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Previenen la duplicación de declaraciones.",
        unidad: 1, orden: 93, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace el 'Enlazador' (Linker) en la compilación separada?",
        opciones: { A: "Compila el código.", B: "Une los archivos objeto (`.o` u `.obj`) generados por el compilador en un solo ejecutable final.", C: "Revisa errores de sintaxis.", D: "Escribe el código." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Resuelve las referencias entre archivos (ej. una función llamada en A pero definida en B).",
        unidad: 1, orden: 94, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Para qué sirve la palabra clave `extern`?",
        opciones: { A: "Para declarar una variable o función que está definida en *otro* archivo fuente.", B: "Para exportar variables.", C: "Para terminar el programa.", D: "Para variables externas al computador." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Le dice al compilador 'confía en que esto existe en otro lado, el linker lo encontrará'.",
        unidad: 1, orden: 95, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué pasa si defines la misma función en dos archivos `.c` diferentes y tratas de enlazarlos?",
        opciones: { A: "Funciona bien.", B: "Error del enlazador: 'símbolo múltiplemente definido'.", C: "Se elige una al azar.", D: "Se fusionan." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. No puede haber dos definiciones para el mismo nombre global.",
        unidad: 1, orden: 96, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace la palabra clave `static` aplicada a una función o variable global en un archivo?",
        opciones: { A: "La hace constante.", B: "Limita su visibilidad (ámbito) solo a *ese* archivo, haciéndola privada.", C: "La hace pública.", D: "La borra." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es útil para encapsulamiento en C, evitando conflictos de nombres con otros archivos.",
        unidad: 1, orden: 97, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Por qué se separan los programas en múltiples archivos?",
        opciones: { A: "Para complicar las cosas.", B: "Para organizar el código, facilitar el trabajo en equipo y recompilar solo lo que cambió.", C: "Para que ocupen más espacio.", D: "Porque los archivos tienen límite de líneas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es esencial para proyectos grandes.",
        unidad: 1, orden: 98, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué diferencia hay entre `#include <file.h>` y `#include \"file.h\"`?",
        opciones: { A: "Ninguna.", B: "`<>` busca en directorios del sistema (librerías estándar); `\"\"` busca primero en el directorio actual (archivos del usuario).", C: "`<>` es para C++, `\"\"` para C.", D: "`<>` es más rápido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la convención de búsqueda del preprocesador.",
        unidad: 1, orden: 99, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es un archivo objeto (`.o` o `.obj`)?",
        opciones: { A: "El código fuente.", B: "El código máquina generado a partir de un solo archivo fuente, pero aún no ejecutable.", C: "El ejecutable final.", D: "Una librería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el paso intermedio antes del enlazado.",
        unidad: 1, orden: 100, subtema: "7. Programas multiarchivo", tituloUnidad: "Programación Estructurada"
    },

    // --- 8. Biblioteca de funciones (10 Preguntas) ---
    {
        pregunta: "¿Qué es una biblioteca (library) en programación?",
        opciones: { A: "Un lugar con libros.", B: "Una colección de implementaciones de funciones pre-escritas y listas para usar.", C: "Una base de datos.", D: "Un manual." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite reutilizar código común (ej. matemáticas, E/S).",
        unidad: 1, orden: 101, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué archivo de cabecera necesitas para usar `printf` y `scanf`?",
        opciones: { A: "math.h", B: "stdlib.h", C: "stdio.h", D: "io.h" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Standard Input Output'.",
        unidad: 1, orden: 102, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Para qué sirve la biblioteca `math.h`?",
        opciones: { A: "Funciones matemáticas (pow, sqrt, sin, cos).", B: "Sumar y restar.", C: "Imprimir números.", D: "Juegos matemáticos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Contiene funciones matemáticas avanzadas.",
        unidad: 1, orden: 103, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Para qué sirve la función `strcpy` de `string.h`?",
        opciones: { A: "Para comparar cadenas.", B: "Para copiar el contenido de una cadena a otra.", C: "Para contar caracteres.", D: "Para imprimir cadenas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. String Copy.",
        unidad: 1, orden: 104, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué función de `stdlib.h` convierte una cadena a entero?",
        opciones: { A: "int()", B: "atoi()", C: "to_int()", D: "parse()" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. 'ASCII to Integer'.",
        unidad: 1, orden: 105, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué hace la función `rand()`?",
        opciones: { A: "Devuelve un número pseudo-aleatorio.", B: "Devuelve 0.", C: "Ordena un arreglo.", D: "Redondea un número." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Parte de stdlib.h.",
        unidad: 1, orden: 106, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Por qué usar bibliotecas estándar en lugar de escribir todo desde cero?",
        opciones: { A: "Porque es obligatorio.", B: "Ahorra tiempo, el código está optimizado y probado, y es portable.", C: "Porque es más difícil.", D: "No se debe usar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'No reinventar la rueda'.",
        unidad: 1, orden: 107, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué función calcula la longitud de una cadena?",
        opciones: { A: "length()", B: "size()", C: "strlen()", D: "count()" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Parte de string.h.",
        unidad: 1, orden: 108, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué función se usa para terminar el programa inmediatamente?",
        opciones: { A: "stop()", B: "end()", C: "exit()", D: "break" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `exit(0)` termina el proceso.",
        unidad: 1, orden: 109, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es una biblioteca dinámica (DLL o .so)?",
        opciones: { A: "Una biblioteca que cambia sola.", B: "Una biblioteca que se carga en memoria en tiempo de ejecución y puede ser compartida por varios programas.", C: "Una biblioteca estática.", D: "Un virus." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Ahorra memoria y espacio en disco.",
        unidad: 1, orden: 110, subtema: "8. Biblioteca de funciones", tituloUnidad: "Programación Estructurada"
    },

    // --- 9. Archivos (10 Preguntas) ---
    {
        pregunta: "¿Qué tipo de dato se usa para manejar archivos en C?",
        opciones: { A: "int", B: "FILE*", C: "char*", D: "struct File" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un puntero a una estructura FILE.",
        unidad: 1, orden: 111, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué función abre un archivo?",
        opciones: { A: "open()", B: "fopen()", C: "start()", D: "file()" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `fopen(\"nombre\", \"modo\")`.",
        unidad: 1, orden: 112, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué significa el modo de apertura \"r\"?",
        opciones: { A: "Lectura (Read).", B: "Escritura (Write).", C: "Añadir (Append).", D: "Rápido." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Abre para leer desde el inicio.",
        unidad: 1, orden: 113, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué significa el modo de apertura \"w\"?",
        opciones: { A: "Web.", B: "Escritura (Write). Crea el archivo o sobrescribe si existe.", C: "Esperar.", D: "Lectura." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. ¡Cuidado! Borra el contenido previo.",
        unidad: 1, orden: 114, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué significa el modo \"a\"?",
        opciones: { A: "Archivo.", B: "Añadir (Append). Escribe al final sin borrar lo anterior.", C: "Aleatorio.", D: "All." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Útil para logs.",
        unidad: 1, orden: 115, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Por qué es importante usar `fclose()`?",
        opciones: { A: "No es importante.", B: "Para liberar recursos del sistema y asegurar que los datos se guarden correctamente en el disco (vaciar el buffer).", C: "Para borrar el archivo.", D: "Para abrirlo de nuevo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si no cierras, puedes perder datos.",
        unidad: 1, orden: 116, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué devuelve `fopen` si falla al abrir el archivo?",
        opciones: { A: "0", B: "NULL", C: "-1", D: "Error" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Siempre hay que verificar si el puntero es NULL.",
        unidad: 1, orden: 117, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué función lee una línea completa de un archivo?",
        opciones: { A: "fgetc()", B: "fscanf()", C: "fgets()", D: "fread()" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `fgets` es segura y lee hasta un salto de línea.",
        unidad: 1, orden: 118, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué es `EOF`?",
        opciones: { A: "End Of File (Fin de archivo).", B: "Error Of File.", C: "Una función.", D: "Un tipo de archivo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Constante que indica que no hay más datos para leer.",
        unidad: 1, orden: 119, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    },
    {
        pregunta: "¿Qué diferencia hay entre archivos de texto y binarios?",
        opciones: { A: "Ninguna.", B: "Texto guarda caracteres legibles; binario guarda los bytes tal cual están en memoria.", C: "Texto es más rápido.", D: "Binario es solo para imágenes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se usa modo \"b\" para binarios.",
        unidad: 1, orden: 120, subtema: "9. Archivos", tituloUnidad: "Programación Estructurada"
    }
];