// ID del curso
export const ID_POO = "programacion-poo";

export const preguntasPOO = [
   // --- UNIDAD 1: Paradigma de orientación a objetos ---

    // 1.1. El paradigma de OO, sus principales conceptos y ventajas
    {
        pregunta: "¿Qué es la 'Programación Orientada a Objetos' (OOP)?",
        opciones: { A: "Un paradigma basado en 'funciones' puras (Funcional).", B: "Un paradigma basado en 'objetos' que combinan 'estado' (datos) y 'comportamiento' (métodos).", C: "Un paradigma basado en 'comandos' secuenciales (Imperativo).", D: "Un paradigma basado en 'hechos' lógicos (Lógico)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la definición central de la OOP. (A) es Programación Funcional. (C) es Imperativo/Procedural. (D) es Programación Lógica.",
        unidad: 1, orden: 1, subtema: "1.1 Conceptos y ventajas", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué pilar de la OOP describe el 'ocultamiento de la implementación' (implementation hiding)?",
        opciones: { A: "Herencia.", B: "Polimorfismo.", C: "Abstracción.", D: "Encapsulamiento." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). El Encapsulamiento agrupa datos y métodos, y (usando 'private') oculta el 'cómo' funciona. (A) es reutilización. (B) es 'muchas formas'. (C) es 'mostrar lo esencial'.",
        unidad: 1, orden: 2, subtema: "1.1 Conceptos y ventajas", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué pilar de la OOP permite que una 'subclase' (hijo) adquiera los atributos y métodos de una 'superclase' (padre)?",
        opciones: { A: "Herencia (Inheritance).", B: "Polimorfismo (Polymorphism).", C: "Abstracción (Abstraction).", D: "Encapsulamiento (Encapsulation)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el pilar de la 'reutilización' (relación 'ES-UN'). (B) es 'muchas formas'. (C) es 'mostrar lo esencial'. (D) es 'ocultar datos'.",
        unidad: 1, orden: 3, subtema: "1.1 Conceptos y ventajas", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué pilar de la OOP permite que un objeto sea tratado como una instancia de su superclase (ej. `Animal a = new Perro()`)?",
        opciones: { A: "Herencia.", B: "Polimorfismo.", C: "Abstracción.", D: "Encapsulamiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Polimorfismo ('muchas formas') permite que 'Perro' y 'Gato' respondan al método `hacerSonido()` de 'Animal' de formas diferentes (Sobrescritura). (A) es el mecanismo base. (C) y (D) son otros pilares.",
        unidad: 1, orden: 4, subtema: "1.1 Conceptos y ventajas", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cuál es una ventaja *clave* de la OOP sobre la programación procedural?",
        opciones: { A: "Es más rápida en ejecución.", B: "Usa menos memoria.", C: "Facilita la 'reutilización' (Herencia) y la 'mantenibilidad' (Encapsulamiento).", D: "No usa variables." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La OOP gestiona mejor la complejidad. (A) es falso (OOP suele tener una ligera sobrecarga). (B) es falso (OOP suele usar más memoria). (D) es falso.",
        unidad: 1, orden: 5, subtema: "1.1 Conceptos y ventajas", tituloUnidad: "Paradigma de orientación a objetos"
    },

    // 1.2. El paradigma de OO y las fases de desarrollo de software
    {
        pregunta: "¿Cómo ayuda la OOP en la fase de 'Análisis' del software?",
        opciones: { A: "Permite escribir el código fuente directamente.", B: "Ayuda a 'modelar' el dominio del problema usando 'objetos' del mundo real (ej. 'Cliente', 'Factura').", C: "Define la velocidad del servidor.", D: "No ayuda en el análisis, solo en la implementación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La OOP permite que el 'Análisis' (qué) y el 'Diseño' (cómo) usen los mismos conceptos. (A) es implementación. (C) es RNF. (D) es falso.",
        unidad: 1, orden: 6, subtema: "1.2 OO y fases de desarrollo", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cómo ayuda la OOP en la fase de 'Diseño' del software?",
        opciones: { A: "Permite definir la 'arquitectura' usando 'Diagramas de Clases' (UML) y definir las relaciones (Herencia, Composición).", B: "Permite entrevistar al cliente.", C: "Permite probar el sistema.", D: "Define el 'qué' debe hacer el sistema." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es la fase donde se crean los 'planos' (Clases) antes de construirlos (Implementación). (B) es Análisis. (C) es Pruebas. (D) es Requerimientos.",
        unidad: 1, orden: 7, subtema: "1.2 OO y fases de desarrollo", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cómo ayuda la OOP en la fase de 'Implementación'?",
        opciones: { A: "Permite 'traducir' el 'Diseño de Clases' (UML) directamente a 'Clases' en un lenguaje (Java, C#).", B: "Permite definir los requerimientos.", C: "Permite validar la idea de negocio.", D: "Define el presupuesto del proyecto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Hay una correspondencia 1 a 1 entre el diseño OO y la implementación OO. (B) es Requerimientos. (C) es Viabilidad. (D) es Gestión.",
        unidad: 1, orden: 8, subtema: "1.2 OO y fases de desarrollo", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cómo ayuda la OOP en la fase de 'Mantenimiento'?",
        opciones: { A: "No ayuda, el mantenimiento en OOP es más difícil.", B: "El 'Encapsulamiento' permite modificar el 'interior' de una clase sin afectar al resto del sistema.", C: "El 'Polimorfismo' hace el código más difícil de leer.", D: "La 'Herencia' hace el código más lento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El ocultamiento de datos (private) reduce el 'impacto' de un cambio, facilitando el mantenimiento. (A) es falso. (C) y (D) son percepciones incorrectas.",
        unidad: 1, orden: 9, subtema: "1.2 OO y fases de desarrollo", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "La OOP proporciona una 'continuidad' conceptual a través del SDLC porque...",
        opciones: { A: "El mismo 'modelo' (objetos 'Cliente', 'Producto') se usa en Análisis, Diseño, Implementación y Pruebas.", B: "Se usa el mismo lenguaje de programación en todas las fases.", C: "Se usa solo el paradigma funcional.", D: "Elimina la fase de pruebas." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). A diferencia del procedural (Análisis->Diagrama de Flujo, Diseño->Funciones), la OOP usa el mismo 'lenguaje' (objetos) en todas las fases. (B), (C) y (D) son falsos.",
        unidad: 1, orden: 10, subtema: "1.2 OO y fases de desarrollo", tituloUnidad: "Paradigma de orientación a objetos"
    },

    // 1.3. Lenguajes de programación orientada a objetos
    {
        pregunta: "¿Cuál de los siguientes es un lenguaje 'puramente' Orientado a Objetos (donde 'todo' es un objeto)?",
        opciones: { A: "C", B: "C++", C: "Smalltalk (o Ruby).", D: "Pascal" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). En Smalltalk (y Ruby), hasta los números (ej. '5') son objetos. (B) C++ es 'híbrido' (soporta C procedural). (A) y (D) son procedurales.",
        unidad: 1, orden: 11, subtema: "1.3 Lenguajes POO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cuál de los siguientes es un lenguaje 'híbrido' (multi-paradigma) que *soporta* OOP?",
        opciones: { A: "C++ (Procedural + OOP).", B: "Python (Procedural + OOP + Funcional).", C: "JavaScript (Prototipos + Funcional).", D: "Todos los anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). La mayoría de lenguajes modernos son 'híbridos' o 'multi-paradigma'. C++ y Python soportan OOP (basada en clases) y JavaScript (basada en prototipos).",
        unidad: 1, orden: 12, subtema: "1.3 Lenguajes POO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cuál de los siguientes lenguajes es 'Procedural' (Imperativo) y *NO* es Orientado a Objetos?",
        opciones: { A: "Java", B: "C", C: "C#", D: "Python" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). C (el lenguaje, no C++) es el ejemplo canónico de programación procedural (basada en funciones, no en clases). (A), (C) y (D) son lenguajes OOP.",
        unidad: 1, orden: 13, subtema: "1.3 Lenguajes POO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué lenguaje introdujo la OOP (Clases, Objetos, Herencia) en los años 60?",
        opciones: { A: "C++", B: "Java", C: "Simula", D: "COBOL" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Simula fue el pionero. (A) y (B) la popularizaron décadas después. (D) es procedural.",
        unidad: 1, orden: 14, subtema: "1.3 Lenguajes POO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "Java y C# son lenguajes que *fomentan* la OOP, pero *no* son 'puros' porque:",
        opciones: { A: "Usan 'Herencia'.", B: "Tienen 'Tipos Primitivos' (int, bool) que *no* son objetos.", C: "Usan 'Polimorfismo'.", D: "Usan 'Encapsulamiento'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). En un lenguaje 'puro' (Smalltalk), 'int' sería una 'Clase'. En Java/C#, los primitivos son 'tipos especiales' por eficiencia. (A), (C) y (D) son pilares de la OOP.",
        unidad: 1, orden: 15, subtema: "1.3 Lenguajes POO", tituloUnidad: "Paradigma de orientación a objetos"
    },

    // 1.4. Modelado orientado a objetos
    {
        pregunta: "¿Qué es el 'Modelado Orientado a Objetos' (OOM)?",
        opciones: { A: "El proceso de escribir el código fuente.", B: "El proceso de 'visualizar' y 'diseñar' un sistema usando abstracciones OO (Clases, relaciones).", C: "El proceso de probar el software.", D: "El proceso de entrevistar al cliente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el 'diseño de planos' (blueprint) antes de construir. (A) es Implementación. (C) es Testing. (D) es Elicitación.",
        unidad: 1, orden: 16, subtema: "1.4 Modelado OO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cuál es el 'lenguaje de modelado' (notación gráfica) estándar de facto para el OOM?",
        opciones: { A: "Diagramas de Flujo (Flowcharts).", B: "UML (Unified Modeling Language).", C: "Diagramas Entidad-Relación (E-R).", D: "BNF (Backus-Naur Form)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). UML es el estándar de la industria para visualizar, especificar y documentar sistemas OO. (A) es procedural. (C) es para BBDD (aunque similar). (D) es para sintaxis.",
        unidad: 1, orden: 17, subtema: "1.4 Modelado OO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "En UML, ¿qué diagrama describe la 'estructura estática' (Clases, atributos, métodos y relaciones)?",
        opciones: { A: "Diagrama de Secuencia.", B: "Diagrama de Clases.", C: "Diagrama de Casos de Uso.", D: "Diagrama de Estados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el 'plano' estático. (A) y (D) describen el comportamiento 'dinámico'. (C) describe los 'requerimientos' (interacción usuario-sistema).",
        unidad: 1, orden: 18, subtema: "1.4 Modelado OO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "En UML, ¿qué diagrama describe el 'comportamiento dinámico' (interacciones entre objetos ordenadas en el *tiempo*)?",
        opciones: { A: "Diagrama de Secuencia.", B: "Diagrama de Clases.", C: "Diagrama de Casos de Uso.", D: "Diagrama de Paquetes." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Muestra el 'quién habla con quién' y en qué 'secuencia' temporal. (B) y (D) son estáticos. (C) es de requerimientos.",
        unidad: 1, orden: 19, subtema: "1.4 Modelado OO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "En UML, la relación 'Herencia' (ES-UN) se representa con:",
        opciones: { A: "Una flecha punteada (Dependencia).", B: "Un rombo (Composición/Agregación).", C: "Una flecha sólida con punta triangular cerrada y vacía.", D: "Una línea simple (Asociación)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es la flecha de 'Generalización'. (A) es dependencia. (B) es 'TIENE-UN'. (D) es 'usa-un'.",
        unidad: 1, orden: 20, subtema: "1.4 Modelado OO", tituloUnidad: "Paradigma de orientación a objetos"
    },
    // --- UNIDAD 2: Abstracción y encapsulamiento ---

    // 2.1. Clases
    {
        pregunta: "¿Qué es una 'Clase' en el contexto de la OOP?",
        opciones: { A: "Es un 'objeto' (la instancia en memoria).", B: "Es la 'plantilla' o 'plano' (blueprint) para crear objetos.", C: "Es una función que retorna un valor.", D: "Es una variable global." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Clase es la definición abstracta (el plano); el Objeto es la instancia concreta. (A) es el 'Objeto'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 21, subtema: "2.1 Clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Una clase agrupa dos cosas fundamentales:",
        opciones: { A: "Variables y Constantes.", B: "Estado (Atributos) y Comportamiento (Métodos).", C: "Herencia y Polimorfismo.", D: "Clases y Objetos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los 'atributos' (variables) definen su 'estado', y los 'métodos' (funciones) definen su 'comportamiento'. (A) es incompleto. (C) son pilares de la OOP, no contenidos de una clase. (D) es incorrecto.",
        unidad: 2, orden: 22, subtema: "2.1 Clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La 'Clase' es un concepto de 'tiempo de compilación', mientras que el 'Objeto' es un concepto de 'tiempo de...'",
        opciones: { A: "Diseño.", B: "Ejecución.", C: "Análisis.", D: "Compilación también." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Clase se define al escribir el código. El Objeto 'nace' (se crea en memoria) cuando el programa se *ejecuta*. (A) y (C) son fases previas. (D) es falso.",
        unidad: 2, orden: 23, subtema: "2.1 Clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la analogía de una 'fábrica de galletas', ¿qué es la 'Clase'?",
        opciones: { A: "La galleta (el producto).", B: "El 'molde' (cookie cutter) que define la forma.", C: "El panadero (el actor).", D: "La harina (el dato)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El 'molde' (Clase) es la plantilla. Las 'galletas' (Objetos) son las instancias creadas con ese molde. (A) es el Objeto. (C) y (D) son incorrectos.",
        unidad: 2, orden: 24, subtema: "2.1 Clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La 'Abstracción' se implementa en la OOP principalmente a través de:",
        opciones: { A: "La 'Clase', que define la interfaz (lo esencial) y oculta los detalles.", B: "La 'Herencia'.", C: "El 'Polimorfismo'.", D: "Las variables globales." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La Clase es el mecanismo de abstracción por excelencia. (B) y (C) son otros pilares. (D) es lo opuesto a la OOP.",
        unidad: 2, orden: 25, subtema: "2.1 Clases", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.1.1. Definición de clase.
    {
        pregunta: "¿Cuál es la definición formal de una 'Clase'?",
        opciones: { A: "Es un 'tipo de dato definido por el usuario' (User-Defined Type).", B: "Es una variable que almacena datos.", C: "Es un método que no retorna valor (void).", D: "Es un objeto en memoria." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Así como 'int' es un tipo, una 'Clase' (ej. 'Persona') es un nuevo tipo que creamos. (B) es una variable. (C) es un método. (D) es un objeto.",
        unidad: 2, orden: 26, subtema: "2.1.1 Definición de clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Sintácticamente, ¿qué palabra clave (keyword) se usa en Java/C#/C++ para *definir* una clase?",
        opciones: { A: "new", B: "object", C: "function", D: "class" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (Ej. `public class MiClase { ... }`). (A) se usa para *instanciar* (crear objetos). (B) y (C) son de otros contextos.",
        unidad: 2, orden: 27, subtema: "2.1.1 Definición de clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Una definición de clase es una 'plantilla' (blueprint) que define...",
        opciones: { A: "Solo los 'atributos' (datos).", B: "Solo los 'métodos' (comportamiento).", C: "Tanto los 'atributos' (estado) como los 'métodos' (comportamiento).", D: "El número de objetos que se crearán." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Una clase define ambas cosas. (A) es un 'struct' (en C). (B) es una 'interfaz' (casi). (D) es falso.",
        unidad: 2, orden: 28, subtema: "2.1.1 Definición de clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la definición de una clase, ¿qué es la 'interfaz' (interface) de la clase?",
        opciones: { A: "Son los 'atributos privados' (private).", B: "Son los 'métodos privados' (private).", C: "Son los 'métodos públicos' (public) - el 'qué' se puede hacer con la clase.", D: "La 'implementación' (el código dentro) de los métodos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La 'interfaz' (o API) son los 'botones' públicos (Abstracción). (D) es la 'implementación' (Encapsulamiento). (A) y (B) están ocultos.",
        unidad: 2, orden: 29, subtema: "2.1.1 Definición de clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Puede una 'definición de clase' (el código) ejecutar algo por sí misma?",
        opciones: { A: "Sí, la clase se ejecuta sola.", B: "No, la clase es solo la 'definición' (plano); se necesita un 'objeto' (instancia) para que algo se ejecute.", C: "Sí, si tiene un constructor.", D: "Solo si es 'public'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Excepción: métodos 'static'). La definición de clase es pasiva; el objeto es activo. (A) y (C) son falsos. (D) es irrelevante.",
        unidad: 2, orden: 30, subtema: "2.1.1 Definición de clase", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.1.2. Miembros de una clase: variables de clase, métodos
    {
        pregunta: "¿Qué son los 'miembros' (members) de una clase?",
        opciones: { A: "Solo los 'atributos' (variables).", B: "Solo los 'métodos' (funciones).", C: "Tanto los 'atributos' como los 'métodos' definidos dentro de ella.", D: "Las 'subclases' (herencia)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). 'Miembro' es el término genérico para atributos y métodos. (A) y (B) son incompletos. (D) es una relación, no un miembro.",
        unidad: 2, orden: 31, subtema: "2.1.2 Miembros de una clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es una 'Variable de Instancia' (Instance Variable)?",
        opciones: { A: "Una variable 'static' (compartida por todos los objetos).", B: "Un 'atributo' (no-static) que 'pertenece' a cada 'objeto' (instancia) individualmente.", C: "Una variable local (dentro de un método).", D: "Un parámetro de un método." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `nombre`). Cada objeto 'Persona' tiene *su propia* copia de 'nombre'. (A) es 'Variable de Clase'. (C) y (D) no son miembros de la clase (son del método).",
        unidad: 2, orden: 32, subtema: "2.1.2 Miembros de una clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es una 'Variable de Clase' (Class Variable)?",
        opciones: { A: "Es la 'plantilla' de la clase.", B: "Un 'atributo' (no-static) que pertenece a cada objeto.", C: "Una variable 'static' (estática) que es *compartida* por *todos* los objetos de esa clase.", D: "Una variable local." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `static int contadorPersonas`). Solo existe *una copia* para toda la clase. (B) es 'Variable de Instancia'. (A) y (D) son falsos.",
        unidad: 2, orden: 33, subtema: "2.1.2 Miembros de una clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Los 'Métodos' (Methods) de una clase definen su...",
        opciones: { A: "Estado (los datos).", B: "Comportamiento (las acciones).", C: "Herencia.", D: "Tamaño en memoria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los métodos son las 'funciones' o 'comportamientos' de la clase. (A) son los 'Atributos'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 34, subtema: "2.1.2 Miembros de una clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En `class Persona { string nombre; void saludar() {} }`, 'nombre' es un(a) ... y 'saludar' es un(a) ...",
        opciones: { A: "Método / Atributo", B: "Atributo / Método", C: "Clase / Objeto", D: "Objeto / Clase" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'nombre' es una variable (Atributo/Estado). 'saludar()' es una función (Método/Comportamiento).",
        unidad: 2, orden: 35, subtema: "2.1.2 Miembros de una clase", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.1.3. Declaración de atributos o datos y su uso
    {
        pregunta: "Un 'atributo' (attribute) en una clase es...",
        opciones: { A: "Una 'variable' (miembro de dato) que define el 'estado' del objeto.", B: "Una 'función' (miembro de método) que define el 'comportamiento'.", C: "El nombre de la clase.", D: "El constructor." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. 'nombre', 'edad', 'saldo'). (B) es un 'método'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 36, subtema: "2.1.3 Declaración de atributos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En Java/C#, la declaración `private int edad;` dentro de una clase, define:",
        opciones: { A: "Un método llamado 'edad'.", B: "Un atributo (variable de instancia) de tipo 'int' con visibilidad 'privada'.", C: "Una variable de clase (estática).", D: "Un constructor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'private' (modificador), 'int' (tipo), 'edad' (nombre). (A) es falso. (C) faltaría 'static'. (D) es falso.",
        unidad: 2, orden: 37, subtema: "2.1.3 Declaración de atributos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Por 'Encapsulamiento', la 'buena práctica' es declarar los atributos como:",
        opciones: { A: "public (públicos).", B: "private (privados).", C: "static (estáticos).", D: "final (constantes)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los atributos (estado) deben ser 'private' y solo accesibles a través de métodos 'public' (getters/setters). (A) rompe el encapsulamiento. (C) y (D) son para otros propósitos.",
        unidad: 2, orden: 38, subtema: "2.1.3 Declaración de atributos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cómo se 'usa' (accede) un atributo de instancia *dentro* de un método de la misma clase?",
        opciones: { A: "No se puede.", B: "Usando la palabra clave 'this' (ej. `this.edad`) o 'directamente' (ej. `edad`).", C: "Solo usando el nombre de la Clase (ej. `Persona.edad`).", D: "Creando un nuevo objeto (ej. `new Persona()`)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'this' se usa para desambiguar si un parámetro se llama igual. (A) es falso. (C) es para atributos *estáticos*. (D) es incorrecto.",
        unidad: 2, orden: 39, subtema: "2.1.3 Declaración de atributos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un atributo declarado como 'final' (en Java) o 'const' / 'readonly' (en C#) significa que...",
        opciones: { A: "Es privado.", B: "Es estático.", C: "Su valor *no puede* ser modificado después de ser inicializado (en el constructor).", D: "Es público." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es una 'constante' a nivel de instancia. (A), (B) y (D) son otros modificadores.",
        unidad: 2, orden: 40, subtema: "2.1.3 Declaración de atributos", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.1.4. Modificadores aplicables en la declaración de clases
    {
        pregunta: "Una clase declarada como 'public' (pública) en Java:",
        opciones: { A: "Solo puede ser usada dentro del mismo paquete (package).", B: "Puede ser usada por *cualquier* otra clase en *cualquier* paquete.", C: "No puede ser heredada (final).", D: "No puede ser instanciada (abstract)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'public' es el nivel de acceso más permisivo. (A) es 'package-private' (por defecto). (C) es 'final'. (D) es 'abstract'.",
        unidad: 2, orden: 41, subtema: "2.1.4 Modificadores de clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Una clase declarada como 'final' (en Java) significa que:",
        opciones: { A: "Es pública.", B: "Es abstracta.", C: "Es el final del archivo.", D: "La clase *no puede* ser 'heredada' (no puede tener subclases)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (Ej. la clase `String` en Java es 'final'). (A) es 'public'. (B) es 'abstract'. (C) es falso.",
        unidad: 2, orden: 42, subtema: "2.1.4 Modificadores de clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Una clase declarada como 'abstract' (abstracta) significa que:",
        opciones: { A: "Es 'final' (no se puede heredar).", B: "Es 'privada' (no se puede usar).", C: "Es una plantilla (no se puede instanciar directamente con `new`) y *puede* tener métodos abstractos.", D: "Es una clase 'concreta' (normal)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `abstract class Animal`). (A) es lo opuesto, está *diseñada* para ser heredada. (B) es falso. (D) es lo opuesto.",
        unidad: 2, orden: 43, subtema: "2.1.4 Modificadores de clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Si en Java *no* se escribe modificador en una clase (ej. `class MiClase {}`), ¿cuál es su visibilidad?",
        opciones: { A: "public (pública).", B: "private (privada).", C: "protected (protegida).", D: "'package-private' (por defecto) - solo visible dentro del mismo paquete." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). Es el nivel de acceso 'por defecto'. (A) debe ser explícito. (B) y (C) no se aplican a clases (solo a clases anidadas).",
        unidad: 2, orden: 44, subtema: "2.1.4 Modificadores de clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Puede una clase ser declarada 'private' (privada)?",
        opciones: { A: "Sí, cualquier clase puede ser 'private'.", B: "No, nunca.", C: "Sí, pero *solo* si es una 'Clase Anidada' (Nested Class) dentro de otra clase.", D: "Sí, si es 'abstract'." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Una clase 'Top-level' (normal) no puede ser 'private' (no tendría sentido). Una clase *anidada* sí puede ser 'private', haciéndola un detalle de implementación. (A), (B) y (D) son falsos.",
        unidad: 2, orden: 45, subtema: "2.1.4 Modificadores de clases", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.2. Métodos y operaciones
    {
        pregunta: "¿Qué es un 'Método' (Method)?",
        opciones: { A: "Es una 'variable' (atributo) que define el 'estado'.", B: "Es una 'función' (subprograma) *dentro* de una clase que define el 'comportamiento'.", C: "Es la 'clase' (plantilla).", D: "Es el 'objeto' (instancia)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los métodos son las 'acciones' que un objeto puede realizar. (A) es 'Atributo'. (C) es 'Clase'. (D) es 'Objeto'.",
        unidad: 2, orden: 46, subtema: "2.2 Métodos y operaciones", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es una 'Operación' (Operation)?",
        opciones: { A: "Es el 'código' (implementación) dentro del método.", B: "Es la 'especificación' abstracta de un servicio (el 'qué'), (ej. en una Interfaz).", C: "Es un 'atributo' (variable).", D: "Es un sinónimo de 'Clase'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La 'Operación' es la *idea* (ej. `volar()`); el 'Método' es la *implementación* (el 'cómo' vuela el 'Avion' o el 'Pajaro'). (A) es el 'Método'.",
        unidad: 2, orden: 47, subtema: "2.2 Métodos y operaciones", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la frase `miPerro.ladrar();`, 'ladrar' es...",
        opciones: { A: "El 'método' (la acción) que se 'invoca' sobre el 'objeto' (miPerro).", B: "El 'objeto'.", C: "La 'clase'.", D: "El 'atributo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es una 'invocación de método' (o 'envío de mensaje'). (B) es 'miPerro'. (C) es 'Perro'. (D) sería 'miPerro.edad'.",
        unidad: 2, orden: 48, subtema: "2.2 Métodos y operaciones", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Los métodos 'Getters' (ej. `getNombre()`) y 'Setters' (ej. `setNombre(n)`) se usan para:",
        opciones: { A: "Implementar la 'Herencia'.", B: "Implementar el 'Encapsulamiento' (acceso controlado a atributos 'private').", C: "Crear objetos (Constructores).", D: "Definir métodos estáticos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son la 'interfaz' pública para un 'atributo' privado. (A), (C) y (D) son incorrectos.",
        unidad: 2, orden: 49, subtema: "2.2 Métodos y operaciones", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un método 'abstracto' (abstract method) es:",
        opciones: { A: "Un método 'private'.", B: "Un método 'final'.", C: "Un método que *no tiene implementación* (sin cuerpo `{...}`) y *debe* ser sobrescrito por la subclase.", D: "Un método que *no puede* ser sobrescrito." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `abstract void hacerSonido();`). (D) es un método 'final'. (A) y (B) son otros modificadores.",
        unidad: 2, orden: 50, subtema: "2.2 Métodos y operaciones", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.2.1. Diferencia entre operación y método
    {
        pregunta: "La 'Operación' es el 'QUÉ' (la especificación), mientras que el 'Método' es el...",
        opciones: { A: "QUÉ (también).", B: "CÓMO (la implementación).", C: "POR QUÉ (el requerimiento).", D: "QUIÉN (el objeto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Operación (Interfaz) = 'qué'. Método (Clase) = 'cómo'. (A), (C) y (D) son incorrectos.",
        unidad: 2, orden: 51, subtema: "2.2.1 Diferencia operación y método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En una 'Interfaz' (Interface) de Java, ¿qué se define?",
        opciones: { A: "Se definen 'Métodos' (con implementación).", B: "Se definen 'Operaciones' (abstractas, sin implementación).", C: "Se definen 'Atributos' (variables de instancia).", D: "Se definen 'Constructores'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Una 'Interfaz' (ej. `interface Volador { void volar(); }`) es la *definición* de las 'Operaciones' (el 'qué'). (A) Las clases que la *implementan* definen los 'Métodos'.",
        unidad: 2, orden: 52, subtema: "2.2.1 Diferencia operación y método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En `interface Animal { void hacerSonido(); }` y `class Perro implements Animal { void hacerSonido() { ... } }`",
        opciones: { A: "`hacerSonido()` en 'Animal' es el Método; en 'Perro' es la Operación.", B: "`hacerSonido()` en 'Animal' es la Operación; en 'Perro' es el Método.", C: "Ambos son Métodos.", D: "Ambos son Operaciones." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La Interfaz ('Animal') define la 'Operación' (el 'qué'). La Clase ('Perro') define el 'Método' (el 'cómo').",
        unidad: 2, orden: 53, subtema: "2.2.1 Diferencia operación y método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'Polimorfismo' (Sobrescritura) permite que múltiples 'Métodos' (en subclases)...",
        opciones: { A: "Implementen la misma 'Operación' (definida en la superclase).", B: "Implementen diferentes 'Operaciones'.", C: "Tengan diferentes 'Atributos'.", D: "No tengan 'Operación'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. Operación: `hacerSonido()`. Método Perro: 'Guau'. Método Gato: 'Miau'). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 54, subtema: "2.2.1 Diferencia operación y método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿En qué fase del desarrollo es más importante la 'Operación'?",
        opciones: { A: "En 'Implementación' (el código).", B: "En 'Análisis' y 'Diseño' (definir la 'interfaz' y el 'contrato').", C: "En 'Pruebas'.", D: "En 'Mantenimiento'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La 'Operación' (el 'qué') es parte del Análisis/Diseño. El 'Método' (el 'cómo') es parte de la Implementación. (C) y (D) usan ambos.",
        unidad: 2, orden: 55, subtema: "2.2.1 Diferencia operación y método", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.2.2. Protocolo de un método
    {
        pregunta: "¿Qué es el 'Protocolo' (o 'Firma', 'Signature') de un método?",
        opciones: { A: "Es el 'código' (implementación) dentro del método.", B: "Es el 'nombre' del método *junto* con el 'número y tipo' de sus 'parámetros'.", C: "Es solo el 'tipo de retorno' (return type).", D: "Es solo el 'nombre' del método." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `calcular(int a, String b)`). Es lo que 'identifica' unívocamente al método (para la Sobrecarga). (A) es el 'cuerpo'. (C) y (D) son *parte* de la firma, pero no la firma completa.",
        unidad: 2, orden: 56, subtema: "2.2.2 Protocolo de un método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En Java/C#, ¿el 'tipo de retorno' (return type) es parte de la 'firma' (signature) para la 'Sobrecarga'?",
        opciones: { A: "Sí, `int m(int a)` y `void m(int a)` pueden coexistir.", B: "No, la firma (para sobrecarga) *solo* incluye el nombre y los parámetros.", C: "Solo si el retorno es 'void'.", D: "Solo si el retorno es 'public'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso, el compilador daría error porque no sabría cuál llamar. (C) y (D) son falsos.",
        unidad: 2, orden: 57, subtema: "2.2.2 Protocolo de un método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'protocolo' de un método define...",
        opciones: { A: "El 'contrato' de cómo *llamar* al método.", B: "El 'algoritmo' interno del método.", C: "Si el método es rápido o lento.", D: "Si el método es 'static' o 'final'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'firma' (protocolo) es el 'contrato' (API) que el llamador debe respetar. (B) es la implementación. (C) es RNF. (D) son modificadores.",
        unidad: 2, orden: 58, subtema: "2.2.2 Protocolo de un método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Tienen las funciones `sumar(int a, int b)` y `sumar(int b, int a)` el mismo protocolo/firma?",
        opciones: { A: "Sí, porque los tipos son los mismos.", B: "No, porque los nombres de los parámetros ('a' y 'b') son diferentes.", C: "Sí, el nombre es 'sumar' y la lista de tipos es (int, int).", D: "No, el orden importa." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es correcto. (B) es falso, los *nombres* de los parámetros no importan en la firma, solo los *tipos*. (D) es falso en este caso (int, int) vs (int, int) es igual.",
        unidad: 2, orden: 59, subtema: "2.2.2 Protocolo de un método", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Tienen las funciones `sumar(int a, double b)` y `sumar(double a, int b)` el mismo protocolo/firma?",
        opciones: { A: "Sí, porque ambas suman.", B: "Sí, porque usan 'int' y 'double'.", C: "No, porque el 'orden' de los tipos de parámetros (int, double) es diferente de (double, int).", D: "No, porque los nombres de parámetros son diferentes." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). El orden de los tipos *sí* forma parte de la firma. (A) y (B) son falsos. (D) es falso (los nombres no importan).",
        unidad: 2, orden: 60, subtema: "2.2.2 Protocolo de un método", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.2.3. Tipos de métodos: métodos de instancia y métodos de clase
    {
        pregunta: "¿Qué es un 'Método de Instancia' (Instance Method)?",
        opciones: { A: "Un método 'static' (estático).", B: "Un método 'normal' (no-static) que 'opera sobre' el 'estado' (atributos) de un 'objeto' (instancia).", C: "Un método que no pertenece a ninguna clase.", D: "Un método 'abstracto'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `miPerro.getEdad()`). Necesita un *objeto* para ser llamado. (A) es 'Método de Clase'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 61, subtema: "2.2.3 Métodos de instancia y clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es un 'Método de Clase' (Class Method)?",
        opciones: { A: "Un método 'normal' (no-static) que opera sobre un objeto.", B: "Un método 'static' (estático) que 'pertenece a la Clase' y no a un objeto (instancia).", C: "Un método 'privado'.", D: "Un 'constructor'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `Math.max(a, b)`). Se llama usando la *Clase*, no el *objeto*. (A) es 'Método de Instancia'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 62, subtema: "2.2.3 Métodos de instancia y clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es la restricción *principal* de un 'Método de Clase' (static)?",
        opciones: { A: "No puede ser 'public'.", B: "No puede tener 'parámetros'.", C: "No puede acceder a 'atributos de instancia' (no-static) ni usar 'this'.", D: "No puede retornar un valor." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Al no operar sobre un 'objeto', no existe 'this' ni 'atributos de instancia'. (A), (B) y (D) son falsos.",
        unidad: 2, orden: 63, subtema: "2.2.3 Métodos de instancia y clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El método `main(String[] args)` en Java debe ser 'static' (método de clase) porque...",
        opciones: { A: "Es una convención, podría no serlo.", B: "Debe poder ser llamado por la JVM *antes* de que exista *ningún objeto* de esa clase.", C: "Accede a variables de instancia.", D: "Es más rápido." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La JVM necesita un 'punto de entrada' que no dependa de un objeto. (A) es falso (es obligatorio). (C) es falso (no puede). (D) es irrelevante.",
        unidad: 2, orden: 64, subtema: "2.2.3 Métodos de instancia y clase", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Las 'Variables de Clase' (static) solo pueden ser usadas por...",
        opciones: { A: "Métodos de Instancia (no-static) solamente.", B: "Métodos de Clase (static) solamente.", C: "Tanto Métodos de Clase (static) como Métodos de Instancia (no-static).", D: "Nadie." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Las variables estáticas (compartidas) son visibles para *todos* los métodos de la clase. (A) es falso. (B) es falso (los de instancia también pueden).",
        unidad: 2, orden: 65, subtema: "2.2.3 Métodos de instancia y clase", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.2.4. Invocación de métodos y pase de parámetros a métodos
    {
        pregunta: "La 'invocación' (llamada) de un método de *instancia* requiere:",
        opciones: { A: "Un 'objeto' (instancia) y el operador '.' (punto). (Ej. `miObjeto.miMetodo()`).", B: "La 'Clase' y el operador '.' (punto). (Ej. `MiClase.miMetodo()`).", C: "Solo el nombre del método (Ej. `miMetodo()`).", D: "La palabra clave 'new'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es para métodos 'static'. (C) solo funciona si se llama *dentro* de la misma clase. (D) es para constructores.",
        unidad: 2, orden: 66, subtema: "2.2.4 Invocación y pase de parámetros", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La 'invocación' (llamada) de un método de *clase* (static) requiere:",
        opciones: { A: "Un 'objeto' (instancia) y el operador '.' (punto).", B: "La 'Clase' y el operador '.' (punto). (Ej. `Math.max()`).", C: "La palabra clave 'new'.", D: "No se pueden invocar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es para métodos de 'instancia'. (C) es para constructores. (D) es falso.",
        unidad: 2, orden: 67, subtema: "2.2.4 Invocación y pase de parámetros", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es el 'Paso por Valor' (Pass-by-Value)?",
        opciones: { A: "Se envía una 'copia' del valor. La función *no puede* modificar la variable original.", B: "Se envía la 'dirección' (referencia) del valor. La función *sí puede* modificar la variable original.", C: "Es lo mismo que Paso por Referencia.", D: "Se pasa el nombre de la variable." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. C, Java (para primitivos)). (B) es 'Paso por Referencia' (Ej. C++ con `&`). (C) y (D) son falsos.",
        unidad: 2, orden: 68, subtema: "2.2.4 Invocación y pase de parámetros", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es el 'Paso por Referencia' (Pass-by-Reference)?",
        opciones: { A: "Se envía una 'copia' del valor. La función *no puede* modificar la variable original.", B: "Se envía un 'alias' o 'dirección' (referencia) del valor. La función *sí puede* modificar la variable original.", C: "Es lo mismo que Paso por Valor.", D: "Se pasa el nombre de la variable." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. C++ `&`, Pascal `VAR`). (A) es 'Paso por Valor'. (C) y (D) son falsos.",
        unidad: 2, orden: 69, subtema: "2.2.4 Invocación y pase de parámetros", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En Java, cuando se pasa un *objeto* a un método, ¿qué se pasa realmente?",
        opciones: { A: "Una 'copia' del objeto completo (Pass-by-Value).", B: "Una 'referencia' (puntero) al objeto (Pass-by-Reference).", C: "Una 'copia' de la 'referencia' (puntero) (Técnicamente Pass-by-Value de la referencia).", D: "El nombre del objeto." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Java es *siempre* Paso por Valor. Se pasa una *copia* de la 'dirección' de memoria. (Esto permite al método *modificar el interior* del objeto original (B), pero *no* reasignar la variable original (A)).",
        unidad: 2, orden: 70, subtema: "2.2.4 Invocación y pase de parámetros", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.2.5. Métodos constructores
    {
        pregunta: "¿Qué es un 'Constructor'?",
        opciones: { A: "Un método normal que retorna un valor.", B: "Un método especial (con el mismo nombre de la Clase) que se llama *automáticamente* al usar `new`.", C: "Un método para destruir objetos (Destructor).", D: "Un método 'static'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un método especial de inicialización. (A) es un método. (C) es un Destructor (ej. C++). (D) es un método de clase.",
        unidad: 2, orden: 71, subtema: "2.2.5 Métodos constructores", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es el propósito *principal* de un constructor?",
        opciones: { A: "Destruir el objeto.", B: "Retornar un valor (ej. 'int').", C: "Asegurar que el objeto sea creado en un 'estado inicial válido' (inicializar sus atributos).", D: "Ejecutar la lógica de negocio." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Su trabajo es 'inicializar' el estado. (A) es un destructor. (B) es un error, los constructores *no* tienen tipo de retorno (ni 'void'). (D) es trabajo de otros métodos.",
        unidad: 2, orden: 72, subtema: "2.2.5 Métodos constructores", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es un 'Constructor por Defecto' (Default Constructor)?",
        opciones: { A: "Un constructor que recibe muchos parámetros.", B: "Un constructor que es 'privado'.", C: "Un constructor que *no* recibe parámetros (ej. `Persona()`).", D: "Un constructor 'static'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Si no escribes *ningún* constructor, el compilador suele proveer uno 'por defecto' vacío). (A) es 'parametrizado'. (B) y (D) son falsos.",
        unidad: 2, orden: 73, subtema: "2.2.5 Métodos constructores", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Si una clase 'Perro' hereda de 'Animal', ¿qué constructor se llama *primero* al crear un 'Perro'?",
        opciones: { A: "El constructor de 'Perro' (hijo).", B: "El constructor de 'Animal' (padre).", C: "El constructor de 'Object'.", D: "Ninguno." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La primera línea (implícita o explícita con `super()`) de un constructor hijo es *siempre* la llamada al constructor padre. (C) es el padre del padre. (A) es falso.",
        unidad: 2, orden: 74, subtema: "2.2.5 Métodos constructores", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es la 'Sobrecarga de Constructores' (Constructor Overloading)?",
        opciones: { A: "Es un constructor que falla.", B: "Es tener *múltiples constructores* en la misma clase, pero con *diferentes firmas* (parámetros).", C: "Es heredar un constructor.", D: "Es un constructor 'privado'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `Persona()` y `Persona(String nombre)`). (A) es falso. (C) y (D) son otros conceptos.",
        unidad: 2, orden: 75, subtema: "2.2.5 Métodos constructores", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.2.6. Sobrecarga de métodos
    {
        pregunta: "¿Qué es la 'Sobrecarga' (Overloading) de métodos?",
        opciones: { A: "Es redefinir un método de la 'superclase' en la 'subclase'.", B: "Es tener *múltiples métodos* con el *mismo nombre* pero con *diferentes parámetros* (diferente firma) en la *misma clase*.", C: "Es un método que es muy lento.", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `sumar(int a, int b)` y `sumar(int a, int b, int c)`). Es Polimorfismo Estático. (A) es 'Sobrescritura' (Overriding). (C) y (D) son falsos.",
        unidad: 2, orden: 76, subtema: "2.2.6 Sobrecarga de métodos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La Sobrecarga (Overloading) es un ejemplo de 'Polimorfismo...'",
        opciones: { A: "Estático (Static) o de 'Tiempo de Compilación'.", B: "Dinámico (Dynamic) o de 'Tiempo de Ejecución'.", C: "De Herencia.", D: "No es polimorfismo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'compilador' decide qué versión llamar (basado en los argumentos) *antes* de ejecutar. (B) es la 'Sobrescritura' (Overriding).",
        unidad: 2, orden: 77, subtema: "2.2.6 Sobrecarga de métodos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es el propósito de la Sobrecarga?",
        opciones: { A: "Ocultar la implementación.", B: "Mejorar la 'conveniencia' y 'legibilidad' del código, permitiendo usar el mismo nombre (verbo) para acciones similares.", C: "Hacer el código más rápido.", D: "Heredar de una superclase." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `print(int)`, `print(String)`, `print(double)`). (A) es Encapsulamiento. (C) es falso. (D) es Herencia.",
        unidad: 2, orden: 78, subtema: "2.2.6 Sobrecarga de métodos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En Java/C#, ¿pueden dos métodos sobrecargados diferir *solo* en el 'tipo de retorno'?",
        opciones: { A: "Sí, `int m(int a)` y `void m(int a)` es una sobrecarga válida.", B: "No, la firma (para sobrecarga) *no* incluye el tipo de retorno.", C: "Solo si uno es 'public' y el otro 'private'.", D: "Solo si uno es 'static'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso, el compilador daría error porque no sabría cuál llamar. (C) y (D) son falsos.",
        unidad: 2, orden: 79, subtema: "2.2.6 Sobrecarga de métodos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Sobrecarga (Overloading) vs Sobrescritura (Overriding)?",
        opciones: { A: "Son lo mismo.", B: "Sobrecarga (misma clase, != firma); Sobrescritura (subclase, == firma).", C: "Sobrecarga (subclase, == firma); Sobrescritura (misma clase, != firma).", D: "Sobrecarga (rápido); Sobrescritura (lento)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es la distinción clave. (A), (C) y (D) son falsos.",
        unidad: 2, orden: 80, subtema: "2.2.6 Sobrecarga de métodos", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.3. Objetos
    {
        pregunta: "¿Qué es un 'Objeto'?",
        opciones: { A: "Es la 'plantilla' o 'plano' (Clase).", B: "Es una 'instancia' de una 'Clase' (la entidad concreta en memoria).", C: "Es un tipo de dato primitivo (ej. 'int').", D: "Es un paradigma de programación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Si 'Clase' es el plano, 'Objeto' es la casa. (A) es la Clase. (C) es primitivo. (D) es OOP.",
        unidad: 2, orden: 81, subtema: "2.3 Objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un objeto encapsula (combina) dos cosas:",
        opciones: { A: "Estado (Atributos) y Comportamiento (Métodos).", B: "Clases y Subclases.", C: "Variables y Constantes.", D: "Herencia y Polimorfismo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El objeto *tiene* estado (ej. `nombre='Fido'`) y *sabe hacer* cosas (ej. `ladrar()`). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 82, subtema: "2.3 Objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'Estado' (State) de un objeto está definido por...",
        opciones: { A: "Sus 'Métodos' (comportamiento).", B: "Los 'valores actuales' de sus 'Atributos' (variables de instancia).", C: "Su 'Clase'.", D: "Su 'Constructor'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. el 'estado' de un objeto 'Persona' es `nombre='Ana'` y `edad=25`). (A) es el comportamiento. (C) es la plantilla. (D) inicializa el estado.",
        unidad: 2, orden: 83, subtema: "2.3 Objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'Comportamiento' (Behavior) de un objeto está definido por...",
        opciones: { A: "Sus 'Atributos' (estado).", B: "Sus 'Métodos' (las acciones que puede realizar).", C: "El 'Constructor'.", D: "La 'Herencia'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `depositar()`, `retirar()`). (A) es el estado. (C) es inicialización. (D) es una relación.",
        unidad: 2, orden: 84, subtema: "2.3 Objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La 'Identidad' (Identity) de un objeto es...",
        opciones: { A: "Su 'Estado' (el valor de sus atributos).", B: "La propiedad única que lo distingue de todos los demás objetos (su 'dirección' en memoria).", C: "Su 'Comportamiento' (métodos).", D: "El nombre de su 'Clase'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Dos objetos 'Persona' pueden tener el *mismo estado* (ej. `nombre='Ana'`), pero son *identidades* diferentes (dos objetos distintos). (A) es Estado. (C) es Comportamiento. (D) es el Tipo.",
        unidad: 2, orden: 85, subtema: "2.3 Objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.3.1 Definición de objeto
    {
        pregunta: "¿Cuál es la definición de 'Objeto' en OOP?",
        opciones: { A: "Es la 'plantilla' o 'plano' (Clase).", B: "Es una 'instancia' (instance) de una 'Clase'.", C: "Es un tipo de dato primitivo (ej. 'int').", D: "Es un paradigma de programación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la definición más simple. (A) es la Clase. (C) es primitivo. (D) es OOP.",
        unidad: 2, orden: 86, subtema: "2.3.1 Definición de objeto", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un objeto es una entidad que combina:",
        opciones: { A: "Estado (datos) y Comportamiento (métodos).", B: "Clases y Subclases.", C: "Variables y Constantes.", D: "Herencia y Polimorfismo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El objeto *tiene* estado y *sabe hacer* cosas. (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 87, subtema: "2.3.1 Definición de objeto", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'Estado' (State) de un objeto está definido por...",
        opciones: { A: "Sus 'Métodos' (comportamiento).", B: "Los 'valores actuales' de sus 'Atributos' (variables de instancia).", C: "Su 'Clase'.", D: "Su 'Constructor'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. el 'estado' de un objeto 'Persona' es `nombre='Ana'` y `edad=25`). (A) es el comportamiento. (C) es la plantilla. (D) inicializa el estado.",
        unidad: 2, orden: 88, subtema: "2.3.1 Definición de objeto", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'Comportamiento' (Behavior) de un objeto está definido por...",
        opciones: { A: "Sus 'Atributos' (estado).", B: "Sus 'Métodos' (las acciones que puede realizar).", C: "El 'Constructor'.", D: "La 'Herencia'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `depositar()`, `retirar()`). (A) es el estado. (C) es inicialización. (D) es una relación.",
        unidad: 2, orden: 89, subtema: "2.3.1 Definición de objeto", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La 'Identidad' (Identity) de un objeto es...",
        opciones: { A: "Su 'Estado' (el valor de sus atributos).", B: "La propiedad única que lo distingue de todos los demás objetos (su 'dirección' en memoria).", C: "Su 'Comportamiento' (métodos).", D: "El nombre de su 'Clase'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Dos objetos 'Persona' pueden tener el *mismo estado* (ej. `nombre='Ana'`), pero son *identidades* diferentes (dos objetos distintos). (A) es Estado. (C) es Comportamiento. (D) es el Tipo.",
        unidad: 2, orden: 90, subtema: "2.3.1 Definición de objeto", tituloUnidad: "Abstracción y encapsulamiento"
    },
    
    // 2.3.2 Declaración e inicialización de objetos
    {
        pregunta: "En Java/C#, la sentencia `Persona p1;` ¿qué hace?",
        opciones: { A: "Crea (instancia) un objeto 'Persona' en memoria.", B: "Crea (declara) una 'referencia' (puntero) llamada 'p1' que (de momento) apunta a 'null'.", C: "Crea la 'Clase' Persona.", D: "Es un error de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es solo la 'declaración' de la variable, no la 'instanciación' del objeto. (A) es incorrecto. (C) es la definición de la clase.",
        unidad: 2, orden: 91, subtema: "2.3.2 Declaración e inicialización", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En Java/C#, la sentencia `p1 = new Persona();` ¿qué hace?",
        opciones: { A: "Crea (instancia) un objeto 'Persona' en el 'Heap' y 'asigna' su dirección de memoria a la referencia 'p1'.", B: "Solo declara la variable 'p1'.", C: "Declara la Clase 'Persona'.", D: "Borra el objeto 'p1'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). `new` es la palabra clave para la 'instanciación' (creación e inicialización). (B) es `Persona p1;`. (C) es `class Persona {}`. (D) es incorrecto.",
        unidad: 2, orden: 92, subtema: "2.3.2 Declaración e inicialización", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El proceso de 'Inicialización' de un objeto es trabajo del...",
        opciones: { A: "Método 'main'.", B: "Sistema Operativo.", C: "Constructor.", D: "Encapsulamiento." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El operador `new` invoca al 'Constructor' para inicializar el estado del objeto. (A), (B) y (D) son incorrectos.",
        unidad: 2, orden: 93, subtema: "2.3.2 Declaración e inicialización", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es una 'NullPointerException' (o 'NullReferenceException')?",
        opciones: { A: "Es intentar 'llamar un método' (ej. `p1.saludar()`) sobre una 'referencia' que apunta a 'null'.", B: "Es crear un objeto 'null'.", C: "Es un error de sintaxis.", D: "Es un error de 'Herencia'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Ocurre si `Persona p1;` (que es 'null') se usa sin `p1 = new Persona();`. (B), (C) y (D) son falsos.",
        unidad: 2, orden: 94, subtema: "2.3.2 Declaración e inicialización", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En C++, `Persona p1;` (declarado *dentro* de una función)...",
        opciones: { A: "Crea una referencia nula (como en Java).", B: "Crea el objeto 'Persona' *directamente* en 'La Pila' (The Stack).", C: "Crea el objeto 'Persona' en 'El Montículo' (The Heap).", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). A diferencia de Java/C#, C++ permite la creación de objetos en el Stack. (A) es Java/C#. (C) sería `Persona* p1 = new Persona();`.",
        unidad: 2, orden: 95, subtema: "2.3.2 Declaración e inicialización", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.3.3 Tipos de objetos
    {
        pregunta: "¿Qué es un 'Objeto Inmutable' (Immutable Object)?",
        opciones: { A: "Un objeto cuyo 'estado' (atributos) *no puede* ser modificado después de su creación.", B: "Un objeto cuyo 'estado' *sí puede* ser modificado (ej. con 'setters').", C: "Un objeto que no tiene métodos.", D: "Un objeto que no tiene atributos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. la clase `String` en Java). Si quieres 'cambiarlo', se crea un *nuevo* objeto. (B) es un 'Objeto Mutable'. (C) y (D) son falsos.",
        unidad: 2, orden: 96, subtema: "2.3.3 Tipos de objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es un 'Objeto Mutable' (Mutable Object)?",
        opciones: { A: "Un objeto cuyo 'estado' (atributos) *no puede* ser modificado.", B: "Un objeto cuyo 'estado' (atributos) *sí puede* ser modificado (ej. con 'setters').", C: "Un objeto 'final'.", D: "Un objeto 'static'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `StringBuilder` en Java). (A) es 'Inmutable'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 97, subtema: "2.3.3 Tipos de objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de los 'Objetos Inmutables'?",
        opciones: { A: "Son más rápidos de modificar.", B: "Usan menos memoria.", C: "Son 'seguros para hilos' (Thread-Safe) y más fáciles de razonar (predecibles).", D: "Son más flexibles." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Al no poder cambiar, son inherentemente 'Thread-Safe'. (A) es falso (son más lentos de 'modificar', ya que crean copias). (B) es falso. (D) es falso (son menos flexibles).",
        unidad: 2, orden: 98, subtema: "2.3.3 Tipos de objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un 'Objeto de Dominio' (Domain Object) es:",
        opciones: { A: "Un objeto que representa un 'concepto' del 'mundo real' (ej. 'Cliente', 'Factura').", B: "Un objeto que 'controla' el flujo (Controlador).", C: "Un objeto que 'maneja' la base de datos (DAO/Repositorio).", D: "Un objeto 'Inmutable'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un objeto que 'modela' el negocio. (B), (C) y (D) son otros tipos de objetos (de control, de persistencia, inmutables).",
        unidad: 2, orden: 99, subtema: "2.3.3 Tipos de objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un 'DTO' (Data Transfer Object) es un tipo de objeto...",
        opciones: { A: "Que contiene 'lógica de negocio' compleja.", B: "Cuyo *único* propósito es 'transportar datos' (atributos públicos o getters/setters) y *no* tiene lógica.", C: "Que es 'Inmutable'.", D: "Que se conecta a la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un objeto 'simple' usado para mover datos entre capas (ej. del 'Controlador' a la 'Vista'). (A) es un 'Objeto de Dominio'. (C) puede serlo, pero no es su definición. (D) es un DAO.",
        unidad: 2, orden: 100, subtema: "2.3.3 Tipos de objetos", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.4. Niveles de protección o acceso
    {
        pregunta: "¿Cuál es el propósito de los 'Niveles de Protección' (Modificadores de Acceso)?",
        opciones: { A: "Hacer el código más rápido.", B: "Implementar el 'Encapsulamiento' (controlar la 'visibilidad').", C: "Implementar la 'Herencia'.", D: "Implementar el 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Definen 'quién' puede ver 'qué'. (A) es falso. (C) y (D) son otros pilares.",
        unidad: 2, orden: 101, subtema: "2.4 Niveles de protección", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El modificador 'public' (público) significa:",
        opciones: { A: "Visible solo para la 'misma clase'.", B: "Visible solo para la 'clase' y 'subclases'.", C: "Visible para 'cualquier' clase (visibilidad total).", D: "Visible solo para el 'mismo paquete'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el nivel menos restrictivo. (A) es 'private'. (B) es 'protected'. (D) es 'package-private' (defecto).",
        unidad: 2, orden: 102, subtema: "2.4 Niveles de protección", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El modificador 'private' (privado) significa:",
        opciones: { A: "Visible solo para la 'misma clase'.", B: "Visible solo para la 'clase' y 'subclases'.", C: "Visible para 'cualquier' clase (visibilidad total).", D: "Visible solo para el 'mismo paquete'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el nivel más restrictivo. (B) es 'protected'. (C) es 'public'. (D) es 'package-private'.",
        unidad: 2, orden: 103, subtema: "2.4 Niveles de protección", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El modificador 'protected' (protegido) significa:",
        opciones: { A: "Visible solo para la 'misma clase'.", B: "Visible para la 'clase', el 'paquete' y las 'subclases' (incluso en otros paquetes).", C: "Visible para 'cualquier' clase.", D: "Visible solo para el 'mismo paquete'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la clave de la 'Herencia'. (A) es 'private'. (C) es 'public'. (D) es 'package-private'.",
        unidad: 2, orden: 104, subtema: "2.4 Niveles de protección", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En Java, si *no* se escribe modificador (ej. `int edad;`), el nivel de acceso es:",
        opciones: { A: "public", B: "private", C: "protected", D: "'package-private' (por defecto) - visible solo para clases en el mismo paquete." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Es el acceso 'implícito' por defecto. (A), (B) y (C) deben ser explícitos.",
        unidad: 2, orden: 105, subtema: "2.4 Niveles de protección", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.4.1. Modificadores de acceso para métodos y atributos
    {
        pregunta: "Para un 'atributo' (variable de instancia), ¿cuál es el modificador de acceso recomendado por el 'Encapsulamiento'?",
        opciones: { A: "public", B: "private", C: "protected", D: "package-private (defecto)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los atributos (estado) deben ser 'private'. (A) rompe el encapsulamiento. (C) es para herencia. (D) es muy permisivo.",
        unidad: 2, orden: 106, subtema: "2.4.1 Modificadores (métodos/atributos)", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Para un 'método' que forma parte de la 'interfaz' (API) de la clase, ¿qué modificador se usa?",
        opciones: { A: "public", B: "private", C: "protected", D: "package-private (defecto)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. `public void depositar()`). (B) es para métodos 'auxiliares' internos. (C) es para herencia. (D) es para uso interno del paquete.",
        unidad: 2, orden: 107, subtema: "2.4.1 Modificadores (métodos/atributos)", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Para un 'método auxiliar' (helper method) que *solo* es usado *dentro* de la misma clase, ¿qué modificador se usa?",
        opciones: { A: "public", B: "private", C: "protected", D: "package-private (defecto)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si solo es de uso interno, debe ser 'private' (Encapsulamiento). (A) lo expone innecesariamente. (C) y (D) son muy permisivos.",
        unidad: 2, orden: 108, subtema: "2.4.1 Modificadores (métodos/atributos)", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Para un 'método' que *solo* debe ser visible/usado por las 'subclases' (hijos), ¿qué modificador se usa?",
        opciones: { A: "public", B: "private", C: "protected", D: "package-private (defecto)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). 'protected' es el modificador de la 'Herencia'. (A) es muy permisivo. (B) lo oculta a las subclases. (D) es incorrecto si la subclase está en otro paquete.",
        unidad: 2, orden: 109, subtema: "2.4.1 Modificadores (métodos/atributos)", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Los 'constructores' pueden ser 'private'?",
        opciones: { A: "No, nunca, deben ser 'public'.", B: "Sí, se usa en patrones como 'Singleton' (para evitar que otros creen instancias).", C: "Solo si la clase es 'final'.", D: "Solo si la clase es 'abstract'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Un constructor 'private' es una técnica avanzada. (A) es falso. (C) y (D) son irrelevantes.",
        unidad: 2, orden: 110, subtema: "2.4.1 Modificadores (métodos/atributos)", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.4.2. Encapsulamiento
    {
        pregunta: "¿Qué es el 'Encapsulamiento' (Encapsulation)?",
        opciones: { A: "Es agrupar 'datos' (atributos) y 'métodos' (comportamiento) en una sola unidad (la Clase).", B: "Es definir la 'interfaz' (lo esencial) de un objeto (Abstracción).", C: "Es crear 'subclases' (Herencia).", D: "Es tener muchas formas (Polimorfismo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el pilar de 'agrupar' y 'ocultar'. (B) es Abstracción. (C) es Herencia. (D) es Polimorfismo.",
        unidad: 2, orden: 111, subtema: "2.4.2 Encapsulamiento", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'Ocultamiento de Datos' (Data Hiding) es la *consecuencia* del Encapsulamiento, y se implementa usando...",
        opciones: { A: "Atributos 'public' y métodos 'private'.", B: "Atributos 'private' y métodos 'public' (Getters/Setters).", C: "Atributos 'static'.", D: "Herencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Ocultar el 'estado' (private) y exponer 'comportamiento' (public) es la clave. (A) es al revés. (C) y (D) son otros conceptos.",
        unidad: 2, orden: 112, subtema: "2.4.2 Encapsulamiento", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* del Encapsulamiento?",
        opciones: { A: "Hace el código más rápido.", B: "Reduce la 'dependencia' (acoplamiento) y facilita el 'mantenimiento' (los cambios internos no afectan al exterior).", C: "Usa menos memoria.", D: "Permite el Polimorfismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si `saldo` es 'private', puedes cambiar `int saldo` por `double saldo` internamente, y el exterior (que usa `getSaldo()`) no se ve afectado. (A) y (C) son falsos.",
        unidad: 2, orden: 113, subtema: "2.4.2 Encapsulamiento", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un método 'getter' (ej. `getNombre()`) sirve para:",
        opciones: { A: "Modificar un atributo 'private'.", B: "Obtener (leer) el valor de un atributo 'private'.", C: "Crear un objeto.", D: "Destruir un objeto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un 'método de acceso' (accessor). (A) es un 'setter'. (C) es 'constructor'. (D) es 'destructor'.",
        unidad: 2, orden: 114, subtema: "2.4.2 Encapsulamiento", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "Un método 'setter' (ej. `setEdad(int e)`) sirve para:",
        opciones: { A: "Obtener (leer) el valor de un atributo 'private'.", B: "Modificar (escribir) el valor de un atributo 'private' (a menudo con validación).", C: "Crear un objeto.", D: "Destruir un objeto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un 'método mutador' (mutator). (A) es un 'getter'. (C) es 'constructor'. (D) es 'destructor'.",
        unidad: 2, orden: 115, subtema: "2.4.2 Encapsulamiento", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.5. Envío de mensajes
    {
        pregunta: "¿Qué es el 'Envío de Mensajes' (Message Passing) en OOP?",
        opciones: { A: "Es el 'mecanismo' por el cual un objeto 'invoca' (llama) al 'método' de otro objeto.", B: "Es enviar un email desde el programa.", C: "Es un 'chat' entre programadores.", D: "Es el 'Encapsulamiento'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la terminología original de Smalltalk. `objeto.metodo(param)` es 'enviar el mensaje (método) al receptor (objeto)'. (B) y (C) son incorrectos. (D) es otro pilar.",
        unidad: 2, orden: 116, subtema: "2.5 Envío de mensajes", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la sentencia `factura.calcularTotal();`, ¿quién es el 'receptor' del mensaje?",
        opciones: { A: "calcularTotal()", B: "factura", C: "El compilador.", D: "No hay receptor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'objeto' (`factura`) es el 'receptor'. (A) `calcularTotal` es el 'mensaje'.",
        unidad: 2, orden: 117, subtema: "2.5 Envío de mensajes", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la sentencia `factura.calcularTotal();`, ¿qué es el 'mensaje'?",
        opciones: { A: "factura", B: "El 'nombre' del método que se invoca (`calcularTotal`).", C: "El valor de retorno (ej. 100.0).", D: "El objeto 'factura'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'mensaje' es la 'acción' que se solicita. (A) y (D) son el 'receptor'. (C) es la 'respuesta' al mensaje.",
        unidad: 2, orden: 118, subtema: "2.5 Envío de mensajes", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El 'Envío de Mensajes' (Invocación de Métodos) se relaciona con el 'Encapsulamiento' porque:",
        opciones: { A: "El 'emisor' solo necesita saber el 'mensaje' (método public), no la 'implementación' (método private).", B: "El 'emisor' debe conocer la implementación (private).", C: "No se relacionan.", D: "Es lo mismo que la Herencia." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El emisor solo conoce la 'interfaz' (Abstracción), y la implementación está 'encapsulada' (oculta). (B) es falso. (C) y (D) son falsos.",
        unidad: 2, orden: 119, subtema: "2.5 Envío de mensajes", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La 'Ligadura Dinámica' (Polimorfismo) afecta al 'Envío de Mensajes' porque...",
        opciones: { A: "El 'receptor' (objeto) determina en 'tiempo de ejecución' *cuál* 'método' (de Perro o Gato) responde al 'mensaje' (hacerSonido).", B: "El 'mensaje' (método) determina al 'receptor' (objeto).", C: "El 'mensaje' se envía en 'tiempo de compilación'.", D: "Es un error." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El 'mensaje' es el mismo (`hacerSonido`), pero la 'respuesta' (el método) depende del 'receptor'. (B) es al revés. (C) es Ligadura Estática.",
        unidad: 2, orden: 120, subtema: "2.5 Envío de mensajes", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.6. Agregación y Composición
    {
        pregunta: "¿Qué tipo de 'relación' (relationship) modelan la 'Agregación' y la 'Composición'?",
        opciones: { A: "La relación 'ES-UN' (IS-A), como la Herencia.", B: "La relación 'TIENE-UN' (HAS-A), donde un objeto 'contiene' a otro.", C: "La relación 'USA-UN' (USES-A), como la Dependencia.", D: "No son relaciones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. Un 'Coche' TIENE-UN 'Motor'). (A) es Herencia (ej. 'Coche' ES-UN 'Vehículo'). (C) es una relación más débil. (D) es falso.",
        unidad: 2, orden: 121, subtema: "2.6 Agregación y Composición", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es la diferencia *fundamental* entre Agregación y Composición?",
        opciones: { A: "No hay diferencia, son sinónimos.", B: "La 'Composición' implica 'propiedad' (el objeto hijo 'muere' con el padre); la 'Agregación' es más débil (el hijo puede existir sin el padre).", C: "La 'Agregación' implica 'propiedad'; la 'Composición' es más débil.", D: "La Composición es 1 a 1; la Agregación es 1 a N." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la diferencia de 'tiempo de vida' (lifetime). (A) es falso. (C) es al revés. (D) es falso (ambas pueden ser 1 a N).",
        unidad: 2, orden: 122, subtema: "2.6 Agregación y Composición", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En UML, ¿cómo se representa la 'Agregación' (débil)?",
        opciones: { A: "Con un 'rombo relleno' (negro) en el lado del 'todo'.", B: "Con un 'rombo vacío' (blanco) en el lado del 'todo'.", C: "Con una flecha triangular (Herencia).", D: "Con una flecha punteada (Dependencia)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El rombo vacío significa 'tiene-un' pero 'no es dueño'. (A) es 'Composición'. (C) es Herencia. (D) es Dependencia.",
        unidad: 2, orden: 123, subtema: "2.6 Agregación y Composición", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En UML, ¿cómo se representa la 'Composición' (fuerte)?",
        opciones: { A: "Con un 'rombo relleno' (negro) en el lado del 'todo'.", B: "Con un 'rombo vacío' (blanco) en el lado del 'todo'.", C: "Con una flecha triangular (Herencia).", D: "Con una flecha punteada (Dependencia)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El rombo relleno significa 'es-dueño-de' (lifetime). (B) es 'Agregación'. (C) es Herencia. (D) es Dependencia.",
        unidad: 2, orden: 124, subtema: "2.6 Agregación y Composición", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "La 'Agregación' y la 'Composición' son formas de...",
        opciones: { A: "Polimorfismo.", B: "Recursión.", C: "Herencia.", D: "Abstracción (construir objetos complejos a partir de otros más simples)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Son la base de la 'Abstracción' de datos. (A), (B) y (C) son incorrectos.",
        unidad: 2, orden: 125, subtema: "2.6 Agregación y Composición", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.6.1. Composición fuerte
    {
        pregunta: "La 'Composición Fuerte' (Composition) implica:",
        opciones: { A: "Que la 'parte' (hijo) *no puede* existir sin el 'todo' (padre).", B: "Que la 'parte' (hijo) *sí puede* existir sin el 'todo' (padre).", C: "Que el 'hijo' ES-UN 'padre' (Herencia).", D: "Que es una relación débil." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El 'tiempo de vida' (lifetime) está acoplado. (B) es 'Agregación'. (C) es Herencia. (D) es lo opuesto.",
        unidad: 2, orden: 126, subtema: "2.6.1 Composición fuerte", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "EJEMPLO: La relación entre 'Casa' y 'Habitación' es:",
        opciones: { A: "Composición Fuerte (la habitación no existe si la casa es destruida).", B: "Agregación Débil (la habitación puede existir sin la casa).", C: "Herencia (la Habitación ES-UNA Casa).", D: "Ninguna." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el ejemplo canónico de 'propiedad' y 'tiempo de vida' acoplado. (B) es incorrecto. (C) es falso.",
        unidad: 2, orden: 127, subtema: "2.6.1 Composición fuerte", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En implementación (Java), ¿cómo se logra la 'Composición Fuerte'?",
        opciones: { A: "Pasando el objeto 'hijo' como parámetro al constructor del 'padre'.", B: "Instanciando (creando con `new`) el objeto 'hijo' *dentro* del constructor del 'padre'.", C: "Usando 'Herencia'.", D: "Usando 'static'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. `public Casa() { this.habitacion = new Habitacion(); }`). El 'padre' (Casa) *controla* la creación del 'hijo' (Habitación). (A) es 'Agregación'.",
        unidad: 2, orden: 128, subtema: "2.6.1 Composición fuerte", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la Composición Fuerte, ¿un objeto 'parte' (hijo) puede ser 'compartido' por varios 'padres'?",
        opciones: { A: "Sí, es su principal característica.", B: "No, la 'parte' (hijo) solo puede tener *un* dueño (padre).", C: "Solo si es 'public'.", D: "Solo en Agregación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La 'no-compartición' es clave en la Composición. (A) es falso. (D) la Agregación sí permite compartir.",
        unidad: 2, orden: 129, subtema: "2.6.1 Composición fuerte", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El símbolo UML para la Composición Fuerte es:",
        opciones: { A: "Un 'rombo relleno' (negro).", B: "Un 'rombo vacío' (blanco).", C: "Una flecha triangular.", D: "Una flecha punteada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Agregación. (C) es Herencia. (D) es Dependencia.",
        unidad: 2, orden: 130, subtema: "2.6.1 Composición fuerte", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.6.2. Composición débil
    {
        pregunta: "La 'Composición Débil' (Agregación) implica:",
        opciones: { A: "Que la 'parte' (hijo) *no puede* existir sin el 'todo' (padre).", B: "Que la 'parte' (hijo) *sí puede* existir sin el 'todo' (padre).", C: "Que el 'hijo' ES-UN 'padre' (Herencia).", D: "Que es una relación fuerte." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El 'tiempo de vida' (lifetime) *no* está acoplado. (A) es 'Composición Fuerte'. (C) es Herencia. (D) es lo opuesto.",
        unidad: 2, orden: 131, subtema: "2.6.2 Composición débil", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "EJEMPLO: La relación entre 'Profesor' y 'Departamento' (en una universidad) es:",
        opciones: { A: "Composición Fuerte (el Profesor muere si el Depto cierra).", B: "Agregación Débil (el Profesor 'pertenece a' un Depto, pero puede existir sin él).", C: "Herencia (el Profesor ES-UN Depto).", D: "Ninguna." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si el Depto. de 'Computación' cierra, el Profesor sigue existiendo (puede ser reasignado). (A) es incorrecto. (C) es falso.",
        unidad: 2, orden: 132, subtema: "2.6.2 Composición débil", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En implementación (Java), ¿cómo se logra la 'Agregación Débil'?",
        opciones: { A: "Recibiendo el objeto 'hijo' (ya existente) como 'parámetro' en el constructor (o un 'setter').", B: "Instanciando (creando con `new`) el objeto 'hijo' *dentro* del constructor del 'padre'.", C: "Usando 'Herencia'.", D: "Usando 'static'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (Ej. `public Equipo(Jugador j) { ... }`). El 'padre' (Equipo) *no controla* la creación del 'hijo' (Jugador). (B) es 'Composición Fuerte'.",
        unidad: 2, orden: 133, subtema: "2.6.2 Composición débil", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la Agregación Débil, ¿un objeto 'parte' (hijo) puede ser 'compartido' por varios 'padres'?",
        opciones: { A: "Sí, es una característica clave (ej. un 'Jugador' puede estar en un 'Equipo' y en la 'Selección Nacional').", B: "No, la 'parte' (hijo) solo puede tener *un* padre.", C: "Solo si es 'private'.", D: "Solo en Composición." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'compartición' es la clave de la Agregación. (B) es Composición. (D) es falso.",
        unidad: 2, orden: 134, subtema: "2.6.2 Composición débil", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "El símbolo UML para la Agregación Débil es:",
        opciones: { A: "Un 'rombo relleno' (negro).", B: "Un 'rombo vacío' (blanco).", C: "Una flecha triangular.", D: "Una flecha punteada." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Composición Fuerte. (C) es Herencia. (D) es Dependencia.",
        unidad: 2, orden: 135, subtema: "2.6.2 Composición débil", tituloUnidad: "Abstracción y encapsulamiento"
    },

    // 2.6.3. Clases anidadas
    {
        pregunta: "¿Qué es una 'Clase Anidada' (Nested Class)?",
        opciones: { A: "Es una 'superclase' (padre).", B: "Es una 'subclase' (hijo).", C: "Es una clase definida *dentro* de otra clase.", D: "Es una clase que no tiene métodos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es una clase 'ayudante' (helper) contenida dentro de otra. (A) y (B) son Herencia. (D) es falso.",
        unidad: 2, orden: 136, subtema: "2.6.3 Clases anidadas", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es una 'Clase Anidada Estática' (Static Nested Class) en Java?",
        opciones: { A: "Es una 'Clase Interna' (Inner Class) que tiene acceso a los miembros de instancia (no-static) de la clase externa.", B: "Es una clase 'static' definida *dentro* de otra clase, que *no* tiene acceso a los miembros de instancia de la externa.", C: "Es una clase 'anónima'.", D: "Es lo mismo que una 'Clase Interna'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se comporta como una clase 'normal' pero está 'contenida' (namespaced) en la otra. (A) y (D) es 'Clase Interna' (no-static).",
        unidad: 2, orden: 137, subtema: "2.6.3 Clases anidadas", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es una 'Clase Interna' (Inner Class) (no-estática) en Java?",
        opciones: { A: "Es una clase 'static' anidada.", B: "Es una clase anidada (no-static) que *sí* tiene acceso a los miembros 'private' de la instancia de la clase externa.", C: "Es una 'subclase'.", D: "Es una 'superclase'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La Clase Interna está 'ligada' a un objeto de la clase externa. (A) es 'Clase Anidada Estática'. (C) y (D) son Herencia.",
        unidad: 2, orden: 138, subtema: "2.6.3 Clases anidadas", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es un uso común de las 'Clases Internas'?",
        opciones: { A: "Para implementar 'manejadores de eventos' (event listeners) o 'Iteradores' (Iterators).", B: "Para definir el 'main'.", C: "Para crear variables globales.", D: "Para definir clases 'public'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Son útiles como 'ayudantes' (helpers) que están fuertemente acoplados al estado de la clase externa. (B), (C) y (D) son falsos.",
        unidad: 2, orden: 139, subtema: "2.6.3 Clases anidadas", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué es una 'Clase Anónima' (Anonymous Inner Class)?",
        opciones: { A: "Una clase 'static' anidada.", B: "Una clase 'interna' (inner class) que se 'declara' e 'instancia' al *mismo tiempo* y *no tiene nombre*.", C: "Una clase 'public'.", D: "Una clase sin métodos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. `new EventListener() { ... }`). Es un atajo para crear un 'helper' de un solo uso. (A), (C) y (D) son falsos.",
        unidad: 2, orden: 140, subtema: "2.6.3 Clases anidadas", tituloUnidad: "Abstracción y encapsulamiento"
    },
    // --- UNIDAD 3: Jerarquía de clases y herencia ---

    // 3.1. Herencia simple
    {
        pregunta: "¿Qué es la 'Herencia Simple' (Simple Inheritance)?",
        opciones: { A: "Es un pilar de la OOP que permite a una 'subclase' (hijo) derivar de *una y solo una* 'superclase' (padre).", B: "Es cuando una clase hereda de *múltiples* clases.", C: "Es un sinónimo de Polimorfismo.", D: "Es cuando una clase no tiene padre (hereda de 'Object')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la relación 'ES-UN' (IS-A) (ej. 'Perro' ES-UN 'Animal'). (B) es 'Herencia Múltiple'. (C) es otro pilar. (D) es la raíz de la jerarquía, pero no la definición.",
        unidad: 3, orden: 141, subtema: "3.1 Herencia simple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Cuál es el propósito *principal* de la Herencia?",
        opciones: { A: "Ocultar la implementación (Encapsulamiento).", B: "Permitir la 'reutilización de código' (Code Reusability) y crear jerarquías de tipos.", C: "Permitir la 'Sobrecarga' (Overloading).", D: "Definir el estado (atributos) de un objeto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La reutilización (heredar atributos/métodos) y el polimorfismo (tratar a un 'Perro' como un 'Animal') son sus ventajas. (A) es Encapsulamiento. (C) es Polimorfismo Estático.",
        unidad: 3, orden: 142, subtema: "3.1 Herencia simple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En la relación `class Perro extends Animal {}`, ¿quién es la 'superclase' y quién la 'subclase'?",
        opciones: { A: "Ambas son superclases.", B: "Ambas son subclases.", C: "'Perro' es la superclase; 'Animal' es la subclase.", D: "'Animal' es la superclase; 'Perro' es la subclase." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). La 'superclase' (padre) es de la que se hereda. La 'subclase' (hijo) es la que hereda. (A), (B) y (C) son incorrectos.",
        unidad: 3, orden: 143, subtema: "3.1 Herencia simple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Lenguajes como 'Java' y 'C#' implementan:",
        opciones: { A: "Solo Herencia Simple (entre clases).", B: "Solo Herencia Múltiple (entre clases).", C: "Ambas, Herencia Simple y Múltiple.", D: "Ningún tipo de herencia." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Java y C# (para clases) *solo* permiten heredar de *una* superclase para evitar el 'problema del diamante'. (B) es C++. (C) y (D) son falsos.",
        unidad: 3, orden: 144, subtema: "3.1 Herencia simple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La Herencia crea una relación de tipo:",
        opciones: { A: "'TIENE-UN' (HAS-A).", B: "'ES-UN' (IS-A).", C: "'USA-UN' (USES-A).", D: "'CREA-UN' (CREATES-A)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. un 'Perro' ES-UN 'Animal'). (A) es 'Composición' o 'Agregación'. (C) es 'Dependencia'. (D) es incorrecto.",
        unidad: 3, orden: 145, subtema: "3.1 Herencia simple", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.1.1. Herencia de los miembros de la clase padre
    {
        pregunta: "Una subclase (hijo) hereda de su superclase (padre)...",
        opciones: { A: "Solo los miembros 'public'.", B: "Solo los miembros 'private'.", C: "Los miembros 'public' y 'protected'.", D: "Los miembros 'private' y 'protected'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). 'public' (visible para todos) y 'protected' (visible para hijos). (B) y (D) son falsos, los 'private' *nunca* se heredan (son inaccesibles).",
        unidad: 3, orden: 146, subtema: "3.1.1 Herencia de miembros", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Los miembros 'private' (privados) de la clase padre son heredados por la subclase?",
        opciones: { A: "Sí, la subclase puede acceder a ellos directamente.", B: "Sí, pero solo si la subclase es 'final'.", C: "No, un miembro 'private' *solo* es visible *dentro* de la clase que lo define.", D: "Sí, pero solo usando 'super'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Este es el nivel más alto de encapsulamiento. (A) es falso (confusión con 'protected'). (B) y (D) son falsos.",
        unidad: 3, orden: 147, subtema: "3.1.1 Herencia de miembros", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Si la clase padre 'Animal' tiene un método `public void comer()`, ¿qué pasa en la subclase 'Perro'?",
        opciones: { A: "Debe declarar `comer()` otra vez.", B: "'Perro' *automáticamente* tiene el método `comer()` y puede invocarlo.", C: "'Perro' no puede usar `comer()` porque es del padre.", D: "Debe declarar `comer()` como 'private'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Ese es el punto de la 'reutilización' de la herencia. (A) es falso (a menos que quiera 'sobrescribirlo'). (C) es falso. (D) es falso.",
        unidad: 3, orden: 148, subtema: "3.1.1 Herencia de miembros", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Los 'constructores' de la clase padre son heredados por la subclase?",
        opciones: { A: "Sí, un objeto 'Perro' puede ser creado usando el constructor de 'Animal'.", B: "No, los constructores *no se heredan*.", C: "Solo se heredan los constructores 'public'.", D: "Solo se heredan los constructores 'private'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Los constructores (que *no* son miembros) no se heredan, pero *deben* ser *invocados* (con `super()`) desde el constructor de la subclase. (A) es falso. (C) y (D) son falsos.",
        unidad: 3, orden: 149, subtema: "3.1.1 Herencia de miembros", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "El modificador 'protected' (protegido) fue creado *específicamente* para:",
        opciones: { A: "La 'Herencia' (ser visible para la subclase, pero 'private' para el resto del mundo).", B: "Ser 'public' (visible para todos).", C: "Ser 'private' (invisible para todos).", D: "El 'Encapsulamiento' (ser 'package-private')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el 'modificador de acceso de la herencia'. (B) es 'public'. (C) es 'private'. (D) es 'default'.",
        unidad: 3, orden: 150, subtema: "3.1.1 Herencia de miembros", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.2. Especialización
    {
        pregunta: "¿Qué es la 'Especialización' en el contexto de la herencia?",
        opciones: { A: "Es hacer una clase padre más 'general'.", B: "Es el proceso de crear una 'subclase' (hijo) que es una versión 'especializada' (más detallada) de la 'superclase'.", C: "Es hacer la clase 'private'.", D: "Es usar 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. 'Animal' (general) -> 'Perro' (especializado)). (A) es 'Generalización' (el proceso inverso). (C) y (D) son incorrectos.",
        unidad: 3, orden: 151, subtema: "3.2 Especialización", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La 'Especialización' ('Perro' hereda de 'Animal') implementa la relación:",
        opciones: { A: "ES-UN (IS-A).", B: "TIENE-UN (HAS-A).", C: "USA-UN (USES-A).", D: "CREA-UN (CREATES-A)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Un 'Perro' ES-UN 'Animal' (especializado). (B) es Composición/Agregación. (C) es Dependencia.",
        unidad: 3, orden: 152, subtema: "3.2 Especialización", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Cómo se 'especializa' una subclase?",
        opciones: { A: "Heredando (reutilizando) el comportamiento del padre.", B: "Agregando *nuevo* comportamiento (métodos) o *nuevo* estado (atributos).", C: "Sobrescribiendo (modificando) el comportamiento del padre.", D: "B y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). La especialización ocurre de dos formas: (B) añadiendo cosas (ej. 'Perro' añade `ladrar()`) y (C) modificando cosas (ej. 'Perro' sobrescribe `hacerSonido()`). (A) es reutilización, no especialización.",
        unidad: 3, orden: 153, subtema: "3.2 Especialización", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La 'Generalización' es el proceso inverso a la Especialización, y consiste en:",
        opciones: { A: "Crear una subclase (hijo).", B: "Identificar características *comunes* en varias clases (ej. 'Perro', 'Gato') y 'factorizarlas' en una 'superclase' (ej. 'Animal').", C: "Hacer una clase 'private'.", D: "Hacer una clase 'final'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el proceso de 'abstracción' (encontrar lo común). (A) es Especialización. (C) y (D) son incorrectos.",
        unidad: 3, orden: 154, subtema: "3.2 Especialización", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La 'Especialización' es la base conceptual de:",
        opciones: { A: "La Herencia y el Polimorfismo.", B: "El Encapsulamiento.", C: "Las variables 'static'.", D: "Los constructores." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'Herencia' es el *mecanismo* para implementar la 'Especialización'. El 'Polimorfismo' es la *ventaja* de tener tipos especializados. (B), (C) y (D) son otros conceptos.",
        unidad: 3, orden: 155, subtema: "3.2 Especialización", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.2.1. Agregación de comportamiento en la clase derivada
    {
        pregunta: "¿Qué es la 'Agregación de comportamiento'?",
        opciones: { A: "Es cuando la clase derivada (hijo) 'añade' *nuevos* métodos que no existían en el padre.", B: "Es cuando la clase derivada 'elimina' métodos del padre.", C: "Es cuando la clase derivada 'sobrescribe' (modifica) métodos del padre.", D: "Es cuando la clase derivada 'hereda' (reusa) métodos del padre." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es una forma de 'Especialización'. (Ej. 'Animal' tiene `comer()`, 'Perro' *agrega* `ladrar()`). (B) es imposible. (C) es 'Sobrescritura'. (D) es 'Reutilización'.",
        unidad: 3, orden: 156, subtema: "3.2.1 Agregación de comportamiento", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "EJEMPLO: `class Animal { void comer() {} }` y `class Perro extends Animal { void ladrar() {} }`. Aquí, `ladrar()` es:",
        opciones: { A: "Una agregación de comportamiento (especialización).", B: "Una sobrescritura de comportamiento.", C: "Un constructor.", D: "Un error, `Animal` no tiene `ladrar()`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El 'Perro' *agrega* un nuevo comportamiento que 'Animal' no tenía. (B) sería si `Perro` redefiniera `comer()`. (C) es falso. (D) es falso.",
        unidad: 3, orden: 157, subtema: "3.2.1 Agregación de comportamiento", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Si `Animal a = new Perro();`, ¿se puede invocar `a.ladrar()`?",
        opciones: { A: "Sí, porque el objeto es un 'Perro'.", B: "No, porque la 'referencia' es de tipo 'Animal', y 'Animal' (la interfaz) no conoce `ladrar()`.", C: "Solo si `ladrar()` es 'public'.", D: "Solo si `ladrar()` es 'static'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Esto es Polimorfismo. La referencia 'a' (tipo Animal) *solo* puede 'ver' los métodos definidos en 'Animal' (ej. `comer()`). (A) es falso. (C) y (D) son irrelevantes.",
        unidad: 3, orden: 158, subtema: "3.2.1 Agregación de comportamiento", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La 'Agregación de estado' (agregar atributos) es:",
        opciones: { A: "Añadir nuevos 'métodos' en la subclase.", B: "Añadir nuevos 'atributos' (variables de instancia) en la subclase.", C: "Sobrescribir atributos.", D: "Reusar atributos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. 'Animal' tiene 'peso'; 'Perro' *agrega* 'raza'). (A) es 'agregación de comportamiento'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 159, subtema: "3.2.1 Agregación de comportamiento", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La 'Especialización' se logra mediante 'Agregación' (añadir) y '...' (modificar).",
        opciones: { A: "Sobrescritura (Overriding).", B: "Sobrecarga (Overloading).", C: "Constructor.", D: "Encapsulamiento." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Se especializa (B) añadiendo (agregando) comportamiento/estado, o (A) modificando (sobrescribiendo) comportamiento heredado.",
        unidad: 3, orden: 160, subtema: "3.2.1 Agregación de comportamiento", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.2.2. Sobre escritura de atributos y métodos
    {
        pregunta: "¿Qué es la 'Sobrescritura' (Overriding) de métodos?",
        opciones: { A: "Es tener métodos con el mismo nombre y *diferentes parámetros* en la *misma clase*.", B: "Es 'redefinir' (dar nueva implementación) a un método de la 'superclase' en la 'subclase' (con la misma firma).", C: "Es un método que es muy rápido.", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. Superclase 'Animal' tiene `hacerSonido()`, Subclase 'Perro' lo *sobrescribe* como 'Guau'). Es Polimorfismo Dinámico. (A) es 'Sobrecarga' (Overloading).",
        unidad: 3, orden: 161, subtema: "3.2.2 Sobre escritura", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La 'Sobrescritura' (Overriding) es un ejemplo de 'Polimorfismo...'",
        opciones: { A: "Estático (Static) o de 'Tiempo de Compilación'.", B: "Dinámico (Dynamic) o de 'Tiempo de Ejecución'.", C: "De Herencia.", D: "No es polimorfismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El sistema decide *en ejecución* (Ligadura Dinámica) qué versión del método llamar, basado en el tipo *real* del objeto. (A) es la 'Sobrecarga' (Overloading).",
        unidad: 3, orden: 162, subtema: "3.2.2 Sobre escritura", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Para que la 'Sobrescritura' (Overriding) sea válida, el método en la subclase debe tener:",
        opciones: { A: "Diferente nombre y diferentes parámetros.", B: "Mismo nombre y diferentes parámetros (Sobrecarga).", C: "Mismo nombre y *misma* firma (mismos parámetros).", D: "Mismo nombre y diferente tipo de retorno." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La 'firma' debe coincidir (con excepciones menores en el retorno, 'covarianza'). (A) es un método nuevo. (B) es Sobrecarga. (D) usualmente es un error.",
        unidad: 3, orden: 163, subtema: "3.2.2 Sobre escritura", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En Java/C#, ¿se pueden 'sobrescribir' (Overriding) los 'atributos' (variables)?",
        opciones: { A: "Sí, funciona igual que los métodos.", B: "No, los atributos *no se sobrescriben*; se 'ocultan' (shadowing).", C: "Solo si son 'private'.", D: "Solo si son 'public'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Si 'Animal' tiene `int x` y 'Perro' define `int x`, 'Perro' tiene *dos* `x`. No es polimorfismo. (A) es falso. (C) y (D) son irrelevantes.",
        unidad: 3, orden: 164, subtema: "3.2.2 Sobre escritura", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En Java, ¿qué 'anotación' (annotation) se usa para asegurar que un método realmente está sobrescribiendo a otro?",
        opciones: { A: "@Override", B: "@Transient", C: "@Deprecated", D: "@SuppressWarnings" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). `@Override` le pide al compilador que verifique. Si el método no existe en el padre, da un error de compilación (muy útil). (B), (C) y (D) son otras anotaciones.",
        unidad: 3, orden: 165, subtema: "3.2.2 Sobre escritura", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.2.3. Invocación de constructor y métodos sobrescritos de la clase padre
    {
        pregunta: "En una subclase, ¿cómo se invoca al *constructor* de la superclase (padre)?",
        opciones: { A: "Con la palabra clave `new()`.", B: "Con la palabra clave `super()` (en Java/C#) o `base()` (en C#).", C: "Con la palabra clave `this()`.", D: "Se invoca automáticamente, no se puede llamar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `public Perro() { super(); }`). (A) es para crear nuevos objetos. (C) llama a *otro constructor* de la *misma clase*. (D) es falso (se puede llamar explícitamente).",
        unidad: 3, orden: 166, subtema: "3.2.3 Invocación (padre)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Si el constructor de la subclase *no* llama explícitamente a `super()` (o `base()`), ¿qué sucede?",
        opciones: { A: "Da un error de compilación.", B: "El compilador inserta *automáticamente* una llamada a `super()` (el constructor *sin argumentos* del padre).", C: "No se llama al constructor del padre.", D: "Llama al constructor de la subclase (recursión)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si el padre *no tiene* un constructor sin argumentos, entonces (A) da un error. (C) es falso. (D) es falso.",
        unidad: 3, orden: 167, subtema: "3.2.3 Invocación (padre)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En un constructor de subclase, la llamada `super()` (al padre)...",
        opciones: { A: "Puede ir en cualquier parte del constructor.", B: "Debe ser la *primera* línea del constructor.", C: "Debe ser la *última* línea del constructor.", D: "No se puede usar en constructores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'padre' *debe* inicializarse *antes* que el 'hijo'. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 168, subtema: "3.2.3 Invocación (padre)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En un método *sobrescrito* (hijo), ¿cómo se invoca la *implementación original* del padre?",
        opciones: { A: "Con la palabra clave `this.` (ej. `this.hacerSonido()`).", B: "Con la palabra clave `super.` (ej. `super.hacerSonido()`).", C: "No se puede, la implementación original se pierde.", D: "Creando un nuevo objeto `new Animal()`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es útil para 'extender' el comportamiento. (A) llamaría al método *hijo* (recursión infinita). (C) es falso. (D) es incorrecto.",
        unidad: 3, orden: 169, subtema: "3.2.3 Invocación (padre)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "EJEMPLO: `public void metodoHijo() { ... super.metodoPadre(); ... }`. ¿Para qué sirve esto?",
        opciones: { A: "Para llamar al constructor.", B: "Para 'extender' el comportamiento del padre (ejecutar lo del hijo Y ADEMÁS lo del padre).", C: "Es un error.", D: "Para llamar a un método estático." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una forma de reutilización muy común. (A) es `super()`. (C) es falso. (D) usaría el nombre de la Clase (`Animal.metodoEstatico()`).",
        unidad: 3, orden: 170, subtema: "3.2.3 Invocación (padre)", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.3. Clases abstractas
    {
        pregunta: "Una 'Clase Abstracta' (Abstract Class) es una clase que...",
        opciones: { A: "Es 'final' (no se puede heredar).", B: "Es 'privada' (no se puede usar).", C: "Es 'incompleta' (no se puede instanciar directamente con `new`) y sirve como 'base' (plantilla) para subclases.", D: "Es una clase 'concreta' (normal)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. `abstract class Animal`). (A) es lo opuesto, está *diseñada* para ser heredada. (B) es falso. (D) es lo opuesto.",
        unidad: 3, orden: 171, subtema: "3.3 Clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "El propósito de una Clase Abstracta es:",
        opciones: { A: "Definir un 'comportamiento común' (métodos concretos) y un 'contrato' (métodos abstractos) para sus subclases.", B: "Crear objetos directamente.", C: "Definir métodos 'static' solamente.", D: "Ser usada como un 'tipo de dato' (ej. `int`)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es una mezcla de 'plantilla' (abstract) e 'implementación' (concrete). (B) es falso (no se puede instanciar). (C) y (D) son falsos.",
        unidad: 3, orden: 172, subtema: "3.3 Clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Puede una Clase Abstracta tener 'constructores'?",
        opciones: { A: "No, porque no se puede instanciar con 'new'.", B: "Sí, pero solo para ser 'invocados' por las subclases (con `super()`).", C: "Sí, y se pueden usar con 'new' (ej. `new Animal()`).", D: "Solo si son 'private'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es una conclusión lógica pero incorrecta. (C) es falso (no se puede usar `new` directamente). (D) es falso.",
        unidad: 3, orden: 173, subtema: "3.3 Clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Puede una Clase Abstracta tener *solo* métodos 'concretos' (con implementación)?",
        opciones: { A: "No, debe tener al menos un método 'abstracto'.", B: "Sí, se puede declarar 'abstract' solo para 'evitar' que sea instanciada.", C: "No, si todos sus métodos son concretos, es una clase 'final'.", D: "Sí, pero no sirve de nada." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un uso menos común, pero válido. (A) es falso (aunque es lo habitual). (C) y (D) son falsos.",
        unidad: 3, orden: 174, subtema: "3.3 Clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Si una subclase hereda de una Clase Abstracta, ¿qué *debe* hacer?",
        opciones: { A: "Ignorar los métodos abstractos.", B: "Declararse 'abstracta' también.", C: "Proveer 'implementación' (sobrescribir) a *todos* los métodos abstractos heredados.", D: "B o C." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). La subclase tiene dos opciones: (B) 'patear el problema' (seguir siendo abstracta) o (C) 'resolver el problema' (implementar todo) y volverse 'concreta'.",
        unidad: 3, orden: 175, subtema: "3.3 Clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.3.1. Métodos abstractos y clases abstractas
    {
        pregunta: "¿Qué es un 'Método Abstracto' (Abstract Method)?",
        opciones: { A: "Un método 'private'.", B: "Un método 'final'.", C: "Un método que *no tiene implementación* (sin cuerpo `{...}`) y solo define la 'firma'.", D: "Un método que *no puede* ser sobrescrito." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. `public abstract void hacerSonido();`). (D) es un método 'final'. (A) y (B) son otros modificadores.",
        unidad: 3, orden: 176, subtema: "3.3.1 Métodos y clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Si una clase contiene *uno o más* métodos abstractos, la clase *debe* ser declarada como:",
        opciones: { A: "abstract (abstracta).", B: "final (final).", C: "static (estática).", D: "public (pública)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Si la clase tiene 'partes incompletas' (métodos abstractos), la clase entera es 'incompleta' (abstracta). (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 177, subtema: "3.3.1 Métodos y clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Puede un método abstracto ser declarado 'final'?",
        opciones: { A: "Sí, es común.", B: "No, es una contradicción (abstracto='debes sobrescribir', final='no puedes sobrescribir').", C: "Solo si es 'private'.", D: "Solo si es 'static'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un error de compilación. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 178, subtema: "3.3.1 Métodos y clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Puede un método abstracto ser declarado 'private'?",
        opciones: { A: "Sí, es común.", B: "No, es una contradicción (abstracto='la subclase debe implementarlo', private='la subclase no puede verlo').", C: "Solo si es 'final'.", D: "Solo si es 'static'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un error de compilación. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 179, subtema: "3.3.1 Métodos y clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "El propósito de un método abstracto es:",
        opciones: { A: "Proveer una implementación por defecto.", B: "Definir un 'contrato' que *obliga* a las subclases a proveer una implementación.", C: "Ser llamado por la clase padre.", D: "Ser 'final'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. 'Animal' *obliga* a 'Perro' y 'Gato' a definir `hacerSonido()`). (A) es un método 'concreto'. (C) y (D) son falsos.",
        unidad: 3, orden: 180, subtema: "3.3.1 Métodos y clases abstractas", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.3.2. Interfaces
    {
        pregunta: "¿Qué es una 'Interfaz' (Interface) en Java/C#?",
        opciones: { A: "Es una 'Clase Abstracta' que *no puede* tener métodos concretos (solo `abstract` y `static/default` en Java 8+).", B: "Es una 'Clase Concreta' (normal).", C: "Es lo *mismo* que una 'Clase Abstracta'.", D: "Es una clase que no tiene métodos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es un 'contrato' 100% puro (o casi). (B) es lo opuesto. (C) es falso (Clase Abstracta *sí* puede tener estado y métodos concretos). (D) es falso.",
        unidad: 3, orden: 181, subtema: "3.3.2 Interfaces", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Clase Abstracta vs. Interfaz: ¿Cuál es la diferencia *clave*?",
        opciones: { A: "Clase Abstracta (ES-UN, herencia); Interfaz (PUEDE-HACER, contrato).", B: "Clase Abstracta (PUEDE-HACER); Interfaz (ES-UN).", C: "No hay diferencia.", D: "Clase Abstracta es 'public'; Interfaz es 'private'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. 'Perro' ES-UN 'Animal' (Clase Abstracta); pero 'Perro' PUEDE-HACER 'Mascota' (Interfaz)). (B) es al revés. (C) y (D) son falsos.",
        unidad: 3, orden: 182, subtema: "3.3.2 Interfaces", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Una clase (en Java/C#) puede 'heredar' (extends) de múltiples Clases Abstractas?",
        opciones: { A: "Sí.", B: "No, solo puede 'heredar' (extends) de *una*.", C: "Solo si son 'final'.", D: "Solo si son 'private'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Java/C# solo tienen 'Herencia Simple' (entre clases). (A) es falso. (C) y (D) son falsos.",
        unidad: 3, orden: 183, subtema: "3.3.2 Interfaces", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Una clase (en Java/C#) puede 'implementar' (implements) múltiples Interfaces?",
        opciones: { A: "No, solo puede implementar una.", B: "Sí, esta es la forma en que Java/C# logran la 'Herencia Múltiple' (de tipo/contrato).", C: "Solo si las interfaces son 'public'.", D: "Solo si la clase es 'abstract'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `class Perro extends Animal implements Mascota, Guardián`). (A) es falso. (C) y (D) son falsos.",
        unidad: 3, orden: 184, subtema: "3.3.2 Interfaces", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En Java (antes de 8), los miembros de una 'Interfaz' son *implícitamente*...",
        opciones: { A: "public, abstract (métodos) y public, static, final (atributos).", B: "private (métodos) y no-static (atributos).", C: "protected (métodos) y 'default' (atributos).", D: "final (métodos) y abstract (atributos)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). En una interfaz, todo es un 'contrato' público. (B), (C) y (D) son falsos.",
        unidad: 3, orden: 185, subtema: "3.3.2 Interfaces", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.4. Herencia múltiple
    {
        pregunta: "¿Qué es la 'Herencia Múltiple'?",
        opciones: { A: "Es cuando una clase hereda de *una* superclase (Simple).", B: "Es cuando una clase hereda (deriva) de *dos o más* superclases (padres).", C: "Es cuando una clase tiene *múltiples* subclases (hijos).", D: "Es cuando una clase implementa *múltiples* interfaces." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `class Vagoneta extends Coche, Camioneta`). (A) es H. Simple. (C) es Herencia Jerárquica. (D) es H. Múltiple de *tipo*, no de *implementación*.",
        unidad: 3, orden: 186, subtema: "3.4 Herencia múltiple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Cuál es el 'Problema del Diamante' (Diamond Problem) en la Herencia Múltiple?",
        opciones: { A: "Es un problema de rendimiento.", B: "Es cuando una Clase D hereda de B y C, y ambas (B y C) heredan de A. Si A tiene un método `m()`, ¿cuál versión de `m()` hereda D?", C: "Es cuando se usa 'Composición' en lugar de 'Herencia'.", D: "Es cuando una clase es 'abstract' y 'final'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la 'ambigüedad' mortal de la H. Múltiple, y la razón por la que Java/C# la prohíben (para clases). (A), (C) y (D) son falsos.",
        unidad: 3, orden: 187, subtema: "3.4 Herencia múltiple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Qué lenguaje *sí* permite la Herencia Múltiple de *clases* (implementación)?",
        opciones: { A: "Java", B: "C#", C: "C++", D: "Smalltalk" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). C++ permite `class D : public B, public C`, y deja al programador la responsabilidad de resolver el 'Problema del Diamante' (usando herencia virtual). (A), (B) y (D) son H. Simple.",
        unidad: 3, orden: 188, subtema: "3.4 Herencia múltiple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Cómo 'simulan' la Herencia Múltiple los lenguajes como Java o C#?",
        opciones: { A: "No la simulan, la prohíben.", B: "Usando 'Herencia Simple' (extends) + 'Implementación Múltiple de Interfaces' (implements).", C: "Usando 'Clases Anidadas'.", D: "Usando 'Composición'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Permiten heredar *un* 'cómo' (extends) y *múltiples* 'qué' (implements). (D) es una alternativa (TIENE-UN), no una simulación (ES-UN).",
        unidad: 3, orden: 189, subtema: "3.4 Herencia múltiple", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La principal *ventaja* de la Herencia Múltiple (ej. C++) es:",
        opciones: { A: "Su simplicidad.", B: "Su gran 'poder expresivo' y 'reutilización' (ej. 'EstudianteBecario' ES-UN 'Estudiante' Y ES-UN 'Empleado').", C: "Que evita el 'Problema del Diamante'.", D: "Su velocidad." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (es compleja). (C) es falso (lo *causa*). (D) es irrelevante.",
        unidad: 3, orden: 190, subtema: "3.4 Herencia múltiple", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.4.1. Herencia múltiple entre clases
    {
        pregunta: "¿La 'Herencia Múltiple entre Clases' (HMC) hereda 'implementación' (código)?",
        opciones: { A: "Sí, hereda el 'estado' (atributos) y el 'comportamiento' (métodos) de *todos* los padres.", B: "No, solo hereda las 'firmas' (como las interfaces).", C: "Solo hereda los 'atributos'.", D: "Solo hereda los 'métodos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Esta es la causa del 'Problema del Diamante': heredar *implementación* (código) de múltiples fuentes. (B) es H. Múltiple de Interfaces. (C) y (D) son falsos.",
        unidad: 3, orden: 191, subtema: "3.4.1 H.M. (Clases)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "El 'Problema del Diamante' es un problema de HMC cuando...",
        opciones: { A: "Una clase hereda de 4 clases.", B: "Una clase D hereda de B y C, y ambas B y C heredan de A.", C: "Una clase A hereda de B, C y D.", D: "Una clase A tiene 4 subclases." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La jerarquía forma un 'diamante' (A->B, A->C, B->D, C->D). (A), (C) y (D) no describen el problema.",
        unidad: 3, orden: 192, subtema: "3.4.1 H.M. (Clases)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En C++, ¿cómo se soluciona el 'Problema del Diamante'?",
        opciones: { A: "No se puede solucionar, por eso Java lo eliminó.", B: "Usando 'Herencia Virtual' (virtual inheritance) en las clases B y C.", C: "Haciendo la clase A 'private'.", D: "Haciendo la clase D 'abstract'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). `class B : virtual public A` asegura que D solo reciba *una copia* de A. (A) es falso (C++ sí lo soluciona). (C) y (D) son incorrectos.",
        unidad: 3, orden: 193, subtema: "3.4.1 H.M. (Clases)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Qué lenguaje *prohíbe* la Herencia Múltiple entre Clases?",
        opciones: { A: "C++", B: "Python.", C: "Java y C#.", D: "Eiffel." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) sí la permiten (con diferentes mecanismos para resolver conflictos).",
        unidad: 3, orden: 194, subtema: "3.4.1 H.M. (Clases)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La alternativa *principal* a la Herencia Múltiple de Clases (para reutilizar implementación) es:",
        opciones: { A: "La 'Composición' (TIENE-UN) sobre la 'Herencia' (ES-UN).", B: "Usar 'goto'.", C: "Usar 'Clases Abstractas'.", D: "Usar 'Herencia Simple'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. 'EstudianteBecario' *TIENE-UNA* 'Beca' y *TIENE-UN* 'Historial Académico'). Es más flexible y evita el 'Diamante'. (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 195, subtema: "3.4.1 H.M. (Clases)", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.4.2. Herencia múltiple entre clases e interfaces
    {
        pregunta: "En Java/C#, el modelo de herencia permitido es:",
        opciones: { A: "Heredar de *múltiples* clases, implementar *múltiples* interfaces.", B: "Heredar de *una* clase, implementar *una* interfaz.", C: "Heredar de *una* clase, implementar *múltiples* interfaces.", D: "Heredar de *múltiples* clases, implementar *una* interfaz." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. `class C extends A implements I1, I2`). (A) es C++. (B) y (D) son incorrectos.",
        unidad: 3, orden: 196, subtema: "3.4.2 H.M. (Clases e Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Por qué Java/C# *sí* permiten implementar múltiples interfaces (pero no heredar múltiples clases)?",
        opciones: { A: "Porque las interfaces *no tienen implementación* (código), solo 'contratos' (firmas).", B: "Porque las interfaces *sí tienen* implementación.", C: "Porque las interfaces son más rápidas.", D: "Porque las interfaces son 'private'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Al heredar solo 'contratos' (el 'qué'), no hay 'implementación' (el 'cómo') que cause el 'Problema del Diamante'. (B) es falso (generalmente). (C) y (D) son falsos.",
        unidad: 3, orden: 197, subtema: "3.4.2 H.M. (Clases e Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Una `class Perro extends Animal implements Mascota` es un ejemplo de:",
        opciones: { A: "Herencia Múltiple (de clases).", B: "Herencia Simple (Animal) e Implementación Múltiple (Mascota).", C: "Composición.", D: "Clase Abstracta." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el modelo estándar de Java/C#. (A) es C++. (C) y (D) son incorrectos.",
        unidad: 3, orden: 198, subtema: "3.4.2 H.M. (Clases e Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Si `interface A { void m(); }` y `interface B { void m(); }`, ¿qué pasa si `class C implements A, B`?",
        opciones: { A: "Hay un 'Problema del Diamante' y da error.", B: "No hay problema. 'C' solo necesita implementar *un* método `public void m()`.", C: "'C' debe implementar `m()` dos veces.", D: "'C' no puede implementar A y B." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Como ambas (A y B) solo definen el *contrato* (firma) y es el *mismo* contrato, no hay conflicto. (A) es falso. (C) es imposible. (D) es falso.",
        unidad: 3, orden: 199, subtema: "3.4.2 H.M. (Clases e Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "El 'Problema del Diamante' *sí* puede reaparecer en Java 8+ (con 'métodos default') si:",
        opciones: { A: "Ambas interfaces (A y B) proveen una 'implementación por defecto' (default) del *mismo* método.", B: "Una interfaz hereda de otra.", C: "Una clase implementa una interfaz.", D: "Nunca reaparece." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Si A y B *implementan* `default void m()`, la clase C no sabe cuál 'implementación' heredar, y el compilador exige a C *sobrescribir* `m()` para resolver la ambigüedad.",
        unidad: 3, orden: 200, subtema: "3.4.2 H.M. (Clases e Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.4.3. Herencia múltiple entre interfaces
    {
        pregunta: "En Java/C#, ¿puede una 'Interfaz' heredar de *otra Interfaz*?",
        opciones: { A: "No, las interfaces no pueden heredar.", B: "Sí, pero solo de *una* interfaz (Herencia Simple).", C: "Sí, y pueden heredar de *múltiples* interfaces (Herencia Múltiple de Interfaces).", D: "Solo si la interfaz es 'private'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `interface VoladorAvanzado extends Volador, Rastreador`). (A) y (B) son falsos. (D) es falso.",
        unidad: 3, orden: 201, subtema: "3.4.3 H.M. (Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Por qué la 'Herencia Múltiple entre Interfaces' *sí* está permitida?",
        opciones: { A: "Porque las interfaces (generalmente) solo heredan 'contratos' (firmas), no 'implementación' (código).", B: "Porque las interfaces tienen 'constructores'.", C: "Porque las interfaces tienen 'atributos de instancia'.", D: "Porque es más rápido." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Al no heredar 'código' conflictivo, no hay 'Problema del Diamante'. (B) es falso. (C) es falso (solo `static final`). (D) es irrelevante.",
        unidad: 3, orden: 202, subtema: "3.4.3 H.M. (Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "Si `interface A { void m1(); }`, `interface B { void m2(); }` y `interface C extends A, B {}`. ¿Qué debe hacer `class D implements C`?",
        opciones: { A: "Nada, C ya lo implementó.", B: "Debe implementar *ambos* métodos (`m1()` y `m2()`).", C: "Debe implementar solo `m1()`.", D: "Debe implementar solo `m2()`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'C' *agrega* los contratos de A y B. 'D' (la clase concreta) debe implementar el contrato *completo*. (A) es falso (C es interfaz). (C) y (D) son incompletos.",
        unidad: 3, orden: 203, subtema: "3.4.3 H.M. (Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La 'Herencia Múltiple entre Interfaces' se usa para:",
        opciones: { A: "Reutilizar 'código' (implementación).", B: "Construir 'contratos' (APIs) más complejos a partir de contratos más simples.", C: "Resolver el 'Problema del Diamante'.", D: "Crear objetos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Permite la 'Composición de Interfaces'. (A) es H.M. de Clases. (C) es falso (la H.M. de Clases *causa* el problema). (D) es falso.",
        unidad: 3, orden: 204, subtema: "3.4.3 H.M. (Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En Java, `interface Collection extends Iterable` es un ejemplo de:",
        opciones: { A: "Herencia Simple de Interfaces.", B: "Herencia Múltiple de Interfaces.", C: "Implementación de una Clase.", D: "Herencia de Clases." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es H. Simple (una interfaz hereda de *una*). (B) sería `extends A, B`. (C) es `class ... implements`. (D) es `class ... extends`.",
        unidad: 3, orden: 205, subtema: "3.4.3 H.M. (Interfaces)", tituloUnidad: "Jerarquía de clases y herencia"
    },

    // 3.4.4. Jerarquía de herencia múltiple
    {
        pregunta: "Una 'Jerarquía de Herencia Múltiple' es:",
        opciones: { A: "Una jerarquía 'plana' (sin herencia).", B: "Una jerarquía en 'árbol' (Herencia Simple).", C: "Una jerarquía en 'grafo acíclico dirigido' (DAG), donde un nodo (clase) puede tener *múltiples* padres.", D: "Una jerarquía 'circular' (A hereda de B, B hereda de A)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (B) Un 'árbol' solo permite *un* padre. (D) está prohibido (error de compilación).",
        unidad: 3, orden: 206, subtema: "3.4.4 Jerarquía H.M.", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En C++, el 'Problema del Diamante' (`D` hereda de `B` y `C`; `B` y `C` heredan de `A`) es un ejemplo de:",
        opciones: { A: "Una jerarquía de H.M. 'ambigua'.", B: "Una jerarquía de H. Simple.", C: "Una jerarquía de Interfaces.", D: "Una jerarquía 'ilegal' (no compila)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es 'ambigua' (¿`D` obtiene `A` vía `B` o vía `C`?) a menos que se use 'herencia virtual'. (B) es falso. (C) sería legal (en Java/C#). (D) es falso (sí compila, con advertencias).",
        unidad: 3, orden: 207, subtema: "3.4.4 Jerarquía H.M.", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "En Java, `class C extends A implements I1, I2`... ¿Qué tipo de jerarquía es?",
        opciones: { A: "H. Múltiple Pura (como C++).", B: "Una jerarquía 'mixta' (H. Simple de implementación + H. Múltiple de tipo).", C: "H. Simple Pura.", D: "No es una jerarquía." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el modelo 'mixto' que usan Java y C# para obtener los beneficios de la H.M. (polimorfismo) sin sus problemas (diamante).",
        unidad: 3, orden: 208, subtema: "3.4.4 Jerarquía H.M.", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "¿Qué es la 'Linealización de Clases' (Method Resolution Order - MRO)?",
        opciones: { A: "Es el 'orden' definido (ej. en Python) para buscar un método en una jerarquía de H. Múltiple.", B: "Es la 'velocidad' de la herencia.", C: "Es la 'solución' al diamante en C++ (Herencia Virtual).", D: "Es hacer la jerarquía 'plana'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Define el 'camino' (ej. D -> B -> C -> A) para resolver la ambigüedad. (B) es falso. (C) es la solución de C++, (A) es la de Python/Lisp.",
        unidad: 3, orden: 209, subtema: "3.4.4 Jerarquía H.M.", tituloUnidad: "Jerarquía de clases y herencia"
    },
    {
        pregunta: "La principal *desventaja* de las jerarquías de Herencia Múltiple (de clases) es:",
        opciones: { A: "La 'alta complejidad' (difícil de entender) y el 'alto acoplamiento'.", B: "La 'baja reutilización' (no se reusa código).", C: "Que no permiten Polimorfismo.", D: "Que son muy lentas." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (reusan mucho). (C) es falso. (D) no es la principal desventaja.",
        unidad: 3, orden: 210, subtema: "3.4.4 Jerarquía H.M.", tituloUnidad: "Jerarquía de clases y herencia"
    },
    // --- UNIDAD 4: Polimorfismo y reutilización de código ---

    // 4.1. Polimorfismo
    {
        pregunta: "¿Cuál es el pilar de la OOP que permite tratar a objetos de 'subclases' (hijos) como si fueran objetos de la 'superclase' (padre)?",
        opciones: { A: "Encapsulamiento.", B: "Polimorfismo.", C: "Abstracción.", D: "Herencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Polimorfismo es la habilidad de tomar 'muchas formas'. (D) La Herencia es el *mecanismo* que lo permite, pero (B) es el *pilar*. (A) y (C) son otros pilares.",
        unidad: 4, orden: 211, subtema: "4.1. Polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Cuál es la *ventaja* principal del Polimorfismo?",
        opciones: { A: "Hace el código más 'flexible' y 'extensible' (se pueden añadir nuevas clases sin cambiar el código que las usa).", B: "Oculta los datos (Encapsulamiento).", C: "Reutiliza código (Herencia).", D: "Asegura que el código sea rápido." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Permite escribir código 'genérico' (ej. una lista de 'Animales') que funciona con 'objetos específicos' (Perros, Gatos). (B) y (C) son ventajas de otros pilares. (D) es falso.",
        unidad: 4, orden: 212, subtema: "4.1. Polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "En la sentencia `Animal a = new Perro();`, ¿qué concepto se está aplicando?",
        opciones: { A: "Polimorfismo.", B: "Abstracción.", C: "Encapsulamiento.", D: "No es válido en OOP." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Se está usando una referencia de tipo 'Padre' (Animal) para apuntar a un objeto de tipo 'Hijo' (Perro). (B) y (C) son otros conceptos. (D) es falso, es la base del polimorfismo.",
        unidad: 4, orden: 213, subtema: "4.1. Polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Cuáles son los dos *tipos* principales de Polimorfismo?",
        opciones: { A: "Público y Privado.", B: "Estático (Sobrecarga) y Dinámico (Sobrescritura).", C: "De Herencia y De Composición.", D: "De Clases y De Objetos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'Estático' (en compilación) y 'Dinámico' (en ejecución) son las dos formas. (A) son modificadores. (C) y (D) son incorrectos.",
        unidad: 4, orden: 214, subtema: "4.1. Polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El Polimorfismo 'Dinámico' (Sobrescritura) se resuelve en...",
        opciones: { A: "Tiempo de Compilación (Estático).", B: "Tiempo de Ejecución (Dinámico).", C: "Tiempo de Diseño.", D: "Tiempo de Análisis." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El sistema decide *en ejecución* qué método llamar (el de Perro o Gato). (A) es para el Polimorfismo 'Estático' (Sobrecarga). (C) y (D) son fases previas.",
        unidad: 4, orden: 215, subtema: "4.1. Polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.1.1. Definición de polimorfismo
    {
        pregunta: "La palabra 'Polimorfismo' etimológicamente significa:",
        opciones: { A: "Muchos Hijos.", B: "Muchas Formas.", C: "Muchos Métodos.", D: "Mucha Herencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Poli' (muchos) y 'Morfos' (formas). (A), (C) y (D) son incorrectos.",
        unidad: 4, orden: 216, subtema: "4.1.1. Definición de polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "En OOP, la 'definición de polimorfismo' es la habilidad de...",
        opciones: { A: "Diferentes 'clases' (objetos) de responder al *mismo mensaje* (método) de *diferentes maneras*.", B: "Una 'clase' de ocultar sus 'datos'.", C: "Una 'clase' de heredar de otra 'clase'.", D: "Una 'clase' de definir sus 'atributos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. Mensaje: `hacerSonido()`. Respuesta Perro: 'Guau'. Respuesta Gato: 'Miau'). (B) es Encapsulamiento. (C) es Herencia. (D) es Abstracción/Definición.",
        unidad: 4, orden: 217, subtema: "4.1.1. Definición de polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "En `Animal a = new Perro(); a.hacerSonido();`, ¿qué *definición* de `hacerSonido()` se ejecuta?",
        opciones: { A: "La definida en 'Animal' (Padre).", B: "La definida en 'Perro' (Hijo).", C: "Ambas.", D: "Ninguna, da error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Esto es Polimorfismo Dinámico (Ligadura Dinámica). Aunque la 'referencia' es 'Animal', el 'objeto' es 'Perro'. (A) es falso. (C) y (D) son falsos.",
        unidad: 4, orden: 218, subtema: "4.1.1. Definición de polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El Polimorfismo requiere que las clases (ej. Perro, Gato) compartan una 'interfaz' común (ej. la superclase Animal).",
        opciones: { A: "Verdadero.", B: "Falso, el polimorfismo funciona sin herencia ni interfaces.", C: "Falso, solo funciona con 'private'.", D: "Falso, solo funciona con 'static'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'Herencia' (de clase o interfaz) es el mecanismo que *habilita* el polimorfismo. (B), (C) y (D) son falsos.",
        unidad: 4, orden: 219, subtema: "4.1.1. Definición de polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué *NO* es un ejemplo de Polimorfismo?",
        opciones: { A: "Sobrecarga (Overloading).", B: "Sobrescritura (Overriding).", C: "Genéricos (Generics / Templates).", D: "Encapsulamiento (usar 'private')." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). Encapsulamiento es 'ocultar', no 'tomar muchas formas'. (A) es Polimorfismo Estático. (B) es Dinámico. (C) es Polimorfismo Paramétrico.",
        unidad: 4, orden: 220, subtema: "4.1.1. Definición de polimorfismo", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.1.2. Polimorfismo estático (Sobrecarga de métodos)
    {
        pregunta: "¿Qué es el 'Polimorfismo Estático' o 'Sobrecarga' (Overloading)?",
        opciones: { A: "Redefinir un método del padre en el hijo (Sobrescritura).", B: "Tener *múltiples métodos* con el *mismo nombre* pero *diferente firma* (parámetros) en la *misma clase*.", C: "Un método 'static' (de clase).", D: "Un método que no retorna valor (void)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `sumar(int, int)` y `sumar(int, int, int)`). (A) es Polimorfismo *Dinámico*. (C) y (D) son incorrectos.",
        unidad: 4, orden: 221, subtema: "4.1.2. Polimorfismo estático (Sobrecarga)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué se le llama 'Polimorfismo Estático'?",
        opciones: { A: "Porque se resuelve en 'Tiempo de Ejecución' (Dinámico).", B: "Porque se resuelve en 'Tiempo de Compilación' (Estático).", C: "Porque usa la palabra clave 'static'.", D: "Porque no se puede cambiar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'compilador' decide qué versión llamar (basado en los argumentos) *antes* de ejecutar. (A) es 'Dinámico'. (C) es falso. (D) es falso.",
        unidad: 4, orden: 222, subtema: "4.1.2. Polimorfismo estático (Sobrecarga)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Sobrecarga de Constructores' (tener múltiples constructores) es un ejemplo de:",
        opciones: { A: "Polimorfismo Estático (Sobrecarga).", B: "Polimorfismo Dinámico (Sobrescritura).", C: "Herencia.", D: "Encapsulamiento." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el mismo 'nombre' (el de la clase) con diferentes 'firmas' (parámetros). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 223, subtema: "4.1.2. Polimorfismo estático (Sobrecarga)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "En Java/C#, ¿pueden dos métodos sobrecargados diferir *solo* en el 'tipo de retorno'?",
        opciones: { A: "Sí, `int m(int a)` y `void m(int a)` es una sobrecarga válida.", B: "No, la firma (para sobrecarga) *no* incluye el tipo de retorno.", C: "Solo si uno es 'public' y el otro 'private'.", D: "Solo si uno es 'static'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso, el compilador daría error porque no sabría cuál llamar. (C) y (D) son falsos.",
        unidad: 4, orden: 224, subtema: "4.1.2. Polimorfismo estático (Sobrecarga)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Cuál es el propósito de la Sobrecarga?",
        opciones: { A: "Ocultar la implementación.", B: "Mejorar la 'conveniencia' y 'legibilidad' del código (usar el mismo 'verbo' para acciones similares).", C: "Hacer el código más rápido.", D: "Heredar de una superclase." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `print(int)`, `print(String)`). (A) es Encapsulamiento. (C) es falso. (D) es Herencia.",
        unidad: 4, orden: 225, subtema: "4.1.2. Polimorfismo estático (Sobrecarga)", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.1.3. Polimorfismo dinámico (Sobre-escritura de métodos y enlace dinámico)
    {
        pregunta: "¿Qué es el 'Polimorfismo Dinámico' o 'Sobrescritura' (Overriding)?",
        opciones: { A: "Tener métodos con el mismo nombre y *diferentes parámetros* en la *misma clase* (Sobrecarga).", B: "'Redefinir' (dar nueva implementación) a un método de la 'superclase' en la 'subclase' (con la misma firma).", C: "Un método 'static'.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. Superclase 'Animal' tiene `hacerSonido()`, Subclase 'Perro' lo *sobrescribe* como 'Guau'). (A) es 'Sobrecarga' (Estático).",
        unidad: 4, orden: 226, subtema: "4.1.3. Polimorfismo dinámico (Sobrescritura)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué se le llama 'Polimorfismo Dinámico'?",
        opciones: { A: "Porque se resuelve en 'Tiempo de Compilación' (Estático).", B: "Porque se resuelve en 'Tiempo de Ejecución' (Dinámico).", C: "Porque usa la palabra clave 'dynamic'.", D: "Porque cambia el tipo de retorno." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El sistema decide *en ejecución* (Ligadura Dinámica) qué versión del método llamar, basado en el tipo *real* del objeto. (A) es 'Estático'. (C) y (D) son falsos.",
        unidad: 4, orden: 227, subtema: "4.1.3. Polimorfismo dinámico (Sobrescritura)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué es el 'Enlace Dinámico' (Dynamic Binding) o 'Ligadura Tardía' (Late Binding)?",
        opciones: { A: "Es el 'mecanismo' que *hace posible* la Sobrescritura (Polimorfismo Dinámico).", B: "Es el 'mecanismo' de la Sobrecarga (Polimorfismo Estático).", C: "Es conectar (linkar) las librerías al compilar.", D: "Es un error." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es la decisión (en ejecución) de qué método ejecutar. (B) es 'Enlace Estático'. (C) es 'Linking'. (D) es falso.",
        unidad: 4, orden: 228, subtema: "4.1.3. Polimorfismo dinámico (Sobrescritura)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Para que la 'Sobrescritura' (Overriding) sea válida, el método en la subclase debe tener:",
        opciones: { A: "Diferente nombre y diferentes parámetros.", B: "Mismo nombre y diferentes parámetros (Sobrecarga).", C: "Mismo nombre y *misma* firma (mismos parámetros).", D: "Mismo nombre y diferente tipo de retorno." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La 'firma' debe coincidir. (A) es un método nuevo. (B) es Sobrecarga. (D) usualmente es un error (excepto 'tipos de retorno covariantes').",
        unidad: 4, orden: 229, subtema: "4.1.3. Polimorfismo dinámico (Sobrescritura)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "En Java, ¿qué 'anotación' (annotation) se usa para asegurar que un método realmente está 'sobrescribiendo' a otro?",
        opciones: { A: "@Override", B: "@Overload", C: "@Polymorphism", D: "@Dynamic" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). `@Override` le pide al compilador que verifique. Si el método no existe en el padre (o la firma no coincide), da un error de compilación.",
        unidad: 4, orden: 230, subtema: "4.1.3. Polimorfismo dinámico (Sobrescritura)", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.2. Cohesión
    {
        pregunta: "¿Qué es la 'Cohesión' (Cohesion) en el diseño de software?",
        opciones: { A: "Es la 'dependencia' *entre* diferentes clases (Acoplamiento).", B: "Es la 'medida' de qué tan *relacionados* (enfocados) están los elementos *dentro* de una sola clase.", C: "Es un sinónimo de Herencia.", D: "Es la velocidad del programa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Mide si una clase hace 'una sola cosa' (Alta Cohesión) o 'muchas cosas no relacionadas' (Baja Cohesión). (A) es 'Acoplamiento' (Coupling). (C) y (D) son falsos.",
        unidad: 4, orden: 231, subtema: "4.2. Cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "En un buen diseño de software, ¿qué nivel de Cohesión se busca?",
        opciones: { A: "Baja Cohesión.", B: "Alta Cohesión.", C: "Cohesión nula.", D: "Cohesión media." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Alta Cohesión' (High Cohesion) es bueno: la clase es 'enfocada' y 'especializada'. (A) 'Baja Cohesión' es malo (ej. una 'God Class').",
        unidad: 4, orden: 232, subtema: "4.2. Cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una clase llamada `Utils` (Utilidades) que contiene métodos `calcularIVA()`, `formatearFecha()` y `conectarFTP()`, es un ejemplo de:",
        opciones: { A: "Alta Cohesión.", B: "Baja Cohesión (Coincidental).", C: "Polimorfismo.", D: "Herencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los métodos no tienen *ninguna relación* entre sí; es una 'caja de herramientas' aleatoria. (A) es lo opuesto. (C) y (D) son incorrectos.",
        unidad: 4, orden: 233, subtema: "4.2. Cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Cuál es la relación entre 'Cohesión' y el 'Principio de Responsabilidad Única' (SRP)?",
        opciones: { A: "No tienen relación.", B: "El SRP (una clase debe tener *una sola razón* para cambiar) es una *forma* de lograr 'Alta Cohesión'.", C: "El SRP es lo opuesto a la Alta Cohesión.", D: "El SRP se aplica al Acoplamiento, no a la Cohesión." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son conceptos casi idénticos. (A) y (C) son falsos. (D) es falso.",
        unidad: 4, orden: 234, subtema: "4.2. Cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué la 'Baja Cohesión' es mala para el mantenimiento?",
        opciones: { A: "Porque el código es 'difícil de entender' (no se sabe qué hace la clase).", B: "Porque un 'cambio' en una función (ej. FTP) puede 'romper' otra (ej. IVA) si comparten datos.", C: "Porque es 'difícil de reutilizar' (si solo quiero el IVA, me llevo el FTP también).", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). La Baja Cohesión es la causa raíz de código 'frágil' y 'difícil de mantener'.",
        unidad: 4, orden: 235, subtema: "4.2. Cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.2.1. Conceptos de cohesión de clases y entre clases
    {
        pregunta: "¿Qué es la 'Cohesión de Clase' (Intra-Class Cohesion)?",
        opciones: { A: "Es la 'dependencia' *entre* diferentes clases (Acoplamiento).", B: "Es la 'medida' de qué tan *relacionados* (enfocados) están los miembros *dentro* de una sola clase.", C: "Es un sinónimo de Herencia.", D: "Es la velocidad del programa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Mide si una clase hace 'una sola cosa'. (A) es 'Acoplamiento' (Coupling). (C) y (D) son falsos.",
        unidad: 4, orden: 236, subtema: "4.2.1 Conceptos de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una clase `Calculadora` que solo tiene métodos `sumar()`, `restar()`, `multiplicar()`, tiene...",
        opciones: { A: "Alta Cohesión (Funcional).", B: "Baja Cohesión (Coincidental).", C: "Alto Acoplamiento.", D: "Bajo Acoplamiento." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Todos sus métodos contribuyen a *una sola* responsabilidad: 'cálculo matemático'. (B) es lo opuesto. (C) y (D) son Acoplamiento, no Cohesión.",
        unidad: 4, orden: 237, subtema: "4.2.1 Conceptos de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Cohesión entre Clases' (o Cohesión de Paquete) se refiere a:",
        opciones: { A: "Qué tan dependientes son las clases entre sí (Acoplamiento).", B: "Qué tan relacionadas están las *clases* que están *agrupadas* (ej. en un 'paquete' o 'módulo').", C: "Es un sinónimo de Herencia.", D: "Es un sinónimo de Polimorfismo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. un paquete `java.sql` debe tener *alta cohesión*: todas sus clases se relacionan con 'SQL'). (A) es 'Acoplamiento'. (C) y (D) son incorrectos.",
        unidad: 4, orden: 238, subtema: "4.2.1 Conceptos de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Un 'paquete' (package) con 'Alta Cohesión' significa que...",
        opciones: { A: "Contiene clases aleatorias (Baja Cohesión de Paquete).", B: "Las clases dentro del paquete 'colaboran' estrechamente para un 'propósito común'.", C: "El paquete tiene muchas dependencias 'externas' (Alto Acoplamiento).", D: "El paquete no tiene clases." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) es Acoplamiento. (D) es falso.",
        unidad: 4, orden: 239, subtema: "4.2.1 Conceptos de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El 'Principio de Responsabilidad Única' (SRP) se aplica a:",
        opciones: { A: "Solo a la 'Cohesión de Clase'.", B: "Solo a la 'Cohesión de Paquete'.", C: "Tanto a la 'Cohesión de Clase' (la clase hace 1 cosa) como a la 'Cohesión de Paquete' (el paquete hace 1 cosa).", D: "Solo al Acoplamiento." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). El SRP es un principio fractal; se aplica a métodos, clases, paquetes y microservicios. (A) y (B) son incompletos. (D) es falso.",
        unidad: 4, orden: 240, subtema: "4.2.1 Conceptos de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.2.2. Niveles de cohesión
    {
        pregunta: "¿Cuál es el *mejor* nivel (más alto) de Cohesión?",
        opciones: { A: "Cohesión Coincidental (Coincidental).", B: "Cohesión Lógica (Logical).", C: "Cohesión Temporal (Temporal).", D: "Cohesión Funcional (Functional)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). 'Funcional' (una sola tarea) es el ideal. (A) es el peor. (B) y (C) son niveles bajos/medios.",
        unidad: 4, orden: 241, subtema: "4.2.2 Niveles de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Cuál es el *peor* nivel (más bajo) de Cohesión?",
        opciones: { A: "Cohesión Funcional (Functional).", B: "Cohesión Secuencial (Sequential).", C: "Cohesión Coincidental (Coincidental).", D: "Cohesión Temporal (Temporal)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). 'Coincidental' (partes aleatorias, ej. clase `Utils`) es el peor. (A) es el mejor. (B) y (D) son niveles intermedios.",
        unidad: 4, orden: 242, subtema: "4.2.2 Niveles de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una clase `EmailSender` que 'valida' el email, 'conecta' al SMTP y 'envía' el email, tiene...",
        opciones: { A: "Cohesión Funcional (Ideal).", B: "Cohesión Secuencial (OK).", C: "Cohesión Coincidental (Mala).", D: "Cohesión Temporal (Mala)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Todos los pasos contribuyen a *una sola* función: 'Enviar Email'. (B) sería si la *salida* de un paso es la *entrada* del siguiente, pero no es la mejor descripción. (C) y (D) son falsos.",
        unidad: 4, orden: 243, subtema: "4.2.2 Niveles de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una clase `StartUpManager` que 'inicializa la base de datos', 'carga el caché' y 'abre la red' (cosas que ocurren *al inicio*), tiene:",
        opciones: { A: "Cohesión Funcional (Ideal).", B: "Cohesión Temporal (Temporal).", C: "Cohesión Coincidental (Mala).", D: "Cohesión Lógica (Mala)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las tareas 'no se relacionan' (BBDD, Caché, Red), excepto porque ocurren *al mismo tiempo* (en el 'tiempo' de inicio). Es mejor que (C), pero no es ideal.",
        unidad: 4, orden: 244, subtema: "4.2.2 Niveles de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una clase `Math` que tiene `Math.sin()` y `Math.max()` (funciones matemáticas) tiene:",
        opciones: { A: "Cohesión Lógica (Logical).", B: "Cohesión Coincidental (Coincidental).", C: "Cohesión Temporal (Temporal).", D: "Cohesión Funcional (Functional)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Las funciones están agrupadas 'lógicamente' (son 'matemáticas'), pero `sin()` no tiene nada que ver con `max()`. (B) es 'Utils' (aleatorio). (C) es por tiempo. (D) es 'una sola tarea'.",
        unidad: 4, orden: 245, subtema: "4.2.2 Niveles de cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.2.3. Convergencia y divergencia de métodos
    {
        pregunta: "¿Qué es la 'Divergencia de Métodos' (Divergent Change)?",
        opciones: { A: "Es cuando un método es 'largo' (Long Method).", B: "Es un 'Code Smell' (mal olor) donde un *método* es modificado por *muchas razones* diferentes.", C: "Es cuando un método converge a una solución.", D: "Es cuando dos métodos hacen lo mismo (Duplicado)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. `calcularReporte()` se cambia si cambia el 'cálculo', o si cambia el 'formato PDF', o si cambia el 'envío de email'). Viola el SRP. (A) es otro 'smell'.",
        unidad: 4, orden: 246, subtema: "4.2.3 Convergencia/divergencia (Métodos)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Un método `handlePayment(tarjeta, paypal, bitcoin)` que contiene un `if/switch` gigante para cada tipo, es un ejemplo de:",
        opciones: { A: "Divergencia de Métodos.", B: "Convergencia de Métodos.", C: "Alta Cohesión.", D: "Bajo Acoplamiento." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El método *diverge* (cambia) si se añade un nuevo pago, o si cambia la lógica de PayPal, o si cambia la de Bitcoin. (B), (C) y (D) son falsos.",
        unidad: 4, orden: 247, subtema: "4.2.3 Convergencia/divergencia (Métodos)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Cómo se *soluciona* la 'Divergencia de Métodos'?",
        opciones: { A: "Haciendo el método más largo.", B: "Usando 'Polimorfismo' (ej. `payment.pay()`) o 'Separando' el método en métodos más pequeños (SRP).", C: "Usando variables globales.", D: "Usando 'goto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se 'refactoriza' para que cada método tenga *una sola* razón para cambiar. (A), (C) y (D) son malas prácticas.",
        unidad: 4, orden: 248, subtema: "4.2.3 Convergencia/divergencia (Métodos)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Convergencia de Métodos' (buena práctica) significa que:",
        opciones: { A: "Los métodos que *cambian por la misma razón* (ej. lógica de PayPal) están 'agrupados' (convergen) en la *misma clase* (ej. `PaypalProcessor`).", B: "Métodos aleatorios están en la misma clase.", C: "Un método hace muchas cosas.", D: "El código es difícil de cambiar." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el *opuesto* a la 'Divergencia'. (B) es Coincidental. (C) es Divergencia. (D) es el síntoma.",
        unidad: 4, orden: 249, subtema: "4.2.3 Convergencia/divergencia (Métodos)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Divergencia de Métodos' es un síntoma de:",
        opciones: { A: "Alta Cohesión.", B: "Baja Cohesión.", C: "Bajo Acoplamiento.", D: "Alto Encapsulamiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El método (o clase) tiene 'baja cohesión' porque maneja múltiples responsabilidades no relacionadas. (A), (C) y (D) son (buenos) conceptos no relacionados.",
        unidad: 4, orden: 250, subtema: "4.2.3 Convergencia/divergencia (Métodos)", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.2.4. Convergencia y divergencia de clases
    {
        pregunta: "¿Qué es la 'Divergencia de Clases' (Divergent Change)?",
        opciones: { A: "Es cuando *una sola clase* (ej. `Customer`) es modificada por *muchas razones* diferentes (ej. cambia la lógica de negocio, cambia la persistencia, cambia la validación).", B: "Es cuando *un solo cambio* (ej. 'añadir un campo') te obliga a modificar *muchas clases* diferentes.", C: "Es cuando una clase tiene Alta Cohesión.", D: "Es cuando una clase tiene Bajo Acoplamiento." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es el 'Code Smell' de 'Divergent Change' (Baja Cohesión / viola SRP). (B) es el 'Code Smell' 'Shotgun Surgery' (Alto Acoplamiento). (C) y (D) son lo opuesto.",
        unidad: 4, orden: 251, subtema: "4.2.4 Convergencia/divergencia (Clases)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una 'God Class' (Clase Dios) que 'sabe todo' y 'hace todo', es el peor ejemplo de:",
        opciones: { A: "Divergencia de Clases (Baja Cohesión).", B: "Convergencia de Clases (Alta Cohesión).", C: "Bajo Acoplamiento.", D: "Polimorfismo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Una 'God Class' tiene *muchas* razones para cambiar (Divergencia) porque tiene *muchas* responsabilidades (Baja Cohesión).",
        unidad: 4, orden: 252, subtema: "4.2.4 Convergencia/divergencia (Clases)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué es la 'Convergencia de Clases' (o 'Shotgun Surgery' - Cirugía de Escopeta)?",
        opciones: { A: "Es cuando *una sola clase* es modificada por *muchas razones*.", B: "Es cuando *un solo cambio* (ej. 'cambiar el tipo de ID') te obliga a modificar *muchas clases* diferentes.", C: "Es cuando una clase tiene Alta Cohesión.", D: "Es cuando una clase tiene Bajo Acoplamiento." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el 'Code Smell' opuesto a (A). Es un síntoma de *Alto Acoplamiento*. (A) es 'Divergent Change'. (C) y (D) son lo opuesto.",
        unidad: 4, orden: 253, subtema: "4.2.4 Convergencia/divergencia (Clases)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Divergencia de Clases' (Divergent Change) es un síntoma de...",
        opciones: { A: "Baja Cohesión.", B: "Alta Cohesión.", C: "Bajo Acoplamiento.", D: "Alto Acoplamiento." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La clase 'diverge' (tiene muchas razones para cambiar) porque tiene 'Baja Cohesión' (muchas responsabilidades). (D) es el síntoma de 'Shotgun Surgery'.",
        unidad: 4, orden: 254, subtema: "4.2.4 Convergencia/divergencia (Clases)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Convergencia de Clases' (Shotgun Surgery) es un síntoma de...",
        opciones: { A: "Baja Cohesión.", B: "Alta Cohesión.", C: "Bajo Acoplamiento.", D: "Alto Acoplamiento." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Tienes que 'disparar' (shotgun) a muchas clases porque están 'altamente acopladas' (muy dependientes) a la lógica que cambió. (A) es 'Divergent Change'.",
        unidad: 4, orden: 255, subtema: "4.2.4 Convergencia/divergencia (Clases)", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.2.5. Principio de alta cohesión: Especialización/enfoque
    {
        pregunta: "El 'Principio de Alta Cohesión' establece que una clase debe:",
        opciones: { A: "Hacer la *mayor cantidad* de tareas posibles (Baja Cohesión).", B: "Tener *una sola responsabilidad* (SRP), estar 'enfocada' y 'especializada'.", C: "Depender de *muchas* otras clases (Alto Acoplamiento).", D: "No depender de *ninguna* otra clase." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Alta Cohesión' = 'Enfoque' = 'Especialización'. (A) es Baja Cohesión. (C) es Alto Acoplamiento. (D) es imposible.",
        unidad: 4, orden: 256, subtema: "4.2.5 Principio de alta cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El 'Principio de Responsabilidad Única' (SRP) es la implementación de:",
        opciones: { A: "El Principio de Alta Cohesión.", B: "El Principio de Bajo Acoplamiento.", C: "Polimorfismo.", D: "Herencia." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Son virtualmente el mismo concepto. (B) es 'Acoplamiento'. (C) y (D) son otros pilares.",
        unidad: 4, orden: 257, subtema: "4.2.5 Principio de alta cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué significa 'Especialización/enfoque' en el contexto de la Cohesión?",
        opciones: { A: "Que una clase es 'general' (hace de todo).", B: "Que una clase es 'especialista' (hace una sola cosa muy bien).", C: "Que una clase usa Herencia (especialización).", D: "Que una clase es 'abstracta'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'Enfoque' significa que la clase no es una 'navaja suiza' (Baja Cohesión). (A) es lo opuesto. (C) y (D) son otros conceptos.",
        unidad: 4, orden: 258, subtema: "4.2.5 Principio de alta cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una clase `CustomerReport` (que 'calcula' datos, 'formatea' a HTML y 'envía' por email) viola el principio de:",
        opciones: { A: "Alta Cohesión (SRP).", B: "Bajo Acoplamiento.", C: "Polimorfismo.", D: "Herencia." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Tiene 3 responsabilidades ('calcular', 'formatear', 'enviar'). Deberían ser 3 clases (Baja Cohesión). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 259, subtema: "4.2.5 Principio de alta cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Alta Cohesión' facilita el 'entendimiento' y 'mantenimiento' porque:",
        opciones: { A: "El código es más largo.", B: "El código relevante a una tarea está *todo en un solo lugar* (en una clase).", C: "El código está *disperso* en muchas clases.", D: "El código es más complejo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'Baja Cohesión' (Shotgun Surgery). (D) es falso (es más simple).",
        unidad: 4, orden: 260, subtema: "4.2.5 Principio de alta cohesión", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.2.6. Baja cohesión: dificultad para entendimiento, mantenimiento, reutilización
    {
        pregunta: "¿Qué es la 'Baja Cohesión' (Low Cohesion)?",
        opciones: { A: "Una clase que hace *una sola cosa* (Alta Cohesión).", B: "Una clase que hace *muchas cosas no relacionadas* (ej. 'God Class').", C: "Una clase que no depende de otras (Bajo Acoplamiento).", D: "Una clase que es 'abstracta'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) es Acoplamiento. (D) es incorrecto.",
        unidad: 4, orden: 261, subtema: "4.2.6 Baja cohesión (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué la 'Baja Cohesión' dificulta el 'entendimiento'?",
        opciones: { A: "Porque es muy simple.", B: "Porque el código es muy corto.", C: "Porque el nombre de la clase (ej. `Manager`) no dice nada, y el código mezcla muchas lógicas.", D: "Porque el código está bien organizado." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son falsos. (D) es lo opuesto (Alta Cohesión).",
        unidad: 4, orden: 262, subtema: "4.2.6 Baja cohesión (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué la 'Baja Cohesión' dificulta el 'mantenimiento'?",
        opciones: { A: "Porque el código es muy 'frágil' (un cambio en una lógica puede romper otra lógica no relacionada en la misma clase).", B: "Porque es muy 'robusto'.", C: "Porque es 'independiente'.", D: "Porque es muy 'enfocado'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son características de 'Alta Cohesión'.",
        unidad: 4, orden: 263, subtema: "4.2.6 Baja cohesión (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué la 'Baja Cohesión' dificulta la 'reutilización'?",
        opciones: { A: "Porque la clase es muy pequeña.", B: "Porque si solo quiero 'reutilizar' una parte (ej. `calcularIVA()`), me veo forzado a 'llevarme' (depender) de toda la clase (incluyendo `conectarFTP()`).", C: "Porque la clase es muy simple.", D: "Porque la clase es muy especializada." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el 'problema de la navaja suiza'. (A), (C) y (D) son falsos.",
        unidad: 4, orden: 264, subtema: "4.2.6 Baja cohesión (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una 'God Class' (Clase Dios) o 'The Blob' es un 'anti-patrón' (anti-pattern) que sufre de:",
        opciones: { A: "Muy Alta Cohesión y Bajo Acoplamiento.", B: "Muy Baja Cohesión y (generalmente) Alto Acoplamiento.", C: "Polimorfismo.", D: "Herencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el peor escenario: hace todo (Baja Cohesión) y todos dependen de ella (Alto Acoplamiento). (A) es el ideal. (C) y (D) son conceptos.",
        unidad: 4, orden: 265, subtema: "4.2.6 Baja cohesión (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3. Acoplamiento
    {
        pregunta: "¿Qué es el 'Acoplamiento' (Coupling)?",
        opciones: { A: "Es la 'medida' de qué tan *relacionados* están los elementos *dentro* de una sola clase (Cohesión).", B: "Es la 'medida' de qué tan *dependiente* es una clase de *otra* clase.", C: "Es un sinónimo de Polimorfismo.", D: "Es la velocidad del programa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Mide la 'dependencia' *entre* módulos. (A) es 'Cohesión' (Cohesion). (C) y (D) son falsos.",
        unidad: 4, orden: 266, subtema: "4.3. Acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "En un buen diseño de software, ¿qué nivel de Acoplamiento se busca?",
        opciones: { A: "Alto Acoplamiento.", B: "Bajo Acoplamiento.", C: "Acoplamiento nulo.", D: "Acoplamiento medio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Bajo Acoplamiento' (Low Coupling) es bueno: las clases son 'independientes'. (A) 'Alto Acoplamiento' es malo (código 'espagueti'). (C) es imposible (las clases deben colaborar).",
        unidad: 4, orden: 267, subtema: "4.3. Acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El 'mantra' del buen diseño de software es:",
        opciones: { A: "Alta Cohesión y Alto Acoplamiento.", B: "Baja Cohesión y Bajo Acoplamiento.", C: "Baja Cohesión y Alto Acoplamiento.", D: "Alta Cohesión y Bajo Acoplamiento." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (Clases 'enfocadas' (Alta Cohesión) e 'independientes' (Bajo Acoplamiento)). (A), (B) y (C) son malos diseños.",
        unidad: 4, orden: 268, subtema: "4.3. Acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué el 'Alto Acoplamiento' es malo para el mantenimiento?",
        opciones: { A: "Porque si 'Clase A' cambia, hay un 'efecto dominó' (ripple effect) que *obliga* a cambiar 'Clase B' y 'Clase C'.", B: "Porque el código es 'independiente'.", C: "Porque el código es 'enfocado'.", D: "No es malo, es bueno." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son características de 'Bajo Acoplamiento' y 'Alta Cohesión'. (D) es falso.",
        unidad: 4, orden: 269, subtema: "4.3. Acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Herencia' (ES-UN) crea uno de los *niveles más altos* (más fuertes) de Acoplamiento.",
        opciones: { A: "Verdadero, porque el 'hijo' depende *totalmente* del 'padre'.", B: "Falso, la Herencia crea Bajo Acoplamiento.", C: "Falso, la Herencia no es Acoplamiento.", D: "Verdadero, pero solo si es 'private'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es una 'dependencia de implementación' muy fuerte. (B) y (C) son falsos. (D) es irrelevante.",
        unidad: 4, orden: 270, subtema: "4.3. Acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3.1. Acoplamiento entre clases
    {
        pregunta: "El 'Acoplamiento entre clases' (Inter-Class Coupling) mide:",
        opciones: { A: "La relación *dentro* de una clase (Cohesión).", B: "La 'dependencia' *entre* dos o más clases distintas.", C: "La velocidad de los métodos.", D: "El número de atributos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Cohesión. (C) y (D) son incorrectos.",
        unidad: 4, orden: 271, subtema: "4.3.1 Acoplamiento entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Si 'Clase A' tiene un 'atributo' (variable de instancia) de tipo 'Clase B', ¿existe acoplamiento?",
        opciones: { A: "No, solo si la hereda.", B: "Sí, 'A' está acoplada a 'B' (Acoplamiento de Agregación/Composición).", C: "Solo si 'B' es 'public'.", D: "Solo si 'A' es 'private'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'A' *no puede existir* sin 'B'. (A) es falso (herencia es solo *un tipo* de acoplamiento). (C) y (D) son irrelevantes.",
        unidad: 4, orden: 272, subtema: "4.3.1 Acoplamiento entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Si 'Clase A' *hereda* de 'Clase B', ¿existe acoplamiento?",
        opciones: { A: "No, la herencia reduce el acoplamiento.", B: "Sí, es el acoplamiento *más fuerte* posible ('Acoplamiento de Herencia').", C: "Solo si 'B' es 'abstract'.", D: "Solo si 'A' es 'final'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un cambio en 'B' (padre) *rompe* 'A' (hijo). (A) es falso. (C) y (D) son irrelevantes.",
        unidad: 4, orden: 273, subtema: "4.3.1 Acoplamiento entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Si 'Clase A' *implementa* 'Interfaz I', ¿existe acoplamiento?",
        opciones: { A: "No, las interfaces evitan el acoplamiento.", B: "Sí, 'A' está acoplada al 'contrato' de 'I'.", C: "Sí, 'I' está acoplada a 'A'.", D: "No, es Cohesión." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un acoplamiento 'deseable' (Bajo Acoplamiento), pero sigue siendo acoplamiento. (A) es falso (lo *reduce*, no lo *evita*). (C) es al revés. (D) es falso.",
        unidad: 4, orden: 274, subtema: "4.3.1 Acoplamiento entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Si 'Clase A' *usa* 'Clase B' solo como un 'parámetro' en un método, ¿existe acoplamiento?",
        opciones: { A: "No, porque no es un atributo.", B: "Sí, es 'Acoplamiento de Dependencia' (el más débil).", C: "Sí, es 'Acoplamiento de Herencia' (el más fuerte).", D: "No, es 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). 'A' *depende* de 'B' solo para ese método. (A) es falso. (C) es falso. (D) es incorrecto.",
        unidad: 4, orden: 275, subtema: "4.3.1 Acoplamiento entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3.2. Niveles de acoplamiento
    {
        pregunta: "¿Cuál es el *peor* nivel (más alto) de Acoplamiento?",
        opciones: { A: "Acoplamiento de Datos (Data Coupling).", B: "Acoplamiento de Contenido (Content Coupling).", C: "Acoplamiento de Herencia (Inheritance Coupling).", D: "Acoplamiento de Interfaz (Interface Coupling)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). 'Content Coupling' es cuando una clase 'mete mano' en los *datos internos* ('private') de otra. Es el peor. (C) es muy alto. (A) y (D) son bajos (buenos).",
        unidad: 4, orden: 276, subtema: "4.3.2 Niveles de acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Cuál es el *mejor* nivel (más bajo) de Acoplamiento?",
        opciones: { A: "Acoplamiento Común (Common Coupling - globales).", B: "Acoplamiento de Contenido (Content Coupling).", C: "Acoplamiento de Control (Control Coupling).", D: "Acoplamiento de Datos (Data Coupling - por parámetros)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Pasar datos primitivos (parámetros) es la dependencia más débil y deseable. (A), (B) y (C) son niveles altos (malos).",
        unidad: 4, orden: 277, subtema: "4.3.2 Niveles de acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Usar 'Variables Globales' (datos compartidos) es un ejemplo de:",
        opciones: { A: "Acoplamiento Común (Common Coupling).", B: "Acoplamiento de Datos (Data Coupling).", C: "Bajo Acoplamiento.", D: "Alta Cohesión." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un nivel de acoplamiento 'alto' (malo) porque es difícil rastrear quién modifica el dato global. (B) es por parámetros. (C) y (D) son lo opuesto.",
        unidad: 4, orden: 278, subtema: "4.3.2 Niveles de acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Pasar un 'flag' (bandera) que le 'dice' a otro método 'qué hacer' (ej. `calcular(datos, 'SUMA')`) es:",
        opciones: { A: "Acoplamiento de Control (Control Coupling).", B: "Acoplamiento de Datos (Data Coupling).", C: "Bajo Acoplamiento.", D: "Alta Cohesión." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es 'malo' (acoplamiento medio) porque el 'llamador' (A) conoce la 'lógica interna' (if/switch) del 'llamado' (B). (B) sería pasar solo los datos.",
        unidad: 4, orden: 279, subtema: "4.3.2 Niveles de acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El nivel de acoplamiento 'ideal' (más bajo) es:",
        opciones: { A: "Acoplamiento de Contenido (Content).", B: "Acoplamiento Común (Common).", C: "Acoplamiento por Mensaje (Message Coupling) / Datos (Data Coupling).", D: "Acoplamiento de Herencia." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son niveles altos (malos).",
        unidad: 4, orden: 280, subtema: "4.3.2 Niveles de acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3.3. Dependencia entre clases
    {
        pregunta: "¿Qué es una 'Dependencia' entre clases?",
        opciones: { A: "Es cuando una clase *no* necesita a otra.", B: "Es cuando una clase (A) *requiere* a otra clase (B) para 'funcionar' (compilar o ejecutarse).", C: "Es un sinónimo de 'Cohesión'.", D: "Es un sinónimo de 'Herencia'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Dependencia' es un sinónimo de 'Acoplamiento'. (A) es 'Independencia'. (C) es Cohesión. (D) es *un tipo* de dependencia, no un sinónimo.",
        unidad: 4, orden: 281, subtema: "4.3.3 Dependencia entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Si 'Clase A' *hereda* de 'Clase B', ¿quién depende de quién?",
        opciones: { A: "'A' (hijo) depende de 'B' (padre).", B: "'B' (padre) depende de 'A' (hijo).", C: "Son independientes.", D: "Dependen mutuamente (Dependencia Cíclica)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). 'A' no puede existir/compilar sin 'B'. (B) es falso. (C) es falso. (D) es un error de diseño grave.",
        unidad: 4, orden: 282, subtema: "4.3.3 Dependencia entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Si 'Clase A' *implementa* 'Interfaz I', ¿quién depende de quién?",
        opciones: { A: "'A' (clase) depende de 'I' (interfaz).", B: "'I' (interfaz) depende de 'A' (clase).", C: "Son independientes.", D: "Dependen mutuamente." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). 'A' *depende* del 'contrato' definido por 'I'. (B) es el 'Principio de Inversión de Dependencia', donde el código cliente depende de 'I', no de 'A'.",
        unidad: 4, orden: 283, subtema: "4.3.3 Dependencia entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué es una 'Dependencia Cíclica' (Circular Dependency)?",
        opciones: { A: "Es el ideal (Bajo Acoplamiento).", B: "Es un 'Code Smell' (malo) donde 'Clase A' depende de 'Clase B', y 'Clase B' depende de 'Clase A'.", C: "Es cuando una clase depende de sí misma (Recursión).", D: "Es un sinónimo de Herencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un síntoma de *Alto Acoplamiento* y *Baja Cohesión*. (A) es lo opuesto. (C) y (D) son falsos.",
        unidad: 4, orden: 284, subtema: "4.3.3 Dependencia entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué es la 'Inyección de Dependencias' (Dependency Injection)?",
        opciones: { A: "Es un tipo de 'Herencia Múltiple'.", B: "Es una técnica para lograr 'Bajo Acoplamiento' *dando* (inyectando) las dependencias (objetos) a una clase, en lugar de que la clase las *cree*.", C: "Es un tipo de 'Cohesión'.", D: "Es un tipo de 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. `new Coche(new Motor())` (Inyección) vs `new Coche() { this.motor = new Motor(); }` (Acoplado)). (A), (C) y (D) son falsos.",
        unidad: 4, orden: 285, subtema: "4.3.3 Dependencia entre clases", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3.4. La dependencia de datos y de comportamiento
    {
        pregunta: "La 'Dependencia de Datos' (Data Coupling) ocurre cuando:",
        opciones: { A: "Dos clases comparten una 'variable global' (Common Coupling).", B: "Una clase (A) pasa 'parámetros' (datos) a otra clase (B).", C: "Una clase (A) le 'dice' a (B) *qué hacer* (Control Coupling).", D: "Una clase (A) 'modifica' los datos *internos* de (B) (Content Coupling)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Este es el nivel de acoplamiento *más bajo* (mejor). (A), (C) y (D) son niveles peores.",
        unidad: 4, orden: 286, subtema: "4.3.4 Dependencia de datos y comportamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "La 'Dependencia de Comportamiento' (Control Coupling) ocurre cuando:",
        opciones: { A: "Dos clases comparten una 'variable global'.", B: "Una clase (A) pasa 'parámetros' (datos) a otra clase (B).", C: "Una clase (A) pasa un 'flag' (bandera) que le 'dice' a (B) *qué* algoritmo usar.", D: "Una clase (A) 'modifica' los datos *internos* de (B)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `imprimir(reporte, 'PDF')`). (A) es Common. (B) es Data. (D) es Content.",
        unidad: 4, orden: 287, subtema: "4.3.4 Dependencia de datos y comportamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué tipo de dependencia (acoplamiento) es *mejor* (más bajo)?",
        opciones: { A: "Dependencia de Comportamiento (Control Coupling).", B: "Dependencia de Datos (Data Coupling).", C: "Son iguales.", D: "Dependencia de Contenido (Content Coupling)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Data Coupling' es el ideal (Bajo Acoplamiento). (A) es peor (Acoplamiento Medio). (D) es el peor (Acoplamiento Alto).",
        unidad: 4, orden: 288, subtema: "4.3.4 Dependencia de datos y comportamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué es 'mala' la 'Dependencia de Comportamiento' (Control Coupling)?",
        opciones: { A: "Porque 'A' (llamador) debe 'conocer' la 'lógica interna' (if/switch) de 'B' (llamado).", B: "Porque 'A' no sabe nada de 'B'.", C: "Porque es muy rápido.", D: "Porque es muy flexible." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Viola el 'Encapsulamiento' (B debería ocultar *cómo* lo hace). (B) es lo opuesto. (C) y (D) son falsos.",
        unidad: 4, orden: 289, subtema: "4.3.4 Dependencia de datos y comportamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una 'dependencia de comportamiento' (Control Coupling) a menudo se puede 'refactorizar' a:",
        opciones: { A: "Polimorfismo (Patrón Estrategia).", B: "Herencia.", C: "Variables Globales.", D: "Acoplamiento de Contenido." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). En lugar de `imprimir(reporte, 'PDF')`, se usa Polimorfismo: `Formateador f = new FormateadorPDF(); f.imprimir(reporte);`. (B), (C) y (D) son peores.",
        unidad: 4, orden: 290, subtema: "4.3.4 Dependencia de datos y comportamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3.5. El principio de la separación
    {
        pregunta: "¿Qué es el 'Principio de la Separación de Intereses/Conceptos' (Separation of Concerns - SoC)?",
        opciones: { A: "El principio de 'juntar' todo el código en una sola clase (Baja Cohesión).", B: "El principio de 'separar' el software en 'partes' distintas, donde cada parte maneja *un solo interés* (concern).", C: "El principio de 'Herencia Múltiple'.", D: "El principio de 'Alto Acoplamiento'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. Separar 'Lógica de Negocio' de 'Lógica de Presentación' (UI)). (A) es lo opuesto. (C) y (D) son incorrectos.",
        unidad: 4, orden: 291, subtema: "4.3.5 El principio de la separación", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El 'Principio de Responsabilidad Única' (SRP) es una *implementación* de:",
        opciones: { A: "El Principio de Separación de Intereses (SoC).", B: "El Principio de Alto Acoplamiento.", C: "El Principio de Baja Cohesión.", D: "El Principio de 'goto'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). SoC es el *concepto* (separar intereses); SRP es la *regla* (separar clases por 'razón de cambio'). (B), (C) y (D) son malas prácticas.",
        unidad: 4, orden: 292, subtema: "4.3.5 El principio de la separación", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué patrón de arquitectura es el ejemplo *clásico* de 'Separación de Intereses' (SoC)?",
        opciones: { A: "Singleton.", B: "Modelo-Vista-Controlador (MVC).", C: "Factory.", D: "Código Espagueti." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). MVC 'separa' los intereses: 'Modelo' (Datos), 'Vista' (UI) y 'Controlador' (Lógica de app). (A) y (C) son patrones de diseño, no de arquitectura. (D) es un anti-patrón.",
        unidad: 4, orden: 293, subtema: "4.3.5 El principio de la separación", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Aplicar la 'Separación de Intereses' (SoC) resulta en:",
        opciones: { A: "Baja Cohesión y Alto Acoplamiento.", B: "Alta Cohesión y Alto Acoplamiento.", C: "Alta Cohesión y Bajo Acoplamiento.", D: "Baja Cohesión y Bajo Acoplamiento." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Al 'separar' las clases (SoC), cada clase se vuelve más 'enfocada' (Alta Cohesión) y menos 'dependiente' (Bajo Acoplamiento). (A), (B) y (D) son malos diseños.",
        unidad: 4, orden: 294, subtema: "4.3.5 El principio de la separación", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "Una clase que 'lee de la base de datos' Y 'formatea los datos como HTML', viola el principio de:",
        opciones: { A: "Separación de Intereses (SoC).", B: "Polimorfismo.", C: "Herencia.", D: "Abstracción." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Mezcla dos 'intereses' (persistencia y presentación) que deberían estar en clases separadas. (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 295, subtema: "4.3.5 El principio de la separación", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3.6. Principio de bajo acoplamiento: Independencia
    {
        pregunta: "El 'Principio de Bajo Acoplamiento' (Low Coupling) establece que:",
        opciones: { A: "Las clases deben ser 'independientes' (saber lo *menos posible* sobre las otras).", B: "Las clases deben estar 'interconectadas' (saber todo sobre las otras).", C: "Las clases deben hacer *una sola cosa* (Alta Cohesión).", D: "Las clases deben ser 'final'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El objetivo es la 'Independencia'. (B) es 'Alto Acoplamiento'. (C) es 'Cohesión'. (D) es irrelevante.",
        unidad: 4, orden: 296, subtema: "4.3.6 Principio de bajo acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué es deseable la 'Independencia' (Bajo Acoplamiento)?",
        opciones: { A: "Porque hace el código más difícil de entender.", B: "Porque permite 'cambiar' o 'reemplazar' una clase (ej. 'MySQL_DB') sin afectar a las clases que la usan (ej. 'Reporte').", C: "Porque hace el código más lento.", D: "Porque es más difícil de probar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Facilita el 'mantenimiento', la 'reutilización' y las 'pruebas' (testing). (A), (C) y (D) son síntomas de 'Alto Acoplamiento'.",
        unidad: 4, orden: 297, subtema: "4.3.6 Principio de bajo acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Qué mecanismo de OOP *promueve* el 'Bajo Acoplamiento' (Independencia)?",
        opciones: { A: "Programar contra 'Interfaces' (Abstracción) en lugar de 'Clases Concretas'.", B: "Usar 'Herencia' (Alto Acoplamiento).", C: "Usar 'Variables Globales' (Alto Acoplamiento).", D: "Usar 'Acoplamiento de Contenido' (Alto Acoplamiento)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. `List a = new ArrayList()` (Bajo Acoplamiento) es mejor que `ArrayList a = new ArrayList()` (Alto Acoplamiento)). (B), (C) y (D) son ejemplos de Alto Acoplamiento.",
        unidad: 4, orden: 298, subtema: "4.3.6 Principio de bajo acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El 'Principio de Inversión de Dependencia' (DIP) ('Depender de Abstracciones') es una implementación de:",
        opciones: { A: "El Principio de Bajo Acoplamiento.", B: "El Principio de Alto Acoplamiento.", C: "El Principio de Baja Cohesión.", D: "El Principio de 'goto'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). 'DIP' (la 'D' de SOLID) es la *regla* para lograr el *objetivo* (Bajo Acoplamiento). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 299, subtema: "4.3.6 Principio de bajo acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El 'Bajo Acoplamiento' (Independencia) facilita las 'Pruebas Unitarias' (Unit Testing) porque:",
        opciones: { A: "Es más difícil probar.", B: "Permite 'aislar' la clase (A) y 'simular' (Mockear) sus dependencias (B), sin necesitar una B real.", C: "La clase (A) necesita a B, C, D y E (reales) para funcionar.", D: "Las pruebas se ejecutan más lento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'Alto Acoplamiento'. (D) es falso.",
        unidad: 4, orden: 300, subtema: "4.3.6 Principio de bajo acoplamiento", tituloUnidad: "Polimorfismo y reutilización de código"
    },

    // 4.3.7. Alto acoplamiento: dificultad para entendimiento, mantenimiento, reutilización
    {
        pregunta: "¿Qué es el 'Alto Acoplamiento' (High Coupling)?",
        opciones: { A: "Clases 'independientes' (Bajo Acoplamiento).", B: "Clases 'enredadas' (spaghetti code), donde un cambio en una 'rompe' a muchas otras.", C: "Clases 'enfocadas' (Alta Cohesión).", D: "Clases 'generales' (Baja Cohesión)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) y (D) son 'Cohesión', no 'Acoplamiento'.",
        unidad: 4, orden: 301, subtema: "4.3.7 Alto acoplamiento (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué el 'Alto Acoplamiento' dificulta el 'entendimiento'?",
        opciones: { A: "Porque para entender la 'Clase A', necesitas *también* leer y entender la 'Clase B', 'Clase C' y 'Clase D'.", B: "Porque la 'Clase A' es simple e independiente.", C: "Porque la 'Clase A' está bien encapsulada.", D: "Porque la 'Clase A' tiene Alta Cohesión." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). No se puede entender una parte en aislamiento. (B), (C) y (D) son características de buen diseño (Bajo Acoplamiento).",
        unidad: 4, orden: 302, subtema: "4.3.7 Alto acoplamiento (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué el 'Alto Acoplamiento' dificulta el 'mantenimiento'?",
        opciones: { A: "Porque un cambio en 'Clase A' *nunca* afecta a 'Clase B'.", B: "Porque un cambio (incluso pequeño) en 'Clase A' puede causar 'efectos dominó' (ripple effect) y 'romper' 'Clase B' y 'Clase C'.", C: "Porque el código es muy flexible.", D: "Porque es fácil de probar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El código es 'frágil'. (A) es 'Bajo Acoplamiento'. (C) y (D) son falsos.",
        unidad: 4, orden: 303, subtema: "4.3.7 Alto acoplamiento (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "¿Por qué el 'Alto Acoplamiento' dificulta la 'reutilización'?",
        opciones: { A: "Porque si solo quiero 'reutilizar' 'Clase A', me veo forzado a 'llevarme' (depender) de 'Clase B' y 'Clase C' también.", B: "Porque la 'Clase A' es independiente.", C: "Porque la 'Clase A' es muy simple.", D: "Porque es fácil de reutilizar." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Bajo Acoplamiento'. (C) y (D) son falsos.",
        unidad: 4, orden: 304, subtema: "4.3.7 Alto acoplamiento (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    {
        pregunta: "El 'Code Smell' (mal olor) llamado 'Shotgun Surgery' (Cirugía de Escopeta) es un síntoma de:",
        opciones: { A: "Alto Acoplamiento.", B: "Bajo Acoplamiento.", C: "Alta Cohesión.", D: "Encapsulamiento." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). 'Shotgun Surgery' (un cambio pequeño = modificar 10 clases) es un síntoma de (A) Alto Acoplamiento. (B) y (C) son el ideal. (D) es un pilar.",
        unidad: 4, orden: 305, subtema: "4.3.7 Alto acoplamiento (dificultad)", tituloUnidad: "Polimorfismo y reutilización de código"
    },
    // --- UNIDAD 5: Persistencia y concurrencia ---

    // 5.1. Persistencia
    {
        pregunta: "¿Qué es la 'Persistencia' en el contexto del software?",
        opciones: { A: "Es la 'velocidad' con la que un objeto responde (Rendimiento).", B: "Es la 'habilidad' de un objeto o dato de 'sobrevivir' (outlive) al proceso que lo creó.", C: "Es la 'habilidad' de un objeto de tener 'muchas formas' (Polimorfismo).", D: "Es la 'habilidad' de un objeto de 'ocultar' sus datos (Encapsulamiento)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La persistencia es la capacidad de que el estado sobreviva después de que el programa se cierra. (A) es Rendimiento. (C) es Polimorfismo. (D) es Encapsulamiento.",
        unidad: 5, orden: 306, subtema: "5.1 Persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es la forma *opuesta* a la 'persistencia'?",
        opciones: { A: "La 'Volatilidad' (los datos existen solo en RAM y se pierden al apagar).", B: "La 'Herencia' (los datos se pasan a un hijo).", C: "La 'Abstracción' (los datos se ocultan).", D: "La 'Concurrencia' (los datos se comparten)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La memoria 'volátil' (RAM) es lo opuesto al almacenamiento 'persistente' (Disco Duro, SSD). (B), (C) y (D) son otros conceptos.",
        unidad: 5, orden: 307, subtema: "5.1 Persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es el mecanismo *más común* para lograr la persistencia de datos?",
        opciones: { A: "Usar variables 'static'.", B: "Almacenar los datos en 'Bases de Datos' o 'Archivos' (en disco).", C: "Usar 'Recursión'.", D: "Usar 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las BBDD y los archivos (JSON, XML, binarios) son los mecanismos de almacenamiento 'no volátil'. (A) es volátil. (C) y (D) son incorrectos.",
        unidad: 5, orden: 308, subtema: "5.1 Persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es la 'Serialización' (Serialization)?",
        opciones: { A: "Es el *mecanismo* de convertir un 'objeto' (en RAM) a un 'flujo de bytes' (stream) para ser guardado.", B: "Es el *mecanismo* de hacer que un objeto sea 'multihilo'.", C: "Es el *mecanismo* de 'heredar' de una clase padre.", D: "Es el *mecanismo* de 'ocultar' datos ('private')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es una de las formas de implementar la 'persistencia de objetos'. (B) es Concurrencia. (C) es Herencia. (D) es Encapsulamiento.",
        unidad: 5, orden: 309, subtema: "5.1 Persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La persistencia es un 'Requerimiento No Funcional' (RNF) relacionado con:",
        opciones: { A: "La 'Fiabilidad' (Reliability) y 'Disponibilidad' (Availability).", B: "La 'Usabilidad' (Usability).", C: "El 'Rendimiento' (Performance) (aunque puede afectarlo).", D: "La 'Herencia'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La persistencia asegura que los datos sean 'fiables' (no se pierdan) y 'disponibles' (tras un reinicio). (B) y (C) son otros RNF. (D) es incorrecto.",
        unidad: 5, orden: 310, subtema: "5.1 Persistencia", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.1.1. Definición de persistencia
    {
        pregunta: "La 'Definición de Persistencia' es la habilidad del 'estado' (datos) de...",
        opciones: { A: "Sobrevivir al 'proceso' (programa) que lo creó.", B: "Ser modificado por múltiples 'hilos' (threads).", C: "Ser 'ocultado' del exterior (private).", D: "Tomar 'muchas formas' (polimorfismo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la definición formal. (B) es Concurrencia. (C) es Encapsulamiento. (D) es Polimorfismo.",
        unidad: 5, orden: 311, subtema: "5.1.1 Definición de persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La memoria 'Volátil' (ej. RAM) pierde sus datos cuando...",
        opciones: { A: "Se 'guarda' el archivo.", B: "Se 'cierra' el programa (o se corta la energía).", C: "Se 'compila' el programa.", D: "Se 'hereda' la clase." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es lo opuesto (guardar es persistir). (C) y (D) son irrelevantes.",
        unidad: 5, orden: 312, subtema: "5.1.1 Definición de persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La memoria 'No Volátil' (ej. Disco Duro, SSD) ...",
        opciones: { A: "Pierde sus datos cuando se corta la energía.", B: "Es más rápida que la RAM.", C: "Conserva sus datos *sin* necesidad de energía eléctrica.", D: "Solo es usada por el Sistema Operativo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es la base de la persistencia. (A) es 'Volátil'. (B) es falso (es mucho más lenta). (D) es falso.",
        unidad: 5, orden: 313, subtema: "5.1.1 Definición de persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La persistencia cierra la brecha entre la 'Memoria Principal' (RAM) y...",
        opciones: { A: "El 'Procesador' (CPU).", B: "La 'Memoria Caché' (L1, L2).", C: "El 'Almacenamiento Secundario' (Disco Duro, SSD).", D: "La 'Red' (Internet)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Mueve datos de (volátil) a (no volátil). (A) y (B) son volátiles. (D) es un medio, no el concepto.",
        unidad: 5, orden: 314, subtema: "5.1.1 Definición de persistencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La 'Durabilidad' (Durability) (la 'D' de ACID) es un sinónimo de:",
        opciones: { A: "Persistencia.", B: "Atomicidad.", C: "Consistencia.", D: "Aislamiento (Isolation)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Durabilidad es la 'garantía' de que los datos (una vez 'comitados') son 'persistentes' (sobreviven a fallos). (B), (C) y (D) son las otras propiedades ACID.",
        unidad: 5, orden: 315, subtema: "5.1.1 Definición de persistencia", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.1.2. Persistencia de en memoria
    {
        pregunta: "¿Qué es una 'Base de Datos En Memoria' (In-Memory Database - IMDB)?",
        opciones: { A: "Es una base de datos 100% 'volátil' (pierde todo al apagar).", B: "Es una base de datos que 'opera' (mantiene los datos) en RAM para 'alta velocidad'.", C: "Es una base de datos 'relacional' (SQL) normal.", D: "Es un 'archivo' (file)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Redis, H2). (A) es falso (las IMDB *sí* persisten en disco, pero operan en RAM). (C) y (D) son incorrectos.",
        unidad: 5, orden: 316, subtema: "5.1.2 Persistencia en memoria", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de la 'Persistencia en Memoria' (IMDB)?",
        opciones: { A: "La 'Durabilidad' (es más seguro que el disco).", B: "La 'Velocidad' (elimina el 'bottleneck' (cuello de botella) del disco I/O).", C: "El 'Bajo Costo' (la RAM es más barata que el disco).", D: "La 'Alta Capacidad' (la RAM tiene más espacio que el disco)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (es menos durable). (C) es falso (la RAM es mucho más cara). (D) es falso (la RAM tiene menos espacio).",
        unidad: 5, orden: 317, subtema: "5.1.2 Persistencia en memoria", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Si una IMDB (Redis, Memcached) opera en RAM (volátil), ¿cómo logra la 'persistencia' (durabilidad)?",
        opciones: { A: "No la logra, es 100% volátil.", B: "Mediante 'Snapshotting' (guardando el estado a disco periódicamente) o 'Append-Only File' (AOF - guardando cada operación).", C: "Usando 'Herencia'.", D: "Usando 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (Memcached sí es volátil, pero Redis no). (C) y (D) son irrelevantes.",
        unidad: 5, orden: 318, subtema: "5.1.2 Persistencia en memoria", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es un caso de uso *ideal* para una Base de Datos en Memoria (IMDB)?",
        opciones: { A: "Almacenamiento 'Frío' (Cold Storage) de backups.", B: "Un 'Caché' de alta velocidad (para reducir accesos a la BBDD principal).", C: "Guardar archivos de video (GBs).", D: "Reemplazar el disco duro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (C) requieren 'bajo costo' y 'alta capacidad' (Disco), no 'alta velocidad' (RAM). (D) es incorrecto.",
        unidad: 5, orden: 319, subtema: "5.1.2 Persistencia en memoria", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Una variable 'estática' (static) en Java, ¿es un ejemplo de 'persistencia en memoria'?",
        opciones: { A: "No, porque es 'volátil' (desaparece cuando el programa termina).", B: "Sí, porque es 'no volátil' (sobrevive al reinicio).", C: "Sí, porque es un 'Caché'.", D: "No, porque es 'polimórfica'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). 'En memoria' (RAM) es *volátil*. 'Persistencia' (Disco) es *no volátil*. (B) es falso.",
        unidad: 5, orden: 320, subtema: "5.1.2 Persistencia en memoria", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.1.3. Persistencia en el tiempo
    {
        pregunta: "La 'Persistencia en el Tiempo' se refiere a:",
        opciones: { A: "La 'Durabilidad' (Durability) - la garantía de que los datos sobreviven a fallos.", B: "La 'Velocidad' (Performance) - el tiempo que tarda en guardar.", C: "La 'Volatilidad' (Volatile) - los datos desaparecen con el tiempo.", D: "La 'Concurrencia' - el tiempo de espera de un hilo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es un sinónimo de 'Durabilidad', la propiedad de persistir *a través* del tiempo. (B) es Rendimiento. (C) es lo opuesto. (D) es Concurrencia.",
        unidad: 5, orden: 321, subtema: "5.1.3 Persistencia en el tiempo", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En una Base de Datos (ACID), ¿cuándo se garantiza la 'Persistencia en el Tiempo' (Durabilidad)?",
        opciones: { A: "En el momento en que se 'ejecuta' la consulta (ej. `UPDATE`).", B: "Solo *después* de que la 'Transacción' (Transaction) hace 'Commit' (confirma).", C: "Solo *antes* de que la 'Transacción' haga 'Commit'.", D: "Cuando se hace 'Rollback'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'Commit' es la 'promesa' de durabilidad. (A) es falso (puede fallar). (D) es lo opuesto (deshacer).",
        unidad: 5, orden: 322, subtema: "5.1.3 Persistencia en el tiempo", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Para lograr la 'Persistencia en el Tiempo', la Base de Datos *debe* escribir los cambios en:",
        opciones: { A: "La 'Memoria RAM' (volátil).", B: "El 'Almacenamiento No Volátil' (disco/SSD).", C: "La 'Memoria Caché' (volátil).", D: "La 'Red'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) se pierden con un fallo de energía. (D) es irrelevante.",
        unidad: 5, orden: 323, subtema: "5.1.3 Persistencia en el tiempo", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Un 'Journal' (Bitácora) o 'Write-Ahead Log' (WAL) es una técnica de BBDD para garantizar:",
        opciones: { A: "La 'Persistencia en el Tiempo' (Durabilidad) y la 'Atomicidad'.", B: "La 'Velocidad' (Rendimiento).", C: "La 'Usabilidad'.", D: "El 'Polimorfismo'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Antes de *tocar* los datos reales (en disco), la BBDD *primero* escribe la 'intención' (la operación) en el 'Log' (en disco). (B), (C) y (D) son falsos.",
        unidad: 5, orden: 324, subtema: "5.1.3 Persistencia en el tiempo", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La 'Persistencia en el Tiempo' es un concepto clave en el paradigma:",
        opciones: { A: "Funcional (que prefiere 'inmutabilidad').", B: "Orientado a Objetos.", C: "De Bases de Datos (ACID).", D: "Lógico." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es la 'D' (Durabilidad) de las propiedades ACID. (A) el paradigma funcional *evita* el estado persistente (mutación). (B) y (D) son irrelevantes.",
        unidad: 5, orden: 325, subtema: "5.1.3 Persistencia en el tiempo", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.1.4. Persistencia de objetos
    {
        pregunta: "¿Qué es la 'Persistencia de Objetos'?",
        opciones: { A: "Es la 'habilidad' de un 'objeto' (instancia de clase) de 'sobrevivir' al proceso que lo creó.", B: "Es la 'habilidad' de una 'clase' (plantilla) de sobrevivir.", C: "Es la 'habilidad' de un 'método' de sobrevivir.", D: "Es la 'habilidad' de una 'variable local' de sobrevivir." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) las clases (código) siempre 'sobreviven' (están en disco). (C) y (D) son volátiles.",
        unidad: 5, orden: 326, subtema: "5.1.4 Persistencia de objetos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es el 'Object-Relational Impedance Mismatch' (Desajuste de Impedancia Objeto-Relacional)?",
        opciones: { A: "Es un problema de 'Herencia Múltiple'.", B: "Es la 'dificultad' de mapear el 'mundo OO' (Clases, Herencia) al 'mundo Relacional' (Tablas, Joins).", C: "Es un problema de 'Concurrencia' (Deadlock).", D: "Es un problema de 'Baja Cohesión'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. ¿Cómo guardo la 'Herencia' en 'Tablas'?). (A), (C) y (D) son problemas diferentes.",
        unidad: 5, orden: 327, subtema: "5.1.4 Persistencia de objetos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es un 'ORM' (Object-Relational Mapper)?",
        opciones: { A: "Es una 'Base de Datos Orientada a Objetos' (OODBMS).", B: "Es una 'herramienta' (capa de software) que 'traduce' (mapea) 'objetos' (Java/C#) a 'tablas' (SQL).", C: "Es un 'Sistema Operativo'.", D: "Es un 'Compilador'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Hibernate, Entity Framework). Resuelve el 'Impedance Mismatch'. (A) es una *base de datos* nativa de objetos. (C) y (D) son incorrectos.",
        unidad: 5, orden: 328, subtema: "5.1.4 Persistencia de objetos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es la 'Serialización' (Serialization)?",
        opciones: { A: "Es un 'mecanismo' (ej. en Java) para convertir el 'estado' de un objeto en un 'flujo de bytes'.", B: "Es un 'ORM' (mapeo a BBDD).", C: "Es una 'Base de Datos Orientada a Objetos'.", D: "Es un 'Requerimiento Funcional'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es una forma de 'Persistencia de Objetos' (usualmente a archivos). (B) y (C) son mecanismos más complejos.",
        unidad: 5, orden: 329, subtema: "5.1.4 Persistencia de objetos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La 'Deserialización' (Deserialization) es el proceso inverso:",
        opciones: { A: "Convertir un 'objeto' a 'bytes'.", B: "Convertir un 'flujo de bytes' de vuelta a un 'objeto' en memoria.", C: "Borrar el objeto.", D: "Conectar a la BBDD." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Serialización'. (C) y (D) son incorrectos.",
        unidad: 5, orden: 330, subtema: "5.1.4 Persistencia de objetos", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.2. Diseño de estructuras persistentes
    {
        pregunta: "El 'Diseño de Estructuras Persistentes' se refiere a:",
        opciones: { A: "Definir el 'esquema' (schema) de cómo se guardarán los datos (ej. Tablas, Formato JSON/XML).", B: "Definir las 'clases' (OOP) en memoria.", C: "Definir la 'interfaz de usuario' (UI).", D: "Definir el 'algoritmo' (lógica de negocio)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el 'plano' (blueprint) del almacenamiento. (B) es el 'Modelo de Dominio'. (C) es Diseño de UI. (D) es Lógica.",
        unidad: 5, orden: 331, subtema: "5.2 Diseño de estructuras persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El diseño de una 'estructura persistente' (ej. BBDD) vs una 'estructura en RAM' (ej. Hash Map) prioriza:",
        opciones: { A: "La 'velocidad' de CPU.", B: "Minimizar el 'espacio' en RAM.", C: "Minimizar el 'I/O' (accesos a disco) y la 'normalización' (evitar redundancia).", D: "La 'facilidad' de programación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El 'disco' (I/O) es el cuello de botella, y la 'redundancia' (Normalización) es clave para la 'consistencia'. (A) y (B) son prioridades de RAM.",
        unidad: 5, orden: 332, subtema: "5.2 Diseño de estructuras persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es la 'Normalización' (Normalization) en el diseño de BBDD relacionales?",
        opciones: { A: "El proceso de 'aumentar' la redundancia (duplicar datos) para hacerla más rápida.", B: "El proceso de 'reducir' la redundancia (duplicar datos) para evitar 'anomalías' (inconsistencias).", C: "El proceso de 'encriptar' la BBDD.", D: "El proceso de 'ignorar' la BBDD." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. No guardar el 'nombre del cliente' en la tabla 'Facturas'; guardar solo el 'ID_Cliente'). (A) es 'Desnormalización'. (C) es Seguridad. (D) es falso.",
        unidad: 5, orden: 333, subtema: "5.2 Diseño de estructuras persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es la 'Desnormalización' (Denormalization)?",
        opciones: { A: "Es 'añadir' redundancia (duplicar datos) *a propósito* para 'mejorar el rendimiento' (evitar 'joins' costosos).", B: "Es 'reducir' la redundancia (Normalización).", C: "Es un error de diseño.", D: "Es encriptar los datos." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es un 'trade-off': se 'sacrifica' la consistencia (redundancia) para 'ganar' velocidad (rendimiento). (B) es lo opuesto. (C) no es un error, es una optimización. (D) es Encriptación.",
        unidad: 5, orden: 334, subtema: "5.2 Diseño de estructuras persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El 'diseño' de un formato JSON o XML para persistencia es un ejemplo de:",
        opciones: { A: "Diseño de estructura 'Relacional' (SQL).", B: "Diseño de estructura 'Semi-estructurada'.", C: "Diseño de estructura 'No Estructurada' (Binaria).", D: "Diseño de 'Clases' (OOP)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). JSON/XML son 'semi-estructurados' (tienen jerarquía, pero no un esquema rígido). (A) son Tablas. (C) son 'Blobs'. (D) es en RAM.",
        unidad: 5, orden: 335, subtema: "5.2 Diseño de estructuras persistentes", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.2.1. Estructuras de datos persistentes
    {
        pregunta: "¿Qué es una 'Estructura de Datos Persistente' (Persistent Data Structure)?",
        opciones: { A: "Es cualquier estructura guardada en 'disco' (BBDD).", B: "Es una estructura (en RAM) que *preserva* la 'versión anterior' de sí misma cuando es 'modificada'.", C: "Es una estructura 'mutable' (que se puede cambiar).", D: "Es un 'ORM'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un concepto de 'programación funcional' (Inmutabilidad). (A) es 'persistencia' (general). (C) es lo opuesto. (D) es una herramienta.",
        unidad: 5, orden: 336, subtema: "5.2.1 Estructuras de datos persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Las 'Estructuras de Datos Persistentes' (funcionales) son 'inmutables' (Immutable).",
        opciones: { A: "Verdadero.", B: "Falso, son mutables.", C: "Solo las listas.", D: "Solo los árboles." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'inmutabilidad' (no cambiar) es la base de esta técnica. (B), (C) y (D) son falsos.",
        unidad: 5, orden: 337, subtema: "5.2.1 Estructuras de datos persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Si 'modificas' un 'Árbol Persistente', ¿qué sucede?",
        opciones: { A: "Se 'muta' (cambia) el nodo original.", B: "Se 'crea una copia' de *solo* los nodos en el 'camino' (path) al nodo modificado, reusando el resto del árbol.", C: "Se 'copia' el árbol *completo* (muy lento).", D: "Da un error, no se puede modificar." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Esto se llama 'Path Copying' (Copia de Camino) y es eficiente. (A) es 'mutable'. (C) es ineficiente. (D) es falso.",
        unidad: 5, orden: 338, subtema: "5.2.1 Estructuras de datos persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de usar 'Estructuras de Datos Persistentes' (funcionales)?",
        opciones: { A: "Son más rápidas para 'escribir' (mutar).", B: "Son 'inherentemente seguras para hilos' (Thread-Safe) porque no hay 'estado compartido mutable'.", C: "Usan menos memoria.", D: "Son más fáciles de entender para principiantes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son la base de la 'concurrencia' en lenguajes funcionales. (A) es falso (son más lentas). (C) es falso (usan más memoria). (D) es falso.",
        unidad: 5, orden: 339, subtema: "5.2.1 Estructuras de datos persistentes", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El sistema de control de versiones 'Git' (con sus 'commits') se asemeja conceptualmente a:",
        opciones: { A: "Una 'Estructura de Datos Persistente' (cada 'commit' es un 'snapshot' inmutable).", B: "Una 'Base de Datos Relacional' (SQL).", C: "Una 'Clase' (OOP).", D: "Un 'Bucle While'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Cada 'commit' es una versión inmutable del 'árbol' de archivos, preservando las versiones anteriores. (B), (C) y (D) son incorrectos.",
        unidad: 5, orden: 340, subtema: "5.2.1 Estructuras de datos persistentes", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.2.2. Encriptación de datos
    {
        pregunta: "¿Qué es la 'Encriptación de Datos' (Data Encryption)?",
        opciones: { A: "Es 'ocultar' (hiding) los datos (ej. 'private').", B: "Es 'codificar' (scrambling) los datos usando 'criptografía' para que sean ilegibles sin una 'clave'.", C: "Es 'comprimir' (zipping) los datos.", D: "Es 'borrar' (deleting) los datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Encapsulamiento'. (C) es 'Compresión'. (D) es 'Borrado'.",
        unidad: 5, orden: 341, subtema: "5.2.2 Encriptación de datos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es la 'Encriptación en Reposo' (Encryption at Rest)?",
        opciones: { A: "Encriptar los datos *mientras* viajan por la 'red' (SSL/TLS).", B: "Encriptar los datos *mientras* están 'guardados' (en reposo) en el 'disco duro' o BBDD.", C: "Encriptar los datos *mientras* están en 'RAM'.", D: "Encriptar solo los datos que no se usan." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Protege contra el robo físico del disco. (A) es 'Encriptación en Tránsito'. (C) es 'Encriptación en Memoria'.",
        unidad: 5, orden: 342, subtema: "5.2.2 Encriptación de datos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La 'Encriptación Simétrica' (Symmetric Encryption)...",
        opciones: { A: "Usa *dos claves* (Pública y Privada).", B: "Usa *una sola clave* (secreta) tanto para 'encriptar' como para 'desencriptar'.", C: "Es 'solo de ida' (Hashing).", D: "Es más lenta que la Asimétrica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. AES). Es muy rápida. (A) es 'Asimétrica'. (C) es 'Hashing'. (D) es falso.",
        unidad: 5, orden: 343, subtema: "5.2.2 Encriptación de datos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La 'Encriptación Asimétrica' (Asymmetric Encryption)...",
        opciones: { A: "Usa *dos claves* (una 'Pública' para encriptar, una 'Privada' para desencriptar).", B: "Usa *una sola clave* (secreta).", C: "Es 'solo de ida' (Hashing).", D: "Es más rápida que la Simétrica." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. RSA). Es más lenta, se usa para 'intercambiar' la clave simétrica. (B) es 'Simétrica'. (C) es 'Hashing'. (D) es falso.",
        unidad: 5, orden: 344, subtema: "5.2.2 Encriptación de datos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Para 'persistir' (guardar) contraseñas (passwords) de forma segura, se debe usar:",
        opciones: { A: "Encriptación Simétrica (AES).", B: "Encriptación Asimétrica (RSA).", C: "Hashing' (con 'Sal') (ej. SHA-256, bcrypt).", D: "Texto plano (sin encriptar)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). El 'Hashing' es 'unidireccional' (no se puede desencriptar), que es lo que se desea (solo se 'compara' el hash). (A) y (B) son reversibles. (D) es una pésima práctica.",
        unidad: 5, orden: 345, subtema: "5.2.2 Encriptación de datos", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.2.3. Persistencia en medios de almacenamiento
    {
        pregunta: "¿Cuáles son los dos 'medios de almacenamiento' (no volátil) más comunes?",
        opciones: { A: "RAM y Caché L1.", B: "HDD (Disco Duro Magnético) y SSD (Unidad de Estado Sólido).", C: "CPU y GPU.", D: "Red y WiFi." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son volátiles. (C) son procesadores. (D) son medios de transporte.",
        unidad: 5, orden: 346, subtema: "5.2.3 Medios de almacenamiento", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La principal *desventaja* del 'HDD' (Disco Duro) comparado con el 'SSD' es:",
        opciones: { A: "Su 'latencia' (es mucho más lento) debido a las partes 'mecánicas' (platos giratorios).", B: "Su 'costo' (es más caro).", C: "Su 'capacidad' (almacena menos).", D: "Su 'volatilidad' (pierde datos)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (HDD es más barato). (C) es falso (HDD suele tener más capacidad). (D) es falso (ambos son no volátiles).",
        unidad: 5, orden: 347, subtema: "5.2.3 Medios de almacenamiento", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Un 'Archivo Plano' (Flat File), como un CSV o TXT, es un medio de persistencia:",
        opciones: { A: "Muy estructurado e ideal para consultas complejas (SQL).", B: "Simple, pero 'no estructurado' (o 'semi-estructurado') e 'ineficiente' para búsquedas.", C: "Que es 'volátil' (se borra).", D: "Que es 'orientado a objetos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es una BBDD Relacional. (C) es falso. (D) es falso.",
        unidad: 5, orden: 348, subtema: "5.2.3 Medios de almacenamiento", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Una 'Base de Datos Relacional' (SQL) persiste los datos en:",
        opciones: { A: "Un 'medio de almacenamiento' (disco) de forma 'estructurada' (tablas, filas).", B: "RAM solamente (volátil).", C: "Un solo archivo JSON.", D: "Una Clase de Java." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es IMDB. (C) es NoSQL/Archivo Plano. (D) es en memoria.",
        unidad: 5, orden: 349, subtema: "5.2.3 Medios de almacenamiento", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La 'Serialización' (Serialization) es el proceso de convertir un objeto de RAM a:",
        opciones: { A: "Un 'flujo de bytes' (byte stream) para ser guardado en un 'medio de almacenamiento'.", B: "Un 'CPU'.", C: "Un 'Objeto' (ya es un objeto).", D: "Un 'Método'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 5, orden: 350, subtema: "5.2.3 Medios de almacenamiento", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.2.4. Bases de datos orientadas a objetos
    {
        pregunta: "¿Qué es una 'Base de Datos Orientada a Objetos' (OODBMS)?",
        opciones: { A: "Una base de datos que 'traduce' objetos a tablas (ORM).", B: "Una base de datos diseñada para 'almacenar objetos' (instancias de clases) *directamente*.", C: "Una base de datos 'Relacional' (SQL).", D: "Una base de datos 'en memoria' (IMDB)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es un ORM (que usa una BBDD *Relacional*). (C) es Relacional. (D) es otro concepto.",
        unidad: 5, orden: 351, subtema: "5.2.4 Bases de datos OO", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué problema *resuelve* una OODBMS?",
        opciones: { A: "El 'Object-Relational Impedance Mismatch' (Desajuste Objeto-Relacional).", B: "El 'Problema del Diamante' (Herencia Múltiple).", C: "El 'Stack Overflow' (Recursión).", D: "Las 'Condiciones de Carrera' (Concurrencia)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Al guardar 'objetos' directamente, no hay 'desajuste' (traducción) a 'tablas'. (B), (C) y (D) son problemas diferentes.",
        unidad: 5, orden: 352, subtema: "5.2.4 Bases de datos OO", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La principal *ventaja* de una OODBMS (en teoría) es:",
        opciones: { A: "Usa SQL estándar.", B: "Es más 'natural' para un programador de OOP (no necesita ORM, es 'transparente').", C: "Es más rápida que una BBDD Relacional para 'consultas complejas' (JOINs).", D: "Son más populares que las BBDD SQL." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (usan OQL). (C) es falso (SQL es mejor en JOINs). (D) es falso (SQL domina).",
        unidad: 5, orden: 353, subtema: "5.2.4 Bases de datos OO", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Por qué las OODBMS *no* son la tecnología dominante?",
        opciones: { A: "Porque el 'modelo relacional' (SQL) es muy maduro, flexible y estándar.", B: "Porque la OOP (Java/C#) ya no se usa.", C: "Porque las OODBMS no soportan 'Herencia'.", D: "Porque las OODBMS no soportan 'Concurrencia'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso (sí la soportan, es su ventaja). (D) es falso.",
        unidad: 5, orden: 354, subtema: "5.2.4 Bases de datos OO", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Un 'ORM' (Hibernate) y una 'OODBMS' (db4o) ...",
        opciones: { A: "Son lo mismo.", B: "Un ORM 'traduce' a SQL; una OODBMS 'almacena' el objeto.", C: "Un ORM es 'viejo'; una OODBMS es 'nueva'.", D: "Un ORM es 'lento'; una OODBMS es 'rápida'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (las OODBMS son de los 80s/90s). (D) es irrelevante.",
        unidad: 5, orden: 355, subtema: "5.2.4 Bases de datos OO", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.3. Concurrencia
    {
        pregunta: "¿Qué es la 'Concurrencia' (Concurrency)?",
        opciones: { A: "Es 'guardar' datos en disco (Persistencia).", B: "Es la 'habilidad' de un sistema de ejecutar (o 'aparentar' ejecutar) *múltiples tareas* al mismo tiempo.", C: "Es la 'habilidad' de un objeto de tener 'muchas formas' (Polimorfismo).", D: "Es la 'habilidad' de 'ocultar' datos (Encapsulamiento)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Persistencia. (C) es Polimorfismo. (D) es Encapsulamiento.",
        unidad: 5, orden: 356, subtema: "5.3 Concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Concurrencia' y 'Paralelismo'?",
        opciones: { A: "No hay diferencia.", B: "Concurrencia (manejar muchas cosas) es 'simultaneidad lógica'; Paralelismo (hacer muchas cosas) es 'simultaneidad física' (ej. multi-core).", C: "Concurrencia es 'lento'; Paralelismo es 'rápido'.", D: "Concurrencia es 'malo'; Paralelismo es 'bueno'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Un 'chef' (1 CPU) es 'concurrente' (maneja 5 ollas). 'Cinco chefs' (5 CPUs) son 'paralelos'). (A), (C) y (D) son falsos.",
        unidad: 5, orden: 357, subtema: "5.3 Concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es el *mecanismo* de software más común para lograr la concurrencia?",
        opciones: { A: "Los 'Hilos' (Threads).", B: "La 'Herencia'.", C: "La 'Persistencia'.", D: "Las 'Clases Abstractas'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Los 'Hilos' (o 'Procesos') son las 'tareas' que se ejecutan concurrentemente. (B), (C) y (D) son irrelevantes.",
        unidad: 5, orden: 358, subtema: "5.3 Concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es el *problema fundamental* de la Concurrencia?",
        opciones: { A: "El 'Polimorfismo'.", B: "La 'gestión' del 'estado compartido' (shared state) (ej. 'Condiciones de Carrera' y 'Deadlocks').", C: "La 'Persistencia'.", D: "El 'Encapsulamiento'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son otros conceptos.",
        unidad: 5, orden: 359, subtema: "5.3 Concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es una 'Condición de Carrera' (Race Condition)?",
        opciones: { A: "Cuando dos hilos (threads) 'compiten' por acceder a un 'recurso compartido' y el 'resultado' depende del 'orden' (timing) en que lleguen.", B: "Cuando un programa corre muy rápido.", C: "Cuando un hilo (thread) termina antes que otro.", D: "Cuando se usa 'Herencia Múltiple'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el 'bug' más común de la concurrencia. (B), (C) y (D) son falsos.",
        unidad: 5, orden: 360, subtema: "5.3 Concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.3.1. Definición de concurrencia
    {
        pregunta: "La 'Concurrencia' es la 'composición' de procesos que se ejecutan...",
        opciones: { A: "Estrictamente 'uno después de otro' (Secuencial).", B: "En 'períodos de tiempo superpuestos' (Overlapping time periods).", C: "Exactamente 'al mismo tiempo físico' (Paralelismo).", D: "En 'tiempo de compilación' (Estático)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Secuencial. (C) es Paralelismo (un *tipo* de concurrencia). (D) es incorrecto.",
        unidad: 5, orden: 361, subtema: "5.3.1 Definición de concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Es posible tener 'Concurrencia' en una computadora con *un solo* 'núcleo' (single-core)?",
        opciones: { A: "No, la concurrencia requiere 'paralelismo' (multi-core).", B: "Sí, mediante 'conmutación de contexto' (context switching) (el OS 'intercala' las tareas).", C: "Solo si se usa 'Prolog'.", D: "Solo si se usa 'Java'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Esta es la *definición* de concurrencia (manejar) vs paralelismo (ejecutar). (A) es falso.",
        unidad: 5, orden: 362, subtema: "5.3.1 Definición de concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es un 'Hilo' (Thread)?",
        opciones: { A: "Es un 'proceso' completo (con su propia memoria).", B: "Es un 'flujo de ejecución' (ligero) *dentro* de un 'proceso', que *comparte* la memoria del proceso.", C: "Es un 'objeto' (OOP).", D: "Es un 'método'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es un 'Proceso' (pesado). (C) y (D) son incorrectos.",
        unidad: 5, orden: 363, subtema: "5.3.1 Definición de concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es el objetivo de usar concurrencia en un 'servidor web'?",
        opciones: { A: "Manejar *un* cliente a la vez (secuencial).", B: "Manejar *múltiples* clientes (peticiones) concurrentemente (aumentar el 'Throughput').", C: "Hacer el servidor más 'seguro'.", D: "Usar 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es ineficiente. (C) y (D) son irrelevantes.",
        unidad: 5, orden: 364, subtema: "5.3.1 Definición de concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es el objetivo de usar concurrencia en una 'aplicación de escritorio' (UI)?",
        opciones: { A: "Manejar múltiples usuarios.", B: "Asegurar que la 'Interfaz de Usuario' (UI) *no se congele* (se mantenga 'responsiva') mientras se realiza una 'tarea pesada' (ej. descargar).", C: "Hacer los cálculos más lentos.", D: "Usar 'Herencia'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se usa un 'hilo de fondo' (Background Thread) para la tarea pesada, dejando el 'hilo de UI' (UI Thread) libre. (A), (C) y (D) son incorrectos.",
        unidad: 5, orden: 365, subtema: "5.3.1 Definición de concurrencia", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.3.2. Objetos sincrónicos versus asincrónicos
    {
        pregunta: "¿Qué es una llamada 'Sincrónica' (Synchronous)?",
        opciones: { A: "Es 'no bloqueante' (el llamador *no* espera).", B: "Es 'bloqueante' (el llamador *espera* a que el método termine).", C: "Es cuando dos hilos se sincronizan.", D: "Es un tipo de 'Herencia'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Asincrónica'. (C) es 'Sincronización'. (D) es falso.",
        unidad: 5, orden: 366, subtema: "5.3.2 Sincrónicos vs Asincrónicos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es una llamada 'Asincrónica' (Asynchronous)?",
        opciones: { A: "Es 'no bloqueante' (el llamador *no* espera; el método 'notifica' (callback) al terminar).", B: "Es 'bloqueante' (el llamador *espera*).", C: "Es un error de 'deadlock'.", D: "Es un tipo de 'Polimorfismo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Sincrónica'. (C) y (D) son falsos.",
        unidad: 5, orden: 367, subtema: "5.3.2 Sincrónicos vs Asincrónicos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La concurrencia en una 'UI' (ej. JavaScript, Android) debe ser:",
        opciones: { A: "Siempre 'Sincrónica' (bloqueante).", B: "Siempre 'Asincrónica' (no bloqueante) para mantener la 'responsividad'.", C: "No se permite concurrencia.", D: "Solo 'Sincrónica' en el hilo de UI." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Una llamada 'sincrónica' (ej. descarga) en el hilo de UI 'congela' la aplicación. (A) y (D) son la causa de 'App no responde'. (C) es falso.",
        unidad: 5, orden: 368, subtema: "5.3.2 Sincrónicos vs Asincrónicos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es un 'Callback' (Llamada de retorno)?",
        opciones: { A: "Es el 'mecanismo' (una función) que la 'llamada asincrónica' usa para 'notificar' al 'llamador' que ha terminado.", B: "Es una 'llamada sincrónica'.", C: "Es un 'deadlock'.", D: "Es una 'variable global'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es lo opuesto. (C) y (D) son incorrectos.",
        unidad: 5, orden: 369, subtema: "5.3.2 Sincrónicos vs Asincrónicos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Las 'Promesas' (Promises) o 'Futuros' (Futures) (ej. `async/await`) son...",
        opciones: { A: "Una forma 'moderna' (más limpia) de manejar la 'programación asincrónica' (sin usar 'callbacks' anidados).", B: "Una forma de 'programación sincrónica'.", C: "Un tipo de 'Herencia'.", D: "Un tipo de 'Encapsulamiento'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Evitan el 'Callback Hell'. (B), (C) y (D) son falsos.",
        unidad: 5, orden: 370, subtema: "5.3.2 Sincrónicos vs Asincrónicos", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.3.3. Compartición de datos y de bloques de código
    {
        pregunta: "El problema de 'compartir datos' (shared data) entre hilos es:",
        opciones: { A: "Que los datos se 'copian' (es lento).", B: "Que los datos se 'pierden' (se borran).", C: "Que ocurren 'Condiciones de Carrera' (Race Conditions) y 'corrupción de datos'.", D: "No es un problema, es seguro." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Si dos hilos modifican el mismo dato, el estado se vuelve 'inconsistente'. (A) es falso (no se copian, se comparten). (B) es falso. (D) es falso.",
        unidad: 5, orden: 371, subtema: "5.3.3 Compartición de datos/código", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es una 'Sección Crítica' (Critical Section)?",
        opciones: { A: "Un 'bloque de código' que accede a un 'recurso compartido' (shared data).", B: "Un 'bloque de código' que no se usa.", C: "Un 'bloque de código' que es 'lento'.", D: "Un 'bloque de código' que es 'asincrónico'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el 'bloque' que debe ser 'protegido'. (B), (C) y (D) son falsos.",
        unidad: 5, orden: 372, subtema: "5.3.3 Compartición de datos/código", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "La 'Sección Crítica' debe ser protegida usando 'Exclusión Mutua' (Mutex), para asegurar que...",
        opciones: { A: "*Muchos* hilos puedan entrar a la vez.", B: "*Solo un* hilo pueda entrar a la vez.", C: "Ningún hilo pueda entrar.", D: "El hilo se duerma." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la 'Exclusión Mutua' (Mutual Exclusion). (A) es lo que *causa* el problema. (C) y (D) son falsos.",
        unidad: 5, orden: 373, subtema: "5.3.3 Compartición de datos/código", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Compartir 'código' (métodos) es un problema de concurrencia?",
        opciones: { A: "Sí, el código ejecutable es un recurso compartido.", B: "No, el 'código' (instrucciones) es 'inmutable' (solo lectura) y puede ser compartido por todos los hilos.", C: "Solo si el código es 'public'.", D: "Solo si el código es 'lento'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). El problema no es 'compartir el código' (el método), sino 'compartir los *datos* (atributos) que ese código *muta*'. (A) es falso. (C) y (D) son falsos.",
        unidad: 5, orden: 374, subtema: "5.3.3 Compartición de datos/código", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es 'Thread-Safe' (Seguro para Hilos)?",
        opciones: { A: "Un objeto que 'no puede' ser usado por hilos.", B: "Un objeto o clase que 'garantiza' su 'correctitud' (consistencia) incluso si es usado por *múltiples hilos* concurrentemente.", C: "Un objeto que 'siempre' causa 'Race Conditions'.", D: "Un objeto 'inmutable'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `Hashtable` en Java es Thread-Safe; `HashMap` no lo es). (A) es falso. (C) es lo opuesto. (D) los Inmutables *son* Thread-Safe, pero no es la definición.",
        unidad: 5, orden: 375, subtema: "5.3.3 Compartición de datos/código", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.3.4. Sincronización
    {
        pregunta: "¿Qué es la 'Sincronización' (Synchronization)?",
        opciones: { A: "Son los 'mecanismos' (ej. locks, semáforos) usados para 'coordinar' hilos y 'proteger' la sección crítica.", B: "Es el 'problema' (Race Condition).", C: "Es 'hacer' que el código sea 'asincrónico'.", D: "Es 'hacer' que el código sea 'más rápido'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la 'solución'. (B) es el 'problema'. (C) y (D) son incorrectos.",
        unidad: 5, orden: 376, subtema: "5.3.4 Sincronización", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es un 'Mutex' (Mutual Exclusion) o 'Lock' (Cerrojo)?",
        opciones: { A: "Un mecanismo que permite a *N* hilos entrar.", B: "Un mecanismo que permite a *un solo* hilo 'adquirir' el lock y 'entrar' a la sección crítica.", C: "Un mecanismo que 'acelera' el hilo.", D: "Un mecanismo que 'duerme' al hilo para siempre." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es un 'Semáforo'. (C) y (D) son falsos.",
        unidad: 5, orden: 377, subtema: "5.3.4 Sincronización", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es un 'Semáforo' (Semaphore)?",
        opciones: { A: "Un mecanismo que permite a *un solo* hilo entrar (Mutex).", B: "Un mecanismo (un 'contador') que permite a *N* hilos (un número finito) acceder a un recurso.", C: "Un mecanismo que 'acelera' el hilo.", D: "Un 'deadlock'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. un pool de 10 conexiones de BBDD usaría un Semáforo(10)). (A) es un Mutex (o Semáforo(1)). (C) y (D) son falsos.",
        unidad: 5, orden: 378, subtema: "5.3.4 Sincronización", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En Java, el 'bloque `synchronized`' (o método `synchronized`) implementa:",
        opciones: { A: "Un 'Semáforo'.", B: "Un 'Mutex' (Exclusión Mutua), también llamado 'Monitor'.", C: "Un 'Callback Asincrónico'.", D: "Una 'Condición de Carrera'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la forma nativa de Java de crear un 'lock'. (A) es `java.util.concurrent.Semaphore`. (C) es asincronía. (D) es el problema.",
        unidad: 5, orden: 379, subtema: "5.3.4 Sincronización", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Un 'Deadlock' (Bloqueo Mutuo) ocurre cuando:",
        opciones: { A: "Un hilo (A) 'espera' por un recurso que tiene 'B', y 'B' 'espera' por un recurso que tiene 'A'.", B: "Un hilo es muy lento.", C: "Un hilo es muy rápido.", D: "Se usa un 'Semáforo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el 'abrazo mortal' de la concurrencia. (B), (C) y (D) son incorrectos.",
        unidad: 5, orden: 380, subtema: "5.3.4 Sincronización", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.4. Patrones de diseño concurrente
    {
        pregunta: "¿Qué es un 'Patrón de Diseño Concurrente'?",
        opciones: { A: "Es un 'bug' de concurrencia (ej. Deadlock).", B: "Es una 'solución reutilizable' (plantilla) para un 'problema común' de concurrencia.", C: "Es un 'lenguaje' de programación concurrente.", D: "Es un 'hilo' (thread)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. Productor-Consumidor, Lector-Escritor). (A) es el 'problema'. (C) y (D) son herramientas.",
        unidad: 5, orden: 381, subtema: "5.4 Patrones de diseño concurrente", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Productor-Consumidor' (Producer-Consumer) usa:",
        opciones: { A: "Dos hilos que se 'pelean' (Race Condition).", B: "Una 'Cola Bloqueante' (Blocking Queue) para 'sincronizar' al Productor (que añade) y al Consumidor (que saca).", C: "Herencia Múltiple.", D: "Polimorfismo Estático." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la solución canónica. (A) es el problema. (C) y (D) son irrelevantes.",
        unidad: 5, orden: 382, subtema: "5.4 Patrones de diseño concurrente", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Lector-Escritor' (Read-Write Lock) ...",
        opciones: { A: "Permite 'múltiples Lectores' O 'un solo Escritor' a la vez.", B: "Permite 'un solo Lector' Y 'un solo Escritor' a la vez.", C: "Permite 'múltiples Escritores' a la vez.", D: "Es un 'Mutex' (solo 1 acceso)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es una optimización: la 'lectura' no es peligrosa si nadie 'escribe'. (B) y (C) son falsos. (D) es demasiado restrictivo.",
        unidad: 5, orden: 383, subtema: "5.4 Patrones de diseño concurrente", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Thread Pool' (Piscina de Hilos)...",
        opciones: { A: "Crea un 'hilo nuevo' por cada 'tarea' (es lento).", B: "Mantiene un 'conjunto fijo' de hilos 'reutilizables' para ejecutar tareas.", C: "Es un 'Deadlock'.", D: "Es un 'Mutex'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Evita el 'costo' de crear/destruir hilos. (A) es 'Thread-per-Task'. (C) y (D) son incorrectos.",
        unidad: 5, orden: 384, subtema: "5.4 Patrones de diseño concurrente", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Double-Checked Locking' es una optimización (ahora obsoleta en Java/C#) para:",
        opciones: { A: "El patrón 'Singleton' (creación 'lazy' y 'thread-safe').", B: "El patrón 'Factory'.", C: "El patrón 'Productor-Consumidor'.", D: "El patrón 'Lector-Escritor'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son otros patrones.",
        unidad: 5, orden: 385, subtema: "5.4 Patrones de diseño concurrente", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.4.1. Aceptor-Conector
    {
        pregunta: "¿Qué problema resuelve el patrón 'Aceptor-Conector' (Acceptor-Connector)?",
        opciones: { A: "Separa la 'lógica de conexión' (de red) de la 'lógica de aplicación'.", B: "Maneja 'deadlocks'.", C: "Maneja 'race conditions' en datos.", D: "Maneja 'persistencia' de objetos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un patrón de 'arquitectura de red'. (B) y (C) son de sincronización. (D) es persistencia.",
        unidad: 5, orden: 386, subtema: "5.4.1 Aceptor-Conector", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En un 'Servidor' Web, ¿qué rol se usa?",
        opciones: { A: "El 'Aceptor' (Acceptor).", B: "El 'Conector' (Connector).", C: "Ambos.", D: "Ninguno." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'Aceptor' es el 'servidor' (pasivo) que 'acepta' conexiones entrantes. (B) es el 'cliente'.",
        unidad: 5, orden: 387, subtema: "5.4.1 Aceptor-Conector", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En un 'Cliente' Web (ej. un Navegador), ¿qué rol se usa?",
        opciones: { A: "El 'Aceptor' (Acceptor).", B: "El 'Conector' (Connector).", C: "Ambos.", D: "Ninguno." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'Conector' es el 'cliente' (activo) que 'inicia' la conexión *hacia* el servidor. (A) es el 'servidor'.",
        unidad: 5, orden: 388, subtema: "5.4.1 Aceptor-Conector", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En el patrón Aceptor-Conector, una vez que el 'Aceptor' acepta la conexión, ¿a quién le pasa el 'socket'?",
        opciones: { A: "A otro 'Aceptor'.", B: "A un 'Handler' (Manejador) o 'Service Handler' (la lógica de aplicación).", C: "Al 'Conector'.", D: "Lo cierra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Aceptor *solo* acepta; el Handler *hace* el trabajo. (A), (C) y (D) son falsos.",
        unidad: 5, orden: 389, subtema: "5.4.1 Aceptor-Conector", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón Aceptor-Conector es un ejemplo de:",
        opciones: { A: "Baja Cohesión.", B: "Alto Acoplamiento.", C: "'Separación de Intereses' (SoC) (Alta Cohesión y Bajo Acoplamiento).", D: "Un 'Deadlock'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). 'Separa' el 'interés' de la 'Red' del 'interés' de la 'Aplicación'. (A) y (B) son lo opuesto. (D) es un bug.",
        unidad: 5, orden: 390, subtema: "5.4.1 Aceptor-Conector", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.4.2. Reactor-Proactor
    {
        pregunta: "¿Qué problema resuelve el patrón 'Reactor'?",
        opciones: { A: "Manejar *muchos* eventos (ej. I/O de red) de forma 'eficiente' (usualmente con *un solo* hilo).", B: "Manejar la 'persistencia' de objetos.", C: "Manejar la 'herencia múltiple'.", D: "Manejar la 'encriptación'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un patrón de 'manejo de eventos' (Event Handling). (B), (C) y (D) son irrelevantes.",
        unidad: 5, orden: 391, subtema: "5.4.2 Reactor-Proactor", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cómo funciona el 'Reactor' (Modelo de I/O Sincrónica)?",
        opciones: { A: "Un hilo 'bloquea' esperando *un* evento.", B: "Un hilo 'no bloquea' (asincrónico) y recibe 'callbacks'.", C: "Un hilo usa un 'demultiplexor' (ej. 'select()') para 'esperar' por *cualquier* evento en *muchos* sockets.", D: "Un hilo por cada cliente." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). El demultiplexor 'reacciona' cuando un evento está *listo*. (A) es ineficiente. (B) es 'Proactor'. (D) es 'Thread-per-Connection'.",
        unidad: 5, orden: 392, subtema: "5.4.2 Reactor-Proactor", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué es el patrón 'Proactor' (Modelo de I/O Asincrónica)?",
        opciones: { A: "Es 'sincrónico' (bloqueante).", B: "Es 'asincrónico': el hilo 'inicia' la operación (ej. 'leer') y el 'Sistema Operativo' (SO) le 'avisa' (callback) cuando *terminó*.", C: "Es 'sincrónico': el hilo 'espera' (select) a que el SO le avise que *puede* leer.", D: "Es un 'Mutex'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es 100% asincrónico. (A) es falso. (C) es 'Reactor'. (D) es falso.",
        unidad: 5, orden: 393, subtema: "5.4.2 Reactor-Proactor", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El 'Event Loop' (Bucle de Eventos) de 'Node.js' (JavaScript) es una implementación del patrón:",
        opciones: { A: "Reactor (I/O Sincrónica).", B: "Proactor (I/O Asincrónica).", C: "Herencia Múltiple.", D: "Objeto Activo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Aunque *parece* asincrónico (B), el 'Event Loop' (Reactor) es de un solo hilo y usa un 'demultiplexor' (libuv) para manejar eventos de I/O de forma *sincrónica no bloqueante*.",
        unidad: 5, orden: 394, subtema: "5.4.2 Reactor-Proactor", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "Reactor vs Proactor: ¿Cuál es la diferencia clave?",
        opciones: { A: "Reactor (Sincrónico): 'Avísame cuando *puedo* trabajar'. Proactor (Asincrónico): 'Avísame cuando *terminaste* el trabajo'.", B: "Reactor (Asincrónico); Proactor (Sincrónico).", C: "Son lo mismo.", D: "Reactor (Lento); Proactor (Rápido)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es la diferencia entre 'notificación de preparación' (Reactor) y 'notificación de completitud' (Proactor). (B), (C) y (D) son falsos.",
        unidad: 5, orden: 395, subtema: "5.4.2 Reactor-Proactor", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.4.3 .Objetos activos
    {
        pregunta: "¿Qué es un 'Objeto Activo' (Active Object)?",
        opciones: { A: "Es un objeto 'inmutable' (funcional).", B: "Es un objeto que ejecuta sus métodos en el 'hilo del llamador' (sincrónico).", C: "Es un objeto que ejecuta sus métodos en su *propio hilo* (asincrónico).", D: "Es un 'Mutex'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (B) es un objeto 'pasivo' (normal). (A) y (D) son incorrectos.",
        unidad: 5, orden: 396, subtema: "5.4.3 Objetos activos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Objeto Activo' *desacopla* (decouples):",
        opciones: { A: "La 'invocación' del método (en el hilo A) de la 'ejecución' del método (en el hilo B).", B: "La 'clase' de la 'interfaz'.", C: "El 'objeto' del 'constructor'.", D: "El 'padre' del 'hijo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Abstracción. (C) y (D) son falsos.",
        unidad: 5, orden: 397, subtema: "5.4.3 Objetos activos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cómo 'invoca' un cliente a un 'Objeto Activo'?",
        opciones: { A: "Llamando al método 'directamente' (sincrónico).", B: "Enviando un 'mensaje' (petición de método) a una 'cola de tareas' (Blocking Queue).", C: "Usando 'Herencia'.", D: "Usando 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). El hilo del Objeto Activo consume de esa cola. (A) es un objeto pasivo. (C) y (D) son irrelevantes.",
        unidad: 5, orden: 398, subtema: "5.4.3 Objetos activos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Objeto Activo' *convierte* una llamada (aparentemente) 'sincrónica' en una ejecución:",
        opciones: { A: "Asincrónica.", B: "Sincrónica.", C: "Más lenta.", D: "En un error." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'Proxy' (interfaz) parece sincrónico, pero solo 'pone en cola' el trabajo. (B), (C) y (D) son falsos.",
        unidad: 5, orden: 399, subtema: "5.4.3 Objetos activos", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Qué componentes *no* forman parte del patrón Objeto Activo?",
        opciones: { A: "Un 'Proxy' (interfaz).", B: "Una 'Cola' (Queue) de peticiones.", C: "Un 'Hilo' (Scheduler) propio.", D: "Un 'Motor de Base de Datos' (OODBMS)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) (y el 'Servant') son los componentes clave. (D) es persistencia.",
        unidad: 5, orden: 400, subtema: "5.4.3 Objetos activos", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.4.4. Monitores
    {
        pregunta: "¿Qué es un 'Monitor' (Monitor)?",
        opciones: { A: "Es un 'Mutex' (lock) simple.", B: "Es un 'Semáforo' (contador).", C: "Es un constructo de 'alto nivel' que combina 'Exclusión Mutua' (lock) con 'Coordinación' (wait/signal).", D: "Es un 'hilo' (thread)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) Un Mutex es *solo* el lock. (B) es un Semáforo. (D) es un hilo.",
        unidad: 5, orden: 401, subtema: "5.4.4 Monitores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cómo se implementa un 'Monitor' en Java?",
        opciones: { A: "Usando 'Herencia Múltiple'.", B: "Usando la palabra clave 'synchronized' (el lock) junto con `wait()`, `notify()` y `notifyAll()` (la coordinación).", C: "Usando 'Clases Abstractas'.", D: "Usando 'Polimorfismo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Cualquier 'Objeto' en Java puede actuar como un Monitor. (A), (C) y (D) son irrelevantes.",
        unidad: 5, orden: 402, subtema: "5.4.4 Monitores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En un 'Monitor' (Java), ¿qué hace el método `wait()`?",
        opciones: { A: "Adquiere el 'lock' (Mutex).", B: "'Libera' el 'lock' y 'duerme' (bloquea) al hilo actual hasta que otro hilo haga `notify()`.", C: "Hace una 'pausa' (sleep) de N segundos.", D: "Termina el hilo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es la 'coordinación'. (A) es entrar al bloque `synchronized`. (C) es `Thread.sleep()` (que *no* libera el lock). (D) es incorrecto.",
        unidad: 5, orden: 403, subtema: "5.4.4 Monitores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En un 'Monitor' (Java), ¿qué hace el método `notify()`?",
        opciones: { A: "Despierta a *todos* los hilos que están en `wait()`.", B: "Despierta a *un solo* hilo (aleatorio) que está en `wait()`.", C: "Adquiere el 'lock'.", D: "Libera el 'lock'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es `notifyAll()`. (C) es entrar al `synchronized`. (D) es salir del `synchronized`.",
        unidad: 5, orden: 404, subtema: "5.4.4 Monitores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Productor-Consumidor' (con una 'Cola Bloqueante') es un ejemplo clásico de implementación usando un:",
        opciones: { A: "Monitor.", B: "Reactor.", C: "Proactor.", D: "Aceptor-Conector." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'Cola Bloqueante' (ej. `ArrayBlockingQueue` en Java) *es* un Monitor (usa locks y 'wait/notify' internamente). (B), (C) y (D) son de red.",
        unidad: 5, orden: 405, subtema: "5.4.4 Monitores", tituloUnidad: "Persistencia y concurrencia"
    },

    // 5.4.5. Líder y seguidores
    {
        pregunta: "¿Qué problema resuelve el patrón 'Líder y Seguidores' (Leader/Followers)?",
        opciones: { A: "Maneja la 'persistencia' de objetos.", B: "Maneja la 'herencia múltiple'.", C: "Es una 'optimización' de un 'Thread Pool' (Piscina de Hilos) para servidores de red.", D: "Maneja 'deadlocks'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es un patrón de concurrencia para I/O. (A), (B) y (D) son incorrectos.",
        unidad: 5, orden: 406, subtema: "5.4.5 Líder y seguidores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En el patrón 'Líder y Seguidores', ¿cuántos hilos esperan 'activamente' por un evento (ej. I/O)?",
        opciones: { A: "Todos los hilos (Seguidores).", B: "Un solo hilo (el 'Líder').", C: "Ningún hilo (es asincrónico).", D: "Dos hilos (Líder y Vice-líder)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Solo el Líder bloquea (ej. en `select()`); los Seguidores están 'dormidos' (disponibles). (A) es 'Thread-per-Connection'. (C) es Proactor.",
        unidad: 5, orden: 407, subtema: "5.4.5 Líder y seguidores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "En 'Líder y Seguidores', cuando el 'Líder' recibe un evento:",
        opciones: { A: "Lo 'ignora' y sigue esperando.", B: "Se lo 'pasa' a un 'Seguidor' para que lo procese.", C: "Lo 'procesa', promueve a un 'Seguidor' a 'Líder', y él mismo se vuelve 'Seguidor'.", D: "Crea un 'nuevo hilo' para procesarlo." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es la 'rotación' de roles. (A) es falso. (B) es 'Reactor'. (D) es 'Thread-per-Request'.",
        unidad: 5, orden: 408, subtema: "5.4.5 Líder y seguidores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de 'Líder y Seguidores' sobre 'Reactor'?",
        opciones: { A: "Es más simple de implementar.", B: "Reduce el 'Context Switching' (cambio de contexto) y la 'latencia' (overhead) de la sincronización.", C: "Es más lento.", D: "Es 100% asincrónico." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (es más complejo). (C) es falso (es más rápido). (D) es falso (es sincrónico).",
        unidad: 5, orden: 409, subtema: "5.4.5 Líder y seguidores", tituloUnidad: "Persistencia y concurrencia"
    },
    {
        pregunta: "El patrón 'Líder y Seguidores' (Leader/Followers) es una alternativa a:",
        opciones: { A: "El patrón 'Reactor'.", B: "El patrón 'Singleton'.", C: "El patrón 'Factory'.", D: "El patrón 'Herencia'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Ambos (Reactor y L/F) buscan resolver el manejo eficiente de I/O concurrente. (B), (C) y (D) son irrelevantes.",
        unidad: 5, orden: 410, subtema: "5.4.5 Líder y seguidores", tituloUnidad: "Persistencia y concurrencia"
    }
];