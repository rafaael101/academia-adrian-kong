// Contenido de: /database-scripts/data/semestre-3/lenguaje-c.js

// ID del curso
export const ID_LENGUAJE_C = "lenguaje-c";

// Array de preguntas
export const preguntasLenguajeC = [
    // --- UNIDAD 1: Conceptos generales del lenguaje C ---
    // 1.1. Historia del Lenguaje C
    {
        pregunta: "¿En qué década fue desarrollado principalmente el Lenguaje C?",
        opciones: { A: "1960s", B: "1970s", C: "1980s", D: "1990s" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Lenguaje C fue desarrollado por Dennis Ritchie en los Laboratorios Bell en la década de 1970, principalmente entre 1972 y 1973.",
        unidad: 1, orden: 1, subtema: "1.1. Historia del Lenguaje C", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué lenguaje de programación fue el predecesor directo de C?",
        opciones: { A: "FORTRAN", B: "COBOL", C: "B", D: "Pascal" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. C fue fuertemente influenciado por el lenguaje B, desarrollado por Ken Thompson. B, a su vez, estaba basado en BCPL.",
        unidad: 1, orden: 2, subtema: "1.1. Historia del Lenguaje C", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿En qué laboratorios se desarrolló el Lenguaje C?",
        opciones: { A: "IBM Research", B: "Microsoft Research", C: "Xerox PARC", D: "Laboratorios Bell (Bell Labs)" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. C fue desarrollado en los Bell Labs de AT&T, junto con el sistema operativo UNIX, con el que está íntimamente relacionado.",
        unidad: 1, orden: 3, subtema: "1.1. Historia del Lenguaje C", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué sistema operativo está intrínsecamente ligado a la historia y desarrollo de C?",
        opciones: { A: "Windows", B: "UNIX", C: "macOS", D: "Linux" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. C fue creado para ser el lenguaje de implementación del sistema operativo UNIX. Ambos crecieron juntos y se popularizaron mutuamente.",
        unidad: 1, orden: 4, subtema: "1.1. Historia del Lenguaje C", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿A qué se refiere comúnmente 'K&R C'?",
        opciones: { A: "Una versión de C para supercomputadoras.", B: "El estándar ANSI C de 1989.", C: "La versión del lenguaje descrita en el libro 'The C Programming Language' por Kernighan y Ritchie.", D: "Un dialecto de C usado solo en Europa." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. 'K&R C' se refiere a la influyente primera edición del libro de Brian Kernighan y Dennis Ritchie, que sirvió como el estándar de facto del lenguaje durante muchos años.",
        unidad: 1, orden: 5, subtema: "1.1. Historia del Lenguaje C", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    // 1.2. Variables, expresiones aritméticas y constantes simbólicas
    {
        pregunta: "¿Cuál es la sintaxis correcta para declarar una variable entera en C?",
        opciones: { A: "variable int x;", B: "x = int;", C: "int x;", D: "var x: int;" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. En C, la declaración de una variable requiere especificar el tipo de dato (`int`) seguido del nombre de la variable (`x`) y un punto y coma.",
        unidad: 1, orden: 6, subtema: "1.2. Variables, expresiones aritméticas y constantes simbólicas", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "Si `int a = 5; int b = 2;`, ¿cuál es el resultado de la expresión `a / b`?",
        opciones: { A: "2.5", B: "3", C: "2", D: "Error de compilación" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. En C, la división entre dos enteros (`int`) resulta en una división entera, truncando cualquier parte decimal. 5 dividido por 2 es 2, no 2.5.",
        unidad: 1, orden: 7, subtema: "1.2. Variables, expresiones aritméticas y constantes simbólicas", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cuál es el operador para obtener el residuo de una división (módulo)?",
        opciones: { A: "/", B: "%", C: "mod", D: "\\" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador de módulo en C es el signo de porcentaje (`%`). Por ejemplo, `5 % 2` daría como resultado 1.",
        unidad: 1, orden: 8, subtema: "1.2. Variables, expresiones aritméticas y constantes simbólicas", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cómo se define una 'constante simbólica' usando el preprocesador?",
        opciones: { A: "const int PI = 3.1416;", B: "#define PI 3.1416", C: "PI = 3.1416;", D: "symbol PI = 3.1416;" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `#define` es una directiva del preprocesador que sustituye texto. Define una constante simbólica (`PI`) que será reemplazada por `3.1416` antes de la compilación.",
        unidad: 1, orden: 9, subtema: "1.2. Variables, expresiones aritméticas y constantes simbólicas", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cuál es la diferencia principal entre `#define PI 3.14` y `const float PI = 3.14;`?",
        opciones: { A: "No hay diferencia, ambas son iguales.", B: "`#define` es una variable real y `const` es solo texto.", C: "`#define` es una sustitución de texto del preprocesador, mientras `const` es una variable real de solo lectura con tipo.", D: "`const` usa más memoria que `#define`." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `#define` (C) es manejado por el preprocesador (sustitución de texto), no tiene tipo y no existe en memoria. `const` (A) es una variable real con tipo, tiene un espacio en memoria y es manejada por el compilador.",
        unidad: 1, orden: 10, subtema: "1.2. Variables, expresiones aritméticas y constantes simbólicas", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    // 1.3. Proposiciones del lenguaje (condicionales y ciclos)
    {
        pregunta: "¿Qué palabra clave se usa para la estructura de decisión principal en C?",
        opciones: { A: "if", B: "select", C: "when", D: "check" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La proposición condicional principal en C se implementa con la palabra clave `if`, seguida de una condición entre paréntesis.",
        unidad: 1, orden: 11, subtema: "1.3. Proposiciones del lenguaje (condicionales y ciclos)", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cuál de las siguientes NO es una estructura de ciclo (bucle) en C?",
        opciones: { A: "for", B: "while", C: "foreach", D: "do-while" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. C estándar incluye los ciclos `for`, `while` y `do-while`. `foreach` no es una palabra clave de ciclo en C (aunque existe en otros lenguajes como C# o C++ moderno).",
        unidad: 1, orden: 12, subtema: "1.3. Proposiciones del lenguaje (condicionales y ciclos)", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué diferencia clave tiene un ciclo `do-while` comparado con un `while`?",
        opciones: { A: "El `do-while` no necesita llaves {}.", B: "El `do-while` se ejecuta al menos una vez, garantizado.", C: "El `while` es más rápido.", D: "El `do-while` no puede tener condiciones complejas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un ciclo `while` evalúa la condición *antes* de entrar al bloque. Un `do-while` ejecuta el bloque *primero* y evalúa la condición al final, garantizando al menos una ejecución.",
        unidad: 1, orden: 13, subtema: "1.3. Proposiciones del lenguaje (condicionales y ciclos)", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "En C, ¿qué valor numérico se considera 'falso' (false) en una condición?",
        opciones: { A: "1", B: "-1", C: "Cualquier número diferente de 0", D: "0" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. En C, el valor `0` (cero) se evalúa como falso. Cualquier otro valor (positivo o negativo) se evalúa como verdadero (true).",
        unidad: 1, orden: 14, subtema: "1.3. Proposiciones del lenguaje (condicionales y ciclos)", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué hace la proposición `if (x = 5)`?",
        opciones: { A: "Compara si x es igual a 5.", B: "Asigna el valor 5 a x y la condición siempre será verdadera (porque 5 no es 0).", C: "Provoca un error de compilación.", D: "Asigna el valor 5 a x y la condición siempre será falsa." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Este es un error común. `x = 5` es una asignación (no una comparación `==`). El valor de la asignación es 5, y como 5 no es 0, la condición `if` siempre se evalúa como verdadera.",
        unidad: 1, orden: 15, subtema: "1.3. Proposiciones del lenguaje (condicionales y ciclos)", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    // 1.4. Biblioteca estándar
    {
        pregunta: "¿Qué función de la biblioteca estándar se usa para imprimir texto en la consola?",
        opciones: { A: "print()", B: "printf()", C: "cout", D: "console.log()" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `printf()` (print formatted) es la función principal de la biblioteca estándar de C para enviar salida formateada a la consola.",
        unidad: 1, orden: 16, subtema: "1.4. Biblioteca estándar", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué archivo de cabecera (`.h`) debes incluir para usar `printf()` y `scanf()`?",
        opciones: { A: "<stdlib.h>", B: "<math.h>", C: "<string.h>", D: "<stdio.h>" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `stdio.h` significa 'Standard Input/Output' (Entrada/Salida Estándar) y contiene las declaraciones de funciones como `printf` y `scanf`.",
        unidad: 1, orden: 17, subtema: "1.4. Biblioteca estándar", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "Si quieres usar la función `sqrt()` (raíz cuadrada), ¿qué cabecera necesitas incluir?",
        opciones: { A: "<stdio.h>", B: "<math.h>", C: "<stdlib.h>", D: "<functions.h>" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La biblioteca `<math.h>` contiene las funciones matemáticas, incluyendo `sqrt()` (square root), `pow()` (potencia), `sin()`, etc.",
        unidad: 1, orden: 18, subtema: "1.4. Biblioteca estándar", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Para qué sirve principalmente la biblioteca `<stdlib.h>` (Standard Library)?",
        opciones: { A: "Manejo de cadenas de texto.", B: "Funciones matemáticas complejas.", C: "Manejo de memoria dinámica (malloc, free), conversión de tipos y generación de números aleatorios (rand).", D: "Operaciones de entrada y salida de archivos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `<stdlib.h>` es una biblioteca general que incluye gestión de memoria (como `malloc`), control de procesos, conversiones (como `atoi`) y números aleatorios.",
        unidad: 1, orden: 19, subtema: "1.4. Biblioteca estándar", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cuál es el propósito de la biblioteca `<string.h>`?",
        opciones: { A: "Definir el tipo de dato 'string' (como en C++).", B: "Proveer funciones para manipular arreglos de caracteres (cadenas), como `strcpy()`, `strlen()` y `strcmp()`.", C: "Permitir la entrada y salida de cadenas.", D: "Manejar la conversión de cadenas a números." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. C no tiene un tipo `string` nativo, usa arreglos de `char`. `<string.h>` (B) provee funciones esenciales para operar sobre estos arreglos, como copiar (`strcpy`), medir (`strlen`) o comparar (`strcmp`).",
        unidad: 1, orden: 20, subtema: "1.4. Biblioteca estándar", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    // 1.5. Arreglos
    {
        pregunta: "¿Cómo se declara un arreglo (array) de 10 números enteros en C?",
        opciones: { A: "int array[10];", B: "int array(10);", C: "array<int> [10];", D: "int[10] array;" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La sintaxis en C es `tipo nombre[tamaño];`. Por lo tanto, `int array[10];` declara un arreglo de 10 enteros.",
        unidad: 1, orden: 21, subtema: "1.5. Arreglos", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "Si tienes `int miArray[5];`, ¿cuál es el índice del primer elemento?",
        opciones: { A: "1", B: "5", C: "0", D: "No tiene índice" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los arreglos en C están basados en índice cero. El primer elemento siempre se encuentra en el índice `0`.",
        unidad: 1, orden: 22, subtema: "1.5. Arreglos", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "Si tienes `int miArray[5];`, ¿cuál es el índice del último elemento válido?",
        opciones: { A: "5", B: "6", C: "4", D: "Depende de la memoria" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Dado que los arreglos empiezan en 0, un arreglo de 5 elementos tiene los índices 0, 1, 2, 3 y 4. El último índice válido es `4` (Tamaño - 1).",
        unidad: 1, orden: 23, subtema: "1.5. Arreglos", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué es una cadena de texto (string) en C?",
        opciones: { A: "Un tipo de dato nativo llamado `string`.", B: "Un arreglo de caracteres (`char`) que termina con el carácter nulo `\\0`.", C: "Un objeto especial de la biblioteca estándar.", D: "Un arreglo de `int` donde cada número es un código ASCII." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. C no tiene un tipo de dato `string`. Maneja las cadenas como un arreglo de `char`, donde el final de la cadena se marca con un carácter especial llamado 'nulo' (`\\0`).",
        unidad: 1, orden: 24, subtema: "1.5. Arreglos", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué sucede si intentas acceder a `miArray[10]` en un arreglo definido como `int miArray[10];`?",
        opciones: { A: "El programa se detiene y muestra 'Índice fuera de rango'.", B: "El compilador detecta el error y no compila.", C: "Se accede a un área de memoria que no pertenece al arreglo (comportamiento indefinido), pudiendo leer 'basura' o corromper otros datos.", D: "Devuelve automáticamente el valor 0." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. C no verifica los límites de los arreglos. Acceder a un índice fuera de rango (C) es un error de lógica que lleva a un 'comportamiento indefinido', siendo una fuente común de bugs y fallos de seguridad.",
        unidad: 1, orden: 25, subtema: "1.5. Arreglos", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    // 1.6. Funciones, argumentos y llamadas por valor
    {
        pregunta: "¿Cuál es el nombre de la función que sirve como punto de entrada obligatorio para todo programa en C?",
        opciones: { A: "start()", B: "program()", C: "main()", D: "run()" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La ejecución de un programa en C siempre comienza en la función `main()`. Es el punto de entrada requerido.",
        unidad: 1, orden: 26, subtema: "1.6. Funciones, argumentos y llamadas por valor", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "Si una función se declara como `void miFuncion(int x)`, ¿qué significa `void`?",
        opciones: { A: "Que la función no recibe argumentos.", B: "Que la función es universal y puede usarse en cualquier parte.", C: "Que la función no devuelve ningún valor.", D: "Que la función solo acepta enteros." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `void` usado como tipo de retorno de una función significa que la función realiza una tarea pero no devuelve ningún valor al lugar donde fue llamada.",
        unidad: 1, orden: 27, subtema: "1.6. Funciones, argumentos y llamadas por valor", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué significa que C utiliza 'llamada por valor' (call by value) para pasar argumentos a funciones?",
        opciones: { A: "La función recibe una copia del valor del argumento, no la variable original.", B: "La función recibe una referencia (puntero) a la variable original.", C: "Solo se pueden pasar valores numéricos, no arreglos.", D: "La función puede cambiar el valor de la variable original directamente." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. 'Llamada por valor' (A) significa que la función trabaja con una copia local. Cualquier modificación al argumento dentro de la función no afecta a la variable original fuera de ella.",
        unidad: 1, orden: 28, subtema: "1.6. Funciones, argumentos y llamadas por valor", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué es un 'prototipo de función'?",
        opciones: { A: "El nombre de la función.", B: "Una función que aún no está terminada.", C: "El código completo de la función.", D: "La declaración de la función (tipo de retorno, nombre y tipos de argumentos) antes de `main()`, para que el compilador la conozca." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. Un prototipo (D) es la firma de la función (ej. `int suma(int a, int b);`). Permite al compilador saber cómo llamar a la función, aunque la definición completa esté más abajo.",
        unidad: 1, orden: 29, subtema: "1.6. Funciones, argumentos y llamadas por valor", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cómo se puede simular una 'llamada por referencia' en C para modificar una variable original dentro de una función?",
        opciones: { A: "Usando la palabra clave 'ref'.", B: "No es posible en C.", C: "Pasando un puntero (la dirección de memoria) de la variable como argumento.", D: "Devolviendo el nuevo valor y reasignándolo afuera." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Aunque C es 'llamada por valor', se puede simular 'llamada por referencia' (C) pasando la dirección de memoria de la variable (un puntero) y usando el operador de desreferenciación (`*`) dentro de la función.",
        unidad: 1, orden: 30, subtema: "1.6. Funciones, argumentos y llamadas por valor", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    // 1.7. Descripción del proceso de compilación
    {
        pregunta: "¿Cuál es el rol principal del 'preprocesador' en C?",
        opciones: { A: "Convertir el código C a código ensamblador.", B: "Revisar errores de sintaxis en el código.", C: "Procesar directivas como `#include` y `#define` antes de la compilación.", D: "Unir el código objeto con las bibliotecas." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El preprocesador es la primera fase; escanea el código y maneja las directivas (las líneas que empiezan con `#`), como 'pegar' el contenido de los archivos de cabecera (`#include`).",
        unidad: 1, orden: 31, subtema: "1.7. Descripción del proceso de compilación", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué hace el 'compilador' (en sentido estricto) durante el proceso?",
        opciones: { A: "Crear el archivo ejecutable final.", B: "Solo procesar las directivas `#include`.", C: "Traducir el código C (ya preprocesado) a código ensamblador.", D: "Unir varios archivos objeto." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La fase de compilación propiamente dicha (C) toma el código C puro y lo traduce a un lenguaje de más bajo nivel, el código ensamblador, específico de la arquitectura.",
        unidad: 1, orden: 32, subtema: "1.7. Descripción del proceso de compilación", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Qué es un 'archivo objeto' (usualmente `.o` o `.obj`)?",
        opciones: { A: "El código fuente original.", B: "Un archivo de texto con las instrucciones del preprocesador.", C: "El programa ejecutable final.", D: "El código máquina (binario) de un solo archivo fuente, aún sin enlazar con bibliotecas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. El ensamblador convierte el código ensamblador en código máquina (binario), pero este archivo objeto (D) aún no sabe dónde están las funciones de otros archivos o bibliotecas.",
        unidad: 1, orden: 33, subtema: "1.7. Descripción del proceso de compilación", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cuál es la función del 'linker' (enlazador)?",
        opciones: { A: "Editar el código fuente para corregir errores.", B: "Revisar la ortografía en los comentarios.", C: "Unir todos los archivos objeto y las bibliotecas necesarias para crear el archivo ejecutable final.", D: "Interpretar el código C línea por línea." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El linker (C) es la última etapa. Toma todos los pedazos (archivos .o) y las bibliotecas (como `stdio`) y los 'enlaza', resolviendo las referencias, para crear un único archivo ejecutable.",
        unidad: 1, orden: 34, subtema: "1.7. Descripción del proceso de compilación", tituloUnidad: "Conceptos generales del lenguaje C"
    },
    {
        pregunta: "¿Cuáles son las cuatro etapas principales del proceso de compilación de C en orden?",
        opciones: { A: "Linker, Compilador, Ensamblador, Preprocesador.", B: "Preprocesador, Compilador, Ensamblador, Linker.", C: "Compilador, Preprocesador, Linker, Ensamblador.", D: "Preprocesador, Ensamblador, Compilador, Linker." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El orden estándar es: 1. Preprocesador (maneja `#`), 2. Compilador (C a ensamblador), 3. Ensamblador (ensamblador a código objeto), 4. Linker (objetos a ejecutable).",
        unidad: 1, orden: 35, subtema: "1.7. Descripción del proceso de compilación", tituloUnidad: "Conceptos generales del lenguaje C"
    },

    // --- UNIDAD 2: Tipos, operadores y expresiones ---
    // 2.1. Nombres de variables
    {
        pregunta: "¿Cuál de los siguientes es un nombre de variable VÁLIDO en C?",
        opciones: { A: "1erNombre", B: "mi-variable", C: "mi_variable", D: "$variable" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los nombres de variables en C pueden contener letras, números y guiones bajos (`_`), pero no pueden empezar con un número ni contener guiones (`-`) o símbolos (`$`).",
        unidad: 2, orden: 36, subtema: "2.1. Nombres de variables", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿El lenguaje C es 'case-sensitive' (sensible a mayúsculas y minúsculas)?",
        opciones: { A: "Sí, `miVar` y `mivar` son variables diferentes.", B: "No, `miVar` y `mivar` son la misma variable.", C: "Solo es sensible en los nombres de funciones.", D: "Solo es sensible en las constantes `#define`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. C es 'case-sensitive'. Distingue entre mayúsculas y minúsculas, por lo que `miVar` y `mivar` se tratarían como dos variables completamente distintas.",
        unidad: 2, orden: 37, subtema: "2.1. Nombres de variables", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un nombre de variable válido en C?",
        opciones: { A: "_total", B: "Total1", C: "total_Suma", D: "while" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. `while` es una palabra clave reservada del lenguaje C (usada para ciclos) y no puede ser utilizada como nombre de variable.",
        unidad: 2, orden: 38, subtema: "2.1. Nombres de variables", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "Según las reglas de C, ¿un nombre de variable puede empezar con un guión bajo (`_`)?",
        opciones: { A: "Sí, es permitido y común.", B: "No, es un carácter inválido.", C: "Solo si es el único carácter.", D: "Sí, pero se considera mala práctica porque las bibliotecas internas a menudo los usan." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Aunque técnicamente es *válido* (`A` es parcialmente cierto), la mejor respuesta es (`D`). Es legal, pero se desaconseja fuertemente en código de usuario, ya que los identificadores que comienzan con `_` están reservados para implementaciones internas.",
        unidad: 2, orden: 39, subtema: "2.1. Nombres de variables", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Por qué `mi variable` (con un espacio) es un nombre inválido?",
        opciones: { A: "Porque es muy largo.", B: "Porque el compilador lo interpreta como dos identificadores separados.", C: "Porque las variables deben estar en inglés.", D: "Porque le falta un guión bajo al final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los nombres de variables no pueden contener espacios. El compilador vería `mi` y `variable` como dos elementos distintos, causando un error de sintaxis.",
        unidad: 2, orden: 40, subtema: "2.1. Nombres de variables", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.2. Tipos y tamaños de datos
    {
        pregunta: "¿Qué tipo de dato se usa para almacenar un solo carácter, como 'A'?",
        opciones: { A: "int", B: "string", C: "char", D: "bool" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El tipo de dato `char` (character) se utiliza en C para almacenar un solo carácter o un byte de datos.",
        unidad: 2, orden: 41, subtema: "2.2. Tipos y tamaños de datos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál es la principal diferencia entre `float` y `double`?",
        opciones: { A: "`float` almacena enteros, `double` decimales.", B: "`double` tiene mayor precisión y rango (usualmente 64 bits) que `float` (usualmente 32 bits).", C: "`float` no puede tener números negativos.", D: "No hay diferencia, son sinónimos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ambos almacenan números de punto flotante (decimales), pero `double` (doble precisión) usa más bits, lo que le da un rango y una precisión decimal mucho mayores.",
        unidad: 2, orden: 42, subtema: "2.2. Tipos y tamaños de datos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué hace el operador `sizeof()`?",
        opciones: { A: "Calcula el valor máximo de un tipo de dato.", B: "Devuelve el tamaño en bytes de un tipo de dato o variable.", C: "Establece el tamaño de un arreglo.", D: "Comprueba si una variable tiene un valor asignado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `sizeof()` es un operador de tiempo de compilación que devuelve el número de bytes que ocupa un tipo de dato (ej. `sizeof(int)`) o una variable en memoria.",
        unidad: 2, orden: 43, subtema: "2.2. Tipos y tamaños de datos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué significa el calificador `unsigned` (ej. `unsigned int`)?",
        opciones: { A: "Que la variable no ha sido firmada digitalmente.", B: "Que la variable no puede ser modificada (es constante).", C: "Que el tipo de dato no tiene signo y solo puede almacenar valores positivos (y cero).", D: "Que es un tipo de dato universal." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un `int` normal (signed) usa un bit para el signo. Un `unsigned int` usa ese bit para datos, permitiéndole almacenar solo números positivos pero duplicando su rango máximo positivo.",
        unidad: 2, orden: 44, subtema: "2.2. Tipos y tamaños de datos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "El tamaño de un `int` (`sizeof(int)`) en C es...",
        opciones: { A: "Siempre 4 bytes.", B: "Siempre 2 bytes.", C: "Dependiente de la arquitectura y el compilador (ej. puede ser 2, 4 u 8 bytes).", D: "Siempre 8 bytes." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. El estándar de C no fija el tamaño de `int`, solo garantiza un rango mínimo. Su tamaño real depende de la arquitectura del sistema (ej. 16, 32 o 64 bits).",
        unidad: 2, orden: 45, subtema: "2.2. Tipos y tamaños de datos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.3. Constantes
    {
        pregunta: "¿Cómo se define una constante literal de tipo `float`?",
        opciones: { A: "3.14", B: "3.14f", C: "3.14d", D: "(float)3" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Por defecto, un literal decimal como `3.14` es tratado como `double`. El sufijo `f` o `F` (ej. `3.14f`) le indica al compilador que lo trate como `float`.",
        unidad: 2, orden: 46, subtema: "2.3. Constantes", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué palabra clave se usa para declarar una variable cuyo valor no puede ser modificado?",
        opciones: { A: "static", B: "const", C: "define", D: "readonly" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El calificador `const` se aplica a una declaración de variable para indicar que su valor es de solo lectura y no puede ser modificado después de la inicialización.",
        unidad: 2, orden: 47, subtema: "2.3. Constantes", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál es la sintaxis correcta para una constante de carácter que representa la tecla 'Enter' (nueva línea)?",
        opciones: { A: "'enter'", B: "\"\\n\"", C: "'\\n'", D: "/n" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las constantes de carácter se encierran en comillas simples (`' '`) y `\\n` es la secuencia de escape para una nueva línea.",
        unidad: 2, orden: 48, subtema: "2.3. Constantes", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué tipo de constante es `0xFF`?",
        opciones: { A: "Una constante de cadena.", B: "Una constante decimal.", C: "Una constante hexadecimal (entera).", D: "Una constante de punto flotante." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El prefijo `0x` o `0X` se usa en C para definir constantes numéricas enteras en formato hexadecimal (base 16). `0xFF` es 255 en decimal.",
        unidad: 2, orden: 49, subtema: "2.3. Constantes", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué sucede si intentas modificar una variable declarada como `const int x = 10;`?",
        opciones: { A: "El programa genera una advertencia (warning) pero compila.", B: "El programa genera un error de compilación.", C: "El programa compila pero falla en tiempo de ejecución.", D: "Funciona si se hace a través de un puntero." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El compilador detectará el intento de modificar una variable `const` y generará un error, impidiendo que el programa se compile. (Intentar modificarla con un puntero es posible pero causa 'comportamiento indefinido').",
        unidad: 2, orden: 50, subtema: "2.3. Constantes", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.4. Declaraciones
    {
        pregunta: "¿Qué es una 'declaración' en C?",
        opciones: { A: "Es lo mismo que una función.", B: "Una instrucción que imprime algo en pantalla.", C: "Una instrucción que introduce un nombre (variable, función) y su tipo al compilador.", D: "Un comentario que explica el código." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una declaración (ej. `int x;`) le dice al compilador el tipo y el nombre de un identificador, permitiéndole reservar memoria.",
        unidad: 2, orden: 51, subtema: "2.4. Declaraciones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'declaración' e 'inicialización'?",
        opciones: { A: "Declaración reserva memoria, inicialización asigna un valor inicial.", B: "Son exactamente lo mismo.", C: "Declaración es para variables, inicialización para funciones.", D: "Inicialización reserva memoria, declaración asigna un valor." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `int x;` es una declaración. `int x = 10;` es una declaración *y* una inicialización. La inicialización le da un valor en el momento en que se declara.",
        unidad: 2, orden: 52, subtema: "2.4. Declaraciones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué valor tiene una variable local (dentro de una función) si se declara pero no se inicializa?",
        opciones: { A: "Siempre tiene el valor 0.", B: "Tiene un valor 'nulo' (null).", C: "Tiene un valor indefinido ('basura' de memoria).", D: "El compilador da un error." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. A diferencia de otros lenguajes, C no inicializa automáticamente las variables locales. Contendrán cualquier dato 'basura' que estuviera en esa posición de memoria.",
        unidad: 2, orden: 53, subtema: "2.4. Declaraciones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Se pueden declarar múltiples variables en una sola línea?",
        opciones: { A: "No, C requiere una variable por línea.", B: "Sí, separándolas por punto y coma (ej. `int a; int b;`).", C: "Sí, separándolas por comas (ej. `int a, b, c;`).", D: "Solo si son del mismo tipo y usan paréntesis (ej. `int(a, b, c);`)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es válido declarar múltiples variables del mismo tipo en una sola instrucción, separando los nombres con comas.",
        unidad: 2, orden: 54, subtema: "2.4. Declaraciones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "En la declaración `int *p;`, ¿qué se está declarando?",
        opciones: { A: "Una variable entera llamada `*p`.", B: "Una variable de tipo `int*` (puntero a entero) llamada `p`.", C: "Una variable entera `p` con el valor inicial `*`.", D: "Esto es un error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El asterisco (`*`) indica que la variable `p` no almacena un entero, sino la dirección de memoria de un entero. Se declara un puntero.",
        unidad: 2, orden: 55, subtema: "2.4. Declaraciones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.5. Operadores aritméticos, de relación y lógicos
    {
        pregunta: "Si `int a = 7, b = 2;` ¿cuál es el resultado de `(float)a / b`?",
        opciones: { A: "3", B: "3.5", C: "3.0", D: "Error de sintaxis" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `(float)a` es un 'cast' que convierte `a` a `float` temporalmente. La división de `float` / `int` se promueve a `float`, resultando en `3.5`.",
        unidad: 2, orden: 56, subtema: "2.5. Operadores aritméticos, de relación y lógicos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál es el operador lógico para 'Y' (AND)?",
        opciones: { A: "&", B: "AND", C: "&&", D: "||" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador `&&` (AND lógico) se usa en condiciones y devuelve verdadero (1) solo si ambas expresiones son verdaderas.",
        unidad: 2, orden: 57, subtema: "2.5. Operadores aritméticos, de relación y lógicos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál es el operador lógico para 'O' (OR)?",
        opciones: { A: "|", B: "OR", C: "&&", D: "||" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador `||` (OR lógico) se usa en condiciones y devuelve verdadero (1) si al menos una de las expresiones es verdadera.",
        unidad: 2, orden: 58, subtema: "2.5. Operadores aritméticos, de relación y lógicos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué operador se usa para verificar si dos valores son 'diferentes de'?",
        opciones: { A: "<>", B: "!==", C: "!=", D: "NOT EQUAL" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador de relación `!=` (signo de exclamación seguido de un igual) se usa para comparar si dos valores no son iguales.",
        unidad: 2, orden: 59, subtema: "2.5. Operadores aritméticos, de relación y lógicos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál es el resultado de la expresión `!(5 > 3)`?",
        opciones: { A: "1 (verdadero)", B: "0 (falso)", C: "5", D: "3" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `5 > 3` es verdadero (1). El operador `!` (NOT lógico) invierte el resultado, convirtiendo verdadero (1) en falso (0).",
        unidad: 2, orden: 60, subtema: "2.5. Operadores aritméticos, de relación y lógicos", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.6. Operadores de incremento y decremento
    {
        pregunta: "¿Qué hace la expresión `x++;`?",
        opciones: { A: "Suma 2 a `x`.", B: "Es un error de sintaxis.", C: "Suma 1 a `x` (equivalente a `x = x + 1`).", D: "Multiplica `x` por sí mismo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `++` es el operador de post-incremento. Suma uno al valor de la variable `x`.",
        unidad: 2, orden: 61, subtema: "2.6. Operadores de incremento y decremento", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué hace la expresión `y--;`?",
        opciones: { A: "Resta 1 a `y` (equivalente a `y = y - 1`).", B: "Divide `y` entre 1.", C: "Pone `y` en negativo.", D: "Resta 2 a `y`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `--` es el operador de post-decremento. Resta uno al valor de la variable `y`.",
        unidad: 2, orden: 62, subtema: "2.6. Operadores de incremento y decremento", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "Si `int x = 5; int y = ++x;`, ¿qué valores tienen `x` e `y` al final?",
        opciones: { A: "x=5, y=5", B: "x=6, y=5", C: "x=5, y=6", D: "x=6, y=6" },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. `++x` (pre-incremento) primero incrementa `x` a 6, y *luego* asigna ese nuevo valor (6) a `y`.",
        unidad: 2, orden: 63, subtema: "2.6. Operadores de incremento y decremento", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "Si `int x = 5; int y = x++;`, ¿qué valores tienen `x` e `y` al final?",
        opciones: { A: "x=5, y=5", B: "x=6, y=5", C: "x=5, y=6", D: "x=6, y=6" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `x++` (post-incremento) primero asigna el valor *original* de `x` (5) a `y`, y *después* incrementa `x` a 6.",
        unidad: 2, orden: 64, subtema: "2.6. Operadores de incremento y decremento", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál es una ventaja de usar `++x` o `x++` sobre `x = x + 1`?",
        opciones: { A: "Son más rápidos en ejecución.", B: "Permiten sumar números decimales.", C: "Son más concisos y expresivos en el código.", D: "No hay ninguna ventaja, son obsoletos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Aunque los compiladores modernos optimizan `x = x + 1` igual de bien (`A` ya no es cierto), su principal ventaja es la brevedad y claridad en ciclos y expresiones.",
        unidad: 2, orden: 65, subtema: "2.6. Operadores de incremento y decremento", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.7. Operadores para manejo de bits
    {
        pregunta: "¿Qué operador se usa para el 'Y' a nivel de bits (Bitwise AND)?",
        opciones: { A: "&&", B: "AND", C: "bit_and", D: "&" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `&` (un solo ampersand) es el operador AND a nivel de bits. Compara cada bit de dos números. `&&` es el AND lógico.",
        unidad: 2, orden: 66, subtema: "2.7. Operadores para manejo de bits", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué operador se usa para el 'O' a nivel de bits (Bitwise OR)?",
        opciones: { A: "||", B: "|", C: "OR", D: "bit_or" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `|` (una sola barra vertical) es el operador OR a nivel de bits. `||` es el OR lógico.",
        unidad: 2, orden: 67, subtema: "2.7. Operadores para manejo de bits", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué hace el operador de desplazamiento a la izquierda `<<` (ej. `5 << 1`)?",
        opciones: { A: "Divide el número entre 2.", B: "Multiplica el número por 2 (por cada bit desplazado).", C: "Resta 1 al número.", D: "Invierte todos los bits del número." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `5 << 1` desplaza los bits de 5 (`101`) una posición a la izquierda, resultando en `1010` (que es 10). Es una forma rápida de multiplicar por potencias de 2.",
        unidad: 2, orden: 68, subtema: "2.7. Operadores para manejo de bits", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué hace el operador de desplazamiento a la derecha `>>` (ej. `4 >> 1`)?",
        opciones: { A: "Multiplica el número por 2.", B: "Suma 1 al número.", C: "Divide el número entre 2 (por cada bit desplazado).", D: "Obtiene el residuo de la división." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `4 >> 1` desplaza los bits de 4 (`100`) una posición a la derecha, resultando en `10` (que es 2). Es una forma rápida de hacer división entera por potencias de 2.",
        unidad: 2, orden: 69, subtema: "2.7. Operadores para manejo de bits", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué hace el operador `~` (complemento a uno)?",
        opciones: { A: "Convierte el número a negativo.", B: "Invierte todos los bits del número (0s se vuelven 1s y 1s se vuelven 0s).", C: "Es un operador lógico NOT.", D: "Calcula la raíz cuadrada." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El operador `~` (tilde) es el NOT a nivel de bits. Invierte cada bit del operando. No es lo mismo que la negación lógica (`!`).",
        unidad: 2, orden: 70, subtema: "2.7. Operadores para manejo de bits", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.8. Operadores de asignación y expresiones
    {
        pregunta: "¿Qué significa la expresión `x += 5;`?",
        opciones: { A: "Compara si `x` es igual a 5.", B: "Asigna 5 a `x`.", C: "Es un error de sintaxis.", D: "Suma 5 a `x` (equivalente a `x = x + 5`)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `+=` es un operador de asignación compuesta. Combina la suma y la asignación, siendo un atajo para `x = x + 5`.",
        unidad: 2, orden: 71, subtema: "2.8. Operadores de asignación y expresiones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué significa la expresión `x *= 2;`?",
        opciones: { A: "Multiplica `x` por 2 (equivalente a `x = x * 2`).", B: "Suma 2 a `x`.", C: "Eleva `x` a la potencia de 2.", D: "Compara si `x` es el doble de 2." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `*=` es el operador de asignación compuesta para la multiplicación. Es un atajo para `x = x * 2`.",
        unidad: 2, orden: 72, subtema: "2.8. Operadores de asignación y expresiones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué es una 'expresión' en C?",
        opciones: { A: "Solo una operación matemática.", B: "Una combinación de variables, constantes y operadores que evalúa a un solo valor.", C: "Un bloque de código entre llaves `{}`.", D: "El nombre de una función." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una expresión es cualquier parte del código que produce un valor, como `5`, `x`, `x + 1`, o `y == 3`.",
        unidad: 2, orden: 73, subtema: "2.8. Operadores de asignación y expresiones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Es la asignación (`x = 10`) una expresión en C?",
        opciones: { A: "No, es una proposición (statement), no una expresión.", B: "Sí, y el valor de la expresión es el valor asignado (en este caso, 10).", C: "No, porque no devuelve un valor.", D: "Sí, y el valor de la expresión es 1 (verdadero)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. En C, la asignación es una expresión. `x = 10` asigna 10 a `x` y la expresión completa también evalúa a `10`, lo que permite cosas como `a = (b = 10);`.",
        unidad: 2, orden: 74, subtema: "2.8. Operadores de asignación y expresiones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cuál de los siguientes es un operador de asignación compuesta?",
        opciones: { A: "=>", B: "==", C: "/=", D: ".=" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `/=` es el operador de asignación compuesta para la división (ej. `x /= 2;` es `x = x / 2;`).",
        unidad: 2, orden: 75, subtema: "2.8. Operadores de asignación y expresiones", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.9. Expresiones condicionales
    {
        pregunta: "¿Cómo se llama al operador `? :`?",
        opciones: { A: "Operador de decisión.", B: "Operador ternario (o condicional).", C: "Operador de asignación.", D: "Operador de comparación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se llama operador ternario porque es el único operador en C que toma tres operandos: `condicion ? valor_si_verdadero : valor_si_falso`.",
        unidad: 2, orden: 76, subtema: "2.9. Expresiones condicionales", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "Si `int x = 10, y = 20; int max = (x > y) ? x : y;`, ¿qué valor tendrá `max`?",
        opciones: { A: "10", B: "20", C: "0 (falso)", D: "1 (verdadero)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La condición `(x > y)` (10 > 20) es falsa. Por lo tanto, el operador ternario devuelve el valor después de los dos puntos (`:`), que es `y` (20).",
        unidad: 2, orden: 77, subtema: "2.9. Expresiones condicionales", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿A qué estructura `if-else` es equivalente `r = (a < b) ? a : b;`?",
        opciones: { A: "if (a < b) { a = r; } else { b = r; }", B: "if (a < b) { r = a; } else { r = b; }", C: "if (a < b) { r = b; } else { r = a; }", D: "if (r == a) { a = b; } else { b = a; }" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El operador ternario es un atajo para una proposición `if-else` simple que asigna un valor basado en una condición.",
        unidad: 2, orden: 78, subtema: "2.9. Expresiones condicionales", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "Si `int x = 5;` ¿cuál es el resultado de `printf(\"%s\", (x % 2 == 0) ? \"Par\" : \"Impar\");`?",
        opciones: { A: "Imprime 'Par'", B: "Imprime 'Impar'", C: "Imprime '0'", D: "Da un error" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `x % 2` (5 % 2) es 1. La condición `(1 == 0)` es falsa. Por lo tanto, el operador ternario devuelve la cadena 'Impar', que es la que se imprime.",
        unidad: 2, orden: 79, subtema: "2.9. Expresiones condicionales", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Se puede anidar el operador ternario?",
        opciones: { A: "No, está prohibido.", B: "Sí, pero no es recomendable porque se vuelve difícil de leer.", C: "Solo si se usan paréntesis.", D: "Solo si las condiciones son numéricas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es sintácticamente legal anidar operadores ternarios (ej. `a ? b : (c ? d : e)`), pero se considera mala práctica ya que la legibilidad del código disminuye drásticamente.",
        unidad: 2, orden: 80, subtema: "2.9. Expresiones condicionales", tituloUnidad: "Tipos, operadores y expresiones"
    },
    // 2.10. Precedencia y orden de evaluación
    {
        pregunta: "¿Qué es la 'precedencia' de operadores?",
        opciones: { A: "El orden en que C ejecuta las funciones.", B: "Las reglas que determinan qué operador se evalúa primero en una expresión (ej. `*` antes que `+`).", C: "La forma en que se declaran las variables.", D: "El tamaño que ocupa un operador en memoria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La precedencia (o jerarquía) define el orden. Por ejemplo, en `2 + 3 * 4`, la multiplicación (`*`) tiene mayor precedencia que la suma (`+`).",
        unidad: 2, orden: 81, subtema: "2.10. Precedencia y orden de evaluación", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "En la expresión `a = b + c * d;`, ¿qué operación se realiza primero?",
        opciones: { A: "La asignación (`=`)", B: "La suma (`+`)", C: "La multiplicación (`*`)", D: "Se evalúa de izquierda a derecha." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los operadores aritméticos (`*`, `/`) tienen mayor precedencia que (`+`, `-`), y todos ellos tienen mayor precedencia que la asignación (`=`).",
        unidad: 2, orden: 82, subtema: "2.10. Precedencia y orden de evaluación", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Qué es la 'asociatividad' de operadores?",
        opciones: { A: "Define el orden de evaluación para operadores con la *misma* precedencia (ej. izq-a-der).", B: "Es lo mismo que la precedencia.", C: "Define qué tipos de datos puede usar un operador.", D: "Define si un operador es aritmético o lógico." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Cuando hay operadores de igual precedencia (ej. `a - b + c`), la asociatividad (generalmente de izquierda a derecha) decide cómo se agrupan: `(a - b) + c`.",
        unidad: 2, orden: 83, subtema: "2.10. Precedencia y orden de evaluación", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cómo es la asociatividad del operador de asignación (`=`)?",
        opciones: { A: "De izquierda a derecha.", B: "No tiene asociatividad.", C: "De derecha a izquierda.", D: "Depende del compilador." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La asignación es de derecha a izquierda. Por eso `a = b = 5;` se evalúa como `a = (b = 5);`, asignando 5 a `b` y luego el resultado (5) a `a`.",
        unidad: 2, orden: 84, subtema: "2.10. Precedencia y orden de evaluación", tituloUnidad: "Tipos, operadores y expresiones"
    },
    {
        pregunta: "¿Cómo se puede forzar un orden de evaluación diferente al de la precedencia?",
        opciones: { A: "Usando paréntesis `()`.", B: "Usando llaves `{}`.", C: "Escribiendo la operación en mayúsculas.", D: "No se puede, la precedencia es fija." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los paréntesis `()` tienen la precedencia más alta y se usan para forzar la evaluación de una sub-expresión. Ej. `(2 + 3) * 4` evalúa a 20.",
        unidad: 2, orden: 85, subtema: "2.10. Precedencia y orden de evaluación", tituloUnidad: "Tipos, operadores y expresiones"
    },

    // --- UNIDAD 3: Control de flujo ---
    // 3.1. Proposiciones y bloques
    {
        pregunta: "¿Qué es una 'proposición' (statement) en C?",
        opciones: { A: "Una expresión matemática.", B: "Un comentario que explica el código.", C: "Una instrucción de programa completa que termina con punto y coma (;).", D: "El nombre de una variable." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una proposición es la unidad de ejecución más pequeña del programa, como una asignación (`x = 5;`) o una llamada a función (`printf(\"hola\");`).",
        unidad: 3, orden: 86, subtema: "3.1. Proposiciones y bloques", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Para qué se utiliza un 'bloque' de código en C?",
        opciones: { A: "Para definir constantes simbólicas.", B: "Para agrupar múltiples proposiciones y que se traten como una sola unidad.", C: "Solo para separar funciones.", D: "Para escribir comentarios de varias líneas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un bloque permite agrupar varias instrucciones donde sintácticamente solo se espera una, como en un `if` o un `for`.",
        unidad: 3, orden: 87, subtema: "3.1. Proposiciones y bloques", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Con qué símbolos se delimita un 'bloque' de código?",
        opciones: { A: "Paréntesis ( )", B: "Corchetes [ ]", C: "Comillas \" \"", D: "Llaves { }" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Las llaves (`{` y `}`) se usan para definir el inicio y el fin de un bloque de código, también conocido como 'proposición compuesta'.",
        unidad: 3, orden: 88, subtema: "3.1. Proposiciones y bloques", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Se requiere un punto y coma (;) después de la llave de cierre `}` de un bloque?",
        opciones: { A: "Sí, siempre.", B: "No, el bloque (proposición compuesta) no lo requiere.", C: "Solo si está dentro de un `if`.", D: "Solo si es un bloque de función." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El bloque `{ ... }` reemplaza sintácticamente a una sola proposición, la cual sí terminaría en `;`. El bloque en sí no necesita un `;` al final.",
        unidad: 3, orden: 89, subtema: "3.1. Proposiciones y bloques", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "Una variable declarada dentro de un bloque (ej. `if { int x = 5; }`), ¿es visible fuera de ese bloque?",
        opciones: { A: "Sí, si se declara al inicio del bloque.", B: "Solo si es de tipo `int`.", C: "No, su 'alcance' (scope) se limita solo al bloque donde fue declarada.", D: "Sí, pero solo en la función que contiene el bloque." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. C tiene alcance de bloque. Cualquier variable declarada dentro de `{}` (incluyendo sus `{}`) solo existe y es accesible dentro de ese bloque.",
        unidad: 3, orden: 90, subtema: "3.1. Proposiciones y bloques", tituloUnidad: "Control de flujo"
    },
    // 3.2. If-else y else-if
    {
        pregunta: "¿Qué sucede si se omite la parte `else` de una proposición `if-else`?",
        opciones: { A: "El programa no compila.", B: "Se trata como un `if` simple; no se ejecuta ninguna acción si la condición es falsa.", C: "El programa se detiene en tiempo de ejecución.", D: "Automáticamente se evalúa la siguiente línea." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La cláusula `else` es opcional. Si se omite, el `if` simplemente ejecuta su bloque si la condición es verdadera y no hace nada si es falsa.",
        unidad: 3, orden: 91, subtema: "3.2. If-else y else-if", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Para qué se utiliza la construcción `else if`?",
        opciones: { A: "Es un error de sintaxis.", B: "Para ejecutar un bloque si la condición `if` principal es falsa.", C: "Para anidar un `if` dentro de un `else`, permitiendo una cadena de múltiples condiciones excluyentes.", D: "Para combinar dos condiciones con un AND." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `else if` es un atajo sintáctico para `else { if (...) }`. Se usa para probar una nueva condición solo si la anterior fue falsa.",
        unidad: 3, orden: 92, subtema: "3.2. If-else y else-if", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "En una cadena `if-else if-else`, ¿cuántos bloques de código pueden ejecutarse como máximo?",
        opciones: { A: "Todos los que sean verdaderos.", B: "Solo uno (el primero que sea verdadero).", C: "Solo dos (el `if` y el `else`).", D: "Tantos como condiciones haya." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La estructura `if-else if-else` es mutuamente excluyente. En cuanto una condición es verdadera, su bloque se ejecuta y el resto de la cadena se ignora.",
        unidad: 3, orden: 93, subtema: "3.2. If-else y else-if", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Qué es el problema del 'dangling else' (else colgante)?",
        opciones: { A: "Un `else` que no tiene un `if` correspondiente.", B: "Un `if` anidado donde el compilador asocia un `else` con el `if` incorrecto (el más cercano).", C: "Un `else` que nunca se ejecuta.", D: "Un `else` escrito sin llaves `{}`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. En `if(a) if(b) c; else d;`, la regla de C asocia el `else` con el `if` más cercano (el `if(b)`), aunque la indentación sugiera lo contrario.",
        unidad: 3, orden: 94, subtema: "3.2. If-else y else-if", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Es obligatorio usar llaves `{}` en un `if` o `else`?",
        opciones: { A: "Sí, siempre.", B: "No, son opcionales si solo se ejecuta *una* proposición.", C: "Solo son obligatorias para el `if`.", D: "No, C no usa llaves para el control de flujo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si un `if` o `else` controla solo una instrucción, las llaves son opcionales (ej. `if(a) x=1;`). Sin embargo, se considera buena práctica usarlas siempre.",
        unidad: 3, orden: 95, subtema: "3.2. If-else y else-if", tituloUnidad: "Control de flujo"
    },
    // 3.3. Switch
    {
        pregunta: "¿Qué tipo de variable se evalúa comúnmente en una proposición `switch`?",
        opciones: { A: "Un valor de tipo entero (como `int` o `char`).", B: "Un valor de tipo `float` o `double`.", C: "Una cadena de texto (string).", D: "Un arreglo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La proposición `switch` en C solo puede evaluar expresiones que resulten en un tipo integral (entero), como `int` o `char` (que es un entero pequeño).",
        unidad: 3, orden: 96, subtema: "3.3. Switch", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Qué hace la palabra clave `case` dentro de un `switch`?",
        opciones: { A: "Define el final del `switch`.", B: "Es la condición `if` del `switch`.", C: "Define una etiqueta (un valor constante) con la que se compara la variable del `switch`.", D: "Define un bloque de código por defecto." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `case` va seguido de un valor constante (ej. `case 5:`). Si la variable del `switch` coincide con ese valor, la ejecución salta a esa etiqueta.",
        unidad: 3, orden: 97, subtema: "3.3. Switch", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Qué sucede si se omite la proposición `break` al final de un `case`?",
        opciones: { A: "El programa no compila.", B: "El `switch` termina automáticamente.", C: "La ejecución 'cae' (fall-through) y continúa con las instrucciones del siguiente `case`.", D: "Se ejecuta la sección `default`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La 'caída' (fall-through) es una característica de `switch`. Sin `break`, la ejecución sigue derecho hacia el próximo `case`, lo cual es a veces intencional, pero a menudo un bug.",
        unidad: 3, orden: 98, subtema: "3.3. Switch", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Para qué sirve la etiqueta `default` en un `switch`?",
        opciones: { A: "Es obligatoria y debe ir al inicio.", B: "Define el valor por defecto de la variable del `switch`.", C: "Es un bloque de código opcional que se ejecuta si ningún `case` coincide.", D: "Es un sinónimo de `break`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La etiqueta `default` es opcional y actúa como el `else` final. Su código se ejecuta si el valor de la variable no coincide con ninguna de las etiquetas `case`.",
        unidad: 3, orden: 99, subtema: "3.3. Switch", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Pueden múltiples `case` ejecutar el mismo bloque de código?",
        opciones: { A: "No, cada `case` debe tener su propio `break`.", B: "Solo si se usa `goto`.", C: "Sí, apilando las etiquetas `case` una tras otra antes del bloque de código.", D: "No, eso violaría la sintaxis." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Para que varios valores ejecuten el mismo código, se apilan los `case` aprovechando la 'caída' (fall-through). Ej: `case 1: case 2: ... codigo ... break;`",
        unidad: 3, orden: 100, subtema: "3.3. Switch", tituloUnidad: "Control de flujo"
    },
    // 3.4. Ciclos for, while y do-while
    {
        pregunta: "¿Cuál es la estructura general de un ciclo `for`?",
        opciones: { A: "for (condición) { ... }", B: "for (inicialización; condición; incremento) { ... }", C: "for (variable in colección) { ... }", D: "for { ... } while (condición);" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El ciclo `for` en C es muy flexible y consta de tres partes: una inicialización (se ejecuta una vez al inicio), una condición (se revisa antes de cada iteración) y un incremento (se ejecuta después de cada iteración).",
        unidad: 3, orden: 101, subtema: "3.4. Ciclos for, while y do-while", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Qué ciclo es más apropiado si no sabes cuántas veces se ejecutará el bucle, pero sí sabes que debe parar bajo cierta condición?",
        opciones: { A: "Un ciclo `for`.", B: "Un ciclo `while`.", C: "Un ciclo `goto`.", D: "Un `switch`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El ciclo `while` (mientras) es ideal para situaciones donde la condición de paro es incierta (ej. 'mientras el usuario no presione Q', 'mientras haya datos').",
        unidad: 3, orden: 102, subtema: "3.4. Ciclos for, while y do-while", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Cuál es la única diferencia garantizada entre `while(cond)` y `do { ... } while(cond)`?",
        opciones: { A: "El `do-while` es más rápido.", B: "El `while` es más moderno.", C: "El `do-while` ejecuta su bloque de código al menos una vez.", D: "El `while` no puede usar `break`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El `while` revisa la condición *antes* de entrar. El `do-while` ejecuta el bloque *primero* y revisa la condición *después*, garantizando al menos una ejecución.",
        unidad: 3, orden: 103, subtema: "3.4. Ciclos for, while y do-while", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Qué hace la expresión `for (;;)`?",
        opciones: { A: "Es un error de sintaxis.", B: "No hace nada, el ciclo nunca se ejecuta.", C: "Espera una entrada del usuario.", D: "Crea un ciclo infinito." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Las tres partes del `for` son opcionales. Si se omite la condición, C la asume como 'verdadera' por defecto, creando un ciclo que nunca termina (infinito).",
        unidad: 3, orden: 104, subtema: "3.4. Ciclos for, while y do-while", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "En un `for (int i=0; i<5; i++)`, ¿cuándo se ejecuta la parte `i++`?",
        opciones: { A: "Antes de que la condición `i<5` se revise por primera vez.", B: "Al final de cada iteración, después de ejecutar el bloque.", C: "Al inicio de cada iteración, antes de ejecutar el bloque.", D: "Solo se ejecuta una vez, cuando `i` es 5." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El flujo es: 1. Inicialización (`i=0`). 2. Revisar Condición (`i<5`). 3. Ejecutar Bloque. 4. Ejecutar Incremento (`i++`). 5. Volver al paso 2.",
        unidad: 3, orden: 105, subtema: "3.4. Ciclos for, while y do-while", tituloUnidad: "Control de flujo"
    },
    // 3.5. Break y continue
    {
        pregunta: "¿Qué hace la proposición `break` cuando se usa dentro de un ciclo?",
        opciones: { A: "Termina la iteración actual y salta a la siguiente.", B: "Termina el ciclo inmediatamente y continúa con el código después del ciclo.", C: "Detiene la ejecución de todo el programa.", D: "Solo funciona dentro de un `switch`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `break` 'rompe' el ciclo (ya sea `for`, `while` o `do-while`) y transfiere el control a la primera instrucción *después* del bloque del ciclo.",
        unidad: 3, orden: 106, subtema: "3.5. Break y continue", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Qué hace la proposición `continue` cuando se usa dentro de un ciclo?",
        opciones: { A: "Termina el ciclo inmediatamente.", B: "Termina la iteración actual y salta al inicio de la siguiente iteración.", C: "Pausa el programa y espera al usuario.", D: "Provoca un error si no está en un `switch`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `continue` 'continúa' con la siguiente iteración. Ignora el resto del código del bloque del ciclo y salta a la parte de evaluación/incremento.",
        unidad: 3, orden: 107, subtema: "3.5. Break y continue", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "Si tienes un `for` anidado, ¿un `break` en el ciclo interno afecta al ciclo externo?",
        opciones: { A: "Sí, termina ambos ciclos.", B: "No, `break` solo afecta al ciclo más inmediato que lo contiene.", C: "Sí, pero solo si se usa `break 2;`.", D: "No, `break` solo funciona en el ciclo más externo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `break` (y `continue`) solo tiene efecto sobre el bucle más interno en el que se encuentra. No afecta a los ciclos externos.",
        unidad: 3, orden: 108, subtema: "3.5. Break y continue", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Cuál es la principal diferencia entre `break` y `continue`?",
        opciones: { A: "`break` sale del ciclo, `continue` salta a la siguiente iteración.", B: "`continue` sale del ciclo, `break` salta a la siguiente iteración.", C: "`break` es para `for`, `continue` es para `while`.", D: "No hay diferencia real." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `break` abandona el ciclo por completo. `continue` abandona solo la iteración actual pero permanece dentro del ciclo para la siguiente.",
        unidad: 3, orden: 109, subtema: "3.5. Break y continue", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Qué pasa si usas `continue` dentro de un ciclo `while` antes de la variable que actualiza la condición?",
        opciones: { A: "El programa se optimiza y funciona bien.", B: "El `continue` no funciona en ciclos `while`.", C: "Puede crear un ciclo infinito si la actualización de la variable se salta.", D: "El compilador da un error." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Si `continue` salta la línea `i++` en un `while(i < 10)`, `i` nunca cambiará y la condición siempre será verdadera, creando un ciclo infinito.",
        unidad: 3, orden: 110, subtema: "3.5. Break y continue", tituloUnidad: "Control de flujo"
    },
    // 3.6. Goto y etiquetas
    {
        pregunta: "¿Qué hace la proposición `goto`?",
        opciones: { A: "Llama a una función.", B: "Define una etiqueta.", C: "Transfiere el control (salta) incondicionalmente a una etiqueta definida.", D: "Termina el programa." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `goto` es un salto incondicional. Toma una 'etiqueta' como argumento y transfiere la ejecución del programa a esa etiqueta.",
        unidad: 3, orden: 111, subtema: "3.6. Goto y etiquetas", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Cuál es la sintaxis para definir una 'etiqueta' (label)?",
        opciones: { A: "#etiqueta:", B: "etiqueta:", C: "label(etiqueta)", D: "define: etiqueta" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una etiqueta es simplemente un identificador válido seguido de dos puntos (ej. `miEtiqueta:`).",
        unidad: 3, orden: 112, subtema: "3.6. Goto y etiquetas", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Por qué se desaconseja fuertemente el uso de `goto`?",
        opciones: { A: "Porque es muy lento en ejecución.", B: "Porque hace el código difícil de leer, seguir y depurar (código 'espagueti').", C: "Porque ya no está incluido en el estándar ANSI C.", D: "Porque solo funciona en Windows." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El uso excesivo de `goto` rompe el flujo estructurado del programa (secuencial, `if`, `while`), haciendo que la lógica sea caótica y difícil de mantener.",
        unidad: 3, orden: 113, subtema: "3.6. Goto y etiquetas", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿En qué situación *excepcional* a veces se considera aceptable usar `goto`?",
        opciones: { A: "Para reemplazar todos los ciclos `for`.", B: "Para salir limpiamente de múltiples ciclos anidados (ej. 3 o 4 niveles).", C: "Para implementar recursión.", D: "Para definir variables." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Uno de los pocos usos defendidos de `goto` es para 'romper' y salir de varios bucles anidados a la vez, saltando a una etiqueta de limpieza al final.",
        unidad: 3, orden: 114, subtema: "3.6. Goto y etiquetas", tituloUnidad: "Control de flujo"
    },
    {
        pregunta: "¿Puede `goto` saltar *hacia adentro* de un bloque de código?",
        opciones: { A: "Sí, pero puede causar comportamiento indefinido si salta sobre una inicialización.", B: "No, `goto` solo puede saltar hacia afuera de los bloques.", C: "No, `goto` solo puede saltar dentro de la misma función.", D: "Sí, es una práctica común y segura." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. C *permite* saltar hacia adentro de un bloque, pero es peligroso. Si el salto evita la declaración e inicialización de una variable, usar esa variable (no inicializada) causará comportamiento indefinido.",
        unidad: 3, orden: 115, subtema: "3.6. Goto y etiquetas", tituloUnidad: "Control de flujo"
    },
    // --- UNIDAD 4: Funciones y la estructura del programa ---
    // 4.1. Conceptos básicos de funciones
    {
        pregunta: "¿Cuál es el propósito principal de usar funciones en la programación?",
        opciones: { A: "Hacer que el código se ejecute más rápido.", B: "Modularizar el código, dividiendo un problema grande en tareas más pequeñas y reutilizables.", C: "Solo para organizar variables globales.", D: "Para que el preprocesador funcione correctamente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las funciones son la base de la programación modular. Permiten agrupar un conjunto de instrucciones bajo un nombre, facilitando la reutilización y la legibilidad.",
        unidad: 4, orden: 116, subtema: "4.1. Conceptos básicos de funciones", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Qué componentes forman la 'definición' de una función?",
        opciones: { A: "Solo el nombre y los paréntesis.", B: "El tipo de retorno, el nombre, la lista de parámetros y el cuerpo (bloque) de la función.", C: "Solo el bloque de código entre llaves.", D: "La directiva `#include`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una definición completa incluye el tipo de valor que devuelve (ej. `int`), el nombre (ej. `suma`), los parámetros que recibe (ej. `(int a, int b)`) y el código que ejecuta (`{ ... }`).",
        unidad: 4, orden: 117, subtema: "4.1. Conceptos básicos de funciones", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Qué es un 'argumento' de una función?",
        opciones: { A: "El valor que la función devuelve.", B: "Un comentario dentro de la función.", C: "El valor real que se 'pasa' a la función cuando esta es llamada.", D: "La variable declarada en la definición de la función." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El 'parámetro' es la variable en la definición (ej. `int x`). El 'argumento' es el valor real que se envía en la llamada (ej. `miFuncion(5);` -> 5 es el argumento).",
        unidad: 4, orden: 118, subtema: "4.1. Conceptos básicos de funciones", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Cómo se 'llama' (invoca) a una función llamada `saludar` que no recibe argumentos?",
        opciones: { A: "call saludar;", B: "saludar;", C: "saludar();", D: "run saludar();" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Para llamar o invocar una función, se usa su nombre seguido de paréntesis `()`, incluso si no recibe argumentos. El punto y coma finaliza la proposición.",
        unidad: 4, orden: 119, subtema: "4.1. Conceptos básicos de funciones", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Qué es un 'prototipo de función' y por qué es importante?",
        opciones: { A: "Es un sinónimo de la función `main()`.", B: "Es una declaración de la función (sin el cuerpo) que le informa al compilador sobre su existencia antes de que sea usada.", C: "Es una función que solo contiene comentarios.", D: "Es una variable especial que apunta a una función." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si llamas a una función antes de definirla, el compilador da un error. Un prototipo (ej. `int suma(int, int);`) al inicio del archivo resuelve esto, 'avisando' al compilador.",
        unidad: 4, orden: 120, subtema: "4.1. Conceptos básicos de funciones", tituloUnidad: "Funciones y la estructura del programa"
    },
    // 4.2. Funciones con retorno de valor
    {
        pregunta: "¿Qué palabra clave se usa dentro de una función para devolver un valor?",
        opciones: { A: "send", B: "return", C: "exit", D: "value" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La proposición `return` se usa para finalizar la ejecución de la función y, opcionalmente, devolver un valor al punto donde fue llamada.",
        unidad: 4, orden: 121, subtema: "4.2. Funciones con retorno de valor", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "Si una función se declara como `int suma(int a, int b)`, ¿qué *debe* hacer esta función?",
        opciones: { A: "Imprimir el resultado en pantalla.", B: "No devolver ningún valor.", C: "Devolver un valor que sea de tipo `int` (o compatible).", D: "Devolver un valor de tipo `float`." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El `int` al inicio de la declaración (`int suma...`) es un contrato que obliga a la función a usar `return` para devolver un valor de tipo entero.",
        unidad: 4, orden: 122, subtema: "4.2. Funciones con retorno de valor", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Qué significa que el tipo de retorno de una función sea `void`?",
        opciones: { A: "Que la función devuelve un 0.", B: "Que la función no devuelve ningún valor.", C: "Que la función está vacía.", D: "Que la función devuelve un valor nulo (null)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `void` es el tipo de dato especial en C que significa 'nada' o 'sin tipo'. Una función `void` ejecuta su código pero no puede usar `return` con un valor.",
        unidad: 4, orden: 123, subtema: "4.2. Funciones con retorno de valor", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Puede una función tener múltiples proposiciones `return`?",
        opciones: { A: "No, solo una al final.", B: "Sí, pero solo si devuelven el mismo tipo de dato.", C: "Sí, comúnmente usadas dentro de `if-else` para devolver valores diferentes según la condición.", D: "No, causa un error de compilación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es muy común tener múltiples `return`. Por ejemplo, `if (x < 0) return -1; else return 1;`. Tan pronto como se ejecuta un `return`, la función termina.",
        unidad: 4, orden: 124, subtema: "4.2. Funciones con retorno de valor", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "En la función `main()`, ¿qué significa comúnmente `return 0;`?",
        opciones: { A: "Que el programa falló.", B: "Que el programa se ejecutó exitosamente y terminó sin errores.", C: "Que la función `main` devuelve el valor 0 para ser usado en cálculos.", D: "Es un estándar obsoleto y ya no se usa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una convención. `return 0;` en `main` le indica al sistema operativo que el programa finalizó su ejecución de manera normal y exitosa.",
        unidad: 4, orden: 125, subtema: "4.2. Funciones con retorno de valor", tituloUnidad: "Funciones y la estructura del programa"
    },
    // 4.3. Variables y reglas de alcance
    {
        pregunta: "¿Qué es el 'alcance' (scope) de una variable?",
        opciones: { A: "El tipo de dato de la variable.", B: "El valor máximo que puede almacenar.", C: "El tiempo de vida de la variable.", D: "La región del programa donde la variable es visible y puede ser utilizada." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El alcance define la visibilidad. Una variable declarada dentro de una función solo es visible dentro de esa función (alcance local).",
        unidad: 4, orden: 126, subtema: "4.3. Variables y reglas de alcance", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una variable 'local' y una 'global'?",
        opciones: { A: "Las locales son `int`, las globales son `float`.", B: "Las locales se declaran dentro de una función; las globales se declaran fuera de todas las funciones.", C: "Las locales son constantes, las globales no.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las variables locales solo existen dentro de su función. Las variables globales son visibles (tienen alcance) para *todas* las funciones del archivo.",
        unidad: 4, orden: 127, subtema: "4.3. Variables y reglas de alcance", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Qué es el 'tiempo de vida' (storage duration) de una variable local (automática)?",
        opciones: { A: "La variable existe durante toda la ejecución del programa.", B: "La variable se crea al entrar a la función y se destruye al salir.", C: "El tiempo que tarda el compilador en procesarla.", D: "Se debe destruir manualmente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las variables locales estándar (automáticas) se crean en la 'pila' (stack) cuando se llama a la función y se eliminan automáticamente cuando la función retorna.",
        unidad: 4, orden: 128, subtema: "4.3. Variables y reglas de alcance", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "Si tienes una variable global `int x = 10;` y una local `int x = 20;` en `main()`, ¿qué valor imprime `printf(\"%d\", x);` dentro de `main()`?",
        opciones: { A: "10", B: "20", C: "Da un error de compilación por nombre duplicado.", D: "Imprime 30 (la suma)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La variable local `x = 20` 'oculta' (shadowing) a la variable global `x = 10` dentro del alcance de `main()`. El alcance más interno tiene prioridad.",
        unidad: 4, orden: 129, subtema: "4.3. Variables y reglas de alcance", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Por qué se considera generalmente una mala práctica usar variables globales?",
        opciones: { A: "Porque son más lentas que las locales.", B: "Porque no pueden ser de tipo `float`.", C: "Porque dificultan el seguimiento del programa; cualquier función puede modificarlas en cualquier momento.", D: "Porque ocupan espacio en el disco duro." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las variables globales rompen el encapsulamiento y crean dependencias ocultas entre funciones, haciendo que el código sea difícil de depurar y mantener.",
        unidad: 4, orden: 130, subtema: "4.3. Variables y reglas de alcance", tituloUnidad: "Funciones y la estructura del programa"
    },
    // 4.4. Variables estáticas y de tipo registro
    {
        pregunta: "¿Qué hace la palabra clave `static` cuando se aplica a una variable *local*?",
        opciones: { A: "Hace que la variable sea global.", B: "Hace que la variable sea de solo lectura (constante).", C: "Provoca un error de compilación.", D: "Conserva el valor de la variable entre llamadas a la función (cambia su tiempo de vida)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Una variable local `static` (ej. `static int contador = 0;`) se inicializa una sola vez y mantiene su valor entre múltiples llamadas a la misma función.",
        unidad: 4, orden: 131, subtema: "4.4. Variables estáticas y de tipo registro", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Qué hace la palabra clave `static` cuando se aplica a una variable *global*?",
        opciones: { A: "La hace visible en todos los archivos del proyecto.", B: "Conserva su valor entre ejecuciones del programa.", C: "Limita su alcance (visibilidad) solo al archivo (`.c`) donde fue declarada.", D: "La convierte en una constante." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Por defecto, las variables globales son 'externas' (visibles en otros archivos). `static` restringe su visibilidad, haciéndola 'privada' a ese archivo fuente.",
        unidad: 4, orden: 132, subtema: "4.4. Variables estáticas y de tipo registro", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Cuál es el valor inicial de una variable `static int x;` si no se inicializa explícitamente?",
        opciones: { A: "Un valor 'basura' de memoria.", B: "Cero (0).", C: "Uno (1).", D: "Da un error de compilador, debe inicializarse." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. A diferencia de las variables locales automáticas ('basura'), las variables estáticas (locales o globales) siempre se inicializan a cero por defecto.",
        unidad: 4, orden: 133, subtema: "4.4. Variables estáticas y de tipo registro", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Qué sugiere la palabra clave `register` al compilador?",
        opciones: { A: "Que la variable es global.", B: "Que la variable debe almacenarse en un registro de la CPU para un acceso más rápido.", C: "Que la variable es de solo lectura.", D: "Que la variable debe registrarse en el sistema operativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `register` es una *sugerencia* (no una orden) para el compilador de que esta variable se usará mucho y debería, si es posible, mantenerse en un registro de la CPU.",
        unidad: 4, orden: 134, subtema: "4.4. Variables estáticas y de tipo registro", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Por qué la palabra clave `register` es menos usada en la programación moderna en C?",
        opciones: { A: "Porque fue eliminada del estándar C99.", B: "Porque los compiladores modernos son mucho mejores optimizando el uso de registros que el programador.", C: "Porque solo funciona en Linux.", D: "Porque `static` hace lo mismo pero mejor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los compiladores actuales realizan análisis de optimización muy avanzados y suelen tomar mejores decisiones sobre qué variables poner en registros que una sugerencia manual.",
        unidad: 4, orden: 135, subtema: "4.4. Variables estáticas y de tipo registro", tituloUnidad: "Funciones y la estructura del programa"
    },
    // 4.5. Inicialización de variables
    {
        pregunta: "¿Qué es la 'inicialización' de una variable?",
        opciones: { A: "Asignarle un valor por primera vez en cualquier punto del programa.", B: "Declarar la variable (decir su tipo y nombre).", C: "Asignarle un valor en la misma proposición donde se declara.", D: "Imprimir la variable." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La inicialización es darle su primer valor en el momento de la creación. Ej: `int x = 10;`. `int x; x = 10;` es declaración seguida de asignación.",
        unidad: 4, orden: 136, subtema: "4.5. Inicialización de variables", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "Si declaras `int x;` dentro de una función (local) y no la inicializas, ¿qué valor contiene?",
        opciones: { A: "0", B: "NULL", C: "Un valor indefinido (basura).", D: "1" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las variables locales automáticas no se inicializan por defecto en C y contendrán cualquier valor residual que estuviera en esa dirección de memoria.",
        unidad: 4, orden: 137, subtema: "4.5. Inicialización de variables", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "Si declaras `int x;` fuera de cualquier función (global) y no la inicializas, ¿qué valor contiene?",
        opciones: { A: "0", B: "Un valor indefinido (basura).", C: "Da un error de compilación.", D: "-1" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. A diferencia de las locales, las variables globales (y las estáticas) sí se inicializan por defecto, y su valor de inicialización es cero.",
        unidad: 4, orden: 138, subtema: "4.5. Inicialización de variables", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Cómo se inicializa un arreglo `int arr[5]` con todos sus elementos en cero?",
        opciones: { A: "int arr[5] = {0};", B: "int arr[5];", C: "int arr[5] = 0;", D: "int arr[5] = { };" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. En C, si inicializas *al menos un* elemento de un arreglo, el resto de los elementos que no especifiques se inicializarán automáticamente a cero. `={0}` es el modismo para esto.",
        unidad: 4, orden: 139, subtema: "4.5. Inicialización de variables", tituloUnidad: "Funciones y la estructura del programa"
    },
    {
        pregunta: "¿Es válida la siguiente inicialización: `int x = 10, y = x + 5;`?",
        opciones: { A: "Sí, `y` se inicializará a 15.", B: "No, no se pueden usar variables en una inicialización.", C: "No, deben estar en líneas separadas.", D: "Sí, pero `y` tendrá un valor basura." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es perfectamente válido. La inicialización de `x` se completa antes de que se evalúe la inicialización de `y`, por lo que `y` tomará el valor de `10 + 5`.",
        unidad: 4, orden: 140, subtema: "4.5. Inicialización de variables", tituloUnidad: "Funciones y la estructura del programa"
    },
    // --- UNIDAD 5: Apuntadores y arreglos ---
    // 5.1. Apuntadores y argumentos de funciones
    {
        pregunta: "¿Qué operador se utiliza para obtener la dirección de memoria de una variable?",
        opciones: { A: "* (asterisco)", B: "& (ampersand)", C: "-> (flecha)", D: ". (punto)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador `&` (ampersand) es el operador 'dirección de' (address-of). `&miVariable` devuelve la dirección de memoria donde `miVariable` está almacenada.",
        unidad: 5, orden: 141, subtema: "5.1. Apuntadores y argumentos de funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué declara la proposición `int *ptr;`?",
        opciones: { A: "Una variable entera llamada `*ptr`.", B: "Una variable llamada `ptr` que almacena una dirección de memoria donde se guarda un `int`.", C: "Una variable de tipo `int` llamada `ptr`.", D: "Una constante entera." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Esto declara un 'puntero a entero'. `ptr` es la variable, y su tipo es `int*` (puntero a int). Almacena una dirección, no un valor entero.",
        unidad: 5, orden: 142, subtema: "5.1. Apuntadores y argumentos de funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué operador se usa para acceder al valor almacenado en la dirección a la que apunta un puntero?",
        opciones: { A: "& (ampersand)", B: "* (asterisco)", C: "% (módulo)", D: "-> (flecha)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador `*` (asterisco), cuando se usa en una variable puntero (ej. `*ptr`), se llama operador de 'desreferenciación' y accede al valor *en* esa dirección.",
        unidad: 5, orden: 143, subtema: "5.1. Apuntadores y argumentos de funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `void func(int *p)` es llamada con `func(&x)`, ¿qué hace la línea `*p = 10;` dentro de la función?",
        opciones: { A: "Cambia la dirección de memoria de `p` a 10.", B: "Causa un error, no se puede asignar a `*p`.", C: "Modifica el valor de la variable original `x` a 10.", D: "Asigna 10 a la copia local `p`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Esto es 'simulación de llamada por referencia'. `p` recibe la dirección de `x`. `*p` desreferencia esa dirección y modifica la variable original `x`.",
        unidad: 5, orden: 144, subtema: "5.1. Apuntadores y argumentos de funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Por qué es útil pasar un puntero como argumento a una función?",
        opciones: { A: "Para evitar que la función modifique la variable.", B: "Es la única forma de pasar arreglos y para permitir que la función modifique la variable original.", C: "Solo para ahorrar memoria.", D: "Para hacer el código más difícil de leer." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. C es 'llamada por valor', pero al pasar un puntero (una dirección) le das a la función el 'poder' de modificar el dato original. También es el mecanismo para pasar arreglos.",
        unidad: 5, orden: 145, subtema: "5.1. Apuntadores y argumentos de funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.2. Apuntadores y arreglos
    {
        pregunta: "Si tienes `int arr[10];`, ¿a qué es equivalente el nombre del arreglo `arr`?",
        opciones: { A: "Al valor del primer elemento, `arr[0]`.", B: "A la dirección de memoria del primer elemento, `&arr[0]`.", C: "Al tamaño del arreglo (10).", D: "A nada, es solo un nombre." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En C, el nombre de un arreglo, cuando se usa en una expresión, 'decae' a un puntero al su primer elemento. Por lo tanto, `arr` es lo mismo que `&arr[0]`.",
        unidad: 5, orden: 146, subtema: "5.2. Apuntadores y arreglos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int arr[10]; int *p = arr;`, ¿a qué es equivalente la expresión `*(p + 1)`?",
        opciones: { A: "arr[0]", B: "arr[1]", C: "El segundo byte del arreglo.", D: "Error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Dado que `p` apunta a `arr[0]`, `p + 1` (usando aritmética de punteros) apunta al *siguiente entero*, es decir, `arr[1]`. `*` lo desreferencia para obtener su valor.",
        unidad: 5, orden: 147, subtema: "5.2. Apuntadores y arreglos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Son las expresiones `arr[i]` y `*(arr + i)` equivalentes?",
        opciones: { A: "No, una usa corchetes y la otra un puntero.", B: "Solo si `i` es 0.", C: "Sí, son dos sintaxis para exactamente la misma operación.", D: "No, `*(arr + i)` es inválido." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El compilador de C traduce internamente la notación de corchetes `arr[i]` a la notación de puntero `*(arr + i)`. Son idénticas en funcionalidad.",
        unidad: 5, orden: 148, subtema: "5.2. Apuntadores y arreglos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int arr[10];` y `int *p = arr;`, ¿es la operación `p++` válida?",
        opciones: { A: "No, no se pueden incrementar punteros.", B: "Sí, `p` ahora apuntará al siguiente elemento del arreglo (`arr[1]`).", C: "No, porque `p` es constante.", D: "Sí, pero `arr` también cambia." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `p` es una variable puntero (a diferencia de `arr`, que es un puntero constante). Siendo una variable, se puede modificar para que apunte al siguiente elemento.",
        unidad: 5, orden: 149, subtema: "5.2. Apuntadores y arreglos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int arr[10];`, ¿es la operación `arr++` válida?",
        opciones: { A: "Sí, es lo mismo que `arr[1]`.", B: "No, porque `arr` es el nombre del arreglo y no puede ser modificado (es un puntero constante).", C: "Sí, es una forma de iterar el arreglo.", D: "No, el compilador pide usar `arr = arr + 1`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El nombre del arreglo `arr` decae a un puntero, pero es un valor constante (un 'rvalue'), no una variable (un 'lvalue'). No se le puede asignar un nuevo valor.",
        unidad: 5, orden: 150, subtema: "5.2. Apuntadores y arreglos", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.3. Aritmética de direcciones
    {
        pregunta: "Si `int *p;` apunta a la dirección 1000 y `sizeof(int)` es 4 bytes, ¿a qué dirección apunta `p + 1`?",
        opciones: { A: "1001", B: "1004", C: "1008", D: "1002" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La aritmética de punteros escala automáticamente por el tamaño del tipo de dato. `p + 1` significa 'avanzar 1 * sizeof(int)', por lo tanto `1000 + (1 * 4) = 1004`.",
        unidad: 5, orden: 151, subtema: "5.3. Aritmética de direcciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `char *p;` apunta a 2000 y `sizeof(char)` es 1 byte, ¿a qué dirección apunta `p + 3`?",
        opciones: { A: "2012", B: "2003", C: "2006", D: "2001" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La aritmética de punteros escala por `sizeof(char)`. `p + 3` significa `2000 + (3 * 1) = 2003`.",
        unidad: 5, orden: 152, subtema: "5.3. Aritmética de direcciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `p1` y `p2` son punteros al mismo arreglo, ¿qué produce la expresión `p2 - p1`?",
        opciones: { A: "La diferencia en bytes entre las dos direcciones.", B: "El número de elementos (del tipo del puntero) que hay entre `p1` y `p2`.", C: "Es una operación inválida.", D: "La suma de las direcciones." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Restar dos punteros (que apuntan al mismo arreglo) es una operación válida que devuelve el número de elementos que los separan, no la diferencia en bytes.",
        unidad: 5, orden: 153, subtema: "5.3. Aritmética de direcciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Es válida la operación `p1 + p2` (sumar dos punteros)?",
        opciones: { A: "Sí, suma las direcciones.", B: "Sí, suma los valores a los que apuntan.", C: "No, sumar dos direcciones de memoria no tiene sentido lógico y es inválido.", D: "Solo si son punteros a `int`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La aritmética de punteros permite sumar/restar enteros a un puntero y restar dos punteros, pero sumar dos punteros es una operación sin sentido y prohibida.",
        unidad: 5, orden: 154, subtema: "5.3. Aritmética de direcciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Es válido comparar dos punteros (ej. `p1 > p2`)?",
        opciones: { A: "No, las direcciones no se pueden comparar.", B: "Solo si son punteros al mismo tipo.", C: "Solo si apuntan a elementos del mismo arreglo (para determinar cuál va primero).", D: "Sí, siempre es válido para ver qué dirección es 'más alta' en memoria." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La comparación (`<`, `>`, `<=`, `>=`) de punteros solo está definida por el estándar de C si los punteros apuntan a elementos del *mismo* arreglo.",
        unidad: 5, orden: 155, subtema: "5.3. Aritmética de direcciones", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.4. Apuntadores a caracteres y funciones
    {
        pregunta: "En C, ¿qué es un 'string' o cadena de texto?",
        opciones: { A: "Un tipo de dato nativo `string`.", B: "Un arreglo de `char` que termina con el carácter nulo `\\0`.", C: "Un objeto de la biblioteca `<string.h>`.", D: "Un puntero a `void`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. C no tiene un tipo `string`. Una cadena es una convención: una secuencia de caracteres en un arreglo que se marca con un byte nulo (`\\0`) al final.",
        unidad: 5, orden: 156, subtema: "5.4. Apuntadores a caracteres y funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `char *s = \"hola\";`, ¿qué almacena la variable `s`?",
        opciones: { A: "La cadena 'hola' completa.", B: "La dirección de memoria del primer carácter, 'h'.", C: "El carácter 'h'.", D: "El tamaño de la cadena (4)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `\"hola\"` es un literal de cadena (almacenado en memoria de solo lectura). `s` es un puntero que se inicializa con la dirección de memoria de la 'h'.",
        unidad: 5, orden: 157, subtema: "5.4. Apuntadores a caracteres y funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre `char s[] = \"hola\";` y `char *s = \"hola\";`?",
        opciones: { A: "Ninguna, son idénticas.", B: "`s[]` es un arreglo modificable (en la pila); `*s` es un puntero a un literal constante (no modificable).", C: "`s[]` no se puede modificar; `*s` sí se puede modificar.", D: "`s[]` es más rápido." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `char s[]` crea un arreglo local y copia 'hola' en él (es modificable). `char *s` crea un puntero a la cadena literal 'hola', que reside en memoria de solo lectura.",
        unidad: 5, orden: 158, subtema: "5.4. Apuntadores a caracteres y funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué almacena un 'puntero a función'?",
        opciones: { A: "El valor que devuelve la función.", B: "La dirección de memoria donde comienza el código (instrucciones) de esa función.", C: "El nombre de la función como una cadena.", D: "Los argumentos de la función." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al igual que un puntero a variable, un puntero a función almacena una dirección de memoria, pero en este caso, es la dirección donde reside el código ejecutable de la función.",
        unidad: 5, orden: 159, subtema: "5.4. Apuntadores a caracteres y funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cuál es la sintaxis para declarar `fp` como un puntero a una función que recibe un `int` y devuelve un `float`?",
        opciones: { A: "float *fp(int);", B: "float (*fp)(int);", C: "float (*fp(int));", D: "int fp(float);" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Los paréntesis `(*fp)` son cruciales. Indican que `fp` es un puntero. Sin ellos, `float *fp(int);` declararía una *función* que devuelve un puntero a `float`.",
        unidad: 5, orden: 160, subtema: "5.4. Apuntadores a caracteres y funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.5. Arreglos de apuntadores y apuntadores a apuntadores
    {
        pregunta: "¿Qué declara la proposición `int *arr[10];`?",
        opciones: { A: "Un puntero a un arreglo de 10 enteros.", B: "Un arreglo de 10 punteros a entero.", C: "Un puntero a 10 enteros.", D: "Un arreglo de 10 enteros." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los corchetes `[]` tienen mayor precedencia que `*`. Esto se lee como: `arr` es un arreglo (`[10]`) de tipo `int *` (puntero a entero).",
        unidad: 5, orden: 161, subtema: "5.5. Arreglos de apuntadores y apuntadores a apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cuál es un uso común de un arreglo de punteros a `char` (ej. `char *nombres[5];`)?",
        opciones: { A: "Almacenar un solo nombre muy largo.", B: "Almacenar 5 caracteres.", C: "Almacenar 5 nombres (cadenas) de longitudes variables.", D: "Es una sintaxis inválida." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Cada elemento del arreglo (`nombres[0]`, `nombres[1]`, etc.) es un `char*` que puede apuntar a una cadena de texto de cualquier longitud.",
        unidad: 5, orden: 162, subtema: "5.5. Arreglos de apuntadores y apuntadores a apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué declara la proposición `int **ptr;`?",
        opciones: { A: "Un puntero a un puntero a un `int`.", B: "Un puntero inválido.", C: "Un arreglo de punteros.", D: "Un puntero a un arreglo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Se lee de derecha a izquierda: `ptr` es un puntero (`*`) a un puntero (`*`) a un `int`. Se usa para apuntar a otra variable puntero.",
        unidad: 5, orden: 163, subtema: "5.5. Arreglos de apuntadores y apuntadores a apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int x = 10; int *p = &x; int **pp = &p;`, ¿qué valor da la expresión `**pp`?",
        opciones: { A: "La dirección de `x`.", B: "La dirección de `p`.", C: "10", D: "La dirección de `pp`." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `pp` apunta a `p`. `*pp` desreferencia `pp` y da el valor de `p` (que es la dirección de `x`). `**pp` desreferencia *eso*, dando el valor de `x` (10).",
        unidad: 5, orden: 164, subtema: "5.5. Arreglos de apuntadores y apuntadores a apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int x = 10; int *p = &x; int **pp = &p;`, ¿cuál de estas NO es `x` (o sea, 10)?",
        opciones: { A: "x", B: "*p", C: "**pp", D: "*pp" },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. `x` es 10. `*p` es 10. `**pp` es 10. Pero `*pp` evalúa a `p` (la dirección de `x`), no al valor 10.",
        unidad: 5, orden: 165, subtema: "5.5. Arreglos de apuntadores y apuntadores a apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.6. Arreglos multidimensionales
    {
        pregunta: "¿Cómo se declara una matriz de 3 filas y 4 columnas de tipo `float`?",
        opciones: { A: "float m[3, 4];", B: "float m(3, 4);", C: "float m[3][4];", D: "float[3][4] m;" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. C usa corchetes separados para cada dimensión. `m[3][4]` declara un arreglo de 3 elementos, donde cada elemento es un arreglo de 4 `float`s.",
        unidad: 5, orden: 166, subtema: "5.6. Arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cómo se almacena un arreglo 2D `int m[3][4];` en la memoria?",
        opciones: { A: "En 3 bloques de memoria separados.", B: "Como un puntero a punteros.", C: "Como un solo bloque contiguo de 12 enteros (3 * 4), ordenado por filas (row-major).", D: "Como 4 bloques de 3 enteros (column-major)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. C almacena los arreglos multidimensionales en un solo bloque contiguo, fila por fila. Primero la fila 0, luego la fila 1, luego la fila 2.",
        unidad: 5, orden: 167, subtema: "5.6. Arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "En `int m[3][4];`, ¿cómo accedes al elemento en la segunda fila, tercera columna?",
        opciones: { A: "m[2, 3]", B: "m[1][2]", C: "m[2][1]", D: "m[3][2]" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los índices en C empiezan en 0. La segunda fila es el índice 1, y la tercera columna es el índice 2. Por lo tanto, `m[1][2]`.",
        unidad: 5, orden: 168, subtema: "5.6. Arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cómo se inicializa un arreglo 2D al momento de declararlo?",
        opciones: { A: "int m[2][2] = (1, 2, 3, 4);", B: "int m[2][2] = {{1, 2}, {3, 4}};", C: "int m[2][2]; m = {{1,2},{3,4}};", D: "int m[2][2] = {1}, {2}, {3}, {4};" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se usan llaves anidadas. Cada conjunto de llaves internas representa una fila del arreglo.",
        unidad: 5, orden: 169, subtema: "5.6. Arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Al pasar un arreglo 2D `int m[3][4]` a una función `void func(int m[][])`, ¿qué es incorrecto?",
        opciones: { A: "El nombre `m` es incorrecto.", B: "Se debe especificar el tamaño de *todas* las dimensiones excepto la primera.", C: "El tipo `int` es incorrecto.", D: "El `void` es incorrecto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La función debe saber el tamaño de las columnas. La declaración correcta sería `void func(int m[][4])` o `void func(int m[3][4])`.",
        unidad: 5, orden: 170, subtema: "5.6. Arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.7. Inicialización de arreglos de apuntadores
    {
        pregunta: "¿Cuál es la sintaxis correcta para inicializar un arreglo de punteros a cadenas?",
        opciones: { A: "char *dias[] = {\"Lunes\", \"Martes\", \"Miércoles\"};", B: "char dias[][] = {\"Lunes\", \"Martes\", \"Miércoles\"};", C: "char dias*[] = {\"Lunes\", \"Martes\", \"Miércoles\"};", D: "string dias[] = {\"Lunes\", \"Martes\", \"Miércoles\"};" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `dias` es un arreglo (`[]`) de `char *` (puntero a carácter). Cada literal de cadena (`\"Lunes\"`) es una dirección que se almacena en el arreglo.",
        unidad: 5, orden: 171, subtema: "5.7. Inicialización de arreglos de apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int a=1, b=2; int *nums[] = {&a, &b};`, ¿qué almacena `nums[0]`?",
        opciones: { A: "El valor 1.", B: "La dirección de memoria de la variable `a`.", C: "El carácter 'a'.", D: "El valor 2." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `nums` es un arreglo de punteros a `int`. `nums[0]` es el primer elemento, que es un puntero, y se inicializó con `&a` (la dirección de `a`).",
        unidad: 5, orden: 172, subtema: "5.7. Inicialización de arreglos de apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cuál es la ventaja de `char *nombres[]` sobre `char nombres[][20]`?",
        opciones: { A: "Ninguna, `char *nombres[]` es más lento.", B: "`char *nombres[]` usa menos memoria si las cadenas son de longitudes muy variables.", C: "`char nombres[][20]` puede almacenar más nombres.", D: "`char *nombres[]` solo puede almacenar nombres de 20 caracteres." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `char nombres[][20]` reserva 20 bytes por cada nombre, desperdiciando espacio. `char *nombres[]` solo almacena punteros, y las cadenas se almacenan por separado.",
        unidad: 5, orden: 173, subtema: "5.7. Inicialización de arreglos de apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `char *dias[] = {\"Dom\", \"Lun\", \"Mar\"};`, ¿qué imprime `printf(\"%c\", *dias[1]);`?",
        opciones: { A: "El string \"Lun\"", B: "El carácter 'L'", C: "El carácter 'u'", D: "Un error" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `dias[1]` es un `char*` que apunta a \"Lun\". `*dias[1]` desreferencia ese puntero, obteniendo el primer carácter al que apunta, que es 'L'.",
        unidad: 5, orden: 174, subtema: "5.7. Inicialización de arreglos de apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `char *dias[] = {\"Dom\", \"Lun\", \"Mar\"};`, ¿qué imprime `printf(\"%c\", *(dias[1] + 1));`?",
        opciones: { A: "El string \"un\"", B: "El carácter 'L'", C: "El carácter 'u'", D: "El string \"Mar\"" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `dias[1]` es el puntero a \"Lun\". `dias[1] + 1` es la dirección del *siguiente carácter* ('u'). `*` desreferencia esa dirección, obteniendo 'u'.",
        unidad: 5, orden: 175, subtema: "5.7. Inicialización de arreglos de apuntadores", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.8. Apuntadores vs. arreglos multidimensionales
    {
        pregunta: "Declaración 1: `int m[3][10];` Declaración 2: `int **m;`. ¿Son equivalentes?",
        opciones: { A: "Sí, ambas declaran una matriz.", B: "No. La 1 es un bloque contiguo de 30 ints. La 2 es un solo puntero a un puntero.", C: "Solo si se inicializan igual.", D: "Sí, pero la 2 es más rápida." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un arreglo 2D real (`m[3][10]`) es un bloque único de memoria. Un `int **` (puntero a puntero) es una forma de *simular* un arreglo 2D, pero requiere asignación dinámica.",
        unidad: 5, orden: 176, subtema: "5.8. Apuntadores vs. arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué declara `int (*p)[10];`?",
        opciones: { A: "Un arreglo de 10 punteros a `int`.", B: "Un puntero a un arreglo de 10 `int`s.", C: "Un puntero a 10 enteros.", D: "Un error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Los paréntesis `(*p)` le dan prioridad al puntero. Se lee: `p` es un puntero a (`*`) un arreglo de 10 (`[10]`) enteros (`int`).",
        unidad: 5, orden: 177, subtema: "5.8. Apuntadores vs. arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué declara `int *p[10];`?",
        opciones: { A: "Un puntero a un arreglo de 10 `int`s.", B: "Un arreglo de 10 `int`s.", C: "Un arreglo de 10 punteros a `int`.", D: "Un puntero a 10 punteros." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Los corchetes `[]` tienen mayor precedencia. Se lee: `p` es un arreglo (`[10]`) de `int *` (puntero a entero).",
        unidad: 5, orden: 178, subtema: "5.8. Apuntadores vs. arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int m[3][4];`, ¿de qué tipo es la expresión `m[0]`?",
        opciones: { A: "Un `int`.", B: "Un puntero a `int` (`int *`), que apunta al inicio de la primera fila.", C: "Un `int **`.", D: "Un puntero a un arreglo de 4 `int`s (`int (*)[4]`)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `m[0]` es la 'fila 0'. Al igual que un arreglo 1D, el nombre de la fila 'decae' a un puntero a su primer elemento. `m[0]` es `&m[0][0]`, que es de tipo `int *`.",
        unidad: 5, orden: 179, subtema: "5.8. Apuntadores vs. arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si `int m[3][4];`, ¿de qué tipo es la expresión `m`?",
        opciones: { A: "Un `int **`.", B: "Un `int *`.", C: "Un puntero a un arreglo de 4 `int`s (`int (*)[4]`).", D: "Un arreglo de punteros (`int *[3]`)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `m` 'decae' a un puntero a su primer elemento. Su primer elemento es `m[0]`, que es un *arreglo de 4 ints*. Por lo tanto, `m` es un puntero a un arreglo de 4 ints.",
        unidad: 5, orden: 180, subtema: "5.8. Apuntadores vs. arreglos multidimensionales", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.9. Argumentos en la línea de comandos
    {
        pregunta: "¿Cuáles son los dos argumentos estándar de la función `main` para recibir argumentos de la línea de comandos?",
        opciones: { A: "`int num`, `char *args`", B: "`int argc`, `char *argv[]`", C: "`int count`, `string args`", D: "`void` (no puede recibir argumentos)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `argc` (argument count) es un entero, y `argv` (argument vector) es un arreglo de punteros a `char` (un arreglo de cadenas).",
        unidad: 5, orden: 181, subtema: "5.9. Argumentos en la línea de comandos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "En `int main(int argc, char *argv[])`, ¿qué representa `argc`?",
        opciones: { A: "El número de argumentos *más uno* (el nombre del programa).", B: "El número de argumentos (sin contar el nombre del programa).", C: "El arreglo de cadenas.", D: "Un puntero al primer argumento." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `argc` (argument count) almacena el número total de cadenas en la línea de comandos, incluyendo el nombre del ejecutable.",
        unidad: 5, orden: 182, subtema: "5.9. Argumentos en la línea de comandos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si ejecutas un programa así: `./mi_prog hola mundo`, ¿cuál es el valor de `argc`?",
        opciones: { A: "2", B: "3", C: "4", D: "0" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Hay 3 cadenas: 1. `./mi_prog`, 2. `hola`, 3. `mundo`. Por lo tanto, `argc` es 3.",
        unidad: 5, orden: 183, subtema: "5.9. Argumentos en la línea de comandos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "En `int main(int argc, char *argv[])`, ¿qué contiene `argv[0]`?",
        opciones: { A: "El primer argumento del usuario (ej. 'hola').", B: "El nombre con el que se ejecutó el programa (ej. './mi_prog').", C: "Es nulo (NULL).", D: "El número de argumentos (`argc`)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `argv[0]` está reservado para el nombre del ejecutable. Los argumentos reales del usuario comienzan en `argv[1]`.",
        unidad: 5, orden: 184, subtema: "5.9. Argumentos en la línea de comandos", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si ejecutas `./mi_prog hola mundo`, ¿qué contiene `argv[2]`?",
        opciones: { A: "'./mi_prog'", B: "'hola'", C: "'mundo'", D: "NULL" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `argv[0]` es './mi_prog', `argv[1] es 'hola', y `argv[2]` es 'mundo'.",
        unidad: 5, orden: 185, subtema: "5.9. Argumentos en la línea de comandos", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.10. Apuntadores a funciones
    {
        pregunta: "¿Qué almacena un puntero a función?",
        opciones: { A: "El resultado de la función.", B: "La dirección de memoria de la primera instrucción de la función.", C: "Una copia de la función.", D: "Los parámetros de la función." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Al igual que un puntero a datos, un puntero a función almacena la dirección de memoria donde reside el código de esa función.",
        unidad: 5, orden: 186, subtema: "5.10. Apuntadores a funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cuál es la declaración correcta de `p` como un puntero a función que toma un `char` y devuelve un `int`?",
        opciones: { A: "int *p(char);", B: "int (*p)(char);", C: "char *p(int);", D: "int p(char*);" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `int (*p)(char);` se lee: `p` es un puntero (`*p`) a una función que toma un `char` (`(char)`) y devuelve un `int` (`int`).",
        unidad: 5, orden: 187, subtema: "5.10. Apuntadores a funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si tienes `void (*fp)();` y `void miFunc();`, ¿cómo asignas y llamas a la función?",
        opciones: { A: "fp = &miFunc; (*fp)();", B: "fp = miFunc; fp();", C: "Ambas A y B son sintaxis válidas en C.", D: "fp = *miFunc; fp;" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. C permite asignar el nombre de la función directamente (`fp = miFunc;`) y llamarlo como una función normal (`fp();`). La sintaxis con `&` y `*` (`A`) también es válida.",
        unidad: 5, orden: 188, subtema: "5.10. Apuntadores a funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Cuál es un uso común de los punteros a funciones?",
        opciones: { A: "Almacenar datos numéricos.", B: "Crear arreglos.", C: "Pasar funciones como argumentos a otras funciones (callbacks), como en `qsort()`.", D: "Reemplazar las variables `int`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Se usan para implementar 'callbacks' (retrollamadas), permitiendo que una función genérica (como `qsort`) llame a una función específica (tuya) para realizar una tarea (como comparar).",
        unidad: 5, orden: 189, subtema: "5.10. Apuntadores a funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Es `int *func(void);` un puntero a función?",
        opciones: { A: "Sí, es un puntero a una función que devuelve `int`.", B: "No, es una *función* llamada `func` que devuelve un *puntero* a `int`.", C: "Sí, es un puntero a `void`.", D: "Es una sintaxis inválida." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Faltan los paréntesis alrededor de `*func`. Debido a la precedencia, esto declara una función (`func(void)`) cuyo tipo de retorno es `int *` (puntero a entero).",
        unidad: 5, orden: 190, subtema: "5.10. Apuntadores a funciones", tituloUnidad: "Apuntadores y arreglos"
    },
    // 5.11. Declaraciones avanzadas
    {
        pregunta: "¿Qué declara `char *(*p)(int);`?",
        opciones: { A: "Un puntero `p` a una función que toma un `int` y devuelve un puntero a `char`.", B: "Una función `p` que toma un `int` y devuelve un puntero a `char`.", C: "Un puntero a un puntero a `char`.", D: "Un arreglo de punteros a `char`." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Leyendo de adentro hacia afuera: `(*p)` significa que `p` es un puntero. `(*p)(int)` significa que es un puntero a función que toma un `int`. `char *(*p)(int)` significa que esa función devuelve un `char *`.",
        unidad: 5, orden: 191, subtema: "5.11. Declaraciones avanzadas", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué declara `void (*f[10])(int);`?",
        opciones: { A: "Una función `f` que devuelve un arreglo de 10 punteros.", B: "Un puntero `f` a un arreglo de 10 funciones.", C: "Un arreglo `f` de 10 punteros a funciones que toman un `int` y devuelven `void`.", D: "Un puntero a una función que devuelve un arreglo." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La precedencia `[]` es mayor que `*`. Se lee: `f` es un arreglo de 10 (`[10]`). ¿Arreglo de qué? De punteros (`*`) a funciones que toman `int` y devuelven `void`.",
        unidad: 5, orden: 192, subtema: "5.11. Declaraciones avanzadas", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Para qué sirve la palabra clave `typedef`?",
        opciones: { A: "Para definir un nuevo tipo de dato.", B: "Para crear un alias (un nuevo nombre) para un tipo de dato existente.", C: "Para definir una función.", D: "Para declarar una variable constante." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `typedef` no crea un tipo nuevo, sino un sinónimo. Es muy útil para simplificar declaraciones complejas, como `typedef int (*FuncPtr)(int);`.",
        unidad: 5, orden: 193, subtema: "5.11. Declaraciones avanzadas", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "Si usas `typedef char * String;`, ¿qué declara `String s;`?",
        opciones: { A: "Un arreglo de `char`.", B: "Un solo `char`.", C: "Un puntero a `char` (equivalente a `char *s;`).", D: "Un error, `String` no es un tipo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `typedef` ha creado un alias llamado `String` para el tipo `char *`. Por lo tanto, `String s;` es ahora exactamente lo mismo que `char *s;`.",
        unidad: 5, orden: 194, subtema: "5.11. Declaraciones avanzadas", tituloUnidad: "Apuntadores y arreglos"
    },
    {
        pregunta: "¿Qué declara `int *f, g;`?",
        opciones: { A: "Dos punteros a `int`: `f` y `g`.", B: "Un puntero a `int` (`f`) y un `int` normal (`g`).", C: "Dos `int` normales: `f` y `g`.", D: "Un error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El asterisco `*` se aplica solo a la variable que le sigue. `f` se declara como `int *`, pero `g` se declara solo como `int`. Para dos punteros, sería `int *f, *g;`.",
        unidad: 5, orden: 195, subtema: "5.11. Declaraciones avanzadas", tituloUnidad: "Apuntadores y arreglos"
    },
    // --- UNIDAD 6: Estructuras ---
    // 6.1. Conceptos básicos sobre estructuras
    {
        pregunta: "¿Cuál es el propósito principal de una 'estructura' (struct) en C?",
        opciones: { A: "Agrupar múltiples variables, posiblemente de diferentes tipos, en una sola unidad.", B: "Definir un nuevo tipo de ciclo.", C: "Solo para almacenar cadenas de texto.", D: "Reemplazar el uso de arreglos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Una estructura es un tipo de dato definido por el usuario que agrupa lógicamente diferentes variables (miembros) bajo un solo nombre.",
        unidad: 6, orden: 196, subtema: "6.1. Conceptos básicos sobre estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Con qué palabra clave se declara una estructura?",
        opciones: { A: "structure", B: "class", C: "object", D: "struct" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La palabra clave `struct` se usa para definir un nuevo tipo de dato de estructura (ej. `struct Alumno { ... };`).",
        unidad: 6, orden: 197, subtema: "6.1. Conceptos básicos sobre estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Dada `struct Punto { int x; int y; };`, ¿cómo se declara una variable `p1` de este tipo?",
        opciones: { A: "Punto p1;", B: "struct Punto p1;", C: "int p1;", D: "new struct Punto p1;" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. En C, se debe usar la palabra clave `struct` junto con el nombre de la etiqueta (Punto) para declarar una variable de ese tipo.",
        unidad: 6, orden: 198, subtema: "6.1. Conceptos básicos sobre estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `struct Punto p1;`, ¿cómo se accede al miembro `x` de `p1`?",
        opciones: { A: "p1->x", B: "p1.x", C: "p1(x)", D: "p1[x]" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador `.` (punto) se usa para acceder a los miembros de una variable de tipo estructura.",
        unidad: 6, orden: 199, subtema: "6.1. Conceptos básicos sobre estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Se pueden inicializar los miembros de una estructura al declararla?",
        opciones: { A: "No, deben asignarse uno por uno después.", B: "Solo si todos los miembros son `int`.", C: "Sí, usando llaves `{}` con los valores en orden. Ej: `struct Punto p1 = {10, 20};`", D: "No, causa un error de compilación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. C permite la inicialización de estructuras usando una lista de valores entre llaves, en el mismo orden en que se declararon los miembros.",
        unidad: 6, orden: 200, subtema: "6.1. Conceptos básicos sobre estructuras", tituloUnidad: "Estructuras"
    },
    // 6.2. Estructuras y funciones
    {
        pregunta: "¿Se puede pasar una estructura completa como argumento a una función?",
        opciones: { A: "No, solo se pueden pasar punteros a estructuras.", B: "Solo si la estructura es muy pequeña (menos de 4 bytes).", C: "Sí, C permite pasar estructuras por valor (se crea una copia).", D: "No, las funciones solo aceptan tipos básicos (`int`, `char`, etc.)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Al igual que con los `int`, se puede pasar una `struct` completa a una función. La función recibe una *copia* de toda la estructura (paso por valor).",
        unidad: 6, orden: 201, subtema: "6.2. Estructuras y funciones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cuál es la principal desventaja de pasar estructuras grandes por valor?",
        opciones: { A: "No hay desventajas, es lo más eficiente.", B: "El compilador no lo permite.", C: "Es ineficiente, ya que copiar una estructura grande consume tiempo y memoria en la pila.", D: "Puede corromper la estructura original." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si una `struct` ocupa muchos bytes, hacer una copia completa cada vez que se llama a la función puede ser muy costoso en rendimiento.",
        unidad: 6, orden: 202, subtema: "6.2. Estructuras y funciones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cuál es la forma más eficiente de pasar una estructura grande a una función, especialmente si se desea modificarla?",
        opciones: { A: "Pasarla por valor (copia).", B: "Convertirla a un arreglo de `int`.", C: "Pasar un puntero a la estructura (`struct Punto *p`).", D: "Almacenarla en una variable global." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Pasar un puntero solo copia la dirección de memoria (muy rápido) y le da a la función acceso a la estructura *original*, permitiendo modificarla.",
        unidad: 6, orden: 203, subtema: "6.2. Estructuras y funciones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Puede una función devolver una estructura?",
        opciones: { A: "No, las funciones solo pueden devolver tipos básicos o punteros.", B: "Sí, se puede declarar una función que devuelva un `struct` (ej. `struct Punto miFunc();`).", C: "Solo si la estructura no contiene punteros.", D: "No, causa un error de compilación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las funciones en C pueden devolver estructuras completas, aunque, al igual que pasarlas, esto implica una operación de copia.",
        unidad: 6, orden: 204, subtema: "6.2. Estructuras y funciones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `struct Punto *p;`, ¿cómo se accede al miembro `x` usando el puntero `p`?",
        opciones: { A: "p.x", B: "*p.x", C: "p->x", D: "&p.x" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El operador `->` (flecha) es un atajo sintáctico para acceder a miembros a través de un puntero a estructura. Es equivalente a `(*p).x`.",
        unidad: 6, orden: 205, subtema: "6.2. Estructuras y funciones", tituloUnidad: "Estructuras"
    },
    // 6.3. Arreglos de estructuras
    {
        pregunta: "¿Cómo se declara un arreglo de 100 estructuras de tipo `struct Alumno`?",
        opciones: { A: "struct Alumno[100] lista;", B: "struct Alumno lista[100];", C: "struct Alumno *lista[100];", D: "struct Alumno lista(100);" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La sintaxis es la misma que para un arreglo de `int`. Se especifica el tipo (`struct Alumno`), el nombre (`lista`) y el tamaño (`[100]`).",
        unidad: 6, orden: 206, subtema: "6.3. Arreglos de estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `struct Alumno lista[100];`, ¿cómo accedes al miembro `nombre` del primer alumno (índice 0)?",
        opciones: { A: "lista[0]->nombre", B: "lista[0].nombre", C: "lista.nombre[0]", D: "lista[1].nombre" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `lista[0]` es una variable de tipo `struct Alumno` (no un puntero), por lo que se usa el operador `.` (punto) para acceder a sus miembros.",
        unidad: 6, orden: 207, subtema: "6.3. Arreglos de estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cómo se inicializa un arreglo de estructuras al declararlo?",
        opciones: { A: "Es imposible, debe hacerse en un ciclo `for`.", B: "Usando una lista de llaves anidadas. Ej: `... lista[2] = {{1, 'A'}, {2, 'B'}};`", C: "Solo se puede inicializar el primer elemento.", D: "Usando paréntesis `()`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al igual que un arreglo 2D, se usa una lista de inicializadores, donde cada conjunto de llaves internas `{}` inicializa una `struct` del arreglo.",
        unidad: 6, orden: 208, subtema: "6.3. Arreglos de estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cuál es un uso común de un arreglo de estructuras?",
        opciones: { A: "Almacenar datos matemáticos simples.", B: "Para reemplazar punteros.", C: "Representar una colección de registros, como una lista de estudiantes, un inventario, etc.", D: "Para almacenar solo caracteres." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los arreglos de estructuras son ideales para manejar conjuntos de datos del mundo real, donde cada elemento (un estudiante, un producto) tiene múltiples propiedades.",
        unidad: 6, orden: 209, subtema: "6.3. Arreglos de estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `struct Punto lista[10];`, ¿a qué es equivalente `lista + 1`?",
        opciones: { A: "A `lista[1]` (la estructura en el índice 1).", B: "A `&lista[1]` (la dirección de la estructura en el índice 1).", C: "A `lista[0].y` (el segundo miembro del primer elemento).", D: "Es una operación inválida." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `lista` 'decae' a un puntero a `lista[0]`. La aritmética de punteros `lista + 1` avanza `sizeof(struct Punto)` bytes, apuntando a `lista[1]`.",
        unidad: 6, orden: 210, subtema: "6.3. Arreglos de estructuras", tituloUnidad: "Estructuras"
    },
    // 6.4. Apuntadores a estructuras
    {
        pregunta: "Si `struct Punto *p;`, ¿qué operador se usa para acceder a un miembro de la estructura a través del puntero?",
        opciones: { A: ". (punto)", B: "* (asterisco)", C: "& (ampersand)", D: "-> (flecha)" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador flecha (`->`) está diseñado específicamente para desreferenciar un puntero a estructura y acceder a uno de sus miembros.",
        unidad: 6, orden: 211, subtema: "6.4. Apuntadores a estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "La expresión `p->miembro` es un atajo sintáctico para...",
        opciones: { A: "(*p).miembro", B: "&p.miembro", C: "*(p.miembro)", D: "p.miembro" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `p->miembro` es funcionalmente idéntico a desreferenciar el puntero primero `(*p)` y luego usar el operador punto `.` para acceder al miembro.",
        unidad: 6, orden: 212, subtema: "6.4. Apuntadores a estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si tienes `struct Alumno *p;` y un arreglo `struct Alumno lista[10];`, ¿cómo haces que `p` apunte al primer alumno?",
        opciones: { A: "p = lista[0];", B: "p = lista;", C: "p = *lista;", D: "p = &lista;" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El nombre del arreglo `lista` 'decae' a un puntero a su primer elemento (`&lista[0]`), que es exactamente lo que `p` (un `struct Alumno *`) espera.",
        unidad: 6, orden: 213, subtema: "6.4. Apuntadores a estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `struct Alumno *p = lista;` (un arreglo), ¿cómo accedes al `nombre` del *segundo* alumno (índice 1) usando `p`?",
        opciones: { A: "(p+1).nombre", B: "*(p+1).nombre", C: "(p+1)->nombre", D: "p[0].nombre" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `p+1` apunta al segundo elemento del arreglo (`lista[1]`). El operador flecha `->` accede al miembro `nombre` de esa estructura.",
        unidad: 6, orden: 214, subtema: "6.4. Apuntadores a estructuras", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Por qué `(*p).miembro` requiere paréntesis?",
        opciones: { A: "No los requiere, `*p.miembro` es correcto.", B: "Por la precedencia; el operador `.` tiene mayor precedencia que `*`.", C: "Es una convención de estilo.", D: "Para indicar que `p` es un puntero." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Sin paréntesis, `*p.miembro` se evaluaría como `*(p.miembro)`, lo cual es incorrecto. Los paréntesis `(*p)` fuerzan la desreferenciación primero.",
        unidad: 6, orden: 215, subtema: "6.4. Apuntadores a estructuras", tituloUnidad: "Estructuras"
    },
    // 6.5. Estructuras autorreferenciadas
    {
        pregunta: "¿Qué es una 'estructura autorreferenciada'?",
        opciones: { A: "Una estructura que no puede ser modificada.", B: "Una estructura que contiene un miembro que es un puntero a otra estructura del mismo tipo.", C: "Una estructura que se llama a sí misma (recursión).", D: "Una estructura que solo contiene un miembro." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una `struct` que incluye un puntero a sí misma, como `struct Nodo { int dato; struct Nodo *siguiente; };`.",
        unidad: 6, orden: 216, subtema: "6.5. Estructuras autorreferenciadas", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Para qué se usan principalmente las estructuras autorreferenciadas?",
        opciones: { A: "Para crear tipos de datos dinámicos como listas enlazadas, árboles y grafos.", B: "Para almacenar configuraciones.", C: "Para reemplazar arreglos simples.", D: "Para ahorrar memoria." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El puntero al mismo tipo de `struct` es el 'enlace' que permite conectar un nodo con el siguiente, formando cadenas (listas) o ramas (árboles).",
        unidad: 6, orden: 217, subtema: "6.5. Estructuras autorreferenciadas", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Por qué una `struct` no puede contener una *instancia* completa de sí misma?",
        opciones: { A: "Sí puede, es una práctica común.", B: "Porque crearía una definición recursiva de tamaño infinito.", C: "Porque las instancias son más lentas que los punteros.", D: "Porque el compilador no lo soporta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si `struct Nodo` contuviera `struct Nodo otro;`, el compilador no podría calcular su tamaño. Un puntero (`struct Nodo *otro;`) sí es válido porque tiene un tamaño fijo.",
        unidad: 6, orden: 218, subtema: "6.5. Estructuras autorreferenciadas", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "En una lista enlazada simple, ¿qué valor suele tener el puntero 'siguiente' del *último* nodo?",
        opciones: { A: "0", B: "La dirección del primer nodo.", C: "NULL (un puntero nulo).", D: "1" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `NULL` es una macro especial que representa una dirección de memoria inválida. Se usa para señalar el final de la lista.",
        unidad: 6, orden: 219, subtema: "6.5. Estructuras autorreferenciadas", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cómo se define un nodo de un árbol binario usando autorreferencia?",
        opciones: { A: "struct Nodo { int d; struct Nodo *izq, *der; };", B: "struct Nodo { int d; struct Nodo enlace; };", C: "struct Nodo { int d; };", D: "struct Nodo { int d; struct Nodo *siguiente; };" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Un nodo de árbol binario necesita dos punteros autorreferenciados: uno para el sub-árbol izquierdo (`izq`) y otro para el derecho (`der`).",
        unidad: 6, orden: 220, subtema: "6.5. Estructuras autorreferenciadas", tituloUnidad: "Estructuras"
    },
    // 6.6. Asignación Dinámica de memoria
    {
        pregunta: "¿Qué función de `<stdlib.h>` se usa para solicitar un bloque de memoria dinámica?",
        opciones: { A: "alloc()", B: "new()", C: "malloc()", D: "memory()" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `malloc()` (memory allocation) es la función estándar para reservar un número específico de bytes en el 'heap' (montón).",
        unidad: 6, orden: 221, subtema: "6.6. Asignación Dinámica de memoria", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Qué tipo de puntero devuelve `malloc()`?",
        opciones: { A: "Un puntero a `int` (`int *`).", B: "Un puntero a `void` (`void *`).", C: "Un puntero a `char` (`char *`).", D: "Un puntero nulo (`NULL`)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `malloc()` devuelve un puntero genérico `void *`, que puede ser asignado (y usualmente 'casteado') a cualquier tipo de puntero.",
        unidad: 6, orden: 222, subtema: "6.6. Asignación Dinámica de memoria", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Qué función se debe usar para liberar la memoria reservada con `malloc()`?",
        opciones: { A: "free()", B: "delete()", C: "remove()", D: "La memoria se libera sola al salir de la función." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La memoria del 'heap' no es automática. Se debe liberar explícitamente usando `free()` y pasándole el puntero que `malloc()` devolvió.",
        unidad: 6, orden: 223, subtema: "6.6. Asignación Dinámica de memoria", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Qué es una 'fuga de memoria' (memory leak)?",
        opciones: { A: "Acceder a memoria que no te pertenece.", B: "Reservar memoria con `malloc()` y perder la referencia (el puntero) sin haberla liberado con `free()`.", C: "Liberar la misma memoria dos veces.", D: "Usar un puntero `NULL`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si reservas memoria y pierdes el puntero, esa memoria queda 'ocupada' pero inaccesible por el resto de la vida del programa, desperdiciando recursos.",
        unidad: 6, orden: 224, subtema: "6.6. Asignación Dinámica de memoria", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cuál es la sintaxis correcta para reservar memoria para una `struct Punto`?",
        opciones: { A: "struct Punto *p = (struct Punto *)malloc(sizeof(struct Punto));", B: "struct Punto *p = malloc(1);", C: "struct Punto *p = new(struct Punto);", D: "struct Punto *p = malloc(sizeof(p));" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Se pide el tamaño (`sizeof`) del tipo de dato que quieres almacenar, y el `void *` devuelto se 'castea' al tipo de puntero deseado (`struct Punto *`).",
        unidad: 6, orden: 225, subtema: "6.6. Asignación Dinámica de memoria", tituloUnidad: "Estructuras"
    },
    // 6.7. Typedef
    {
        pregunta: "¿Cuál es el propósito de `typedef`?",
        opciones: { A: "Crear un nuevo tipo de dato fundamental.", B: "Definir una variable.", C: "Crear un alias (un sinónimo) para un tipo de dato existente.", D: "Es un tipo de función." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `typedef` se usa para la legibilidad, permitiendo dar nombres más simples a tipos complejos. Ej: `typedef unsigned char BYTE;`",
        unidad: 6, orden: 226, subtema: "6.7. Typedef", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `typedef int Entero;`, ¿qué declara `Entero x;`?",
        opciones: { A: "Un puntero a `int`.", B: "Un `int` (equivalente a `int x;`).", C: "Un alias llamado `x`.", D: "Un error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `typedef` hizo que `Entero` sea un sinónimo de `int`. A partir de ese punto, `Entero x;` es interpretado por el compilador como `int x;`.",
        unidad: 6, orden: 227, subtema: "6.7. Typedef", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cómo se usa `typedef` con una `struct` para evitar escribir `struct Punto` cada vez?",
        opciones: { A: "typedef struct { int x, y; } Punto;", B: "typedef struct Punto { int x, y; };", C: "struct typedef Punto { int x, y; };", D: "typedef Punto { int x, y; };" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `typedef struct { ... } NombreAlias;` define la estructura y el alias en un paso. Ahora puedes declarar variables solo con `Punto p1;`.",
        unidad: 6, orden: 228, subtema: "6.7. Typedef", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cuál es la diferencia entre `typedef struct { ... } Punto;` y `struct Punto { ... };`?",
        opciones: { A: "Ninguna, son idénticas.", B: "La primera crea un alias `Punto`. La segunda crea una etiqueta `struct Punto`.", C: "La primera es para C++, la segunda para C.", D: "La primera es más rápida." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Con `typedef` (A), declaras con `Punto p;`. Con la etiqueta `struct` (B), debes declarar con `struct Punto p;`.",
        unidad: 6, orden: 229, subtema: "6.7. Typedef", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Se puede usar `typedef` para simplificar la declaración de punteros a función?",
        opciones: { A: "No, solo funciona con `struct` e `int`.", B: "Solo si la función devuelve `void`.", C: "Sí, es uno de sus usos más potentes para mejorar la legibilidad.", D: "No, `typedef` no funciona con punteros." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `typedef int (*MiFuncPtr)(char);` crea un alias `MiFuncPtr` que hace mucho más fácil declarar punteros a ese tipo de función.",
        unidad: 6, orden: 230, subtema: "6.7. Typedef", tituloUnidad: "Estructuras"
    },
    // 6.8 Uniones
    {
        pregunta: "¿Qué es una 'unión' (union) en C?",
        opciones: { A: "Es idéntica a una `struct`.", B: "Un tipo de dato que une dos archivos.", C: "Una variable que puede almacenar varios tipos de datos, pero solo *uno a la vez* en el mismo espacio de memoria.", D: "Un puntero a función." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una unión reserva solo la memoria suficiente para su miembro *más grande*. Todos los miembros comparten ese mismo espacio de memoria.",
        unidad: 6, orden: 231, subtema: "6.8 Uniones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `union Data { int i; float f; char c; };`, ¿cuál es el tamaño de la unión?",
        opciones: { A: "La suma de `sizeof(int)` + `sizeof(float)` + `sizeof(char)`.", B: "El tamaño de su miembro más grande (probablemente `sizeof(int)` o `sizeof(float)`).", C: "Cero, hasta que se use.", D: "Siempre 1 byte." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La unión solo reserva espacio para el miembro que más ocupa. Si un `int` ocupa 4 y un `float` 4, el tamaño será 4 (o el que sea mayor).",
        unidad: 6, orden: 232, subtema: "6.8 Uniones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `union Data d; d.f = 3.14; int x = d.i;`, ¿qué valor tendrá `x`?",
        opciones: { A: "3", B: "0", C: "3.14", D: "Un valor 'basura' (la representación en bits de 3.14 interpretada como un `int`)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. Los miembros `i` y `f` comparten la memoria. Al escribir el `float` y luego leer el `int`, estás reinterpretando los bits del `float` como si fueran un `int`.",
        unidad: 6, orden: 233, subtema: "6.8 Uniones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cuál es un uso válido de una `union`?",
        opciones: { A: "Almacenar el nombre, edad y promedio de un alumno al mismo tiempo.", B: "Cuando se sabe que un valor puede ser de varios tipos, pero solo uno a la vez (ahorro de memoria).", C: "Para reemplazar arreglos.", D: "Para almacenar funciones." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las uniones son útiles en `struct` donde un campo puede ser, por ejemplo, un `int` o un `char*`, pero nunca ambos simultáneamente.",
        unidad: 6, orden: 234, subtema: "6.8 Uniones", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cómo se accede a los miembros de una `union`?",
        opciones: { A: "Igual que una `struct`, con los operadores `.` (punto) o `->` (flecha).", B: "Usando paréntesis `d(i)`.", C: "Usando corchetes `d[i]`.", D: "No se pueden acceder, son privados." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Sintácticamente, el acceso a los miembros de una unión es idéntico al de una estructura, usando `.` para variables y `->` para punteros.",
        unidad: 6, orden: 235, subtema: "6.8 Uniones", tituloUnidad: "Estructuras"
    },
    // 6.9. Campos de bits
    {
        pregunta: "¿Qué permite hacer un 'campo de bits' (bit-field) en una `struct`?",
        opciones: { A: "Permite especificar el número exacto de bits que ocupará un miembro.", B: "Crea un arreglo de bits.", C: "Es un sinónimo de `unsigned int`.", D: "Define una función que opera a nivel de bits." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Se usa para empaquetar datos de forma muy compacta, especificando cuántos bits usa un miembro (ej. `unsigned int es_visible : 1;`).",
        unidad: 6, orden: 236, subtema: "6.9. Campos de bits", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Cuál es un uso común de los campos de bits?",
        opciones: { A: "Cálculos de alta precisión con `float`.", B: "Programación de bajo nivel, como drivers o protocolos de red, donde los datos deben ajustarse a un formato de hardware.", C: "Almacenamiento de cadenas de texto.", D: "Reemplazar a las `union`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son ideales cuando necesitas que una `struct` coincida exactamente con la disposición de bits de un registro de hardware o un paquete de red.",
        unidad: 6, orden: 237, subtema: "6.9. Campos de bits", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Qué tipo de dato deben tener los miembros declarados como campos de bits?",
        opciones: { A: "Cualquier tipo (`float`, `double`, etc.).", B: "Solo `char *`.", C: "Tipos enteros (usualmente `unsigned int` o `int`).", D: "Solo `struct`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los campos de bits deben ser de un tipo integral, siendo `unsigned int` el más común y recomendado.",
        unidad: 6, orden: 238, subtema: "6.9. Campos de bits", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "Si `struct { unsigned int flag1 : 1; } s;`, ¿qué valores puede almacenar `s.flag1`?",
        opciones: { A: "Cualquier entero.", B: "0 o 1.", C: "Solo 0.", D: "De 0 a 255." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al especificar `: 1`, se le dice al compilador que este miembro solo usará 1 bit de memoria, por lo que solo puede representar dos valores (0 o 1).",
        unidad: 6, orden: 239, subtema: "6.9. Campos de bits", tituloUnidad: "Estructuras"
    },
    {
        pregunta: "¿Es posible tomar la dirección (`&`) de un miembro que es un campo de bits?",
        opciones: { A: "Sí, funciona igual que con un `int`.", B: "Solo si el campo de bits es mayor a 8 bits.", C: "No, los campos de bits pueden no estar alineados en un byte y no tienen dirección propia.", D: "Sí, pero devuelve un `void *`." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Dado que un campo de bits puede no empezar en un límite de byte (puede ser solo 3 bits en medio de un `int`), no se le puede aplicar el operador de dirección `&`.",
        unidad: 6, orden: 240, subtema: "6.9. Campos de bits", tituloUnidad: "Estructuras"
    },
    // --- UNIDAD 7: Archivos ---
    // 7.1. Introducción a archivos y flujos
    {
        pregunta: "¿Qué es un 'flujo' (stream) en el contexto de E/S (Entrada/Salida) en C?",
        opciones: { A: "Es el archivo físico en el disco duro.", B: "Una abstracción; es un canal de comunicación (un flujo de bytes) entre el programa y un dispositivo (archivo, consola).", C: "Un tipo de dato `float`.", D: "Un puntero a `void`." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un flujo (stream) es la abstracción que usa C para manejar la E/S. `stdin`, `stdout` y los archivos se manejan como flujos de bytes.",
        unidad: 7, orden: 241, subtema: "7.1. Introducción a archivos y flujos", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué tipo de dato se usa para representar un flujo (stream) de archivo?",
        opciones: { A: "int", B: "struct Archivo", C: "FILE * (puntero a FILE)", D: "char *" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El tipo `FILE` (definido en `<stdio.h>`) es una estructura que contiene toda la información del flujo. Siempre se maneja a través de un puntero (`FILE *`).",
        unidad: 7, orden: 242, subtema: "7.1. Introducción a archivos y flujos", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué función se utiliza para abrir un archivo y asociarlo a un flujo?",
        opciones: { A: "open()", B: "fopen()", C: "start()", D: "file_open()" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La función `fopen()` (file open) toma el nombre del archivo y el 'modo' (ej. \"r\" para leer) y devuelve un `FILE *` si tiene éxito.",
        unidad: 7, orden: 243, subtema: "7.1. Introducción a archivos y flujos", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué función se debe llamar siempre después de terminar de usar un archivo abierto con `fopen()`?",
        opciones: { A: "fclose()", B: "close()", C: "end()", D: "free()" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `fclose()` (file close) cierra el flujo, vacía los búferes y libera los recursos asociados al `FILE *`. Es crucial para evitar pérdida de datos.",
        unidad: 7, orden: 244, subtema: "7.1. Introducción a archivos y flujos", tituloUnidad: "Archivos"
    },
    {
        pregunta: "Si `fopen()` no puede abrir un archivo (ej. no existe), ¿qué valor devuelve?",
        opciones: { A: "0", B: "1", C: "Un puntero al inicio del disco.", D: "NULL" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. `fopen()` devuelve `NULL` para indicar un error. Siempre se debe comprobar el puntero devuelto antes de intentar usarlo.",
        unidad: 7, orden: 245, subtema: "7.1. Introducción a archivos y flujos", tituloUnidad: "Archivos"
    },
    // 7.2. Archivos de acceso secuencial (texto)
    {
        pregunta: "¿Qué modo se usa en `fopen()` para abrir un archivo de texto para *lectura*?",
        opciones: { A: "\"w\"", B: "\"r\"", C: "\"a\"", D: "\"rb\"" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El modo `\"r\"` (read) abre un archivo de texto existente para leerlo desde el principio.",
        unidad: 7, orden: 246, subtema: "7.2. Archivos de acceso secuencial (texto)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué modo se usa en `fopen()` para *crear* un archivo de texto para *escritura* (sobrescribiendo si ya existe)?",
        opciones: { A: "\"w\"", B: "\"r\"", C: "\"a\"", D: "\"wb\"" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El modo `\"w\"` (write) crea un archivo nuevo para escribir. Si el archivo ya existe, borra su contenido.",
        unidad: 7, orden: 247, subtema: "7.2. Archivos de acceso secuencial (texto)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué modo se usa en `fopen()` para *añadir* (append) texto al final de un archivo existente?",
        opciones: { A: "\"w\"", B: "\"r\"", C: "\"a\"", D: "\"r+\"" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El modo `\"a\"` (append) abre un archivo para escribir. El cursor se posiciona al final del archivo, permitiendo añadir datos sin borrar lo anterior.",
        unidad: 7, orden: 248, subtema: "7.2. Archivos de acceso secuencial (texto)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué función es similar a `printf` pero escribe en un flujo de archivo?",
        opciones: { A: "fprint()", B: "puts()", C: "fprintf()", D: "file_printf()" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `fprintf()` (file print formatted) funciona igual que `printf`, pero toma un `FILE *` como su primer argumento para indicar a qué flujo escribir.",
        unidad: 7, orden: 249, subtema: "7.2. Archivos de acceso secuencial (texto)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué función es similar a `scanf` pero lee desde un flujo de archivo?",
        opciones: { A: "fscanf()", B: "fscan()", C: "fgets()", D: "file_scanf()" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `fscanf()` (file scan formatted) funciona igual que `scanf`, pero toma un `FILE *` como su primer argumento para indicar de qué flujo leer.",
        unidad: 7, orden: 250, subtema: "7.2. Archivos de acceso secuencial (texto)", tituloUnidad: "Archivos"
    },
    // 7.3. Archivos de acceso aleatorio (binarios)
    {
        pregunta: "¿Cuál es el modo de `fopen()` para abrir un archivo binario para *lectura*?",
        opciones: { A: "\"r\"", B: "\"b\"", C: "\"br\"", D: "\"rb\"" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Se añade la letra `b` (binary) al modo de texto. `\"rb\"` significa 'read binary' (leer binario).",
        unidad: 7, orden: 251, subtema: "7.3. Archivos de acceso aleatorio (binarios)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué modo de `fopen()` abre un archivo binario para *escritura* (creando/sobrescribiendo)?",
        opciones: { A: "\"w\"", B: "\"bw\"", C: "\"wb\"", D: "\"b+\"" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `\"wb\"` (write binary) abre un archivo en modo binario para escritura.",
        unidad: 7, orden: 252, subtema: "7.3. Archivos de acceso aleatorio (binarios)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué función se usa para escribir bloques de datos (como `struct`s) en un archivo binario?",
        opciones: { A: "fprintf()", B: "fputs()", C: "fwrite()", D: "fputc()" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `fwrite()` está diseñada para escribir bloques de memoria 'en crudo' (byte por byte) directamente a un archivo, ideal para datos binarios.",
        unidad: 7, orden: 253, subtema: "7.3. Archivos de acceso aleatorio (binarios)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué función se usa para leer bloques de datos (como `struct`s) desde un archivo binario?",
        opciones: { A: "fscanf()", B: "fgets()", C: "fread()", D: "fgetc()" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `fread()` es la contraparte de `fwrite()`. Lee un número específico de bytes 'en crudo' desde el archivo y los coloca en un bloque de memoria.",
        unidad: 7, orden: 254, subtema: "7.3. Archivos de acceso aleatorio (binarios)", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué función se usa para mover el cursor (indicador de posición) a un punto específico en un archivo (acceso aleatorio)?",
        opciones: { A: "fseek()", B: "fmove()", C: "fjump()", D: "fposition()" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `fseek()` (file seek) permite mover el indicador de posición del flujo a un byte específico, permitiendo leer o escribir en cualquier parte del archivo.",
        unidad: 7, orden: 255, subtema: "7.3. Archivos de acceso aleatorio (binarios)", tituloUnidad: "Archivos"
    },
    // 7.4. Ejemplos de uso
    {
        pregunta: "¿Para qué tipo de datos son más adecuados los archivos de texto?",
        opciones: { A: "Para almacenar imágenes y audio.", B: "Datos que deben ser legibles por humanos y fácilmente editables en un editor de texto simple.", C: "Para almacenar estructuras (`struct`s) de C.", D: "Solo para registros de logs." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los archivos de texto son portables e interoperables, ya que pueden ser leídos por humanos y otros programas que entienden texto (como .txt, .csv, .json).",
        unidad: 7, orden: 256, subtema: "7.4. Ejemplos de uso", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Para qué tipo de datos son más adecuados los archivos binarios?",
        opciones: { A: "Para notas rápidas y configuraciones legibles.", B: "Para datos no textuales (imágenes, audio) o para guardar `struct`s de forma eficiente y rápida.", C: "Solo para código fuente.", D: "Para enviar correos electrónicos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los archivos binarios son más compactos y rápidos de leer/escribir para el programa, ya que guardan la representación exacta de la memoria (ej. un `struct`).",
        unidad: 7, orden: 257, subtema: "7.4. Ejemplos de uso", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Cuál es la principal desventaja de un archivo binario?",
        opciones: { A: "Es muy lento.", B: "Ocupa más espacio que un archivo de texto.", C: "No es legible por humanos y es menos portable entre sistemas con arquitecturas diferentes.", D: "No se puede usar `fseek()` en ellos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si abres un archivo binario en un editor de texto, verás 'basura'. Además, la forma en que un sistema almacena un `int` (ej. 'endianness') puede diferir de otro.",
        unidad: 7, orden: 258, subtema: "7.4. Ejemplos de uso", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué significa que un archivo se abre en modo 'acceso secuencial'?",
        opciones: { A: "Que solo se puede leer el primer byte.", B: "Que los datos deben leerse o escribirse en orden, uno tras otro, desde el principio.", C: "Que se puede saltar a cualquier byte del archivo.", D: "Que el archivo es de texto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El acceso secuencial (como un archivo de texto o una cinta) requiere procesar el contenido en orden. `fscanf` o `fgets` avanzan el cursor secuencialmente.",
        unidad: 7, orden: 259, subtema: "7.4. Ejemplos de uso", tituloUnidad: "Archivos"
    },
    {
        pregunta: "¿Qué significa que un archivo permite 'acceso aleatorio'?",
        opciones: { A: "Que el contenido del archivo es aleatorio.", B: "Que solo se puede usar `rand()` para leer.", C: "Que se puede saltar a cualquier parte del archivo (usando `fseek()`) para leer o escribir.", D: "Que el archivo es binario." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El acceso aleatorio (o directo) permite mover el puntero de archivo a cualquier posición, lo cual es típico de los archivos binarios (como bases de datos).",
        unidad: 7, orden: 260, subtema: "7.4. Ejemplos de uso", tituloUnidad: "Archivos"
    },
];