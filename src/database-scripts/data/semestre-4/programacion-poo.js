// ID del curso
export const ID_POO = "programacion-poo";

// 3. 🔷 PROGRAMACIÓN ORIENTADA A OBJETOS (POO) (10 Preguntas Secuenciales - Primeros 10 Subtemas)
export const preguntasPOO = [
    {
        pregunta: "¿Cuál es el concepto principal de 'El paradigma de OO' y su ventaja principal?",
        opciones: { A: "Se enfoca en la secuencia de comandos (procedimientos).", B: "Modelar el mundo real combinando datos y comportamiento en Objetos (reutilización y mantenimiento).", C: "Programar usando funciones inmutables.", D: "Usar un lenguaje de modelado estático (ej. C)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El paradigma de OO (B) se centra en la abstracción del mundo real usando **Objetos** (instancias de Clases) para mejorar la modularidad, reutilización y mantenimiento del software. (A) es incorrecta, eso es programación procedimental.",
        unidad: 1, orden: 1, subtema: "1.1. El paradigma de OO, sus principales conceptos y ventajas", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué rol juega 'El paradigma de OO y las fases de desarrollo de software'?",
        opciones: { A: "Solo afecta la fase de codificación.", B: "Aplica únicamente a la fase de pruebas (testing).", C: "Influye en todas las fases, desde el análisis y diseño (modelado) hasta la implementación y mantenimiento.", D: "Reemplaza completamente el ciclo de vida en cascada." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El enfoque OO (C) influye en todas las fases del desarrollo de software, comenzando desde el **Análisis y Diseño** (modelado de clases y objetos) hasta la implementación, facilitando la trazabilidad de los requerimientos.",
        unidad: 1, orden: 2, subtema: "1.2. El paradigma de OO y las fases de desarrollo de software", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cuál es una característica fundamental de los 'Lenguajes de programación orientada a objetos' (ej. Java, C#, Python, C++)?",
        opciones: { A: "No tienen punteros.", B: "Soportan los pilares de POO (Abstracción, Encapsulamiento, Herencia, Polimorfismo).", C: "Solo funcionan con sistemas operativos Unix.", D: "Son lenguajes de bajo nivel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un lenguaje de POO (B) se distingue por su capacidad de soportar los cuatro pilares fundamentales del paradigma (Clases, Objetos, Encapsulamiento, Herencia, Polimorfismo). (D) es incorrecta, son lenguajes de alto nivel.",
        unidad: 1, orden: 3, subtema: "1.3. Lenguajes de programación orientada a objetos", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué herramienta o técnica se usa en el 'Modelado orientado a objetos' para visualizar las clases, objetos y sus relaciones (ej. herencia, composición)?",
        opciones: { A: "Diagramas de flujo.", B: "El lenguaje UML (Unified Modeling Language).", C: "El código fuente en su versión final.", D: "Tablas de bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Modelado Orientado a Objetos (B) se realiza a través de lenguajes como UML (Lenguaje de Modelado Unificado), cuyos diagramas (como el Diagrama de Clases) ayudan a visualizar la estructura del sistema antes de codificar.",
        unidad: 1, orden: 4, subtema: "1.4. Modelado orientado a objetos", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué es una 'Clase' en el contexto de POO (Unidad II)?",
        opciones: { A: "Un objeto ya inicializado.", B: "La plantilla o molde que describe los atributos y métodos comunes de un conjunto de objetos.", C: "Un método que devuelve un valor.", D: "Una variable con alcance global." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Clase (B) es la definición o abstracción de una entidad. Es el molde para crear Objetos (instancias). (A) es incorrecta, el Objeto es la instancia.",
        unidad: 2, orden: 5, subtema: "2.1. Clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es el propósito de la 'Definición de clase'?",
        opciones: { A: "Ocultar todos los métodos de la clase.", B: "Especificar los datos que la clase contendrá (atributos) y el comportamiento que podrá realizar (métodos).", C: "Limitar la memoria que el objeto puede consumir.", D: "Crear una instancia concreta de la clase." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La Definición de clase (B) es la declaración formal que establece qué tipo de información (atributos) y qué acciones (métodos) pertenecen a esa entidad abstracta. (D) es incorrecta, la creación de la instancia se hace con el constructor.",
        unidad: 2, orden: 6, subtema: "2.1.1. Definición de clase.", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué diferencia a una 'variable de clase' de un 'método' dentro de una clase?",
        opciones: { A: "La variable almacena datos, el método describe el comportamiento o la acción.", B: "Ambos describen el comportamiento.", C: "La variable siempre es pública, el método es privado.", D: "La variable es mutable, el método es inmutable." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Miembros de una clase se dividen en Atributos (variables de clase/instancia) que representan los datos o el estado (A), y Métodos que representan las operaciones o el comportamiento. (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 7, subtema: "2.1.2. Miembros de una clase: variables de clase, métodos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la 'Declaración de atributos o datos y su uso', ¿qué se debe considerar sobre el tipo de dato en lenguajes como Java o C#?",
        opciones: { A: "El tipo se infiere automáticamente (tipado dinámico).", B: "El tipo debe ser declarado explícitamente (tipado estático) para definir la capacidad de memoria del atributo.", C: "Todos los atributos son de tipo `String`.", D: "Los atributos no pueden ser declarados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En lenguajes de POO de tipado estático (B), la declaración de atributos requiere especificar el tipo (ej. `int edad;`) para que el compilador reserve la memoria correcta y aplique las reglas de uso. (A) es incorrecta, eso es Python o JavaScript.",
        unidad: 2, orden: 8, subtema: "2.1.3. Declaración de atributos o datos y su uso", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué definen los 'Modificadores aplicables en la declaración de clases'?",
        opciones: { A: "El color del texto en la clase.", B: "Las reglas sobre cómo otras clases pueden heredar de ella o acceder a sus miembros (ej. `public`, `private`, `final`).", C: "La versión del compilador a usar.", D: "El número máximo de métodos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los modificadores (B) son palabras clave que establecen restricciones, como si una clase puede ser heredada (`final` en Java) o si puede ser accedida desde cualquier parte del programa (`public` o `internal`).",
        unidad: 2, orden: 9, subtema: "2.1.4. Modificadores aplicables en la declaración de clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es la principal distinción entre 'Métodos' y 'Operaciones'?",
        opciones: { A: "Método es la implementación concreta de una Operación en una clase.", B: "Operación es la implementación concreta de un Método en una clase.", C: "Método es un concepto de diseño, Operación es un concepto de herencia.", D: "No existe distinción, son sinónimos perfectos." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. En el modelado OO (UML), una **Operación** es el servicio o función abstracta que una clase *puede* realizar. Un **Método** (A) es la implementación concreta o el código que realiza esa operación en un lenguaje de programación específico. (B) invierte la relación.",
        unidad: 2, orden: 10, subtema: "2.2. Métodos y operaciones", tituloUnidad: "Abstracción y encapsulamiento"
    }
];