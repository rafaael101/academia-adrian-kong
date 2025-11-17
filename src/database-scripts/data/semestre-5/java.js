// --- I. IDS Y NOMBRES DE CURSOS (Ajusta estos IDs si es necesario) ---
export const ID_JAVA = "java";

// --- ☕ PREGUNTAS DE TALLER DE LENGUAJE JAVA ---
export const preguntasJava = [
    // --- UNIDAD 1: El lenguaje Java ---
    // 1.1. Repaso de conceptos de POO (5 preguntas)
    {
        pregunta: "¿Cuál pilar de la POO permite que una clase 'herede' atributos y métodos de otra clase?",
        opciones: { A: "Encapsulamiento", B: "Abstracción", C: "Herencia", D: "Polimorfismo" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La Herencia (C) permite a una 'clase hija' o 'subclase' reutilizar, extender o modificar el comportamiento definido en una 'clase padre' o 'superclase'.",
        unidad: 1, orden: 1, subtema: "1.1. Repaso de conceptos de POO", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "El concepto de 'ocultar el estado interno' de un objeto y exponer su funcionalidad solo a través de métodos se conoce como:",
        opciones: { A: "Herencia", B: "Encapsulamiento", C: "Polimorfismo", D: "Modularidad" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Encapsulamiento (B) (usando modificadores de acceso como 'private') protege los datos internos de un objeto del acceso no autorizado o la modificación directa.",
        unidad: 1, orden: 2, subtema: "1.1. Repaso de conceptos de POO", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué pilar de la POO permite que un objeto sea tratado como una instancia de su superclase, pero que invoque el método de la subclase?",
        opciones: { A: "Abstracción", B: "Herencia", C: "Encapsulamiento", D: "Polimorfismo" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. El Polimorfismo (D) (literalmente 'muchas formas') permite que un objeto de una subclase responda a un mensaje (llamada a método) de una manera específica, incluso si se hace referencia a él a través de su superclase.",
        unidad: 1, orden: 3, subtema: "1.1. Repaso de conceptos de POO", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "Definir una 'plantilla' o 'molde' para crear objetos se conoce como crear una:",
        opciones: { A: "Clase", B: "Instancia", C: "Variable", D: "Abstracción" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Clase (A) es el plano (blueprint) que define las características (atributos) y comportamientos (métodos) que tendrán los objetos creados a partir de ella.",
        unidad: 1, orden: 4, subtema: "1.1. Repaso de conceptos de POO", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "El proceso de modelar solo los atributos y comportamientos relevantes de una entidad del mundo real, ignorando los detalles innecesarios, es:",
        opciones: { A: "Polimorfismo", B: "Modularidad", C: "Abstracción", D: "Herencia" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La Abstracción (C) es el proceso mental y de diseño de seleccionar qué propiedades y acciones de un objeto son esenciales para el problema que se está resolviendo.",
        unidad: 1, orden: 5, subtema: "1.1. Repaso de conceptos de POO", tituloUnidad: "El lenguaje Java"
    },
    // 1.2. Fundamentos de Java (5 preguntas)
    {
        pregunta: "¿Cuál es el punto de entrada principal para la ejecución de cualquier aplicación Java?",
        opciones: { A: "El constructor de la clase principal.", B: "El método 'start()'.", C: "El método 'public static void main(String[] args)'.", D: "El primer método definido en el archivo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La Máquina Virtual de Java (JVM) busca específicamente la firma 'public static void main(String[] args)' (C) para comenzar la ejecución del programa.",
        unidad: 1, orden: 6, subtema: "1.2. Fundamentos de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "En Java, ¿cuál es la diferencia clave entre un 'tipo de dato primitivo' (ej. int) y un 'tipo de dato de referencia' (ej. String)?",
        opciones: { A: "Los primitivos se crean con 'new', los de referencia no.", B: "Los primitivos almacenan el valor directamente, los de referencia almacenan una dirección de memoria (un puntero).", C: "Los primitivos solo pueden ser números, los de referencia solo texto.", D: "No hay diferencia real, solo sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las variables primitivas (int, double, boolean...) contienen el valor binario. Las variables de referencia (String, Object, o cualquier clase) contienen la dirección de memoria donde se almacena el objeto real.",
        unidad: 1, orden: 7, subtema: "1.2. Fundamentos de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué significa que Java sea 'fuertemente tipado'?",
        opciones: { A: "Requiere que el programador escriba mucho código.", B: "Todas las variables deben tener un tipo declarado (ej. int, String) y no puede cambiarse en tiempo de ejecución.", C: "Solo funciona con tipos de datos complejos.", D: "El tipado se decide en tiempo de ejecución (tipado dinámico)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Java es de 'tipado estático' y 'fuerte', lo que significa que el tipo de cada variable se comprueba en tiempo de compilación (B) y no se puede, por ejemplo, asignar un String a una variable declarada como int.",
        unidad: 1, orden: 8, subtema: "1.2. Fundamentos de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Cuál es el propósito principal de la Máquina Virtual de Java (JVM)?",
        opciones: { A: "Escribir código Java por el programador.", B: "Compilar el código fuente (.java) a código máquina nativo.", C: "Proporcionar un entorno de 'solo texto' (consola).", D: "Ejecutar el 'bytecode' (.class) de Java en cualquier plataforma que tenga una JVM." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. La JVM es la clave del 'Write Once, Run Anywhere'. Interpreta el bytecode (D) (código intermedio independiente de la plataforma) y lo traduce a instrucciones nativas del sistema operativo anfitrión.",
        unidad: 1, orden: 9, subtema: "1.2. Fundamentos de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué palabra clave se utiliza para instanciar un objeto a partir de una clase?",
        opciones: { A: "create", B: "new", C: "instance", D: "alloc" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La palabra clave 'new' (B) se usa para asignar memoria para un nuevo objeto y llamar a su constructor. (Ej: `MiClase obj = new MiClase();`)",
        unidad: 1, orden: 10, subtema: "1.2. Fundamentos de Java", tituloUnidad: "El lenguaje Java"
    },
    // 1.3.1. Genéricos (5 preguntas)
    {
        pregunta: "¿Cuál es el principal beneficio de usar 'Genéricos' (Generics) en Java, como `ArrayList<String>`?",
        opciones: { A: "Hacen que el código se ejecute más rápido.", B: "Proporcionan 'seguridad de tipos' (Type-Safety) en tiempo de compilación.", C: "Permiten usar tipos de datos que no existen.", D: "Reducen el uso de memoria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los genéricos (B) permiten al compilador verificar que solo se están agregando 'Strings' a esa lista. Sin genéricos (`ArrayList`), tendrías que hacer 'casting' manual y correrías el riesgo de 'ClassCastException' en tiempo de ejecución.",
        unidad: 1, orden: 11, subtema: "1.3.1. Genéricos", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "En genéricos, ¿qué significa el 'operador diamante' (`<>`) introducido en Java 7?",
        opciones: { A: "Indica que es una clase genérica.", B: "Es un nuevo tipo de dato.", C: "Permite al compilador inferir el tipo de dato en la instanciación.", D: "Define un método genérico." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. En lugar de escribir `List<String> lista = new ArrayList<String>();`, el operador diamante (C) permite `List<String> lista = new ArrayList<>();`. El compilador infiere que el tipo debe ser `String`.",
        unidad: 1, orden: 12, subtema: "1.3.1. Genéricos", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué significa la sintaxis `public <T> T miMetodo(T parametro)`?",
        opciones: { A: "Es un método que devuelve un tipo 'T' que no existe.", B: "Es la definición de un 'método genérico'.", C: "Es un constructor genérico.", D: "Es una sintaxis inválida en Java." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un método genérico (B). La `<T>` antes del tipo de retorno declara un parámetro de tipo `T`, que luego puede ser usado en los parámetros ( `T parametro` ) y en el retorno ( `T miMetodo` ).",
        unidad: 1, orden: 13, subtema: "1.3.1. Genéricos", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Para qué se utiliza un 'wildcard' (comodín) como `List<?>` en genéricos?",
        opciones: { A: "Para indicar una lista de un tipo desconocido o no especificado.", B: "Para crear una lista que no puede contener elementos.", C: "Para indicar una lista de objetos de tipo 'Object'.", D: "Es un error de sintaxis, siempre debe especificarse un tipo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. El 'unbounded wildcard' `<?>` (A) significa 'una lista de algún tipo desconocido'. Se usa a menudo en parámetros de métodos cuando el tipo exacto de la lista no importa, solo que es una lista.",
        unidad: 1, orden: 14, subtema: "1.3.1. Genéricos", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Cuál es la diferencia entre `List<Object>` y `List<?>`?",
        opciones: { A: "No hay diferencia, son idénticos.", B: "`List<Object>` puede contener cualquier objeto, `List<?>` no puede contener nada.", C: "`List<Object>` es una lista que *contiene* Objects. `List<?>` es una lista de *algún* tipo, pero no sabemos cuál.", D: "`List<?>` es más rápido que `List<Object>`." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. (C) es la distinción clave. A una `List<Object>` puedes añadirle un `String` o un `Integer`. A una `List<?>` (leída), no puedes *añadir* nada (excepto `null`) porque el compilador no sabe qué tipo es seguro agregar.",
        unidad: 1, orden: 15, subtema: "1.3.1. Genéricos", tituloUnidad: "El lenguaje Java"
    },
    // 1.3.2. Excepciones (5 preguntas)
    {
        pregunta: "¿Cuál es el bloque de código utilizado en Java para 'intentar' ejecutar código que podría fallar?",
        opciones: { A: "catch", B: "finally", C: "throw", D: "try" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El bloque `try` (D) se usa para envolver el código que es susceptible de lanzar una excepción (ej. leer un archivo, conectarse a una red).",
        unidad: 1, orden: 16, subtema: "1.3.2. Excepciones", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué bloque de código se ejecuta SIEMPRE después de un bloque `try`, haya ocurrido o no una excepción?",
        opciones: { A: "catch", B: "finally", C: "else", D: "return" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El bloque `finally` (B) está diseñado para código de 'limpieza' (como cerrar archivos o conexiones de red) que debe ejecutarse sin importar si el `try` tuvo éxito o si se lanzó un `catch`.",
        unidad: 1, orden: 17, subtema: "1.3.2. Excepciones", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Cuál es la diferencia entre excepciones 'Checked' (revisadas) y 'Unchecked' (no revisadas)?",
        opciones: { A: "Las 'Checked' son errores graves, las 'Unchecked' son advertencias.", B: "Las 'Checked' deben ser manejadas (con try-catch o throws) obligatoriamente por el compilador, las 'Unchecked' (RuntimeExceptions) no.", C: "Las 'Checked' solo ocurren en I/O, las 'Unchecked' solo en matemáticas.", D: "No hay diferencia, es solo una convención de nombres." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) es la regla. Las 'Checked' (ej. `IOException`) obligan al programador a manejarlas. Las 'Unchecked' (ej. `NullPointerException`, `ArithmeticException`) son errores de lógica que generalmente no se capturan.",
        unidad: 1, orden: 18, subtema: "1.3.2. Excepciones", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué palabra clave se utiliza para 'lanzar' manualmente una nueva excepción?",
        opciones: { A: "try", B: "catch", C: "throw", D: "throws" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `throw` (C) se usa para crear y lanzar una instancia de excepción (ej. `throw new IllegalArgumentException('El valor es inválido');`). `throws` (D) se usa en la firma de un método para declarar que *puede* lanzar una excepción.",
        unidad: 1, orden: 19, subtema: "1.3.2. Excepciones", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Cuál es la superclase de TODOS los errores y excepciones en Java?",
        opciones: { A: "Exception", B: "RuntimeException", C: "Throwable", D: "Error" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `Throwable` (C) es la clase base. Tiene dos subclases principales: `Exception` (para errores que la aplicación puede querer capturar) y `Error` (para errores graves de la JVM que la aplicación no debe intentar manejar).",
        unidad: 1, orden: 20, subtema: "1.3.2. Excepciones", tituloUnidad: "El lenguaje Java"
    },
    // 1.3.3. For mejorado (5 preguntas)
    {
        pregunta: "Dada una `List<String> nombres = ...;`, ¿cuál es la sintaxis del 'for mejorado' (enhanced for-loop) para iterarla?",
        opciones: { A: "for (int i = 0; i < nombres.size(); i++)", B: "for (String nombre : nombres)", C: "for (nombre in nombres)", D: "nombres.forEach(nombre -> ...)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'for mejorado' o 'for-each' (B) simplifica la iteración. Se lee como 'por cada String nombre en la colección nombres'. (A) es el 'for' tradicional. (D) es una expresión lambda (forEach).",
        unidad: 1, orden: 21, subtema: "1.3.3. For mejorado", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué tipo de estructuras de datos se pueden iterar usando el 'for mejorado'?",
        opciones: { A: "Solo arreglos (arrays).", B: "Solo colecciones (como List o Set).", C: "Cualquier objeto que implemente la interfaz 'Iterable' o sea un arreglo.", D: "Solo Mapas (Maps)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El 'for mejorado' funciona con arreglos (ej. `int[]`) y con cualquier objeto que implemente `java.lang.Iterable` (C), lo cual incluye a todas las colecciones estándar como `List`, `Set`, y `Queue`.",
        unidad: 1, orden: 22, subtema: "1.3.3. For mejorado", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Cuál es una limitación del 'for mejorado' comparado con el 'for' tradicional?",
        opciones: { A: "Es mucho más lento.", B: "No se puede usar con genéricos.", C: "No se tiene acceso directo al índice del elemento (ej. 0, 1, 2...).", D: "No se puede usar para iterar hacia atrás." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'for mejorado' (C) oculta el índice para simplificar. Si necesitas el índice ( `i` ), debes usar el 'for' tradicional. (D) también es cierto, pero (C) es la limitación de diseño fundamental.",
        unidad: 1, orden: 23, subtema: "1.3.3. For mejorado", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "Si intentas modificar la colección (ej. `nombres.remove(nombre)`) *dentro* de un 'for mejorado' sobre esa misma colección, ¿qué ocurrirá?",
        opciones: { A: "Funciona perfectamente, la lista se acorta.", B: "Lanza una `ConcurrentModificationException`.", C: "El compilador da un error y no compila.", D: "El elemento se elimina, pero la iteración continúa con el elemento ya eliminado." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. No se puede modificar una colección (añadir o borrar) mientras se itera sobre ella con un 'for mejorado' (o un Iterador estándar). Hacerlo lanza una `ConcurrentModificationException` (B) para prevenir un comportamiento indefinido.",
        unidad: 1, orden: 24, subtema: "1.3.3. For mejorado", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "Dado `int[] numeros = {10, 20, 30};`, ¿cuál es la sintaxis correcta del 'for mejorado'?",
        opciones: { A: "for (int n : numeros)", B: "for (int i = 0; i < numeros.length; i++)", C: "for (n in numeros)", D: "for (int n in numeros.get())" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. (A) es la sintaxis correcta para iterar un arreglo. (B) es el 'for' tradicional, también válido pero no es el 'for mejorado'.",
        unidad: 1, orden: 25, subtema: "1.3.3. For mejorado", tituloUnidad: "El lenguaje Java"
    },
    // 1.3.4. Expresiones lambda (5 preguntas)
    {
        pregunta: "¿Cuál es el propósito principal de las 'Expresiones Lambda' en Java?",
        opciones: { A: "Reemplazar completamente la POO.", B: "Proporcionar una sintaxis concisa para implementar 'interfaces funcionales' (interfaces con un solo método abstracto).", C: "Manejar excepciones de forma más eficiente.", D: "Crear hilos de ejecución (Threads)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las lambdas (B) permiten tratar la funcionalidad como un parámetro de método, o código como datos. (Ej. en lugar de una 'clase anónima' para un `Runnable`, usas `() -> System.out.println('Hola')`).",
        unidad: 1, orden: 26, subtema: "1.3.4. Expesiones lambda", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "Dada una `List<String> lista`, ¿cuál lambda usarías con `lista.forEach()` para imprimir cada elemento?",
        opciones: { A: "lista.forEach(System.out::println);", B: "lista.forEach((s) -> return s;)", C: "lista.forEach(function(s) { print(s); })", D: "lista.forEach(s)" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. (A) es una 'referencia a método', una forma aún más corta de la lambda `(s) -> System.out.println(s)`. Ambas son formas válidas de lambdas para `forEach`.",
        unidad: 1, orden: 27, subtema: "1.3.4. Expesiones lambda", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "Si una interfaz tiene la anotación `@FunctionalInterface`, ¿qué significa?",
        opciones: { A: "Que la interfaz es obsoleta (deprecated).", B: "Que solo puede ser usada por lambdas.", C: "Que el compilador verificará que la interfaz tiene *exactamente un* método abstracto.", D: "Que es una interfaz para funciones matemáticas." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `@FunctionalInterface` (C) es una anotación opcional pero recomendada. Si se usa, el compilador fallará si la interfaz no cumple con el requisito de un solo método abstracto (SAM - Single Abstract Method), asegurando que pueda usarse para lambdas.",
        unidad: 1, orden: 28, subtema: "1.3.4. Expesiones lambda", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "En la sintaxis lambda `(a, b) -> a + b`, ¿qué representan `(a, b)` y `a + b`?",
        opciones: { A: "`(a, b)` son los tipos de datos, `a + b` es el nombre del método.", B: "`(a, b)` son los parámetros del método, `a + b` es el cuerpo (la implementación) que se retorna.", C: "Es una declaración de clase anónima.", D: "Es una forma de crear un 'for mejorado'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) es la estructura básica. `(a, b)` son los parámetros de entrada del método abstracto, `->` separa los parámetros del cuerpo, y `a + b` es la implementación (con un `return` implícito).",
        unidad: 1, orden: 29, subtema: "1.3.4. Expesiones lambda", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué paquete de Java (introducido en Java 8) contiene las interfaces funcionales estándar como `Predicate`, `Function`, `Consumer` y `Supplier`?",
        opciones: { A: "java.lang", B: "java.util", C: "java.util.function", D: "java.io" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El paquete `java.util.function` (C) proporciona las interfaces base más comunes para que no tengamos que definirlas nosotros mismos (ej. `Predicate<T>` es `T -> boolean`, `Function<T, R>` es `T -> R`).",
        unidad: 1, orden: 30, subtema: "1.3.4. Expesiones lambda", tituloUnidad: "El lenguaje Java"
    },
    // 1.4. La API de Java (5 preguntas)
    {
        pregunta: "¿Qué es la 'API de Java' (Application Programming Interface)?",
        opciones: { A: "Es el compilador de Java (javac).", B: "Es una vasta biblioteca de clases y paquetes preconstruidos para realizar tareas comunes.", C: "Es el entorno de desarrollo (IDE) para Java.", D: "Es la sintaxis del lenguaje Java." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La API de Java (B) es la 'Biblioteca de Clases de Java' (JCL) que viene con el JDK. Incluye paquetes como `java.lang`, `java.util` (Colecciones), `java.io` (Entrada/Salida), `java.net` (Redes), etc.",
        unidad: 1, orden: 31, subtema: "1.4. La API de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Qué paquete de la API de Java se importa *automáticamente* en cada clase de Java, sin necesidad de una declaración `import`?",
        opciones: { A: "java.util", B: "java.io", C: "java.lang", D: "java.net" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El paquete `java.lang` (C) se considera tan fundamental (contiene `Object`, `String`, `Integer`, `System`, etc.) que se importa implícitamente en todos los archivos .java.",
        unidad: 1, orden: 32, subtema: "1.4. La API de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "Si necesitas trabajar con fechas y horas en Java moderno (Java 8+), ¿qué paquete de la API deberías usar?",
        opciones: { A: "java.util.Date y java.util.Calendar", B: "java.sql.Timestamp", C: "java.time", D: "java.text.SimpleDateFormat" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La API `java.time` (C) (JSR-310) fue introducida en Java 8 y reemplaza a las antiguas, confusas y no inmutables clases `Date` y `Calendar` (A). `java.time` incluye `LocalDate`, `LocalDateTime`, `Instant`, etc.",
        unidad: 1, orden: 33, subtema: "1.4. La API de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Cuál es la clase base (raíz) de la cual *todas* las clases en Java heredan implícitamente?",
        opciones: { A: "String", B: "Main", C: "Class", D: "Object" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La clase `java.lang.Object` (D) es la raíz de la jerarquía de clases. Si una clase no especifica `extends`, hereda implícitamente de `Object`.",
        unidad: 1, orden: 34, subtema: "1.4. La API de Java", tituloUnidad: "El lenguaje Java"
    },
    {
        pregunta: "¿Para qué se utiliza el paquete `java.math` de la API de Java?",
        opciones: { A: "Para operaciones matemáticas básicas (suma, resta).", B: "Para manejar números de precisión arbitraria (muy grandes o muy precisos).", C: "Para funciones trigonométricas (seno, coseno).", D: "Para dibujar gráficos matemáticos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mientras `java.lang.Math` (C) se ocupa de la trigonometría, `java.math` (B) contiene clases cruciales como `BigInteger` (para enteros más grandes que `long`) y `BigDecimal` (para cálculos financieros precisos, evitando errores de `float`/`double`).",
        unidad: 1, orden: 35, subtema: "1.4. La API de Java", tituloUnidad: "El lenguaje Java"
    },
    
    // --- UNIDAD 2: La API de colecciones ---
    // 2.1. Colecciones (5 preguntas)
    {
        pregunta: "¿Cuál es la interfaz *raíz* de la jerarquía del Java Collections Framework (excluyendo los Mapas)?",
        opciones: { A: "List", B: "Collection", C: "ArrayList", D: "Set" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `java.util.Collection` (B) es la interfaz base. `List` y `Set` son sub-interfaces de `Collection`. `ArrayList` es una implementación de `List`.",
        unidad: 2, orden: 36, subtema: "2.1. Colecciones", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Qué interfaz de colección *no* permite elementos duplicados?",
        opciones: { A: "List", B: "Set", C: "Queue", D: "Map" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La interfaz `Set` (B) está diseñada para modelar el concepto matemático de un 'conjunto'. Si intentas añadir un elemento que ya existe (según `.equals()`), la operación `add()` simplemente devuelve `false`.",
        unidad: 2, orden: 37, subtema: "2.1. Colecciones", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Qué interfaz de colección representa una colección ordenada (una secuencia) que *sí* permite elementos duplicados?",
        opciones: { A: "List", B: "Set", C: "Queue", D: "Map" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La interfaz `List` (A) es una colección ordenada (mantiene el orden de inserción) y permite duplicados. Se accede a los elementos por su índice numérico.",
        unidad: 2, orden: 38, subtema: "2.1. Colecciones", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Cuál es la principal diferencia entre el 'Java Collections Framework' y un 'arreglo' (`int[]`)?",
        opciones: { A: "Los arreglos no pueden almacenar primitivos.", B: "Las colecciones tienen un tamaño dinámico (pueden crecer y encogerse), mientras que los arreglos tienen un tamaño fijo.", C: "Los arreglos son más rápidos para todo.", D: "Las colecciones no pueden almacenar primitivos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un arreglo (ej. `new int[10]`) tiene un tamaño fijo definido en su creación. Una Colección (ej. `ArrayList`) puede crecer dinámicamente (B) a medida que se añaden elementos.",
        unidad: 2, orden: 39, subtema: "2.1. Colecciones", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Qué interfaz se utiliza para iterar (recorrer) los elementos de cualquier colección?",
        opciones: { A: "Iterable", B: "Iterator", C: "Collection", D: "Loop" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El `Iterator` (B) es el objeto que realmente realiza la iteración (con métodos `hasNext()`, `next()`, `remove()`). La interfaz `Iterable` (A) es la que *proporciona* un `Iterator` (a través de su método `iterator()`).",
        unidad: 2, orden: 40, subtema: "2.1. Colecciones", tituloUnidad: "La API de colecciones"
    },
    // 2.2. Colecciones homogéneas y heterogéneas (5 preguntas)
    {
        pregunta: "Una colección definida como `List<String> miLista;` se considera:",
        opciones: { A: "Heterogénea", B: "Homogénea", C: "Inválida", D: "Primitiva" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Gracias a los Genéricos, esta lista es homogénea (B), ya que el compilador garantiza que *solo* contendrá objetos de tipo `String`.",
        unidad: 2, orden: 41, subtema: "2.2. Colecciones homogéneas y heterogéneas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "En Java, antes de los genéricos (Java 5), ¿cómo eran la mayoría de las colecciones (ej. `List lista = new ArrayList()`)?",
        opciones: { A: "Homogéneas (solo de Strings).", B: "Homogéneas (solo de Objects).", C: "Efectivamente heterogéneas (podían contener cualquier tipo de Object).", D: "No existían." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Una `List` 'cruda' (raw type) es en realidad una `List<Object>`. Podías añadir un `Integer`, luego un `String`, luego un `JFrame`. Esto era heterogéneo (C) y peligroso, requiriendo 'casting' manual al recuperar los datos.",
        unidad: 2, orden: 42, subtema: "2.2. Colecciones homogéneas y heterogéneas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Es posible crear una colección heterogénea (que mezcle `Integer` y `String`) usando genéricos de forma segura?",
        opciones: { A: "No, los genéricos lo prohíben.", B: "Sí, usando `List<Object>`. ", C: "Sí, usando `List<?>`.", D: "Sí, usando `List<String, Integer>`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si defines una lista como `List<Object> lista = new ArrayList<>();` (B), puedes legalmente añadir `lista.add(10);` y `lista.add('Hola');` porque tanto `Integer` como `String` son `Object`. Sin embargo, esto rara vez es una buena idea.",
        unidad: 2, orden: 43, subtema: "2.2. Colecciones homogéneas y heterogéneas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de usar colecciones homogéneas (ej. `List<Integer>`) sobre las heterogéneas (ej. `List<Object>`)?",
        opciones: { A: "Usan menos memoria.", B: "Son más rápidas.", C: "Seguridad de tipos (Type-Safety) y eliminación de 'casting' manual.", D: "Permiten elementos nulos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La seguridad de tipos (C) es el beneficio clave. El compilador te detiene si intentas agregar un `String` a una `List<Integer>`, y cuando obtienes un elemento (`.get(i)`), sabes con certeza que es un `Integer`.",
        unidad: 2, orden: 44, subtema: "2.2. Colecciones homogéneas y heterogéneas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "La declaración `List lista;` (sin genéricos) genera una 'advertencia de tipo crudo' (raw type warning). ¿Qué tipo de colección es esta 'lista'?",
        opciones: { A: "Una lista homogénea de tipo `Object`.", B: "Una lista heterogénea de tipo `Object`.", C: "Una lista que no puede contener nada.", D: "Un error de compilación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un 'raw type' (tipo crudo) como `List` es tratado por el compilador como `List<Object>`. Es heterogénea (B) porque puedes agregarle cualquier tipo de objeto, perdiendo la seguridad de tipos.",
        unidad: 2, orden: 45, subtema: "2.2. Colecciones homogéneas y heterogéneas", tituloUnidad: "La API de colecciones"
    },
    // 2.3. Listas (5 preguntas)
    {
        pregunta: "¿Cuál es la diferencia principal entre `ArrayList` y `LinkedList`?",
        opciones: { A: "`ArrayList` es una `List`, `LinkedList` no.", B: "`ArrayList` usa un arreglo subyacente, `LinkedList` usa nodos doblemente enlazados.", C: "`ArrayList` es rápido para inserciones/borrados en el medio, `LinkedList` es lento.", D: "`ArrayList` no permite duplicados, `LinkedList` sí." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) define su estructura interna. Esto implica que `ArrayList` es rápido para accesos aleatorios (`.get(i)`) pero lento para inserciones/borrados en el medio. `LinkedList` es lo opuesto: rápido para inserciones/borrados (si ya tienes el iterador), pero lento para acceso aleatorio.",
        unidad: 2, orden: 46, subtema: "2.3. Listas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Qué implementación de `List` está 'sincronizada' (thread-safe) y es considerada obsoleta en favor de las colecciones concurrentes?",
        opciones: { A: "ArrayList", B: "LinkedList", C: "Vector", D: "CopyOnWriteArrayList" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `Vector` (C) es una implementación antigua (de Java 1.0) que es similar a `ArrayList` pero con todos sus métodos `synchronized`. Esto la hace lenta y generalmente se prefiere `ArrayList` (para un solo hilo) o `CopyOnWriteArrayList` (para concurrencia).",
        unidad: 2, orden: 47, subtema: "2.3. Listas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "Si necesitas una `List` que funcione como una 'pila' (stack), ¿qué implementación es la más adecuada?",
        opciones: { A: "`Stack` (aunque es obsoleta).", B: "Usar una `LinkedList` o `ArrayDeque` (tratándolas como `Deque`).", C: "Un `ArrayList`.", D: "Un `HashSet`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Aunque existe la clase `Stack` (A), es una subclase de `Vector` y se considera obsoleta. La forma moderna de manejar una pila (LIFO) es usar la interfaz `Deque` (Double-Ended Queue) con métodos `push()` y `pop()`, implementada por `LinkedList` o `ArrayDeque` (B).",
        unidad: 2, orden: 48, subtema: "2.3. Listas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Qué operación es *muy rápida* en un `ArrayList` pero *muy lenta* en un `LinkedList`?",
        opciones: { A: "Agregar un elemento al final (`.add(obj)`).", B: "Eliminar el primer elemento (`.remove(0)`).", C: "Obtener un elemento por su índice en el medio (`.get(500)`).", D: "Iterar sobre todos los elementos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `ArrayList` (basado en arreglo) tiene acceso $O(1)$ (constante) a cualquier índice (C). `LinkedList` (basado en nodos) tiene acceso $O(n)$ (lineal), ya que debe recorrer la mitad de la lista (n/2) para llegar al elemento 500.",
        unidad: 2, orden: 49, subtema: "2.3. Listas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Todas las implementaciones de `List` garantizan el orden de los elementos?",
        opciones: { A: "No, solo `ArrayList`.", B: "No, solo `LinkedList`.", C: "Sí, es la definición principal de la interfaz `List`.", D: "No, el orden es aleatorio." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El contrato de la interfaz `List` (C) es que es una colección *ordenada* (una secuencia). Mantiene el orden de inserción (o el orden de clasificación si se clasifica explícitamente).",
        unidad: 2, orden: 50, subtema: "2.3. Listas", tituloUnidad: "La API de colecciones"
    },
    // 2.4. Conjuntos (Sets) (5 preguntas)
    {
        pregunta: "¿Cuál implementación de `Set` utiliza una tabla hash y *no* garantiza ningún orden en sus elementos?",
        opciones: { A: "HashSet", B: "TreeSet", C: "LinkedHashSet", D: "ArrayList" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `HashSet` (A) es la implementación más común. Ofrece rendimiento $O(1)$ (constante) para `add()` y `contains()` (asumiendo un buen `hashCode()`), pero el orden de iteración es impredecible.",
        unidad: 2, orden: 51, subtema: "2.4. Conjuntos", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "Si necesitas un `Set` que recuerde el orden en que se insertaron los elementos, ¿cuál deberías usar?",
        opciones: { A: "HashSet", B: "TreeSet", C: "LinkedHashSet", D: "Vector" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `LinkedHashSet` (C) combina la eficiencia de `HashSet` (tabla hash) con una lista doblemente enlazada que mantiene el orden de inserción. Es ligeramente más lento que `HashSet` pero mantiene el orden.",
        unidad: 2, orden: 52, subtema: "2.4. Conjuntos", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "Si necesitas un `Set` que mantenga los elementos *ordenados* según su 'orden natural' (o un `Comparator`), ¿cuál deberías usar?",
        opciones: { A: "HashSet", B: "TreeSet", C: "LinkedHashSet", D: "PriorityQueue" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `TreeSet` (B) implementa la interfaz `SortedSet`. Almacena los elementos en un árbol rojo-negro, lo que garantiza que siempre estén en orden (ej. alfabético o numérico). Las operaciones son $O(log n)$.",
        unidad: 2, orden: 53, subtema: "2.4. Conjuntos", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "Para que un objeto personalizado (ej. `MiClase`) funcione correctamente dentro de un `HashSet`, ¿qué métodos *debe* implementar (sobrescribir) correctamente?",
        opciones: { A: "toString() y compareTo()", B: "equals() y hashCode()", C: "get() y set()", D: "add() y remove()" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `HashSet` usa `hashCode()` (B) para encontrar el 'bucket' (cubeta) donde debe estar el objeto, y luego usa `equals()` (B) para verificar si el objeto ya existe en ese bucket. Si no se implementan ambos, el `Set` no funcionará.",
        unidad: 2, orden: 54, subtema: "2.4. Conjuntos", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "¿Qué método de un `Set` se utiliza para verificar si un elemento ya existe en el conjunto?",
        opciones: { A: "get(elemento)", B: "exists(elemento)", C: "contains(elemento)", D: "find(elemento)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El método `contains(Object o)` (C) devuelve `true` si el conjunto contiene el elemento especificado, y `false` en caso contrario. Es la operación clave de un `Set`.",
        unidad: 2, orden: 55, subtema: "2.4. Conjuntos", tituloUnidad: "La API de colecciones"
    },
    // 2.5. Mapas (Maps) (5 preguntas)
    {
        pregunta: "¿Qué estructura de datos almacena la interfaz `Map`?",
        opciones: { A: "Una lista de elementos ordenados.", B: "Un conjunto de elementos únicos.", C: "Pares de 'clave-valor' (key-value).", D: "Una cola de tipo FIFO." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un `Map` (C) es una colección que mapea 'claves' únicas a 'valores'. No es parte de la jerarquía `Collection` porque no almacena elementos individuales, sino asociaciones.",
        unidad: 2, orden: 56, subtema: "2.5. Mapas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "En un `Map`, ¿qué característica deben tener las 'claves' (keys)?",
        opciones: { A: "Deben ser `String`.", B: "Deben ser únicas.", C: "Deben ser números enteros.", D: "Deben ser del mismo tipo que los valores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La 'clave' es el identificador del par. Si intentas insertar un par con una clave que ya existe, el `Map` simplemente sobrescribirá el 'valor' antiguo con el nuevo.",
        unidad: 2, orden: 57, subtema: "2.5. Mapas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "De forma similar a `HashSet`, ¿qué implementación de `Map` usa 'hashing' y *no* garantiza el orden?",
        opciones: { A: "HashMap", B: "TreeMap", C: "LinkedHashMap", D: "Hashtable" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `HashMap` (A) es la implementación estándar. Ofrece rendimiento $O(1)$ para `put()` y `get()`, asumiendo que las claves tienen un buen `hashCode()` y `equals()`. El orden de iteración es impredecible.",
        unidad: 2, orden: 58, subtema: "2.5. Mapas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "Si necesitas un `Map` que mantenga las claves ordenadas por 'orden natural' (o un `Comparator`), ¿cuál usarías?",
        opciones: { A: "HashMap", B: "TreeMap", C: "LinkedHashMap", D: "Hashtable" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `TreeMap` (B) implementa `SortedMap`. Almacena las entradas en un árbol rojo-negro, ordenado por las claves. Las operaciones son $O(log n)$.",
        unidad: 2, orden: 59, subtema: "2.5. Mapas", tituloUnidad: "La API de colecciones"
    },
    {
        pregunta: "Si necesitas iterar sobre todas las 'claves' de un `Map<K, V> map`, ¿qué método usarías?",
        opciones: { A: "map.values()", B: "map.keySet()", C: "map.entrySet()", D: "map.keys()" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `map.keySet()` (B) devuelve un `Set<K>` de todas las claves. `map.values()` (A) devuelve una `Collection<V>` de todos los valores. `map.entrySet()` (C) devuelve un `Set<Map.Entry<K, V>>` de los pares clave-valor.",
        unidad: 2, orden: 60, subtema: "2.5. Mapas", tituloUnidad: "La API de colecciones"
    },

    // --- UNIDAD 3: Interfaz gráfica de usuario ---
    // 3.1. Arquitectura de AWT y Swing (Componentes, contenedores, modelos) (5 preguntas)
    {
        pregunta: "¿Cuál es la diferencia fundamental entre los componentes de AWT y los de Swing?",
        opciones: { A: "AWT es para 3D, Swing es para 2D.", B: "Los componentes AWT son 'pesados' (heavyweight), los de Swing son 'ligeros' (lightweight).", C: "AWT solo funciona en Windows, Swing es multiplataforma.", D: "AWT usa XML, Swing usa JSON." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) AWT 'pesado' significa que los componentes AWT dependen de los componentes nativos del SO (peers). Swing 'ligero' significa que los componentes (J-components) son dibujados 100% por Java, dándoles un 'look and feel' personalizable.",
        unidad: 3, orden: 61, subtema: "3.1. Arquitectura de AWT y Swing (Componentes, contenedores, modelos)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "En Swing, ¿qué prefijo tienen casi todos los componentes 'ligeros'?",
        opciones: { A: "AWT (ej. AWTButton)", B: "J (ej. JButton)", C: "FX (ej. FXButton)", D: "S (ej. SButton)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El prefijo 'J' (B) distingue a los componentes de Swing (ej. `JFrame`, `JPanel`, `JButton`, `JLabel`) de sus contrapartes de AWT (`Frame`, `Panel`, `Button`).",
        unidad: 3, orden: 62, subtema: "3.1. Arquitectura de AWT y Swing (Componentes, contenedores, modelos)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "En la arquitectura de Swing, ¿qué es un 'Contenedor'?",
        opciones: { A: "Un componente que almacena datos, como una variable.", B: "Un componente (como `JPanel` o `JFrame`) que puede contener y organizar otros componentes.", C: "Un layout manager.", D: "Un listener de eventos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un contenedor (B) es un componente que agrupa a otros. Los contenedores 'top-level' (como `JFrame`) son la ventana principal, y los contenedores intermedios (como `JPanel`) se usan para organizar componentes dentro de la ventana.",
        unidad: 3, orden: 63, subtema: "3.1. Arquitectura de AWT y Swing (Componentes, contenedores, modelos)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué patrón de diseño utiliza Swing para separar los 'datos' de un componente de su 'vista' (representación gráfica)?",
        opciones: { A: "Singleton", B: "Factory", C: "MVC (Modelo-Vista-Controlador) o 'Model-Delegate'", D: "Observer" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Swing utiliza una variación de MVC (C), a veces llamada 'Separable Model Architecture' o 'Model-Delegate'. Por ejemplo, `JTable` (la Vista) obtiene sus datos de un `TableModel` (el Modelo).",
        unidad: 3, orden: 64, subtema: "3.1. Arquitectura de AWT y Swing (Componentes, contenedores, modelos)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Cuál es el 'contenedor de nivel superior' (top-level container) más común para una aplicación de escritorio Swing?",
        opciones: { A: "JPanel", B: "JButton", C: "JFrame", D: "JDialog" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `JFrame` (C) es la clase que representa la ventana principal de la aplicación, con su barra de título, botones de minimizar, maximizar y cerrar.",
        unidad: 3, orden: 65, subtema: "3.1. Arquitectura de AWT y Swing (Componentes, contenedores, modelos)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    // 3.2. Principales contenedores de Swing (5 preguntas)
    {
        pregunta: "¿Cuál es el contenedor de Swing más utilizado para *agrupar* otros componentes dentro de una ventana?",
        opciones: { A: "JFrame", B: "JWindow", C: "JDialog", D: "JPanel" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `JPanel` (D) es el contenedor 'multipropósito'. Es ligero y se usa para crear áreas y sub-secciones dentro de un `JFrame` u otro contenedor, a menudo para aplicarles diferentes `LayoutManagers`.",
        unidad: 3, orden: 66, subtema: "3.2. Principales contenedores de Swing", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Si necesitas mostrar una ventana emergente (popup) que *bloquea* la interacción con la ventana principal hasta que se cierra, ¿qué contenedor usarías?",
        opciones: { A: "Un `JFrame` modal.", B: "Un `JDialog` modal.", C: "Un `JPanel` modal.", D: "Un `JOptionPane`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `JDialog` (B) está diseñado para ventanas secundarias. Si se establece como 'modal', bloqueará la entrada a la ventana 'padre'. `JOptionPane` (D) es una forma *fácil* de crear un `JDialog` estándar.",
        unidad: 3, orden: 67, subtema: "3.2. Principales contenedores de Swing", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "En un `JFrame`, ¿a qué componente se deben añadir los componentes (como `JButton` o `JPanel`)?",
        opciones: { A: "Directamente al `JFrame` (ej. `frame.add(boton)`).", B: "Al 'Content Pane' del `JFrame` (ej. `frame.getContentPane().add(boton)`).", C: "Al 'Root Pane'.", D: "Al 'Glass Pane'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los contenedores 'top-level' como `JFrame` tienen una estructura interna (Root Pane, Layered Pane...). El contenedor por defecto para los componentes del usuario es el 'Content Pane' (B).",
        unidad: 3, orden: 68, subtema: "3.2. Principales contenedores de Swing", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué contenedor de Swing permite al usuario reposicionar o cerrar 'ventanas internas' (sub-ventanas) dentro de una ventana principal?",
        opciones: { A: "JSplitPane", B: "JTabbedPane", C: "JDesktopPane (usando JInternalFrame)", D: "JScrollPane" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `JDesktopPane` (C) está diseñado para crear aplicaciones MDI (Multiple Document Interface), donde `JInternalFrame`s actúan como 'mini-ventanas' dentro del `JDesktopPane`.",
        unidad: 3, orden: 69, subtema: "3.2. Principales contenedores de Swing", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué contenedor se utiliza para añadir 'barras de desplazamiento' (scrollbars) a un componente (como un `JTextArea` o un `JPanel` grande)?",
        opciones: { A: "JViewport", B: "JScrollBar (directamente)", C: "JScrollPane", D: "JLayeredPane" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `JScrollPane` (C) es un contenedor que envuelve a otro componente (el 'viewport') y automáticamente proporciona barras de desplazamiento horizontal y/o vertical cuando el componente envuelto es más grande que el espacio disponible.",
        unidad: 3, orden: 70, subtema: "3.2. Principales contenedores de Swing", tituloUnidad: "Interfaz gráfica de usuario"
    },
    // 3.3. Componentes de captura y despliegue (5 preguntas)
    {
        pregunta: "¿Qué componente de Swing se utiliza para mostrar texto (que el usuario *no* puede editar)?",
        opciones: { A: "JTextField", B: "JLabel", C: "JTextArea", D: "JEditorPane" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `JLabel` (B) es el componente estándar para mostrar una línea corta de texto o una imagen (o ambos) como etiqueta para otros componentes.",
        unidad: 3, orden: 71, subtema: "3.3. Componentes de captura y despliegue", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Si necesitas que el usuario ingrese una *sola línea* de texto, ¿qué componente usarías?",
        opciones: { A: "JLabel", B: "JTextArea", C: "JTextField", D: "JPasswordField" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `JTextField` (C) es el campo de texto estándar de una sola línea. (D) `JPasswordField` es una subclase de `JTextField` que oculta los caracteres.",
        unidad: 3, orden: 72, subtema: "3.3. Componentes de captura y despliegue", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Para ingresar *múltiples líneas* de texto, ¿qué componente usarías (generalmente envuelto en un `JScrollPane`)?",
        opciones: { A: "JTextField", B: "JLabel", C: "JList", D: "JTextArea" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `JTextArea` (D) es el componente diseñado para la visualización y edición de texto de varias líneas.",
        unidad: 3, orden: 73, subtema: "3.3. Componentes de captura y despliegue", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué componente se usa para mostrar una lista de elementos de la cual el usuario puede seleccionar uno o varios?",
        opciones: { A: "JList", B: "JComboBox", C: "JTree", D: "JTable" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `JList` (A) muestra una lista de elementos en una vista (a menudo dentro de un `JScrollPane`). `JComboBox` (B) es una lista desplegable (dropdown).",
        unidad: 3, orden: 74, subtema: "3.3. Componentes de captura y despliegue", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué componente de despliegue se utiliza para mostrar datos en una cuadrícula (grid) de filas y columnas?",
        opciones: { A: "JList", B: "JTree", C: "JTable", D: "JPanel con GridLayout" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `JTable` (C) es el componente estándar para mostrar datos tabulares. Funciona con un `TableModel` para gestionar los datos.",
        unidad: 3, orden: 75, subtema: "3.3. Componentes de captura y despliegue", tituloUnidad: "Interfaz gráfica de usuario"
    },
    // 3.4. Componentes de Control (5 preguntas)
    {
        pregunta: "¿Cuál es el componente de control más básico, utilizado para que el usuario inicie una acción?",
        opciones: { A: "JCheckBox", B: "JRadioButton", C: "JButton", D: "JSlider" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `JButton` (C) es el botón estándar. El usuario hace clic en él y (generalmente) se dispara un `ActionListener`.",
        unidad: 3, orden: 76, subtema: "3.4. Componentes de Control", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Si quieres ofrecer una opción que puede estar 'activada' o 'desactivada' (como 'Acepto los términos'), ¿qué componente usarías?",
        opciones: { A: "JRadioButton", B: "JButton", C: "JCheckBox", D: "JToggleButton" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `JCheckBox` (C) (casilla de verificación) es una opción binaria independiente. `JToggleButton` (D) es un botón que se queda 'presionado', y `JCheckBox` es una subclase de él.",
        unidad: 3, orden: 77, subtema: "3.4. Componentes de Control", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Si quieres que el usuario elija *una y solo una* opción de un grupo (ej. 'Pequeño', 'Mediano', 'Grande'), ¿qué componentes usarías?",
        opciones: { A: "Un grupo de `JCheckBox`.", B: "Un grupo de `JRadioButton` dentro de un `ButtonGroup`.", C: "Un grupo de `JToggleButton`.", D: "Un `JList`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los `JRadioButton` (B) están diseñados para la selección mutuamente excluyente. Agregarlos a un `ButtonGroup` asegura que solo uno de ellos pueda estar seleccionado a la vez.",
        unidad: 3, orden: 78, subtema: "3.4. Componentes de Control", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué componente de control permite al usuario seleccionar un valor de un rango numérico arrastrando un 'dial'?",
        opciones: { A: "JSpinner", B: "JProgressBar", C: "JSlider", D: "JScrollBar" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `JSlider` (C) permite al usuario seleccionar un valor (ej. volumen, brillo) dentro de un rango definido. `JProgressBar` (B) solo *muestra* un progreso, no lo controla.",
        unidad: 3, orden: 79, subtema: "3.4. Componentes de Control", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué componente de control muestra un 'menú' en la parte superior de un `JFrame`?",
        opciones: { A: "JToolBar", B: "JMenuBar", C: "JPopupMenu", D: "JComboBox" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `JMenuBar` (B) es la barra que contiene los menús (`JMenu` - ej. 'Archivo', 'Editar'), los cuales a su vez contienen los ítems de menú (`JMenuItem` - ej. 'Guardar').",
        unidad: 3, orden: 80, subtema: "3.4. Componentes de Control", tituloUnidad: "Interfaz gráfica de usuario"
    },
    // 3.5. Escuchadores de eventos (Listeners) (5 preguntas)
    {
        pregunta: "¿Qué patrón de diseño utiliza Swing para manejar eventos (como clics de botón)?",
        opciones: { A: "Singleton", B: "Modelo-Vista-Controlador", C: "Patrón 'Observer' (Delegation Event Model)", D: "Factory" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Swing usa el 'Delegation Event Model', que es una forma del patrón Observer (C). Un 'Listener' (Observador) se registra en una 'Fuente' (ej. `JButton`). Cuando la Fuente genera un 'Evento' (ej. `ActionEvent`), notifica a todos sus Listeners registrados.",
        unidad: 3, orden: 81, subtema: "3.5. Escuchadores de eventos (Listeners)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Para manejar el clic de un `JButton`, ¿qué 'Listener' (escuchador) debes añadir al botón?",
        opciones: { A: "MouseListener", B: "KeyListener", C: "ActionListener", D: "ItemListener" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `ActionListener` (C) es el escuchador de eventos de 'acción' de alto nivel. Es usado por `JButton`, `JMenuItem` y `JTextField` (al presionar Enter). Su único método es `actionPerformed(ActionEvent e)`.",
        unidad: 3, orden: 82, subtema: "3.5. Escuchadores de eventos (Listeners)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Si necesitas detectar *específicamente* cuándo el mouse 'entra' o 'sale' del área de un componente, ¿qué 'Listener' usarías?",
        opciones: { A: "MouseListener", B: "MouseMotionListener", C: "ActionListener", D: "FocusListener" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `MouseListener` (A) define métodos para eventos discretos del mouse: `mouseClicked`, `mousePressed`, `mouseReleased`, `mouseEntered`, y `mouseExited`. `MouseMotionListener` (B) es para `mouseDragged` y `mouseMoved`.",
        unidad: 3, orden: 83, subtema: "3.5. Escuchadores de eventos (Listeners)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Para detectar cambios en el estado de un `JCheckBox` o `JRadioButton` (seleccionado/deseleccionado), ¿qué 'Listener' es el más apropiado?",
        opciones: { A: "ActionListener", B: "ChangeListener", C: "ItemListener", D: "FocusListener" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `ItemListener` (C) (con su método `itemStateChanged(ItemEvent e)`) es el diseñado para componentes que tienen un estado de 'ítem' seleccionado o no. (A) `ActionListener` *también* funciona en `JCheckBox`, pero `ItemListener` es más específico para el cambio de estado.",
        unidad: 3, orden: 84, subtema: "3.5. Escuchadores de eventos (Listeners)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Qué es una 'clase adaptadora' (Adapter class) como `MouseAdapter` o `KeyAdapter`?",
        opciones: { A: "Es la interfaz del listener (ej. `MouseListener`).", B: "Es una clase que implementa una interfaz de listener con métodos *vacíos*.", C: "Es un componente visual.", D: "Es un tipo de evento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Las interfaces como `MouseListener` tienen 5 métodos. Si solo te interesa `mouseClicked`, usar una 'clase adaptadora' (ej. `extends MouseAdapter`) te permite sobrescribir *solo* el método `mouseClicked`, sin tener que implementar los otros 4 con cuerpos vacíos.",
        unidad: 3, orden: 85, subtema: "3.5. Escuchadores de eventos (Listeners)", tituloUnidad: "Interfaz gráfica de usuario"
    },
    // 3.6. Layout Managers (5 preguntas)
    {
        pregunta: "¿Cuál es el `LayoutManager` por defecto de un `JPanel`?",
        opciones: { A: "BorderLayout", B: "GridLayout", C: "FlowLayout", D: "BoxLayout" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `FlowLayout` (C) es el 'LayoutManager' por defecto de `JPanel`. Simplemente coloca los componentes en una fila, uno tras otro, y los 'envuelve' (wrap) a la siguiente fila si no caben.",
        unidad: 3, orden: 86, subtema: "3.6. Layout Managers", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Cuál es el `LayoutManager` por defecto del 'Content Pane' de un `JFrame`?",
        opciones: { A: "BorderLayout", B: "GridLayout", C: "FlowLayout", D: "GridBagLayout" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `BorderLayout` (A) es el 'LayoutManager' por defecto del 'Content Pane' (`JFrame`, `JDialog`). Divide el contenedor en 5 regiones: `NORTH`, `SOUTH`, `EAST`, `WEST` y `CENTER`.",
        unidad: 3, orden: 87, subtema: "3.6. Layout Managers", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Si quieres organizar componentes en una 'cuadrícula' (grid) simple, donde todas las celdas tienen el mismo tamaño, ¿qué 'LayoutManager' usarías?",
        opciones: { A: "BorderLayout", B: "GridLayout", C: "FlowLayout", D: "GridBagLayout" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `GridLayout` (B) toma un número de filas y columnas (ej. `new GridLayout(3, 2)`) y distribuye el espacio equitativamente entre todas las celdas.",
        unidad: 3, orden: 88, subtema: "3.6. Layout Managers", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "¿Cuál es el `LayoutManager` más *poderoso* y *complejo* de Swing, que permite organizar componentes en una cuadrícula donde las celdas pueden tener diferentes tamaños y ocupar múltiples filas/columnas?",
        opciones: { A: "BorderLayout", B: "BoxLayout", C: "FlowLayout", D: "GridBagLayout" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. `GridBagLayout` (D) es el más flexible. Utiliza un objeto `GridBagConstraints` para definir cómo debe comportarse cada componente (peso, relleno, anclaje, etc.).",
        unidad: 3, orden: 89, subtema: "3.6. Layout Managers", tituloUnidad: "Interfaz gráfica de usuario"
    },
    {
        pregunta: "Si quieres apilar componentes verticalmente (uno encima de otro), ¿qué `LayoutManager` es una buena opción (a menudo usado con `JPanel`s anidados)?",
        opciones: { A: "Un `BorderLayout` (usando solo `NORTH` y `SOUTH`).", B: "Un `BoxLayout` (con eje Y).", C: "Un `FlowLayout` (no es posible).", D: "Un `GridLayout` (con 1 columna)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `BoxLayout` (B) está diseñado para apilar componentes en una sola fila (eje X) o una sola columna (eje Y). (D) `GridLayout(N, 1)` también funciona, pero `BoxLayout` es más flexible con los tamaños.",
        unidad: 3, orden: 90, subtema: "3.6. Layout Managers", tituloUnidad: "Interfaz gráfica de usuario"
    },

    // --- UNIDAD 4: Entrada y salida ---
    // 4.1. Flujos de entrada y salida de bytes (streams) (5 preguntas)
    {
        pregunta: "¿Cuál es la clase base *abstracta* para todos los flujos (streams) de *entrada* de *bytes* en Java?",
        opciones: { A: "InputStream", B: "Reader", C: "FileInputStream", D: "DataInputStream" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `java.io.InputStream` (A) es la superclase abstracta. Su método principal es `int read()`, que lee un solo byte. `FileInputStream` (C) es una subclase concreta para leer de archivos.",
        unidad: 4, orden: 91, subtema: "4.1. Flujos de entrada y salida de bytes (streams)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Cuál es la clase base *abstracta* para todos los flujos (streams) de *salida* de *bytes* en Java?",
        opciones: { A: "OutputStream", B: "Writer", C: "FileOutputStream", D: "DataOutputStream" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `java.io.OutputStream` (A) es la superclase abstracta. Su método principal es `void write(int b)`, que escribe un solo byte. `FileOutputStream` (C) es una subclase concreta para escribir en archivos.",
        unidad: 4, orden: 92, subtema: "4.1. Flujos de entrada y salida de bytes (streams)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "Las clases `...Stream` (como `InputStream`/`OutputStream`) están diseñadas para manejar:",
        opciones: { A: "Datos binarios (bytes puros).", B: "Datos de texto (caracteres).", C: "Solo archivos.", D: "Solo redes." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los 'Streams' (A) operan a nivel de byte. Son adecuados para cualquier tipo de dato (imágenes, audio, .zip, .class), pero no manejan la codificación de caracteres (ej. UTF-8).",
        unidad: 4, orden: 93, subtema: "4.1. Flujos de entrada y salida de bytes (streams)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué tipo de 'Stream' (un 'decorador') se utiliza para añadir 'buffering' (memoria intermedia) a otro 'stream', mejorando el rendimiento?",
        opciones: { A: "FileInputStream", B: "DataInputStream", C: "BufferedInputStream", D: "ObjectInputStream" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `BufferedInputStream` (C) envuelve a otro `InputStream` (ej. `new BufferedInputStream(new FileInputStream(...))`). Lee datos en 'bloques' (chunks) grandes hacia un buffer interno, haciendo que las lecturas subsecuentes sean más rápidas (leídas desde la RAM en lugar del disco).",
        unidad: 4, orden: 94, subtema: "4.1. Flujos de entrada y salida de bytes (streams)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "Si quieres leer tipos de datos primitivos de Java (ej. `int`, `double`, `boolean`) desde un flujo de bytes, ¿qué 'decorador' de 'Stream' usarías?",
        opciones: { A: "FileInputStream", B: "DataInputStream", C: "BufferedInputStream", D: "ObjectInputStream" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `DataInputStream` (B) envuelve a un `InputStream` y proporciona métodos como `readInt()`, `readDouble()`, `readBoolean()`, `readUTF()`. (Requiere que los datos hayan sido escritos con un `DataOutputStream`).",
        unidad: 4, orden: 95, subtema: "4.1. Flujos de entrada y salida de bytes (streams)", tituloUnidad: "Entrada y salida"
    },
    // 4.2. Flujos de entrada y salida de caracteres (Reader/Writer) (5 preguntas)
    {
        pregunta: "Las clases `Reader` y `Writer` están diseñadas específicamente para manejar:",
        opciones: { A: "Datos binarios (bytes puros).", B: "Datos de texto (caracteres).", C: "Objetos serializados.", D: "Archivos comprimidos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `Reader` y `Writer` (B) son la jerarquía paralela a `InputStream`/`OutputStream`. Operan a nivel de 'carácter' (char), manejando automáticamente la codificación (ej. UTF-8) entre bytes y caracteres.",
        unidad: 4, orden: 96, subtema: "4.2. Flujos de entrada y salida de caracteres (Reader/Writer)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Cuál es la clase base *abstracta* para todos los flujos de *entrada* de *caracteres*?",
        opciones: { A: "InputStream", B: "Reader", C: "FileReader", D: "BufferedReader" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `java.io.Reader` (B) es la superclase abstracta para la lectura de caracteres. Su método `read()` lee un 'char'. `FileReader` (C) es una subclase concreta para leer archivos.",
        unidad: 4, orden: 97, subtema: "4.2. Flujos de entrada y salida de caracteres (Reader/Writer)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué clase 'decoradora' de `Reader` es extremadamente útil porque proporciona el método `readLine()` para leer una línea completa de texto?",
        opciones: { A: "FileReader", B: "InputStreamReader", C: "BufferedReader", D: "StringReader" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `BufferedReader` (C) añade 'buffering' (para eficiencia) y, lo más importante, el método `readLine()` que facilita enormemente la lectura de archivos de texto línea por línea.",
        unidad: 4, orden: 98, subtema: "4.2. Flujos de entrada y salida de caracteres (Reader/Writer)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué clase 'puente' (bridge) se utiliza para *convertir* un `InputStream` (bytes) en un `Reader` (caracteres), especificando una codificación (Charset)?",
        opciones: { A: "InputStreamReader", B: "OutputStreamWriter", C: "FileReader", D: "DataInputStream" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. `InputStreamReader` (A) es la clase 'puente' esencial. Toma un `InputStream` (bytes) y un `Charset` (ej. 'UTF-8') y los 'traduce' a un `Reader` (caracteres).",
        unidad: 4, orden: 99, subtema: "4.2. Flujos de entrada y salida de caracteres (Reader/Writer)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "Si quieres escribir texto (caracteres) en un archivo, ¿qué clase de `Writer` es la más conveniente (a menudo envuelta en un `BufferedWriter` o `PrintWriter`)?",
        opciones: { A: "FileOutputStream", B: "OutputStreamWriter", C: "FileWriter", D: "StringWriter" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `FileWriter` (C) es una clase de conveniencia para escribir caracteres en un archivo, usando la codificación por defecto de la plataforma. (Es una combinación de `FileOutputStream` y `OutputStreamWriter`).",
        unidad: 4, orden: 100, subtema: "4.2. Flujos de entrada y salida de caracteres (Reader/Writer)", tituloUnidad: "Entrada y salida"
    },
    // 4.3. Conversión de información en streams (5 preguntas)
    {
        pregunta: "El proceso de 'envolver' un 'stream' con otro (ej. `new BufferedReader(new FileReader(...))`) se conoce como el patrón:",
        opciones: { A: "Singleton", B: "Factory", C: "Decorator (Decorador)", D: "Adapter (Adaptador)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La API de Java I/O es el ejemplo clásico del patrón Decorador (C). Se empieza con un 'stream' base (ej. `FileInputStream`) y se le 'decora' con funcionalidades adicionales (ej. `BufferedInputStream`, `DataInputStream`).",
        unidad: 4, orden: 101, subtema: "4.3. Conversión de información en streams", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "Si tienes un `InputStream` (bytes) y necesitas tratarlo como `Reader` (caracteres), usas un:",
        opciones: { A: "InputStreamReader", B: "OutputStreamWriter", C: "StreamConverter", D: "ObjectInputStream" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `InputStreamReader` (A) es el 'puente' de bytes (Input) a caracteres (Reader).",
        unidad: 4, orden: 102, subtema: "4.3. Conversión de información en streams", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "Si tienes un `OutputStream` (bytes) y necesitas escribir `String`s (caracteres) en él, usas un:",
        opciones: { A: "InputStreamReader", B: "OutputStreamWriter", C: "StreamConverter", D: "ObjectOutputStream" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `OutputStreamWriter` (B) es el 'puente' de caracteres (Writer) a bytes (Output). Toma los `String`s, los codifica (ej. a UTF-8) y escribe los bytes resultantes en el `OutputStream`.",
        unidad: 4, orden: 103, subtema: "4.3. Conversión de información en streams", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué clase `Writer` es muy conveniente porque proporciona métodos `print()` y `println()` (similares a `System.out`) para escribir texto formateado?",
        opciones: { A: "BufferedWriter", B: "FileWriter", C: "OutputStreamWriter", D: "PrintWriter" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. `PrintWriter` (D) es un decorador de `Writer` de alto nivel que añade los métodos `print()`, `println()` y `printf()`, facilitando la escritura de texto formateado (incluyendo la conversión de primitivos a texto).",
        unidad: 4, orden: 104, subtema: "4.3. Conversión de información en streams", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Por qué es crucial especificar una codificación (ej. `StandardCharsets.UTF_8`) al usar `InputStreamReader` u `OutputStreamWriter`?",
        opciones: { A: "No es crucial, se puede omitir.", B: "Para que el 'stream' sea más rápido.", C: "Para evitar depender de la codificación por defecto de la plataforma, que puede causar corrupción de datos (caracteres 'mojibake').", D: "Para comprimir los datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Si no especificas una codificación, Java usa la del SO (que puede ser 'Cp1252' en Windows o 'UTF-8' en Linux/Mac). Si un archivo creado en un SO se lee en otro, los caracteres (acentos, ñ) pueden corromperse. Usar UTF-8 explícitamente es la mejor práctica.",
        unidad: 4, orden: 105, subtema: "4.3. Conversión de información en streams", tituloUnidad: "Entrada y salida"
    },
    // 4.4. Archivos (5 preguntas)
    {
        pregunta: "En la API de I/O 'clásica' (`java.io`), ¿qué clase se utiliza para *representar* la ruta de un archivo o directorio (pero no su contenido)?",
        opciones: { A: "File", B: "FileInputStream", C: "FileReader", D: "Path" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `java.io.File` (A) es una representación abstracta de una ruta. Se usa para crear, eliminar, renombrar archivos o directorios, y para listar el contenido de directorios. (D) `Path` es la versión moderna de la API NIO.2.",
        unidad: 4, orden: 106, subtema: "4.4. Archivos", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "Si creas un `new File('iarchivo.txt')`, ¿se crea el archivo en el disco?",
        opciones: { A: "Sí, se crea un archivo vacío.", B: "No, solo se crea el objeto `File` en memoria que 'apunta' a esa ruta.", C: "Sí, y se abre un 'stream' para escribir.", D: "Lanza una `IOException` si el archivo no existe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) El objeto `File` es solo una ruta. Para crear el archivo físicamente en el disco, necesitarías llamar a `miArchivo.createNewFile()` o abrir un `FileOutputStream` para él.",
        unidad: 4, orden: 107, subtema: "4.4. Archivos", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué clase de 'stream' se utiliza para leer *bytes* binarios de un archivo?",
        opciones: { A: "FileReader", B: "BufferedReader", C: "FileInputStream", D: "ObjectInputStream" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `FileInputStream` (C) es el 'stream' base para leer bytes puros (binarios) directamente de un archivo.",
        unidad: 4, orden: 108, subtema: "4.4. Archivos", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué clase de 'stream' se utiliza para leer *caracteres* de texto de un archivo (usando la codificación por defecto)?",
        opciones: { A: "FileReader", B: "FileInputStream", C: "DataInputStream", D: "ObjectInputStream" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `FileReader` (A) es la clase de conveniencia para leer texto (caracteres) de un archivo.",
        unidad: 4, orden: 109, subtema: "4.4. Archivos", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "En Java 7+, ¿qué API (conocida como NIO.2) se introdujo como un reemplazo más moderno y robusto para la clase `java.io.File`?",
        opciones: { A: "La interfaz `java.nio.file.Path` y la clase `java.nio.file.Files`.", B: "La clase `java.net.URL`.", C: "La clase `java.io.RandomAccessFile`.", D: "La API `java.util.streams`." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La API 'New I/O 2' (A) (paquete `java.nio.file`) introdujo `Path` (para representar rutas), `Files` (una clase de utilidad para operaciones de archivos como leer, escribir, copiar, mover) y `FileSystem`. Es la API preferida para el manejo de archivos moderno.",
        unidad: 4, orden: 110, subtema: "4.4. Archivos", tituloUnidad: "Entrada y salida"
    },
    // 4.5. Serialización de objetos (persistencia) (5 preguntas)
    {
        pregunta: "¿Qué es la 'serialización' (serialization) de objetos en Java?",
        opciones: { A: "Es el proceso de organizar objetos en un orden de serie (uno tras otro).", B: "Es el proceso de convertir un objeto en memoria a un flujo de bytes (para guardarlo en disco o enviarlo por red).", C: "Es el proceso de convertir un flujo de bytes en un `String`.", D: "Es el proceso de asegurar que un objeto solo tenga un 'número de serie' (ID) único." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La serialización (B) permite 'aplanar' el estado de un objeto (y los objetos que contiene) a una secuencia de bytes. El proceso inverso es la 'deserialización'.",
        unidad: 4, orden: 111, subtema: "4.5. Serialización de objetos (persistencia)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "Para que una clase pueda ser serializada usando el mecanismo por defecto de Java, ¿qué interfaz debe implementar?",
        opciones: { A: "java.io.Serializable", B: "java.io.Externalizable", C: "java.lang.Cloneable", D: "java.io.Serialized" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `java.io.Serializable` (A) es una 'interfaz marcadora' (marker interface). No tiene métodos; simplemente le 'dice' a la JVM que los objetos de esta clase pueden ser serializados.",
        unidad: 4, orden: 112, subtema: "4.5. Serialización de objetos (persistencia)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué 'stream' (decorador) se utiliza para *escribir* un objeto (serializarlo) en un `OutputStream`?",
        opciones: { A: "ObjectOutputStream", B: "DataOutputStream", C: "FileOutputStream", D: "BufferedOutputStream" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `ObjectOutputStream` (A) envuelve a otro `OutputStream` (ej. `FileOutputStream`) y proporciona el método `writeObject(Object o)`.",
        unidad: 4, orden: 113, subtema: "4.5. Serialización de objetos (persistencia)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué 'stream' (decorador) se utiliza para *leer* un objeto (deserializarlo) desde un `InputStream`?",
        opciones: { A: "ObjectInputStream", B: "DataInputStream", C: "FileInputStream", D: "BufferedInputStream" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `ObjectInputStream` (A) envuelve a otro `InputStream` (ej. `FileInputStream`) y proporciona el método `readObject()`, que devuelve un `Object` (requiere casting).",
        unidad: 4, orden: 114, subtema: "4.5. Serialización de objetos (persistencia)", tituloUnidad: "Entrada y salida"
    },
    {
        pregunta: "¿Qué palabra clave se usa para marcar un campo (atributo) de una clase `Serializable` para que *no* sea serializado (se ignore)?",
        opciones: { A: "private", B: "static", C: "transient", D: "volatile" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La palabra clave `transient` (C) se aplica a los campos que no deben (o no pueden) ser serializados. Al deserializar, ese campo se establecerá en su valor por defecto (ej. `null`, 0, `false`).",
        unidad: 4, orden: 115, subtema: "4.5. Serialización de objetos (persistencia)", tituloUnidad: "Entrada y salida"
    },

    // --- UNIDAD 5: Concurrencia ---
    // (ORDEN CORREGIDO: Inicia en 116)
    {
        pregunta: "¿Cuáles son las dos formas principales de 'creación de hilos' (Threads) en Java?",
        opciones: { A: "Implementando la interfaz `Runnable` o heredando de la clase `Thread`.", B: "Usando `try-catch` o `synchronized`.", C: "Usando `Socket` o `ServerSocket`.", D: "Implementando `Serializable` o `Externalizable`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Se puede crear un hilo (A) pasando un objeto que implementa `Runnable` al constructor de `Thread`, o extendiendo la clase `Thread` directamente. (B) es para excepciones/sincronización. (C) es para redes. (D) es para serialización.",
        unidad: 5, orden: 116, subtema: "5.1 Hilos y su creación", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de implementar `Runnable` en lugar de heredar de `Thread`?",
        opciones: { A: "Es más rápido.", B: "Permite que la clase herede de otra clase además de `Thread`.", C: "Usa menos memoria.", D: "Es la única forma de usar hilos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Java no permite herencia múltiple. Al implementar `Runnable` (B), tu clase queda libre para heredar de cualquier otra clase que necesite, lo cual es una mejor práctica de diseño.",
        unidad: 5, orden: 117, subtema: "5.1 Hilos y su creación", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué método se debe implementar obligatoriamente al usar la interfaz `Runnable`?",
        opciones: { A: "start()", B: "run()", C: "execute()", D: "init()" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La interfaz `Runnable` define un solo método abstracto, `public void run()`, que contiene el código que se ejecutará en el nuevo hilo.",
        unidad: 5, orden: 118, subtema: "5.1 Hilos y su creación", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "Si creas un hilo así: `Thread miHilo = new Thread(miRunnable);`, ¿qué hace `miHilo.run()`?",
        opciones: { A: "Inicia un nuevo hilo de ejecución.", B: "Ejecuta el método `run()` en el hilo actual, sin crear un nuevo hilo.", C: "Compila el hilo.", D: "Lanza una `IllegalThreadStateException`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Llamar a `.run()` (B) directamente es un error común; solo invoca el método como cualquier otro, en el mismo hilo. Siempre se debe usar `.start()` para iniciar un nuevo hilo.",
        unidad: 5, orden: 119, subtema: "5.1 Hilos y su creación", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Es válido crear un `Thread` sin un `Runnable`? Ej: `MyThread extends Thread`",
        opciones: { A: "No, siempre se necesita un `Runnable`.", B: "Sí, pero se debe sobrescribir el método `run()` en la clase `MyThread`.", C: "Sí, pero no hará nada.", D: "No, lanzará un error de compilación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Heredar de `Thread` (B) es la segunda forma de crear hilos. En este caso, la propia clase `MyThread` es el hilo y se debe sobrescribir su propio método `run()`.",
        unidad: 5, orden: 120, subtema: "5.1 Hilos y su creación", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué método se invoca para iniciar la 'ejecución' de un hilo (`Thread`) en Java?",
        opciones: { A: "run()", B: "start()", C: "execute()", D: "init()" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se debe llamar a `.start()` (B) para que la JVM inicie un nuevo hilo de ejecución. `start()` luego llamará internamente al método `.run()`.",
        unidad: 5, orden: 121, subtema: "5.2 Ejecución y finalización de hilos", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué hace el método `miHilo.join()`?",
        opciones: { A: "Une dos hilos en uno solo.", B: "Hace que el hilo actual espere hasta que `miHilo` termine su ejecución.", C: "Finaliza `miHilo` inmediatamente.", D: "Pausa `miHilo`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El método `.join()` (B) es fundamental para coordinar hilos, forzando al hilo que llama (ej. `main`) a pausar su ejecución hasta que el hilo `miHilo` haya muerto (finalizado).",
        unidad: 5, orden: 122, subtema: "5.2 Ejecución y finalización de hilos", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Por qué el método `stop()` de `Thread` está obsoleto (deprecated)?",
        opciones: { A: "Porque fue reemplazado por `finish()`.", B: "Porque es inseguro, puede dejar los objetos en un estado inconsistente (corrupto).", C: "Porque solo funciona en Windows.", D: "Porque `start()` ahora también finaliza hilos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `stop()` es inseguro (B) porque libera todos los 'locks' que el hilo poseía, lo que puede corromper datos si el hilo estaba en medio de una operación crítica.",
        unidad: 5, orden: 123, subtema: "5.2 Ejecución y finalización de hilos", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Cuál es la forma recomendada de 'finalizar' un hilo de forma segura?",
        opciones: { A: "Llamar a `System.exit(0)`.", B: "Usar el método `stop()`.", C: "Usar un 'flag' booleano (ej. `volatile boolean running`) que el método `run()` revise periódicamente.", D: "Llamar a `interrupt()` y esperar que el hilo se detenga." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La finalización cooperativa (C) es la forma más segura: el método `run()` (ej. en un `while(running)`) comprueba una variable. Para detenerlo, otro hilo pone `running = false`.",
        unidad: 5, orden: 124, subtema: "5.2 Ejecución y finalización de hilos", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué sucede si llamas a `start()` en un hilo que ya ha sido iniciado?",
        opciones: { A: "Reinicia el método `run()`.", B: "No hace nada.", C: "Lanza una `IllegalThreadStateException`.", D: "Crea un segundo hilo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un hilo solo puede ser iniciado una vez. Intentar llamar a `.start()` por segunda vez (C) resulta en una excepción, ya que el hilo no está en el estado `NEW`.",
        unidad: 5, orden: 125, subtema: "5.2 Ejecución y finalización de hilos", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "En concurrencia, ¿qué significa que un hilo está en estado de 'Bloqueo' (Blocked)?",
        opciones: { A: "El hilo ha terminado su ejecución.", B: "El hilo está esperando para adquirir un monitor (lock) que otro hilo posee.", C: "El hilo está ejecutando código malicioso.", D: "El hilo se está iniciando." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un hilo entra en estado de Bloqueo (B) cuando intenta entrar en un bloque `synchronized` o llamar a un método `synchronized`, pero el 'lock' de ese objeto ya está en posesión de otro hilo.",
        unidad: 5, orden: 126, subtema: "5.3 Bloqueo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Cuál es la diferencia entre el estado `BLOCKED` y `WAITING`?",
        opciones: { A: "Son lo mismo.", B: "BLOCKED es esperar por un 'lock', WAITING es esperar por una notificación (`notify()`).", C: "BLOCKED es por `sleep()`, WAITING es por `join()`.", D: "BLOCKED es un error, WAITING es normal." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `BLOCKED` (B) es específico de la contención por el 'lock' `synchronized`. `WAITING` es cuando el hilo llama a `Object.wait()` o `Thread.join()` y espera activamente una señal externa.",
        unidad: 5, orden: 127, subtema: "5.3 Bloqueo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿El método `Thread.sleep(1000)` pone al hilo en estado `BLOCKED`?",
        opciones: { A: "Sí, es un tipo de bloqueo.", B: "No, lo pone en estado `TIMED_WAITING`.", C: "No, lo pone en estado `WAITING`.", D: "No, lo pone en estado `TERMINATED`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `sleep()` no es un bloqueo por 'lock'. Pone al hilo a 'dormir' (B) por un tiempo específico, liberando la CPU, pero NO libera los 'locks' que posea.",
        unidad: 5, orden: 128, subtema: "5.3 Bloqueo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Un hilo en estado `BLOCKED` consume ciclos de CPU?",
        opciones: { A: "Sí, consume CPU activamente (busy-waiting).", B: "No, el planificador de hilos (scheduler) lo saca de la cola de ejecución.", C: "Solo si está bloqueado por más de 1 segundo.", D: "Sí, pero muy pocos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un hilo bloqueado (B) no es elegible para ser ejecutado por la CPU. El scheduler lo 'congela' y solo lo vuelve a poner en `RUNNABLE` cuando el 'lock' esté disponible.",
        unidad: 5, orden: 129, subtema: "5.3 Bloqueo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué método puede causar que un hilo entre en estado `WAITING` (un tipo de bloqueo indefinido)?",
        opciones: { A: "Object.wait()", B: "Thread.sleep(5000)", C: "Un bloque `synchronized`", D: "El método `run()`" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `Object.wait()` (A) hace que el hilo libere el 'lock' del objeto y se ponga a 'esperar' indefinidamente hasta que otro hilo llame a `notify()` o `notifyAll()` sobre ese mismo objeto.",
        unidad: 5, orden: 130, subtema: "5.3 Bloqueo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué palabra clave (keyword) de Java se utiliza para el 'manejo de la región crítica'?",
        opciones: { A: "volatile", B: "static", C: "transient", D: "synchronized" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La palabra clave `synchronized` (D) se usa para obtener un 'lock' (monitor) sobre un objeto, previniendo que otros hilos entren a la misma sección de código (región crítica) simultáneamente.",
        unidad: 5, orden: 131, subtema: "5.4 Manejo de región crítica (sincronización)", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué es un 'bloque sincronizado' (synchronized block)?",
        opciones: { A: "Un método completo que usa `synchronized`.", B: "Un bloque de código que se sincroniza sobre un objeto específico. Ej: `synchronized(this) { ... }`", C: "Un hilo que se ha bloqueado.", D: "Una variable que solo puede ser accedida por un hilo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un bloque sincronizado (B) permite una sincronización más granular que un método completo, al especificar sobre qué objeto se debe adquirir el 'lock'.",
        unidad: 5, orden: 132, subtema: "5.4 Manejo de región crítica (sincronización)", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "Sincronizar un método (`public synchronized void miMetodo()`) es equivalente a...",
        opciones: { A: "Sincronizar sobre la clase: `synchronized(MyClass.class) { ... }`", B: "No es equivalente a nada.", C: "Sincronizar sobre el objeto 'this': `synchronized(this) { ... }`", D: "Sincronizar sobre un objeto nulo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Cuando se sincroniza un método de instancia (C), el 'lock' que se adquiere es el del monitor del objeto `this` (la instancia actual).",
        unidad: 5, orden: 133, subtema: "5.4 Manejo de región crítica (sincronización)", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué pasa si dos hilos intentan llamar a dos métodos `synchronized` diferentes sobre el *mismo* objeto al mismo tiempo?",
        opciones: { A: "Ambos se ejecutan en paralelo.", B: "El primer hilo ejecuta su método, y el segundo debe esperar (entra en `BLOCKED`).", C: "Lanza una `ConcurrentModificationException`.", D: "Depende del sistema operativo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Ambos métodos intentan adquirir el 'lock' del *mismo* objeto (`this`). Solo uno puede tenerlo a la vez. El segundo hilo (B) quedará bloqueado hasta que el primero termine su método y libere el 'lock'.",
        unidad: 5, orden: 134, subtema: "5.4 Manejo de región crítica (sincronización)", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué es la 'sincronización estática' (`public static synchronized void miMetodo()`)?",
        opciones: { A: "Es inválido, no se puede sincronizar un método estático.", B: "Adquiere el 'lock' del objeto `this`.", C: "Adquiere el 'lock' del objeto `Class` (ej. `MiClase.class`).", D: "Sincroniza todas las instancias de la clase." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Los métodos estáticos no tienen instancia (`this`). Al sincronizarlos (C), el 'lock' que se usa es el del objeto `Class` asociado a esa clase, afectando a *todos* los hilos en *todas* las instancias.",
        unidad: 5, orden: 135, subtema: "5.4 Manejo de región crítica (sincronización)", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué es una 'condición de carrera' (race condition) en concurrencia?",
        opciones: { A: "Cuando dos hilos compiten para ver cuál termina primero.", B: "Un error que ocurre solo cuando se usan redes.", C: "Una situación donde el resultado de una operación depende del orden impredecible en que los hilos completan sus tareas.", D: "El proceso de un hilo 'ganándole' a otro para obtener la CPU." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una condición de carrera (C) ocurre cuando múltiples hilos acceden y manipulan un recurso compartido (como una variable) y el resultado final depende del 'timing' (orden) en que se ejecutan.",
        unidad: 5, orden: 136, subtema: "5.5 Manejo de condiciones de carrera", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "El clásico ejemplo `contador++` (leído como `contador = contador + 1`) es un ejemplo de...?",
        opciones: { A: "Una operación 'atómica' (thread-safe).", B: "Una operación no atómica (propensa a condiciones de carrera).", C: "Un 'deadlock' (interbloqueo).", D: "Un 'memory leak' (fuga de memoria)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `contador++` no es una sola operación, son tres (leer `contador`, sumar 1, escribir `contador`). Si dos hilos lo hacen a la vez (B), pueden sobrescribir el trabajo del otro, causando una condición de carrera.",
        unidad: 5, orden: 137, subtema: "5.5 Manejo de condiciones de carrera", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Cómo se previene la condición de carrera en `contador++`?",
        opciones: { A: "Usando `synchronized` en el bloque que modifica `contador`.", B: "Usando una variable de tipo `double`.", C: "Poniendo el hilo a dormir (`sleep()`).", D: "No se puede prevenir." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Al usar `synchronized` (A), se asegura que la operación 'leer-modificar-escribir' sea atómica, es decir, que ningún otro hilo pueda interferir en medio de la operación.",
        unidad: 5, orden: 138, subtema: "5.5 Manejo de condiciones de carrera", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué alternativa a `synchronized` ofrece el paquete `java.util.concurrent.atomic`?",
        opciones: { A: "Clases como `AtomicInteger` que proveen operaciones atómicas sin 'locks'.", B: "Un nuevo tipo de hilo llamado `AtomicThread`.", C: "Clases para redes más rápidas.", D: "No existe ese paquete." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Clases como `AtomicInteger` (A) usan hardware de bajo nivel (CAS) para garantizar la atomicidad (ej. `incrementAndGet()`) de forma mucho más eficiente que un 'lock' `synchronized`.",
        unidad: 5, orden: 139, subtema: "5.5 Manejo de condiciones de carrera", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "Un 'deadlock' (interbloqueo) es un tipo de condición de carrera?",
        opciones: { A: "Sí, es exactamente lo mismo.", B: "No, un deadlock es cuando dos (o más) hilos se bloquean mutuamente, esperando cada uno un recurso que el otro posee.", C: "No, un deadlock es cuando un hilo se bloquea a sí mismo.", D: "Sí, es una condición de carrera que solo ocurre con archivos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son conceptos diferentes. La condición de carrera es sobre un resultado incorrecto por el 'timing'. El deadlock (B) es sobre el progreso detenido, donde los hilos no pueden avanzar.",
        unidad: 5, orden: 140, subtema: "5.5 Manejo de condiciones de carrera", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un 'estado' válido de un hilo (Thread) en Java (según la API `Thread.State`)?",
        opciones: { A: "NEW", B: "RUNNABLE", C: "TERMINATED", D: "PROCESSING" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Los estados oficiales de un hilo son `NEW`, `RUNNABLE`, `BLOCKED`, `WAITING`, `TIMED_WAITING`, y `TERMINATED`. `PROCESSING` (D) no es un estado oficial de la enumeración `Thread.State`.",
        unidad: 5, orden: 141, subtema: "5.6 Estados de un hilo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿En qué estado se encuentra un hilo justo después de ser creado (ej. `Thread t = new Thread()`) pero antes de llamar a `start()`?",
        opciones: { A: "RUNNABLE", B: "NEW", C: "WAITING", D: "READY" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El hilo existe como objeto (B), pero el sistema operativo aún no ha asignado recursos para su ejecución.",
        unidad: 5, orden: 142, subtema: "5.6 Estados de un hilo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Qué significa el estado `RUNNABLE`?",
        opciones: { A: "Que el hilo está actualmente ejecutándose en la CPU.", B: "Que el hilo está listo para ejecutarse y esperando a que el scheduler le asigne tiempo de CPU.", C: "Ambas A y B son correctas, `RUNNABLE` cubre ambos casos.", D: "Que el método `run()` ha sido llamado." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Para la JVM, `RUNNABLE` (C) significa que el hilo está vivo y es elegible para correr, ya sea que esté *actualmente* corriendo o en la cola de espera de la CPU.",
        unidad: 5, orden: 143, subtema: "5.6 Estados de un hilo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿En qué estado se encuentra un hilo después de que su método `run()` ha finalizado exitosamente?",
        opciones: { A: "WAITING", B: "RUNNABLE", C: "TERMINATED", D: "NEW" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una vez que el método `run()` completa su ejecución (ya sea normalmente o por una excepción), el hilo pasa al estado `TERMINATED` (C) y no puede volver a iniciarse.",
        unidad: 5, orden: 144, subtema: "5.6 Estados de un hilo", tituloUnidad: "Concurrencia"
    },
    {
        pregunta: "¿Cuál es la diferencia entre `WAITING` y `TIMED_WAITING`?",
        opciones: { A: "Ninguna, son idénticos.", B: "`WAITING` es por `wait()`, `TIMED_WAITING` es por `sleep()`.", C: "`WAITING` espera indefinidamente; `TIMED_WAITING` espera por un tiempo específico.", D: "`WAITING` es por `join()`, `TIMED_WAITING` es por `synchronized`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `WAITING` (C) (causado por `wait()` o `join()`) espera una señal (`notify()` o fin del hilo). `TIMED_WAITING` (causado por `sleep()` o `wait(timeout)`) espera un tiempo o una señal.",
        unidad: 5, orden: 145, subtema: "5.6 Estados de un hilo", tituloUnidad: "Concurrencia"
    },

    // --- UNIDAD 6: APLICACIONES PARA REDES ---
    // (ORDEN CORREGIDO: Inicia en 146)
    {
        pregunta: "En 'Redes IP', ¿qué componente identifica de forma única a un dispositivo (host) dentro de una red?",
        opciones: { A: "Una dirección IP", B: "Un Socket", C: "Un número de Puerto (Port)", D: "Un paquete (Packet)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La dirección IP (A) es la etiqueta numérica única que se asigna a cada dispositivo en una red IP para su identificación y enrutamiento.",
        unidad: 6, orden: 146, subtema: "6.1. Redes IP", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué identifica un 'Número de Puerto' en el contexto de Redes IP?",
        opciones: { A: "El dispositivo físico (como la tarjeta de red).", B: "Una aplicación o servicio específico dentro de un dispositivo (ej. puerto 80 para HTTP).", C: "La velocidad de la conexión de red.", D: "La dirección del router." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si la IP identifica la 'casa' (dispositivo), el puerto (B) identifica la 'puerta' o 'departamento' (aplicación, ej. servidor web, base de datos) al que va dirigido el tráfico.",
        unidad: 6, orden: 147, subtema: "6.1. Redes IP", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Cuál es la diferencia principal entre los protocolos TCP y UDP?",
        opciones: { A: "TCP es más rápido pero UDP es más confiable.", B: "TCP es orientado a la conexión y confiable (garantiza entrega); UDP no es orientado a la conexión y no es confiable.", C: "TCP es para archivos grandes, UDP para archivos pequeños.", D: "TCP usa Direcciones IP, UDP usa Direcciones MAC." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. TCP (B) (como una llamada telefónica) establece una conexión y verifica que todos los datos lleguen en orden. UDP (como enviar una postal) simplemente envía los datos sin garantías.",
        unidad: 6, orden: 148, subtema: "6.1. Redes IP", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué clase de Java se usa para representar una Dirección IP?",
        opciones: { A: "java.net.Socket", B: "java.net.URL", C: "java.net.IPAddress", D: "java.net.InetAddress" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. La clase `InetAddress` (D) se utiliza en Java para encapsular tanto direcciones IPv4 como IPv6, y puede usarse para resolver nombres de host (DNS).",
        unidad: 6, orden: 149, subtema: "6.1. Redes IP", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué es 'localhost' (o 127.0.0.1)?",
        opciones: { A: "La dirección IP del router principal.", B: "Una dirección IP especial que siempre se refiere al propio dispositivo (esta máquina).", C: "El nombre del protocolo de red.", D: "Una dirección IP inválida." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'localhost' (B) es una dirección de 'loopback' que permite a un dispositivo comunicarse consigo mismo, muy útil para probar servidores localmente.",
        unidad: 6, orden: 150, subtema: "6.1. Redes IP", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué clase de Java se utiliza para representar un 'URL' (Uniform Resource Locator)?",
        opciones: { A: "InetAddress", B: "Socket", C: "URL", D: "HttpPacket" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La clase `java.net.URL` (C) se usa para encapsular un URL (ej. 'http://www.google.com') y proporciona métodos para interactuar con el recurso.",
        unidad: 6, orden: 151, subtema: "6.2. URLs (parámetros, acceso y envío de información)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué excepción se lanza si intentas crear un `URL` con un formato inválido (ej. 'htp://mal.com')?",
        opciones: { A: "IOException", B: "MalformedURLException", C: "SocketException", D: "InvalidProtocolException" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El constructor de `URL` (B) valida la sintaxis del protocolo y la estructura del URL, lanzando esta excepción (que es una `IOException`) si no es válida.",
        unidad: 6, orden: 152, subtema: "6.2. URLs (parámetros, acceso y envío de información)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Cómo se puede leer el contenido (ej. el HTML) de un objeto `URL`?",
        opciones: { A: "Llamando a `url.read()`.", B: "Abriendo un `InputStream` con `url.openStream()`.", C: "Usando `url.getHtml()`.", D: "No se puede leer, solo sirve para almacenar la dirección." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El método `.openStream()` (B) es un atajo que abre una conexión al URL y devuelve un `InputStream` para leer los datos binarios del recurso.",
        unidad: 6, orden: 153, subtema: "6.2. URLs (parámetros, acceso y envío de información)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué clase se obtiene de `url.openConnection()` que permite 'enviar' información (como un POST)?",
        opciones: { A: "Socket", B: "ServerSocket", C: "URLConnection", D: "DatagramSocket" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. `URLConnection` (C) (o su subclase `HttpURLConnection`) representa la conexión y permite configurarla, como activar la salida (`setDoOutput(true)`) para enviar datos.",
        unidad: 6, orden: 154, subtema: "6.2. URLs (parámetros, acceso y envío de información)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "En el URL `http://test.com/buscar?q=java&t=redes`, ¿qué es `q=java&t=redes`?",
        opciones: { A: "El protocolo", B: "El 'path' (ruta)", C: "El 'query string' (parámetros de consulta)", D: "El 'fragment' (fragmento)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La parte después del `?` (C) se conoce como 'query string' y se usa para enviar parámetros (en pares clave/valor) al servidor.",
        unidad: 6, orden: 155, subtema: "6.2. URLs (parámetros, acceso y envío de información)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "En la API de Sockets de Java (TCP), ¿qué clase se usa en el lado del servidor para escuchar y aceptar 'conexiones' entrantes?",
        opciones: { A: "Socket", B: "ServerSocket", C: "DatagramSocket", D: "URL" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un `ServerSocket` (B) se enlaza a un puerto específico en el servidor y espera (con `.accept()`) a que un cliente `Socket` (A) se conecte.",
        unidad: 6, orden: 156, subtema: "6.3. Sockets conectados (Socket y ServerSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué clase utiliza el 'cliente' para iniciar una conexión TCP a un `ServerSocket`?",
        opciones: { A: "Socket", B: "ServerSocket", C: "DatagramSocket", D: "SocketClient" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El cliente crea una instancia de `Socket` (A), especificando la IP y el puerto del servidor al que desea conectarse. Ej: `new Socket('servidor.com', 8080)`.",
        unidad: 6, orden: 157, subtema: "6.3. Sockets conectados (Socket y ServerSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué método del `ServerSocket` bloquea la ejecución del servidor hasta que un cliente se conecta?",
        opciones: { A: "listen()", B: "connect()", C: "accept()", D: "wait()" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El método `.accept()` (C) es un método bloqueante. El hilo del servidor se detendrá en esa línea, esperando, hasta que un cliente se conecte, momento en el que `accept()` devuelve un `Socket` para comunicarse.",
        unidad: 6, orden: 158, subtema: "6.3. Sockets conectados (Socket y ServerSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Cómo se envían y reciben datos a través de un `Socket` (TCP)?",
        opciones: { A: "Usando `socket.send()` y `socket.receive()`.", B: "Usando `socket.getInputStream()` y `socket.getOutputStream()`.", C: "Usando `socket.write()` y `socket.read()`.", D: "Usando `DatagramPacket`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Sockets TCP (B) funcionan con flujos (Streams). Se obtiene un `InputStream` para leer lo que envía el otro extremo y un `OutputStream` para escribirle.",
        unidad: 6, orden: 159, subtema: "6.3. Sockets conectados (Socket y ServerSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "Los `Socket` y `ServerSocket` se utilizan para el protocolo...",
        opciones: { A: "TCP (orientado a la conexión y confiable).", B: "UDP (no orientado a la conexión).", C: "HTTP (solo para web).", D: "IP (para enrutamiento)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Estas dos clases son la implementación de Java para comunicaciones TCP (A), que establecen una conexión bidireccional y confiable entre cliente y servidor.",
        unidad: 6, orden: 160, subtema: "6.3. Sockets conectados (Socket y ServerSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué clases se utilizan para comunicaciones UDP (Sockets desconectados)?",
        opciones: { A: "Socket y ServerSocket", B: "DatagramSocket y DatagramPacket", C: "UDPSocket y UDPServer", D: "URL y URLConnection" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Para UDP, que es 'sin conexión', se usa `DatagramSocket` (B) para enviar y recibir, y `DatagramPacket` para encapsular los datos y la dirección de destino/origen.",
        unidad: 6, orden: 161, subtema: "6.4. Sockets desconectados (DatagramSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Por qué se dice que UDP es 'desconectado'?",
        opciones: { A: "Porque solo funciona sin internet.", B: "Porque no establece una conexión formal (handshake) antes de enviar datos.", C: "Porque siempre falla la conexión.", D: "Porque es solo para enviar, no para recibir." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. A diferencia de TCP, UDP (B) no hace un 'apretón de manos' de 3 vías. Simplemente 'dispara' el paquete de datos a la dirección de destino y se 'olvida' de él.",
        unidad: 6, orden: 162, subtema: "6.4. Sockets desconectados (DatagramSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿Qué información debe contener un `DatagramPacket` para poder ser enviado?",
        opciones: { A: "Solo los datos (bytes).", B: "Los datos (bytes), la dirección IP de destino y el puerto de destino.", C: "Solo la dirección IP de destino.", D: "El `Socket` del cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Como no hay una 'conexión' preestablecida, cada paquete (B) debe ser autosuficiente y llevar toda la información de enrutamiento (datos, IP y puerto) consigo.",
        unidad: 6, orden: 163, subtema: "6.4. Sockets desconectados (DatagramSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿UDP (DatagramSocket) garantiza que los paquetes lleguen en orden?",
        opciones: { A: "Sí, siempre llegan en el orden en que se enviaron.", B: "Sí, pero solo si la red es rápida.", C: "No, los paquetes pueden llegar desordenados, duplicados o no llegar en absoluto.", D: "No, pero garantiza que si llegan, llegan en orden." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. UDP no ofrece ninguna garantía (C). Es rápido y ligero, pero la aplicación que lo usa es responsable de manejar paquetes perdidos o desordenados.",
        unidad: 6, orden: 164, subtema: "6.4. Sockets desconectados (DatagramSocket)", tituloUnidad: "Aplicaciones para redes"
    },
    {
        pregunta: "¿En qué tipo de aplicaciones se prefiere UDP (DatagramSocket) sobre TCP?",
        opciones: { A: "Banca en línea, donde la confiabilidad es clave.", B: "Descarga de archivos grandes.", C: "Streaming de video o juegos en línea, donde la velocidad es más importante que la pérdida ocasional de un paquete.", D: "Correo electrónico (SMTP)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. En streaming o juegos (C), es mejor perder un frame de video (un paquete) y seguir adelante, que detener toda la transmisión (como haría TCP) para recuperar ese paquete perdido.",
        unidad: 6, orden: 165, subtema: "6.4. Sockets desconectados (DatagramSocket)", tituloUnidad: "Aplicaciones para redes"
    }
];
