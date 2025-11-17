// ID del curso
export const ID_PARADIGMAS = "paradigmas";

// 4. 🧠 PARADIGMAS DE LA PROGRAMACIÓN (10 Preguntas Secuenciales Solicitadas)
export const preguntasParadigmas = [
    {
        pregunta: "¿Cuál es el principal punto de estudio en la sección 'Historia y antecedentes' de los lenguajes de programación?",
        opciones: { A: "El análisis de algoritmos para ordenar datos.", B: "La evolución de los lenguajes desde las primeras máquinas hasta los lenguajes modernos de alto nivel.", C: "El desarrollo de hardware de las computadoras.", D: "La aplicación de bases de datos relacionales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El estudio de la historia y antecedentes (B) se centra en la evolución cronológica y los hitos que llevaron a la creación de los lenguajes de programación actuales y sus diferentes paradigmas. (A), (C) y (D) son incorrectos.",
        unidad: 1, orden: 1, subtema: "1.1 Historia y antecedentes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿A qué se refiere el concepto de 'Niveles de descripción' en un lenguaje de programación?",
        opciones: { A: "A la velocidad de procesamiento del intérprete.", B: "A la clasificación de las reglas y la estructura interna del lenguaje (Léxico, Sintaxis, Semántica, Pragmática).", C: "Al nivel de abstracción del hardware.", D: "Al número de versiones que ha tenido el lenguaje." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Niveles de descripción (B) analizan un lenguaje de programación según diferentes perspectivas, cubriendo desde los símbolos básicos (Léxico) hasta su significado y uso en el mundo real (Pragmática).",
        unidad: 1, orden: 2, subtema: "1.2 Niveles de descripción", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción de un lenguaje se ocupa de la gramática y la estructura formal de las declaraciones (cómo se escriben las palabras clave y los símbolos)?",
        opciones: { A: "Semántica.", B: "Pragmática.", C: "Léxico y sintaxis.", D: "Modelado." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El Léxico se refiere a los símbolos básicos (tokens), y la Sintaxis (C) se refiere a las reglas para combinar esos tokens en estructuras válidas (la gramática). (A) es incorrecta, la Semántica es el significado.",
        unidad: 1, orden: 3, subtema: "1.2.1 Léxico y sintaxis", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué describe el nivel de 'Semántica' de un lenguaje de programación?",
        opciones: { A: "La estructura de los símbolos y palabras clave.", B: "El significado de las construcciones válidas y cómo se relacionan con los resultados (qué hace el código).", C: "La forma en que se escriben las declaraciones de control.", D: "El uso de nombres de variables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La Semántica (B) se refiere al significado o la lógica del código (qué acción realiza el programa). La Sintaxis (A) es la estructura formal (cómo se escribe).",
        unidad: 1, orden: 4, subtema: "1.2.2 Semántica", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción, 'Pragmática', se relaciona con el uso práctico del lenguaje y su efectividad en el entorno de desarrollo (utilidad y eficiencia)?",
        opciones: { A: "La verificación de la sintaxis.", B: "El significado de las expresiones.", C: "El contexto humano, económico y técnico del uso del lenguaje.", D: "El proceso de compilación." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La Pragmática (C) se enfoca en la relación entre el lenguaje, sus usuarios (programadores) y el contexto de aplicación (eficiencia, facilidad de uso, herramientas disponibles). (A) y (B) son niveles inferiores.",
        unidad: 1, orden: 5, subtema: "1.2.3 Pragmática", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Cuál es la función principal de un 'Compilador' versus un 'Intérprete'?",
        opciones: { A: "El compilador ejecuta línea por línea; el intérprete traduce el programa completo.", B: "El compilador traduce el código fuente completo a binario antes de ejecutar; el intérprete ejecuta línea por línea.", C: "Ambos hacen exactamente lo mismo.", D: "El compilador solo funciona con lenguajes de tipado dinámico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un Compilador (B) traduce el código de una sola vez a un ejecutable. Un Intérprete ejecuta el código instrucción por instrucción. (A) y (C) son incorrectos. (D) es incorrecto.",
        unidad: 1, orden: 6, subtema: "1.2.4 Compiladores e intérpretes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "En el contexto de POO, ¿qué es una 'Clase'?",
        opciones: { A: "Un objeto ya inicializado en memoria.", B: "La plantilla o molde que define los atributos (datos) y métodos (comportamiento) de un objeto.", C: "Una variable que solo puede almacenar números.", D: "El proceso de herencia entre objetos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Clase (B) es una definición abstracta de una entidad. Es el plano o molde para crear instancias concretas llamadas Objetos. (A) es incorrecta, el objeto es la instancia.",
        unidad: 2, orden: 7, subtema: "2.1. Clases", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de la 'Definición de clase'?",
        opciones: { A: "Realizar la abstracción y el encapsulamiento de una entidad del mundo real.", B: "Definir los costos de mantenimiento del software.", C: "Asegurar que el programa se ejecute solo en el intérprete.", D: "Permitir el uso de herencia múltiple." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La Definición de clase (A) es el mecanismo fundamental de POO para aplicar **abstracción** (centrarse en lo esencial) y **encapsulamiento** (agrupar datos y métodos) de una entidad. (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 8, subtema: "2.1.1. Definición de clase.", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    },
    {
        pregunta: "¿Qué dos elementos componen principalmente a los 'Miembros de una clase'?",
        opciones: { A: "Interfaces y constructores.", B: "Variables de clase (atributos o datos) y métodos (comportamiento).", C: "Polimorfismo y herencia.", D: "Compiladores e intérpretes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los miembros de una clase (B) son los elementos que la definen. Las variables de clase (atributos) almacenan el estado, y los métodos definen el comportamiento o las acciones que la clase puede realizar.",
        unidad: 2, orden: 9, subtema: "2.1.2. Miembros de una clase: variables de clase, métodos", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    },
    {
        pregunta: "¿A qué se refiere la 'Declaración de atributos o datos y su uso'?",
        opciones: { A: "Al proceso de crear un objeto en memoria.", B: "A la especificación de los datos internos del objeto (ej. `nombre`, `edad`) y cómo se inicializan y modifican.", C: "A la definición de los métodos constructores.", D: "A la verificación de la herencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La declaración de atributos (B) implica definir las variables internas (datos) de la clase, incluyendo su nombre, tipo (si aplica) y modificadores de acceso, antes de que sean usadas por los métodos del objeto.",
        unidad: 2, orden: 10, subtema: "2.1.3. Declaración de atributos o datos y su uso", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    }
];