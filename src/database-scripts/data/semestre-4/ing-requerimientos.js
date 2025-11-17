// ID del curso
export const ID_REQUERIMIENTOS = "ing-requerimientos";

// 2. 📝 INGENIERÍA DE REQUERIMIENTOS (10 Preguntas Secuenciales - Primeros 10 Subtemas)
export const preguntasRequerimientos = [
   // --- UNIDAD 1: Fundamentos de la Ingeniería de Requerimientos ---
    
    // 1.1 Fundamentos y necesidad de la ingeniería de requerimientos.
    {
        pregunta: "¿Qué es la 'Ingeniería de Requerimientos' (IR)?",
        opciones: { A: "El proceso de escribir código fuente.", B: "El proceso de diseñar la interfaz gráfica de usuario.", C: "La disciplina de definir, documentar y mantener los requerimientos de un sistema.", D: "La fase de pruebas (testing) del software." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La IR es el puente entre las necesidades del usuario y la implementación técnica. (A) es programación. (B) es diseño UX/UI. (D) es QA/Testing.",
        unidad: 1, orden: 1, subtema: "1.1 Fundamentos y necesidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es la 'necesidad' principal de la Ingeniería de Requerimientos?",
        opciones: { A: "Asegurar que el proyecto termine más rápido.", B: "Establecer una comprensión común del 'qué' debe hacer el sistema antes de construirlo (el 'cómo').", C: "Contratar al equipo de programadores.", D: "Elegir el lenguaje de programación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Su objetivo es reducir la ambigüedad y el riesgo de construir el producto equivocado. (A) es un beneficio, pero no el objetivo. (C) y (D) son decisiones técnicas posteriores.",
        unidad: 1, orden: 2, subtema: "1.1 Fundamentos y necesidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Stakeholder' (Interesado)?",
        opciones: { A: "Solo el cliente que paga por el software.", B: "Cualquier persona que tenga un interés o se vea afectada by el sistema (usuarios, clientes, desarrolladores).", C: "Solo el equipo de desarrollo.", D: "La competencia de la empresa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El término es amplio e incluye a todos los que tienen algo que 'ganar' o 'perder'. (A) y (C) son stakeholders, pero no los únicos. (D) es un actor externo.",
        unidad: 1, orden: 3, subtema: "1.1 Fundamentos y necesidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La mayoría de los fracasos en proyectos de software se deben a:",
        opciones: { A: "Hardware lento.", B: "Malas prácticas de programación.", C: "Requerimientos pobremente definidos, incompletos o incorrectos.", D: "Fallas en el marketing." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Si los requerimientos (la base) están mal, el producto final fracasará. (A) y (B) son problemas técnicos, pero (C) es la causa raíz más común de fracaso.",
        unidad: 1, orden: 4, subtema: "1.1 Fundamentos y necesidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Requerimiento'?",
        opciones: { A: "Una línea de código.", B: "Una condición o capacidad que un sistema *debe* poseer para satisfacer una necesidad.", C: "La opinión personal de un programador.", D: "El diagrama de la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la definición formal de lo que el sistema debe hacer. (A) y (D) son artefactos de implementación, no requerimientos. (C) es irrelevante.",
        unidad: 1, orden: 5, subtema: "1.1 Fundamentos y necesidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2 Tipos de requerimientos.
    {
        pregunta: "¿Cuáles son las dos clasificaciones de requerimientos más fundamentales y conocidas?",
        opciones: { A: "Funcionales y No Funcionales.", B: "Requerimientos de Usuario y Requerimientos de Software.", C: "Requerimientos Internos y Externos.", D: "Requerimientos de Alto Nivel y Bajo Nivel." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la división principal. 'Funcionales' (qué hace) y 'No Funcionales' (cómo lo hace). Las otras opciones son también clasificaciones válidas, pero (A) es la más estándar.",
        unidad: 1, orden: 6, subtema: "1.2 Tipos de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La clasificación de requerimientos en 'Funcionales' y 'No Funcionales' se basa en...",
        opciones: { A: "La 'audiencia' que los lee.", B: "La 'característica' que describen.", C: "La 'prioridad' que tienen.", D: "El 'costo' de implementarlos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se clasifican por su *característica*: si describen una *función* (acción) o una *cualidad* (restricción). (A) se refiere a 'Requerimientos de Usuario' vs 'Sistema'.",
        unidad: 1, orden: 7, subtema: "1.2 Tipos de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La clasificación de requerimientos en 'Usuario' y 'Sistema' se basa en...",
        opciones: { A: "La 'audiencia' a la que están dirigidos.", B: "La 'característica' que describen.", C: "Si son obligatorios o no.", D: "Si son fáciles o difíciles." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Se clasifican por la *audiencia* y el nivel de detalle. Los de Usuario (alto nivel) son para el cliente; los de Sistema (detallados) son para los desarrolladores.",
        unidad: 1, orden: 8, subtema: "1.2 Tipos de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Un requerimiento que se deriva de una ley o estándar de la industria (ej. 'El sistema debe cumplir la norma ISO 27001') es un:",
        opciones: { A: "Requerimiento de Dominio (o de Negocio).", B: "Requerimiento Funcional.", C: "Requerimiento de Usuario.", D: "Requerimiento de Diseño." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Los requerimientos de 'Dominio' o 'Negocio' (Business) son restricciones impuestas por el contexto en el que operará el sistema (leyes, regulaciones, políticas).",
        unidad: 1, orden: 9, subtema: "1.2 Tipos de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Por qué es importante clasificar los requerimientos?",
        opciones: { A: "Para hacer el documento más largo y complejo.", B: "Para asegurar 'completitud' (ej. no olvidar RNFs) y asignar responsabilidades.", C: "No es importante, todos los requerimientos son iguales.", D: "Para que solo los programadores senior los entiendan." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La clasificación (ej. en FURPS+) ayuda a verificar que no se hayan olvidado aspectos clave como 'Rendimiento' o 'Seguridad'. (A), (C) y (D) son falsos.",
        unidad: 1, orden: 10, subtema: "1.2 Tipos de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.1 Requerimientos de acuerdo con la audiencia.
    {
        pregunta: "¿A quién están dirigidos principalmente los 'Requerimientos de Usuario'?",
        opciones: { A: "Al equipo de pruebas (QA).", B: "Al cliente, usuarios finales y gerencia.", C: "A los programadores (desarrolladores).", D: "A los administradores de bases de datos (DBA)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Están escritos en lenguaje natural (alto nivel) para que la audiencia 'no técnica' (el cliente) pueda entenderlos y validarlos. (A), (C) y (D) son audiencias técnicas.",
        unidad: 1, orden: 11, subtema: "1.2.1 Audiencia", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿A quién están dirigidos principalmente los 'Requerimientos del Sistema'?",
        opciones: { A: "Al cliente y usuarios finales.", B: "A la competencia.", C: "Al equipo técnico (desarrolladores, QA, arquitectos).", D: "Al equipo de marketing." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Son la versión detallada y técnica de los requerimientos de usuario. Sirven como base para el diseño y las pruebas. (A) y (D) son audiencias no técnicas.",
        unidad: 1, orden: 12, subtema: "1.2.1 Audiencia", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Especificación de Diseño de Software' (SDS) se enfoca en el 'CÓMO'. ¿Qué audiencias la utilizan?",
        opciones: { A: "El cliente, para ver los colores de la app.", B: "Los programadores, para saber qué clases y módulos crear.", C: "Los usuarios finales, para aprender a usar el sistema.", D: "El equipo legal, para revisar el contrato." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El diseño es la 'solución' (el 'cómo'), mientras que los requerimientos son el 'problema' (el 'qué'). (A), (C) y (D) no leen el documento de diseño.",
        unidad: 1, orden: 13, subtema: "1.2.1 Audiencia", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué nivel de detalle tiene un 'Requerimiento de Usuario'?",
        opciones: { A: "Alto nivel, lenguaje natural, enfocado en metas.", B: "Bajo nivel, lenguaje técnico, enfocado en funciones.", C: "Nivel de código (algoritmos).", D: "Nivel de base de datos (tablas)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Describen las *metas* del usuario (ej. 'Quiero poder buscar un cliente por su nombre'). (B) es 'Requerimiento de Sistema'. (C) y (D) son 'Diseño'.",
        unidad: 1, orden: 14, subtema: "1.2.1 Audiencia", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "El documento SRS (Especificación de Requerimientos de Software) contiene principalmente:",
        opciones: { A: "Solo Requerimientos de Usuario.", B: "Solo Requerimientos del Sistema.", C: "Una mezcla de Requerimientos de Usuario (para contexto) y Requerimientos del Sistema (para detalle).", D: "Solo el Diseño de Software." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Un buen SRS incluye ambos: los de usuario para la visión general (cliente) y los de sistema para el detalle técnico (desarrollador). (D) es un documento separado (SDS).",
        unidad: 1, orden: 15, subtema: "1.2.1 Audiencia", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.1.1 Requerimientos de usuario.
    {
        pregunta: "EJEMPLO: 'El sistema debe permitir al gerente generar el reporte de ventas mensual.' ¿Qué tipo de requerimiento es?",
        opciones: { A: "Requerimiento de Usuario.", B: "Requerimiento del Sistema.", C: "Especificación de Diseño.", D: "Requerimiento No Funcional (Rendimiento)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Está escrito en lenguaje natural, describe una meta de un actor (gerente) y es de alto nivel. (B) sería más detallado. (C) es 'cómo'. (D) es funcional.",
        unidad: 1, orden: 16, subtema: "1.2.1.1 Requerimientos de usuario", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es el propósito principal de documentar los Requerimientos de Usuario?",
        opciones: { A: "Obtener la 'validación' (aprobación) del cliente.", B: "Especificar el tipo de base de datos a usar.", C: "Escribir los algoritmos.", D: "Definir las variables de entorno." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Al estar en su lenguaje, el cliente puede leerlos, entenderlos y confirmar: 'Sí, esto es lo que necesito'. (B), (C) y (D) son tareas de diseño/implementación.",
        unidad: 1, orden: 17, subtema: "1.2.1.1 Requerimientos de usuario", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué formato se usa comúnmente para escribir Requerimientos de Usuario en metodologías Ágiles?",
        opciones: { A: "Diagramas de flujo.", B: "Código (Java o C++).", C: "Historias de Usuario (User Stories).", D: "Diagramas de la Base de Datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Las 'User Stories' (Como [rol], quiero [meta], para [beneficio]) son la forma ágil de capturar requerimientos de usuario. (A), (B) y (D) son artefactos técnicos.",
        unidad: 1, orden: 18, subtema: "1.2.1.1 Requerimientos de usuario", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Un Requerimiento de Usuario debe ser técnicamente detallado?",
        opciones: { A: "Sí, debe incluir nombres de funciones y tablas.", B: "Sí, debe estar en lenguaje formal (Z).", C: "No, debe enfocarse en la meta del usuario y evitar detalles de implementación.", D: "No, porque los usuarios no saben de tecnología." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Debe describir el 'qué' (la meta), no el 'cómo' (la implementación). (A) y (B) son características de requerimientos de sistema o diseño.",
        unidad: 1, orden: 19, subtema: "1.2.1.1 Requerimientos de usuario", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La frase 'El sistema debe ser fácil de usar' es un mal Requerimiento de Usuario porque...",
        opciones: { A: "Es un Requerimiento de Sistema.", B: "Es ambiguo y no verificable (¿qué es 'fácil'?).", C: "Es un Requerimiento Funcional.", D: "Es demasiado largo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un error común. Es un RNF de Usabilidad, pero está mal escrito. (A) es falso. (C) es falso (es No Funcional). (D) es falso.",
        unidad: 1, orden: 20, subtema: "1.2.1.1 Requerimientos de usuario", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.1.2 Requerimientos del sistema.
    {
        pregunta: "Un Requerimiento del Sistema es una 'traducción' de un...",
        opciones: { A: "Requerimiento de Usuario (a un lenguaje técnico).", B: "Requerimiento de Diseño (a un lenguaje de usuario).", C: "Requerimiento No Funcional (a uno Funcional).", D: "Código fuente (a un diagrama)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Toman la 'meta' del usuario (ej. 'buscar cliente') y la detallan técnicamente (ej. 'la búsqueda debe aceptar nombre, apellido o ID...').",
        unidad: 1, orden: 21, subtema: "1.2.1.2 Requerimientos del sistema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'Al invocar la función RegistrarLibro(ISBN, Titulo), el sistema debe validar el ISBN contra la API externa X y retornar un ID_Libro.' ¿Qué tipo es?",
        opciones: { A: "Requerimiento de Usuario.", B: "Requerimiento del Sistema.", C: "Especificación de Diseño.", D: "Requerimiento No Funcional." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es técnico, detallado, especifica entradas, salidas y comportamiento. (A) sería 'El bibliotecario debe poder registrar libros'. (C) sería 'Crear la clase LibroManager'.",
        unidad: 1, orden: 22, subtema: "1.2.1.2 Requerimientos del sistema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Para qué sirven los Requerimientos del Sistema?",
        opciones: { A: "Para que el cliente los apruebe (son de alto nivel).", B: "Para que el equipo de marketing haga publicidad.", C: "Para servir como base (contrato) para el diseño, implementación y pruebas.", D: "Para justificar el salario del gerente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Son la 'verdad absoluta' para los desarrolladores (diseño/implementación) y para QA (pruebas). (A) es para Requerimientos de Usuario.",
        unidad: 1, orden: 23, subtema: "1.2.1.2 Requerimientos del sistema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Los Requerimientos del Sistema solo pueden ser 'Funcionales'?",
        opciones: { A: "Sí, solo describen funciones.", B: "No, también deben detallar los Requerimientos No Funcionales (ej. 'la API debe responder en < 200ms').", C: "Sí, los RNFs solo son de Usuario.", D: "No, porque incluyen el diseño." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los RNFs de alto nivel (ej. 'rápido') se traducen a RNFs de sistema (ej. '< 200ms'). (A) y (C) son falsos. (D) es falso (no incluyen diseño).",
        unidad: 1, orden: 24, subtema: "1.2.1.2 Requerimientos del sistema", tituloUnidad: "Fundamentos de la KIngeniería de Requerimientos"
    },
    {
        pregunta: "Un 'Caso de Uso' (Use Case) es una técnica excelente para documentar...",
        opciones: { A: "Requerimientos del Sistema.", B: "Requerimientos de Usuario.", C: "El Diseño de la Base de Datos.", D: "El código fuente." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Aunque los Casos de Uso (y sus diagramas) empiezan en el nivel de usuario (B), sus especificaciones detalladas (flujo principal, flujos alternos) son una forma de Requerimiento de Sistema.",
        unidad: 1, orden: 25, subtema: "1.2.1.2 Requerimientos del sistema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.1.3 Especificación de diseño de software.
    {
        pregunta: "La Especificación de Diseño de Software (SDS) describe...",
        opciones: { A: "El 'QUÉ' debe hacer el sistema (el problema).", B: "El 'CÓMO' el sistema será implementado (la solución).", C: "El 'POR QUÉ' se necesita el sistema (el negocio).", D: "El 'QUIÉN' usará el sistema (los actores)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el 'plano' (blueprint) de la solución. (A) es el SRS (Requerimientos). (C) es el Caso de Negocio. (D) son los actores (en el SRS).",
        unidad: 1, orden: 26, subtema: "1.2.1.3 Especificación de diseño", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿En qué fase del desarrollo se crea la Especificación de Diseño?",
        opciones: { A: "Durante la Elicitación de Requerimientos.", B: "Después de la Especificación de Requerimientos (SRS).", C: "Durante las pruebas (Testing).", D: "Antes de saber qué problema se va a resolver." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Primero se define el 'qué' (SRS) y luego se diseña el 'cómo' (SDS). (D) es la receta para el desastre.",
        unidad: 1, orden: 27, subtema: "1.2.1.3 Especificación de diseño", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál de los siguientes artefactos pertenece a una Especificación de Diseño (SDS)?",
        opciones: { A: "Una Historia de Usuario.", B: "Una lista de metas del cliente.", C: "Un Diagrama de Clases UML o un Diagrama de Arquitectura.", D: "Una entrevista con un stakeholder." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Los diagramas UML (Clases, Secuencia, Arquitectura) son herramientas de *diseño* (el 'cómo'). (A), (B) y (D) son artefactos de *requerimientos* (el 'qué').",
        unidad: 1, orden: 28, subtema: "1.2.1.3 Especificación de diseño", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Elegir 'Usaremos una base de datos MySQL en AWS RDS' es una decisión de...",
        opciones: { A: "Requerimiento de Usuario.", B: "Requerimiento del Sistema.", C: "Diseño (Arquitectura).", D: "Requerimiento Funcional." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Esto define el 'cómo' se implementará la persistencia. (B) El requerimiento sería 'El sistema debe almacenar los datos de forma persistente'.",
        unidad: 1, orden: 29, subtema: "1.2.1.3 Especificación de diseño", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Por qué es importante NO incluir el Diseño (el 'cómo') en el documento de Requerimientos (el 'qué')?",
        opciones: { A: "No es importante, se deben mezclar.", B: "Porque 'ata' (restringe) a los desarrolladores a una solución, que podría no ser la mejor.", C: "Porque a los usuarios no les gusta el diseño.", D: "Porque el diseño es más barato." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Los requerimientos deben ser 'libres de implementación'. Si el cliente exige 'un botón rojo' (diseño), impide que el diseñador proponga 'un slider verde' (mejor solución).",
        unidad: 1, orden: 30, subtema: "1.2.1.3 Especificación de diseño", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.2 Requerimientos de acuerdo con su característica.
    {
        pregunta: "La clasificación 'Funcional' vs 'No Funcional' se basa en...",
        opciones: { A: "El costo.", B: "La audiencia.", C: "La característica (comportamiento vs. cualidad).", D: "La prioridad." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Se clasifican por lo que describen: (Funcional) un comportamiento o (No Funcional) una cualidad/restricción. (B) es la clasificación Usuario/Sistema.",
        unidad: 1, orden: 31, subtema: "1.2.2 Característica", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Usabilidad', 'Rendimiento' y 'Seguridad' son categorías de...",
        opciones: { A: "Requerimientos Funcionales.", B: "Requerimientos No Funcionales (RNF).", C: "Requerimientos de Diseño.", D: "Requerimientos Opcionales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Todos son RNFs porque describen 'cualidades' (qué tan usable, rápido o seguro), no 'acciones'. (A), (C) y (D) son incorrectos.",
        unidad: 1, orden: 32, subtema: "1.2.2 Característica", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "'Calcular el IVA', 'Registrar Usuario' y 'Generar PDF' son ejemplos de...",
        opciones: { A: "Requerimientos Funcionales (RF).", B: "Requerimientos No Funcionales (RNF).", C: "Requerimientos de Diseño.", D: "Requerimientos de Usuario." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Todos son verbos/acciones, describen *funciones* que el sistema debe ejecutar. (B), (C) y (D) son incorrectos.",
        unidad: 1, orden: 33, subtema: "1.2.2 Característica", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Un Requerimiento No Funcional (RNF) es menos importante que uno Funcional (RF)?",
        opciones: { A: "Sí, los RNF son 'deseables' pero opcionales.", B: "Sí, porque los RNF no afectan el código.", C: "No, un RNF (ej. 'El sistema debe ser seguro') puede ser más crítico que un RF (ej. 'cambiar color').", D: "No, porque son lo mismo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Los RNF son obligatorios. Un sistema que 'funciona' (RF) pero es inseguro o lento (RNF) es un fracaso. (A) es un mito peligroso. (B) es falso, afectan mucho al código.",
        unidad: 1, orden: 34, subtema: "1.2.2 Característica", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cómo se relacionan los RF y los RNF?",
        opciones: { A: "Son independientes, no se mezclan.", B: "Un RNF (ej. Rendimiento) impone una restricción sobre un RF (ej. Buscar).", C: "Un RF es un detalle técnico de un RNF.", D: "Son lo mismo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). RF: 'El sistema debe buscar clientes'. RNF: 'La búsqueda (RF) debe tardar < 2 segundos (RNF)'. El RNF califica al RF. (A), (C) y (D) son falsos.",
        unidad: 1, orden: 35, subtema: "1.2.2 Característica", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.2.1 Funcionales.
    {
        pregunta: "¿Qué describe un Requerimiento Funcional (RF)?",
        opciones: { A: "Una *función* o servicio que el sistema debe proveer (lo que 'hace').", B: "Una *restricción* o cualidad del sistema (qué tan 'bien' lo hace).", C: "El hardware.", D: "El costo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Se refieren a verbos/acciones: 'calcular', 'registrar', 'generar', 'imprimir'. (B) es un No Funcional. (C) y (D) son restricciones del proyecto.",
        unidad: 1, orden: 36, subtema: "1.2.2.1 Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe permitir al usuario iniciar sesión con su correo y contraseña.' ¿Qué tipo es?",
        opciones: { A: "Funcional.", B: "No Funcional (Seguridad).", C: "No Funcional (Usabilidad).", D: "Requerimiento de Diseño." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Describe una *acción* o *función* (iniciar sesión). (B) (el RNF) sería 'La contraseña debe estar encriptada'. (C) es irrelevante. (D) es el 'cómo'.",
        unidad: 1, orden: 37, subtema: "1.2.2.1 Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Los Requerimientos Funcionales se derivan principalmente de:",
        opciones: { A: "Las metas de negocio y las tareas del usuario.", B: "Limitaciones técnicas del hardware.", C: "Leyes de rendimiento y velocidad.", D: "Preferencias estéticas del programador." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'por qué' (meta de negocio) y el 'quién/qué' (tarea del usuario) definen las funciones necesarias. (B) y (C) definen RNFs. (D) es irrelevante.",
        unidad: 1, orden: 38, subtema: "1.2.2.1 Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cómo se 'verifican' (prueban) los Requerimientos Funcionales?",
        opciones: { A: "Mediante pruebas de estrés y rendimiento.", B: "Mediante 'pruebas funcionales' (ej. Casos de Prueba) que validan entradas y salidas.", C: "Mediante inspección visual de la interfaz.", D: "No se pueden probar, solo se validan." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se prueba la 'función': si meto '2+2' (entrada), ¿sale '4' (salida)? (A) es para RNFs de Rendimiento. (C) es para Usabilidad.",
        unidad: 1, orden: 39, subtema: "1.2.2.1 Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Un Requerimiento Funcional define una interacción entre...",
        opciones: { A: "El programador y el gerente.", B: "La CPU y la RAM.", C: "El sistema y su entorno (un usuario o un sistema externo).", D: "La base de datos y el disco duro." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Define el comportamiento observable del sistema ante un estímulo (entrada) y la respuesta (salida). (A), (B) y (D) son internos o irrelevantes.",
        unidad: 1, orden: 40, subtema: "1.2.2.1 Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.2.2 No Funcionales.
    {
        pregunta: "¿Qué es un 'Requerimiento No Funcional' (RNF)?",
        opciones: { A: "Un requerimiento que no funciona.", B: "Un requerimiento que es opcional.", C: "Una *cualidad* o *restricción* del sistema (ej. rendimiento, seguridad, usabilidad).", D: "Una función que el sistema no debe hacer." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Definen qué tan 'bien' debe operar el sistema (ej. 'rápido', 'seguro', 'fácil de usar'). (A) es un error. (B) es falso (son obligatorios).",
        unidad: 1, orden: 41, subtema: "1.2.2.2 No Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe responder a cualquier consulta en menos de 2 segundos.' ¿Qué tipo es?",
        opciones: { A: "Funcional.", B: "No Funcional (Rendimiento).", C: "No Funcional (Usabilidad).", D: "No es un requerimiento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un RNF que define una *cualidad* medible (rendimiento/velocidad). (A) sería la consulta en sí. (C) es sobre facilidad de uso.",
        unidad: 1, orden: 42, subtema: "1.2.2.2 No Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe correr en Windows, Linux y macOS.' ¿Qué tipo es?",
        opciones: { A: "Funcional.", B: "No Funcional (Portabilidad).", C: "No Funcional (Rendimiento).", D: "Requerimiento de Usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un RNF de 'Portabilidad', una restricción sobre el entorno de operación. (A) es falso, no es una acción. (C) es falso.",
        unidad: 1, orden: 43, subtema: "1.2.2.2 No Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe encriptar todas las contraseñas usando SHA-256.' ¿Qué tipo es?",
        opciones: { A: "Funcional.", B: "No Funcional (Seguridad).", C: "No Funcional (Rendimiento).", D: "Requerimiento de Diseño." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un RNF que define una *cualidad* (seguridad). (A) sería 'El sistema permite login'. (D) es incorrecto, aunque está cerca, sigue siendo un 'qué' (debe encriptar), no el 'cómo' (la clase que lo hace).",
        unidad: 1, orden: 44, subtema: "1.2.2.2 No Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Por qué los RNFs son difíciles de especificar?",
        opciones: { A: "Porque los usuarios no los consideran importantes.", B: "Porque a menudo son 'subjetivos' (ej. 'rápido') y deben hacerse 'medibles' (ej. '< 2 seg').", C: "Porque no se pueden probar.", D: "Porque cambian más que los RFs." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El mayor reto es tomar una cualidad subjetiva (ej. 'fácil de usar') y definirla de forma objetiva y verificable (ej. 'un nuevo usuario debe poder completar la Tarea X en < 3 minutos').",
        unidad: 1, orden: 45, subtema: "1.2.2.2 No Funcionales", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.2.3 Otros tipos.
    {
        pregunta: "Un 'Requerimiento de Negocio' (Business Requirement) describe:",
        opciones: { A: "El 'POR QUÉ' de alto nivel que justifica el proyecto (la meta de la organización).", B: "El 'QUÉ' debe hacer el sistema (RF).", C: "El 'CÓMO' se implementará (Diseño).", D: "La 'CALIDAD' del sistema (RNF)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el nivel más alto. (Ej. 'Reducir el costo de atención al cliente en un 20%'). (B), (C) y (D) se derivan de este 'por qué'.",
        unidad: 1, orden: 46, subtema: "1.2.3 Otros tipos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Un 'Requerimiento de Dominio' (Domain Requirement) es:",
        opciones: { A: "Un requerimiento Funcional.", B: "Un requerimiento No Funcional.", C: "Un requerimiento que proviene del 'contexto' o área de negocio (ej. una fórmula física, una ley).", D: "Un requerimiento de la interfaz de usuario." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Son requerimientos que no son opcionales y vienen dados por el 'dominio' (ej. en un software bancario, 'El cálculo del interés compuesto debe usar la fórmula X').",
        unidad: 1, orden: 47, subtema: "1.2.3 Otros tipos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe usar el lenguaje de programación Java.' ¿Qué tipo de requerimiento es?",
        opciones: { A: "Funcional.", B: "No Funcional (Restricción de Implementación).", C: "Requerimiento de Usuario.", D: "Requerimiento de Negocio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un RNF de 'Implementación' o 'Restricción'. Limita las opciones de diseño del 'cómo'. (A) es falso. (C) y (D) son de más alto nivel.",
        unidad: 1, orden: 48, subtema: "1.2.3 Otros tipos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Un 'Requerimiento de Interfaz' (Interface Requirement) define:",
        opciones: { A: "Qué tan 'bonita' debe ser la interfaz.", B: "Cómo el sistema interactuará con *otros* sistemas (APIs) o hardware.", C: "Solo los botones y menús.", D: "La velocidad de la red." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un tipo de requerimiento (a menudo funcional) que define la interacción con el *exterior* (ej. 'El sistema debe conectarse a la API de PayPal'). (A) es RNF de Usabilidad.",
        unidad: 1, orden: 49, subtema: "1.2.3 Otros tipos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'Incrementar la retención de clientes en un 15%.' ¿Qué tipo es?",
        opciones: { A: "Requerimiento Funcional.", B: "Requerimiento No Funcional.", C: "Requerimiento de Negocio.", D: "Requerimiento de Diseño." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es la meta de la organización (el 'por qué'). Los RF (ej. 'crear un programa de lealtad') se crearán para *cumplir* este requerimiento de negocio.",
        unidad: 1, orden: 50, subtema: "1.2.3 Otros tipos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.3 Patrones para clasificar los requerimientos.
    {
        pregunta: "¿Por qué es útil 'clasificar' o usar 'patrones' para los requerimientos?",
        opciones: { A: "No es útil, solo añade burocracia.", B: "Ayuda a asegurar la 'completitud' (que no falten RNFs) y facilita la organización.", C: "Para que el documento se vea más largo.", D: "Solo es útil para requerimientos funcionales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Un patrón (como FURPS+) evita que el equipo olvide categorías enteras (ej. Seguridad, Rendimiento). (A), (C) y (D) son falsos.",
        unidad: 1, orden: 51, subtema: "1.3 Patrones para clasificar", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué significa el acrónimo 'FURPS+' (un patrón de clasificación)?",
        opciones: { A: "Functionality, Usability, Reliability, Performance, Supportability.", B: "Fast, Usable, Robust, Practical, Secure.", C: "Function, User, Requirement, Pattern, System.", D: "Feature, User, Role, Process, State." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un modelo de HP para clasificar RNFs (Usabilidad, Fiabilidad, Rendimiento, Soportabilidad) junto a los Funcionales. (B), (C) y (D) son acrónimos incorrectos.",
        unidad: 1, orden: 52, subtema: "1.3 Patrones para clasificar", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "En el patrón FURPS+, ¿a qué se refiere 'Reliability' (Fiabilidad)?",
        opciones: { A: "A qué tan rápido es el sistema.", B: "A la facilidad de uso del sistema.", C: "A la disponibilidad, tiempo medio entre fallos (MTBF) y manejo de errores.", D: "A la seguridad contra ataques." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Se enfoca en qué tan 'robusto' es el sistema. (A) es 'Performance'. (B) es 'Usability'. (D) es un subconjunto de 'Security' (parte de la S+).",
        unidad: 1, orden: 53, subtema: "1.3 Patrones para clasificar", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "En el patrón FURPS+, ¿a qué se refiere 'Usability' (Usabilidad)?",
        opciones: { A: "A la velocidad de respuesta.", B: "A la facilidad de uso, estética, consistencia y facilidad de aprendizaje.", C: "A la facilidad de reparación (mantenimiento).", D: "A las funciones principales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se centra en la experiencia del usuario (UX). (A) es 'Performance'. (C) es 'Supportability'. (D) es 'Functionality'.",
        unidad: 1, orden: 54, subtema: "1.3 Patrones para clasificar", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'S+' en FURPS+ (que significa 'Supportability' o Soportabilidad) incluye restricciones como:",
        opciones: { A: "Velocidad y eficiencia.", B: "Facilidad de uso.", C: "Portabilidad, Mantenibilidad, Internacionalización (adaptación a lenguajes).", D: "Las funciones (Features)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Se refiere a las necesidades 'internas' del equipo (qué tan fácil es de modificar, adaptar o probar). (A) es Performance. (B) es Usabilidad. (D) es Functionality.",
        unidad: 1, orden: 55, subtema: "1.3 Patrones para clasificar", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.4 Atributos de los requerimientos.
    {
        pregunta: "¿Qué significa que un requerimiento debe ser 'No Ambiguo' (Unambiguous)?",
        opciones: { A: "Que solo puede ser interpretado de una sola manera por todos.", B: "Que es corto y fácil de leer.", C: "Que es técnicamente posible de implementar.", D: "Que se puede probar." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Evita palabras vagas como 'rápido', 'fácil', 'bueno'. (B) es 'Consciso'. (C) es 'Factible' (Feasible). (D) es 'Verificable' (Testable).",
        unidad: 1, orden: 56, subtema: "1.4 Atributos de los requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué significa que un requerimiento debe ser 'Verificable' (Testable)?",
        opciones: { A: "Que es fácil de entender.", B: "Que existe un método (prueba, inspección) para demostrar objetivamente que el sistema lo cumple.", C: "Que el usuario está de acuerdo con él.", D: "Que es un requerimiento funcional." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si no se puede probar, no se sabe si se cumplió. (A) es 'Claro'. (C) es 'Validado'. (D) es irrelevante.",
        unidad: 1, orden: 57, subtema: "1.4 Atributos de los requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe ser rápido.' ¿Por qué este es un MAL requerimiento?",
        opciones: { A: "Porque no es 'Verificable' ni 'No Ambiguo' (¿qué es 'rápido'?).", B: "Porque no es 'Completo'.", C: "Porque no es 'Factible' (imposible hacerlo rápido).", D: "Porque es un RNF." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Para ser bueno, debería decir: 'El sistema debe cargar la página X en menos de 3 segundos'. (B) es irrelevante. (C) es falso. (D) no lo hace malo.",
        unidad: 1, orden: 58, subtema: "1.4 Atributos de los requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué significa que un requerimiento debe ser 'Factible' (Feasible)?",
        opciones: { A: "Que el usuario lo entiende.", B: "Que se puede implementar dentro de las restricciones de tiempo, costo y tecnología.", C: "Que no contradice a otro requerimiento.", D: "Que es corto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un requerimiento de 'teletransportar' al usuario no es factible. (A) es 'Claro'. (C) es 'Consistente'. (D) es 'Consciso'.",
        unidad: 1, orden: 59, subtema: "1.4 Atributos de los requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "El atributo 'Completo' (Complete) en un *conjunto* de requerimientos (SRS) significa:",
        opciones: { A: "Que cada requerimiento es corto.", B: "Que el documento (SRS) incluye todo lo necesario para que los desarrolladores construyan el sistema.", C: "Que todos los requerimientos son funcionales.", D: "Que el documento tiene más de 100 páginas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Significa que no faltan requerimientos clave y que cada uno tiene toda la información necesaria (no hay 'TBD' - To Be Defined).",
        unidad: 1, orden: 60, subtema: "1.4 Atributos de los requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    // --- (Continuación de UNIDAD 1: Fundamentos) ---

    // 1.5 Ciclo de vida de la Ingeniería de requerimientos.
    {
        pregunta: "¿Cuál es el propósito principal del 'Ciclo de Vida de la IR'?",
        opciones: { A: "Es un sinónimo del ciclo de vida del software (SDLC).", B: "Proporcionar un proceso estructurado para gestionar los requerimientos, desde su inicio hasta su mantenimiento.", C: "Elegir el lenguaje de programación y la base de datos.", D: "Definir las tareas del equipo de marketing." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Define las fases (elicitación, análisis, etc.) para un manejo ordenado. (A) es incorrecto, la IR es *una parte* del SDLC. (C) es diseño. (D) es irrelevante.",
        unidad: 1, orden: 61, subtema: "1.5 Ciclo de vida (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿El ciclo de vida de la IR es siempre un proceso lineal (en cascada)?",
        opciones: { A: "Sí, siempre se debe terminar una fase (ej. análisis) antes de empezar la siguiente (ej. especificación).", B: "No, en la práctica es un proceso iterativo y concurrente (ej. en Agile).", C: "Sí, porque así lo exige el contrato.", D: "No, porque la IR no tiene ciclo de vida." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Aunque se enseñan linealmente, las fases (elicitación, análisis, validación) ocurren repetidamente. (A) es el modelo Cascada, que es muy rígido. (C) y (D) son falsos.",
        unidad: 1, orden: 62, subtema: "1.5 Ciclo de vida (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es el 'insumo' (input) principal del ciclo de vida de la IR?",
        opciones: { A: "El código fuente terminado.", B: "Una 'necesidad de negocio' o un 'problema' identificado.", C: "La Especificación de Diseño (SDS).", D: "El manual de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El ciclo completo se dispara por una necesidad del negocio o del usuario. (A) es el *resultado* del SDLC. (C) es un *resultado* del diseño. (D) es documentación final.",
        unidad: 1, orden: 63, subtema: "1.5 Ciclo de vida (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es el 'resultado' (output) principal del ciclo de vida de la IR?",
        opciones: { A: "El software funcionando.", B: "Un 'Caso de Negocio' (Business Case).", C: "La Especificación de Requerimientos de Software (SRS/ERS) validada.", D: "El equipo de desarrollo contratado." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El artefacto central que se entrega al equipo de diseño/desarrollo es el SRS. (A) es el resultado del SDLC. (B) es un insumo (de la fase de viabilidad). (D) es administrativo.",
        unidad: 1, orden: 64, subtema: "1.5 Ciclo de vida (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué fase del ciclo de vida de la IR se enfoca en la 'Gestión del Cambio'?",
        opciones: { A: "La 'Gestión de Requerimientos' (que es una actividad continua en *todas* las fases).", B: "Solo la Elicitación.", C: "Solo la Validación.", D: "El Reconocimiento del Problema." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). La 'Gestión' (manejo de cambios, trazabilidad) no es una sola fase, sino una actividad 'sombrilla' que ocurre durante todo el ciclo de vida. (B), (C) y (D) son fases específicas.",
        unidad: 1, orden: 65, subtema: "1.5 Ciclo de vida (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.5.1 Reconocimiento del problema.
    {
        pregunta: "¿Cuál es la primera fase del ciclo de vida de la IR?",
        opciones: { A: "Elicitación (Elicitation).", B: "Análisis (Analysis).", C: "Reconocimiento del Problema.", D: "Validación (Validation)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Antes de buscar soluciones (elicitar), se debe entender el problema de negocio que se quiere resolver. (A), (B) y (D) vienen después.",
        unidad: 1, orden: 66, subtema: "1.5.1 Reconocimiento del problema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "El objetivo del 'Reconocimiento del Problema' es:",
        opciones: { A: "Definir la solución técnica (el 'cómo').", B: "Definir el problema de negocio (el 'por qué').", C: "Escribir el documento SRS.", D: "Probar el software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Esta fase se centra en el 'espacio del problema' (Problem Space), no en el 'espacio de la solución' (Solution Space). (A) es Diseño. (C) es Especificación. (D) es Testing.",
        unidad: 1, orden: 67, subtema: "1.5.1 Reconocimiento del problema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué error común se evita con un buen 'Reconocimiento del Problema'?",
        opciones: { A: "Elegir mal el lenguaje de programación.", B: "Errores de sintaxis en el código.", C: "Construir una 'solución en busca de un problema' (un producto que nadie necesita).", D: "Tener un mal rendimiento en la base de datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Esta fase asegura que haya una justificación de negocio real antes de invertir recursos. (A), (B) y (D) son problemas técnicos de fases posteriores.",
        unidad: 1, orden: 68, subtema: "1.5.1 Reconocimiento del problema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Un artefacto común producido durante el 'Reconocimiento del Problema' es:",
        opciones: { A: "Un 'Caso de Negocio' (Business Case) preliminar.", B: "El documento SRS detallado.", C: "El código fuente.", D: "Los casos de prueba." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El 'Business Case' justifica el 'por qué' del proyecto en términos de costos y beneficios. (B) y (D) son de fases posteriores. (C) es implementación.",
        unidad: 1, orden: 69, subtema: "1.5.1 Reconocimiento del problema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Quién es el stakeholder clave en la fase de 'Reconocimiento del Problema'?",
        opciones: { A: "El programador junior.", B: "El arquitecto de software.", C: "El 'Patrocinador' (Sponsor) o 'Dueño del Problema' (Problem Owner).", D: "El equipo de QA (Testing)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es la persona (generalmente de negocio) que tiene la 'necesidad' y el presupuesto. (A), (B) y (D) son roles técnicos que entran después.",
        unidad: 1, orden: 70, subtema: "1.5.1 Reconocimiento del problema", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.5.2 Estudio de viabilidad.
    {
        pregunta: "¿Qué determina el 'Estudio de Viabilidad' (Feasibility Study)?",
        opciones: { A: "Si el sistema será fácil de usar.", B: "Si el proyecto es justificable (técnica, económica y operacionalmente).", C: "Cuántos programadores se necesitan.", D: "El color de la interfaz de usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Responde a la pregunta: ¿*Deberíamos* hacer este proyecto? (A) es Usabilidad. (C) es Planeación. (D) es Diseño.",
        unidad: 1, orden: 71, subtema: "1.5.2 Estudio de viabilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Viabilidad Técnica' (Technical Feasibility) evalúa:",
        opciones: { A: "Si el proyecto generará ganancias.", B: "Si la organización tiene la tecnología, hardware y 'know-how' (habilidad) para construir la solución.", C: "Si el proyecto es legal.", D: "Si los usuarios aceptarán el sistema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Responde: ¿*Podemos* construirlo? (A) es Viabilidad Económica. (C) es Legal. (D) es Operacional.",
        unidad: 1, orden: 72, subtema: "1.5.2 Estudio de viabilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Viabilidad Económica' (Economic Feasibility) evalúa:",
        opciones: { A: "Si el proyecto generará un Retorno de Inversión (ROI) positivo (Costos vs. Beneficios).", B: "Si tenemos la tecnología para hacerlo.", C: "Si los usuarios lo usarán.", D: "Si el proyecto se puede terminar a tiempo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el análisis de costo-beneficio. (B) es Viabilidad Técnica. (C) es Operacional. (D) es Viabilidad de Calendario (Schedule).",
        unidad: 1, orden: 73, subtema: "1.5.2 Estudio de viabilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Viabilidad Operacional' (Operational Feasibility) evalúa:",
        opciones: { A: "Si el proyecto es legal.", B: "Si el sistema propuesto se integrará con los procesos de negocio existentes y si los usuarios lo aceptarán.", C: "Si tenemos el dinero para hacerlo.", D: "Si tenemos los programadores para hacerlo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se centra en la 'aceptación' y 'adaptación' del usuario y la organización. (A) es Legal. (C) es Económica. (D) es Técnica.",
        unidad: 1, orden: 74, subtema: "1.5.2 Estudio de viabilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "El resultado principal de un Estudio de Viabilidad es:",
        opciones: { A: "El documento SRS.", B: "Un reporte con una recomendación de 'Go / No-Go' (Continuar o Cancelar el proyecto).", C: "El código fuente.", D: "Un prototipo funcional." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un punto de decisión crítico antes de asignar un gran presupuesto. (A) es posterior. (C) es implementación. (D) puede *usarse* en el estudio, pero (B) es el *resultado*.",
        unidad: 1, orden: 75, subtema: "1.5.2 Estudio de viabilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.5.3 Elicitación requerimientos.
    {
        pregunta: "¿Qué es la 'Elicitación' (Elicitation) de requerimientos?",
        opciones: { A: "Es el proceso de 'descubrir' y 'obtener' los requerimientos de los stakeholders.", B: "Es el proceso de escribir el documento final (SRS).", C: "Es el proceso de validar que los requerimientos son correctos.", D: "Es el proceso de programar los requerimientos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la fase de 'investigación'. (B) es Especificación. (C) es Validación. (D) es Implementación.",
        unidad: 1, orden: 76, subtema: "1.5.3 Elicitación requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál NO es una técnica de Elicitación?",
        opciones: { A: "Entrevistas.", B: "Prototipos.", C: "Talleres (Workshops) JAD.", D: "Pruebas Unitarias (Unit Testing)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Las Pruebas Unitarias son una técnica de *verificación* de código (testing), no de *obtención* de requerimientos. (A), (B) y (C) son técnicas clásicas de elicitación.",
        unidad: 1, orden: 77, subtema: "1.5.3 Elicitación requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "El principal desafío de la Elicitación es que:",
        opciones: { A: "Los programadores no saben programar.", B: "Los stakeholders a menudo 'no saben lo que quieren' o tienen 'conocimiento tácito'.", C: "El hardware es muy caro.", D: "No hay suficientes lenguajes de programación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'conocimiento tácito' (cosas que asumen obvias) y la ambigüedad son los mayores retos. (A), (C) y (D) son irrelevantes.",
        unidad: 1, orden: 78, subtema: "1.5.3 Elicitación requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es un 'prototipo' (prototyping) en el contexto de la elicitación?",
        opciones: { A: "Es el producto final terminado.", B: "Una versión preliminar (ej. pantallas de bajo costo) para que el usuario 'juegue' con él y ayude a descubrir requerimientos.", C: "Un documento SRS.", D: "Un diagrama de base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una técnica de elicitación poderosa porque es más fácil para un usuario *ver* algo que *imaginarlo*. (A) es falso. (C) y (D) son otros artefactos.",
        unidad: 1, orden: 79, subtema: "1.5.3 Elicitación requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La técnica de 'Observación' (Observation) o 'Shadowing' consiste en:",
        opciones: { A: "Observar a los programadores mientras codifican.", B: "Observar al usuario mientras realiza su trabajo actual (sin el sistema) para entender su proceso.", C: "Leer la documentación de la competencia.", D: "Hacer una encuesta por email." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es útil para descubrir 'conocimiento tácito' (pasos que el usuario olvida mencionar en una entrevista). (A), (C) y (D) son otras técnicas (o no son de elicitación).",
        unidad: 1, orden: 80, subtema: "1.5.3 Elicitación requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.5.4 Análisis de requerimientos.
    {
        pregunta: "¿Qué es el 'Análisis de Requerimientos'?",
        opciones: { A: "Es lo mismo que Elicitación (obtenerlos).", B: "Es el proceso de tomar los requerimientos 'crudos' (elicitados) y refinarlos, negociarlos y modelarlos.", C: "Es escribir el documento final (SRS).", D: "Es validar el producto terminado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la fase de 'entender', 'estructurar' y 'negociar' lo obtenido. (A) es la fase anterior. (C) es Especificación. (D) es Validación.",
        unidad: 1, orden: 81, subtema: "1.5.4 Análisis de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué actividad es central en el 'Análisis de Requerimientos'?",
        opciones: { A: "Escribir código.", B: "Realizar entrevistas (Elicitación).", C: "Crear 'modelos' (ej. diagramas de Casos de Uso, diagramas de estado, modelos de datos).", D: "Hacer pruebas de rendimiento." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El modelado (ej. UML) es la herramienta principal del analista para entender la complejidad y detectar ambigüedades. (A) es implementación. (B) es elicitación. (D) es testing.",
        unidad: 1, orden: 82, subtema: "1.5.4 Análisis de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Negociación de Requerimientos' (Negotiation) es parte del Análisis y se necesita cuando:",
        opciones: { A: "Los programadores no entienden el requerimiento.", B: "Hay 'conflictos' entre requerimientos o entre stakeholders (ej. Cliente quiere A, Usuario B).", C: "El sistema falla.", D: "El proyecto va bien." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El análisis debe resolver conflictos (ej. 'Lo quiero rápido' vs 'Lo quiero barato'). (A) es un problema de comprensión. (C) es un fallo.",
        unidad: 1, orden: 83, subtema: "1.5.4 Análisis de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Priorización de Requerimientos' (ej. MoSCoW) es una actividad clave del Análisis que ayuda a:",
        opciones: { A: "Decidir qué construir primero si el tiempo o el dinero son limitados.", B: "Escribir el código más rápido.", C: "Validar el SRS con el cliente.", D: "Descubrir nuevos requerimientos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El análisis no solo es modelar, sino decidir qué es 'vital' (Must have) y qué es 'deseable' (Should/Could have). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 84, subtema: "1.5.4 Análisis de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Elicitación vs. Análisis: ¿Cuál es la diferencia?",
        opciones: { A: "Elicitación es 'obtener' los requerimientos; Análisis es 'entenderlos' y 'estructurarlos'.", B: "Elicitación la hace el cliente; Análisis la hace el programador.", C: "No hay diferencia, son lo mismo.", D: "Análisis es escribir el SRS; Elicitación es validarlo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la diferencia entre 'recopilar datos' (Elicitación) y 'generar información' (Análisis). (B) es una simplificación. (C) es falso. (D) es incorrecto.",
        unidad: 1, orden: 85, subtema: "1.5.4 Análisis de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.5.5 Especificación de requerimientos.
    {
        pregunta: "¿Qué es la 'Especificación de Requerimientos'?",
        opciones: { A: "El proceso de descubrir los requerimientos.", B: "El proceso de crear el documento formal (ej. SRS) que describe los requerimientos acordados.", C: "El proceso de probar el software.", D: "El proceso de negociar el alcance." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el acto de 'documentar' de forma clara y no ambigua lo que se analizó. (A) es Elicitación. (C) es Testing. (D) es parte del Análisis.",
        unidad: 1, orden: 86, subtema: "1.5.5 Especificación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es el artefacto (documento) principal de la fase de Especificación?",
        opciones: { A: "El código fuente.", B: "El manual de usuario.", C: "El SRS (Software Requirements Specification) o ERS.", D: "El plan de marketing." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El SRS (o ERS) es el documento formal que sirve como 'contrato'. (A), (B) y (D) son otros artefactos.",
        unidad: 1, orden: 87, subtema: "1.5.5 Especificación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es un 'lenguaje formal' (como Z o VDM) en la especificación?",
        opciones: { A: "Un lenguaje de programación (como Java).", B: "Un lenguaje matemático preciso usado para especificar requerimientos sin ambigüedad.", C: "Un lenguaje de alto nivel (como el inglés).", D: "Un tipo de UML." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se usa en sistemas críticos (aviones, medicina) donde la ambigüedad del lenguaje natural (C) es inaceptable. (A) es implementación. (D) es modelado, no lenguaje formal.",
        unidad: 1, orden: 88, subtema: "1.5.5 Especificación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La audiencia principal del SRS (Especificación) es:",
        opciones: { A: "Solo el cliente, para validarlo.", B: "Solo los desarrolladores, para construirlo.", C: "Solo QA, para probarlo.", D: "Todos los anteriores (Cliente, Desarrolladores, QA, Gerentes)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). El SRS es el 'punto de encuentro' y la 'única fuente de verdad' para todos los stakeholders durante el desarrollo.",
        unidad: 1, orden: 89, subtema: "1.5.5 Especificación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Análisis vs. Especificación: ¿Cuál es la diferencia?",
        opciones: { A: "Análisis es 'entender' y 'modelar'; Especificación es 'documentar' formalmente.", B: "No hay diferencia.", C: "Análisis es escribir el código; Especificación es probarlo.", D: "Análisis lo hace el cliente; Especificación el programador." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El Análisis es el 'trabajo mental' (negociar, modelar, priorizar), la Especificación es el 'trabajo escrito' (crear el SRS). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 90, subtema: "1.5.5 Especificación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.5.6 Validación y certificación de requerimientos.
    {
        pregunta: "¿Qué es la 'Validación de Requerimientos'?",
        opciones: { A: "Asegurar que el *código* esté libre de errores (Verificación).", B: "Asegurar que los *requerimientos* (el SRS) sean correctos y representen la necesidad del cliente.", C: "Escribir el documento SRS.", D: "Probar el producto final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Responde a: ¿Estamos construyendo el producto *correcto*?. (A) es Verificación de código. (C) es Especificación. (D) es Testing (que *usa* los reqs. para validar).",
        unidad: 1, orden: 91, subtema: "1.5.6 Validación y certificación", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Verificación de Requerimientos' (diferente de Validación) se enfoca en:",
        opciones: { A: "Si al cliente le gustan los requerimientos.", B: "Si los requerimientos cumplen los 'atributos de calidad' (ej. son No-Ambiguos, Consistentes, Verificables).", C: "Si el producto funciona.", D: "Si el problema fue bien reconocido." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Verificación es '¿Escribimos los requerimientos *correctamente*?'. (A) y (D) son Validación ('¿Escribimos los requerimientos *correctos*?'). (C) es Testing.",
        unidad: 1, orden: 92, subtema: "1.5.6 Validación y certificación", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La diferencia clave 'Validación' vs 'Verificación' (en Requerimientos) es:",
        opciones: { A: "No hay diferencia.", B: "Validación: ¿Es el requerimiento *correcto*? (necesidad del usuario) / Verificación: ¿Está el requerimiento *bien escrito*? (calidad).", C: "Validación es para RFs, Verificación es para RNFs.", D: "Validación la hace el cliente, Verificación el programador." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es la distinción clave: 'construir lo correcto' vs 'construirlo correctamente' (aplicado al SRS). (A) y (C) son falsos. (D) es una simplificación, ambos roles participan en ambas.",
        unidad: 1, orden: 93, subtema: "1.5.6 Validación y certificación", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es la técnica de Validación de Requerimientos más común?",
        opciones: { A: "Compilar el código.", B: "Probar el sistema terminado.", C: "'Revisiones' (Reviews) o 'Walkthroughs' (Recorridos) del SRS con clientes y desarrolladores.", D: "Ejecutar pruebas unitarias." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es la forma más barata y efectiva de encontrar errores *antes* de escribir código. (A) y (D) son de código. (B) es muy tarde.",
        unidad: 1, orden: 94, subtema: "1.5.6 Validación y certificación", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es la 'certificación' de requerimientos?",
        opciones: { A: "La 'firma' o aprobación formal (Sign-off) del cliente sobre el documento SRS.", B: "Un diploma que se le da al Analista de Requerimientos.", C: "El proceso de probar el software.", D: "El acto de escribir el SRS." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el hito que 'congela' la línea base (baseline) de los requerimientos y formaliza el acuerdo. (B) es irrelevante. (C) es testing. (D) es especificación.",
        unidad: 1, orden: 95, subtema: "1.5.6 Validación y certificación", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.5.7 Documentación de requerimientos.
    {
        pregunta: "¿Cuál es el propósito de la 'Documentación de Requerimientos'?",
        opciones: { A: "Crear burocracia y hacer lento el proyecto.", B: "Comunicar (de forma persistente) el acuerdo entre clientes y desarrolladores.", C: "Probar el código.", D: "Escribir el manual de usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la 'única fuente de verdad' (Single Source of Truth) para el proyecto. (A) es una queja común, pero no el propósito. (C) es testing. (D) es un documento diferente.",
        unidad: 1, orden: 96, subtema: "1.5.7 Documentación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "El documento 'SRS' (Software Requirements Specification) es el artefacto principal de esta fase.",
        opciones: { A: "Verdadero, es el documento que detalla todos los requerimientos.", B: "Falso, el artefacto principal es el código fuente.", C: "Falso, el artefacto principal es el plan del proyecto.", D: "Falso, el artefacto principal es el prototipo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El SRS (o ERS) es la culminación de la IR. (B) es implementación. (C) es gestión. (D) es una técnica, no el documento final.",
        unidad: 1, orden: 97, subtema: "1.5.7 Documentación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es la 'Trazabilidad' (Traceability) en la documentación?",
        opciones: { A: "La habilidad de rastrear un requerimiento (ej. SRS) hasta su origen (ej. meta de negocio) y su implementación (ej. código/prueba).", B: "El número de versión del documento (ej. v1.1).", C: "La firma del cliente.", D: "El historial de cambios (log)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es vital para el análisis de impacto (¿Qué pasa si cambio esto?) y para la validación. (B) y (D) son parte de la gestión de cambios, pero (A) es la definición.",
        unidad: 1, orden: 98, subtema: "1.5.7 Documentación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "En metodologías Ágiles (Agile), ¿cómo se maneja la documentación de requerimientos?",
        opciones: { A: "No existe documentación, todo es verbal.", B: "Se crean SRSs de 1000 páginas antes de empezar.", C: "Se prefiere la documentación 'justo a tiempo' (JIT), como las Historias de Usuario en un 'Product Backlog'.", D: "Se documenta solo al final del proyecto." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Agile valora 'Software funcionando sobre documentación extensiva', pero usa artefactos ligeros (Backlog) como documentación. (A) es un mito. (B) es Cascada. (D) es inútil.",
        unidad: 1, orden: 99, subtema: "1.5.7 Documentación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué fase se solapa casi completamente con la 'Especificación de Requerimientos'?",
        opciones: { A: "Reconocimiento del Problema.", B: "Elicitación.", C: "Documentación de Requerimientos.", D: "Estudio de Viabilidad." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La 'Especificación' (1.5.5) es el *proceso* de escribir, y la 'Documentación' (1.5.7) es el *resultado* y su gestión. Son virtualmente inseparables.",
        unidad: 1, orden: 100, subtema: "1.5.7 Documentación de requerimientos", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.6 Problemas en el manejo de requerimientos.
    {
        pregunta: "¿Cuál es considerado el problema *más* costoso en el desarrollo de software?",
        opciones: { A: "Un error en un requerimiento, encontrado *después* de que el sistema ha sido entregado.", B: "Un error de sintaxis (código) encontrado por el programador.", C: "Un requerimiento que cambia durante la elicitación.", D: "Un servidor lento." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'regla del 1-10-100': cuesta 1 (dólar/hora) arreglar un error en requerimientos, 10 en desarrollo, 100 en producción. (B) es el más barato de arreglar. (C) es normal.",
        unidad: 1, orden: 101, subtema: "1.6 Problemas (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Gestión de Requerimientos' (Requirements Management) es la disciplina que se enfoca en...",
        opciones: { A: "Descubrir nuevos requerimientos (Elicitación).", B: "Manejar los *cambios* (volatilidad), el *alcance* y la *trazabilidad* a lo largo del proyecto.", C: "Escribir el documento SRS (Especificación).", D: "Probar los requerimientos (Validación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la actividad 'sombrilla' que controla los problemas de Alcance (1.6.1), Comprensión (1.6.2) y Volatilidad (1.6.3). (A), (C) y (D) son fases, no la gestión.",
        unidad: 1, orden: 102, subtema: "1.6 Problemas (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Un problema común es el 'Silencio de los Stakeholders', que es:",
        opciones: { A: "Un problema de Alcance.", B: "Un problema de Volatilidad.", C: "Un problema de Comprensión (o Elicitación).", D: "Un problema de Diseño." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Ocurre en la elicitación/comprensión, cuando el usuario no comunica sus necesidades (porque las asume obvias, por falta de tiempo, etc.), llevando a requerimientos incompletos.",
        unidad: 1, orden: 103, subtema: "1.6 Problemas (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Requerimiento Tácito' (Tacit Requirement)?",
        opciones: { A: "Un requerimiento bien documentado en el SRS.", B: "Un requerimiento que el stakeholder asume que es 'obvio' y no lo menciona.", C: "Un requerimiento que cambia todos los días.", D: "Un requerimiento fuera de alcance." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un problema grave de 'Comprensión' (1.6.2). (Ej. el usuario nunca pidió 'imprimir', pero asumió que era obvio). (A) es lo opuesto. (C) es Volatilidad. (D) es Alcance.",
        unidad: 1, orden: 104, subtema: "1.6 Problemas (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La principal herramienta para gestionar los problemas de requerimientos (alcance, volatilidad) es:",
        opciones: { A: "Ignorarlos y seguir programando.", B: "Un 'Proceso de Control de Cambios' (Change Control Process) formal.", C: "Contratar más programadores.", D: "Culpar al cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Este proceso evalúa el impacto de cada cambio (en costo, tiempo, alcance) antes de aprobarlo. (A) y (D) son malas prácticas. (C) no soluciona el problema.",
        unidad: 1, orden: 105, subtema: "1.6 Problemas (General)", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.6.1 Problemas de alcance.
    {
        pregunta: "¿Qué es 'Scope Creep' (Corrupción o Deslizamiento del Alcance)?",
        opciones: { A: "El proceso de reducir el alcance para entregar a tiempo.", B: "El proyecto fallando.", C: "La tendencia de los requerimientos a aumentar (añadir 'pequeñas' cosas) de forma descontrolada.", D: "Un error en el código." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el crecimiento descontrolado del alcance (ej. 'Ya que estás en eso, ¿podrías...?'). (A) es 'descoping'. (B) y (D) son incorrectos.",
        unidad: 1, orden: 106, subtema: "1.6.1 Problemas de alcance", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es 'Gold Plating' (Baño en oro)?",
        opciones: { A: "Cuando el cliente paga extra por el proyecto.", B: "Cuando el *desarrollador* añade características que el cliente *no* pidió (porque el desarrollador cree que son 'cool').", C: "Es sinónimo de 'Scope Creep'.", D: "Definir el alcance mínimo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un problema de alcance, pero iniciado por el equipo técnico, no por el cliente. (C) es similar, pero 'Scope Creep' es iniciado por el cliente.",
        unidad: 1, orden: 107, subtema: "1.6.1 Problemas de alcance", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es la causa principal del 'Scope Creep'?",
        opciones: { A: "Un 'Alcance' (Scope) inicial mal definido o ambiguo.", B: "Un 'Alcance' (Scope) demasiado estricto.", C: "Programadores lentos.", D: "Hardware obsoleto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Si la 'línea base' (baseline) de lo que está 'dentro' y 'fuera' del proyecto no está clara, es imposible controlar los cambios. (B), (C) y (D) son irrelevantes.",
        unidad: 1, orden: 108, subtema: "1.6.1 Problemas de alcance", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La mejor defensa contra los problemas de alcance (Scope Creep) es:",
        opciones: { A: "Ignorar al cliente.", B: "Tener una 'Línea Base' (Baseline) del alcance clara (ej. el SRS firmado) y un 'Proceso de Control de Cambios'.", C: "Usar metodologías Ágiles (Agile).", D: "Programar más rápido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Esto no *evita* el cambio, pero lo *gestiona* (lo hace visible y evalúa su impacto). (C) ayuda a gestionar la volatilidad, pero (B) es la herramienta de gestión formal.",
        unidad: 1, orden: 109, subtema: "1.6.1 Problemas de alcance", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "Un 'Proceso de Control de Cambios' (Change Control Board - CCB) sirve para:",
        opciones: { A: "Aprobar *todos* los cambios que pide el cliente sin analizarlos.", B: "Rechazar *todos* los cambios para proteger al equipo.", C: "Analizar el 'impacto' (costo, tiempo, riesgo) de un cambio antes de aprobarlo o rechazarlo.", D: "Escribir el SRS." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es el 'filtro' formal que protege el alcance del proyecto. (A) y (B) son incorrectos. (D) es una fase anterior.",
        unidad: 1, orden: 110, subtema: "1.6.1 Problemas de alcance", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.6.2 Problemas de comprensión.
    {
        pregunta: "¿Cuál es el 'Problema de Comprensión' más común?",
        opciones: { A: "La 'Ambigüedad' (un requerimiento que se puede interpretar de varias maneras).", B: "La 'Volatilidad' (cambios).", C: "El 'Alcance' (muchos requerimientos).", D: "El hardware (es muy lento)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Palabras como 'rápido', 'fácil', 'etc.' son la principal fuente de problemas de comprensión. (B) es Volatilidad. (C) es Alcance. (D) es un RNF.",
        unidad: 1, orden: 111, subtema: "1.6.2 Problemas de comprensión", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué es el 'Conocimiento Tácito' (Tacit Knowledge)?",
        opciones: { A: "Un requerimiento bien documentado en el SRS.", B: "Un requerimiento que el stakeholder asume que es 'obvio' y no lo menciona.", C: "Un requerimiento que cambia todos los días.", D: "Un requerimiento fuera de alcance." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un problema grave de 'Comprensión'. (Ej. el usuario nunca pidió 'imprimir', pero asumió que era obvio). (A) es lo opuesto. (C) es Volatilidad. (D) es Alcance.",
        unidad: 1, orden: 112, subtema: "1.6.2 Problemas de comprensión", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cómo se combaten los problemas de comprensión (ambigüedad)?",
        opciones: { A: "Usando metodologías Ágiles.", B: "Haciendo que los requerimientos sean 'Verificables' (medibles).", C: "Ignorando el problema.", D: "Programando más rápido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La ambigüedad (ej. 'rápido') se elimina con la verificación (ej. '< 2 segundos'). (A) ayuda, pero (B) es la solución directa al atributo del requerimiento.",
        unidad: 1, orden: 113, subtema: "1.6.2 Problemas de comprensión", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La frase '...y así sucesivamente.' o '...etc.' en un requerimiento es un indicador de:",
        opciones: { A: "Un requerimiento completo.", B: "Un problema de Alcance.", C: "Un problema de Comprensión (Incompletitud y Ambigüedad).", D: "Un problema de Volatilidad." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es una 'bandera roja' que indica que el analista no indagó lo suficiente y el requerimiento está incompleto o ambiguo. (A) es lo opuesto. (B) y (D) son otros problemas.",
        unidad: 1, orden: 114, subtema: "1.6.2 Problemas de comprensión", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué técnica ayuda a mejorar la 'Comprensión'?",
        opciones: { A: "El 'Modelado' (ej. UML, prototipos) y la 'Validación' (revisiones).", B: "Un Proceso de Control de Cambios.", C: "Un Estudio de Viabilidad.", D: "El 'Gold Plating'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Los modelos visuales (UML) y los prototipos son 'lenguajes' comunes que reducen la ambigüedad entre clientes y desarrolladores. (B) es para Alcance/Volatilidad. (C) es anterior. (D) es un problema.",
        unidad: 1, orden: 115, subtema: "1.6.2 Problemas de comprensión", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },

    // 1.6.3 Problemas de volatilidad.
    {
        pregunta: "¿Qué es la 'Volatilidad' de los requerimientos?",
        opciones: { A: "Que los requerimientos están mal escritos (Ambigüedad).", B: "Que los requerimientos cambian constantemente (alta tasa de cambio).", C: "Que el alcance del proyecto crece (Scope Creep).", D: "Que el sistema es inestable (se cae)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es natural que los requerimientos cambien, pero una alta volatilidad es un riesgo que debe gestionarse. (A) es Comprensión. (C) es Alcance. (D) es Fiabilidad (RNF).",
        unidad: 1, orden: 116, subtema: "1.6.3 Problemas de volatilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿La volatilidad de los requerimientos es siempre 'mala'?",
        opciones: { A: "Sí, cualquier cambio es malo y debe evitarse.", B: "No, el cambio es inevitable y a veces necesario para responder a nuevas necesidades del negocio.", C: "Sí, porque siempre es culpa del cliente.", D: "No, porque significa que el programador es creativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El objetivo no es 'evitar' el cambio, sino 'gestionar' su impacto. (A) es la mentalidad rígida de Cascada. (C) y (D) son falsos.",
        unidad: 1, orden: 117, subtema: "1.6.3 Problemas de volatilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cómo gestionan los modelos 'En Cascada' (Waterfall) la volatilidad?",
        opciones: { A: "La aceptan y se adaptan (Agile).", B: "Intentan 'congelar' (freeze) los requerimientos al inicio, lo cual es muy frágil.", C: "Ignoran la volatilidad.", D: "Usan un 'Prototipo Evolutivo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El modelo en cascada tiene problemas con la volatilidad porque un cambio tardío es extremadamente costoso. (A) es Agile. (D) es un modelo iterativo, no cascada.",
        unidad: 1, orden: 118, subtema: "1.6.3 Problemas de volatilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cómo gestionan los modelos 'Ágiles' (Agile) la volatilidad?",
        opciones: { A: "Prohíben los cambios después del Sprint 1.", B: "Aceptan (embrace) el cambio, permitiendo repriorizar el 'Product Backlog' en cada iteración (Sprint).", C: "Creando un SRS de 1000 páginas que predice todos los cambios.", D: "Ignorando al cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Agile está diseñado para entornos de alta volatilidad, asumiendo que el cliente 'descubrirá' lo que quiere. (A) es falso. (C) es Cascada. (D) es falso.",
        unidad: 1, orden: 119, subtema: "1.6.3 Problemas de volatilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "La 'Trazabilidad' (Traceability) ayuda a gestionar la volatilidad porque...",
        opciones: { A: "Evita que los requerimientos cambien.", B: "Permite hacer un 'Análisis de Impacto' (si cambiamos este requerimiento, ¿qué código y pruebas se ven afectados?).", C: "Es solo para la documentación final.", D: "Asegura que el código no tenga errores." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La trazabilidad (saber qué está conectado con qué) es la herramienta clave para *evaluar* el costo de un cambio (volatilidad). (A) es falso. (C) y (D) son incorrectos.",
        unidad: 1, orden: 120, subtema: "1.6.3 Problemas de volatilidad", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    // --- UNIDAD 2: Obtención de requerimientos ---

    // 2.1 Fuentes de obtención de requerimientos.
    {
        pregunta: "¿Qué es una 'fuente' de requerimientos?",
        opciones: { A: "El documento SRS finalizado.", B: "El origen (persona, documento o sistema) de donde se puede 'extraer' información.", C: "La entrevista.", D: "El prototipo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La 'fuente' es el 'dónde' se encuentra la información. (A) es un resultado. (C) y (D) son 'técnicas' (el 'cómo' la extraemos), no la fuente en sí.",
        unidad: 2, orden: 121, subtema: "2.1 Fuentes de obtención", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una 'fuente' y una 'técnica' de obtención?",
        opciones: { A: "No hay diferencia, son sinónimos.", B: "La fuente es el origen (ej. el 'Usuario'); la técnica es el método para extraerla (ej. la 'Entrevista').", C: "La fuente es el documento; la técnica es la persona.", D: "La fuente es la empresa; la técnica es el analista." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la distinción clave: 'Fuente' (dónde) vs. 'Técnica' (cómo). (A) es falso. (C) y (D) son incorrectos.",
        unidad: 2, orden: 122, subtema: "2.1 Fuentes de obtención", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál de los siguientes se considera una 'fuente' documental de requerimientos?",
        opciones: { A: "El gerente de finanzas.", B: "Una entrevista.", C: "Los 'Manuales de Usuario' o 'Formatos' del sistema actual.", D: "Una sesión JAD." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Los documentos existentes son una 'fuente' clave para entender los procesos actuales. (A) es una fuente humana. (B) y (D) son técnicas.",
        unidad: 2, orden: 123, subtema: "2.1 Fuentes de obtención", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál de los siguientes se considera una 'fuente' humana de requerimientos?",
        opciones: { A: "Los 'Stakeholders' (interesados).", B: "El 'Product Backlog'.", C: "Un cuestionario.", D: "El sistema de la competencia." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Los humanos (clientes, usuarios, expertos) son la fuente principal. (B) es un artefacto (documento). (C) es una técnica. (D) es un sistema (fuente no humana).",
        unidad: 2, orden: 124, subtema: "2.1 Fuentes de obtención", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Los 'Sistemas Heredados' (Legacy Systems) o sistemas actuales son una fuente de requerimientos porque...",
        opciones: { A: "Son perfectos y deben copiarse tal cual.", B: "Permiten entender las 'reglas de negocio' ya implementadas y los 'puntos de dolor' (problemas).", C: "No sirven de nada, deben ser ignorados.", D: "Solo contienen requerimientos no funcionales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Analizar el sistema actual (fuente) es vital. (A) es falso (suelen estar obsoletos). (C) es un error grave. (D) es falso (contienen la lógica funcional).",
        unidad: 2, orden: 125, subtema: "2.1 Fuentes de obtención", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.1.1 Expertos en el dominio organizacional.
    {
        pregunta: "¿Quién es un 'Experto en el Dominio' (Domain Expert)?",
        opciones: { A: "Un programador senior.", B: "Un usuario que 'sabe mucho' sobre el área de negocio (ej. el contador principal, el gerente de logística).", C: "El gerente del proyecto.", D: "Un cliente que no sabe usar computadoras." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la persona que entiende las 'reglas del negocio', independientemente de su rol técnico. (A) es un experto técnico, no de dominio. (C) es gestión. (D) es irrelevante.",
        unidad: 2, orden: 126, subtema: "2.1.1 Expertos en el dominio", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la contribución principal de un 'Experto en el Dominio'?",
        opciones: { A: "Definir la arquitectura de software.", B: "Explicar las 'reglas de negocio' complejas y el 'por qué' de los procesos.", C: "Escribir el código.", D: "Probar la interfaz de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son la fuente clave para los requerimientos funcionales complejos y de dominio. (A) y (C) son tareas técnicas. (D) es tarea de QA o usuarios.",
        unidad: 2, orden: 127, subtema: "2.1.1 Expertos en el dominio", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es un riesgo de entrevistar *solamente* a 'Expertos en el Dominio' (ej. gerentes)?",
        opciones: { A: "Saben demasiado sobre el sistema.", B: "Se puede 'ignorar' la perspectiva y necesidades de los 'usuarios finales' (operadores).", C: "Piden que el sistema sea muy lento.", D: "No entienden el negocio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El experto (gerente) puede tener una visión idealizada, mientras que el usuario final (operador) conoce los problemas del día a día. (A) es una ventaja. (C) es falso. (D) es lo opuesto.",
        unidad: 2, orden: 128, subtema: "2.1.1 Expertos en el dominio", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "El 'Experto en el Dominio' es una fuente clave para descubrir...",
        opciones: { A: "Requerimientos de 'Diseño' (ej. qué base de datos usar).", B: "Requerimientos de 'Dominio' (ej. fórmulas legales, cálculos financieros).", C: "Requerimientos de 'Implementación' (ej. qué lenguaje usar).", D: "Requerimientos de 'Pruebas' (ej. qué software de testing usar)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son la fuente de las reglas que son 'verdad' para el negocio, con o sin sistema. (A), (C) y (D) son decisiones técnicas que el experto de dominio no define.",
        unidad: 2, orden: 129, subtema: "2.1.1 Expertos en el dominio", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "La diferencia entre un 'Usuario Final' y un 'Experto de Dominio' es:",
        opciones: { A: "No hay diferencia.", B: "El 'Usuario' usa el sistema; el 'Experto' entiende las reglas del negocio (puede ser el mismo, pero no siempre).", C: "El 'Experto' es el que paga; el 'Usuario' es el que prueba.", D: "El 'Experto' es el programador." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. un cajero es 'Usuario', el gerente de contabilidad es 'Experto de Dominio'). A veces el experto (ej. un médico) es también el usuario.",
        unidad: 2, orden: 130, subtema: "2.1.1 Expertos en el dominio", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.1.2 Entorno operativo.
    {
        pregunta: "¿Qué es el 'Entorno Operativo' (Operating Environment) como fuente de requerimientos?",
        opciones: { A: "Las opiniones de los usuarios.", B: "El contexto físico, técnico y social donde el sistema funcionará.", C: "El sistema operativo (Windows, Linux).", D: "La oficina del cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Incluye el hardware, otros sistemas (APIs) y las condiciones físicas (ej. ¿se usará en un almacén con polvo?). (C) es solo una parte. (A) es otra fuente. (D) es muy literal.",
        unidad: 2, orden: 131, subtema: "2.1.2 Entorno operativo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "El 'Entorno Operativo' es una fuente principal de:",
        opciones: { A: "Requerimientos Funcionales (RF).", B: "Requerimientos No Funcionales (RNF).", C: "Historias de Usuario.", D: "Metas de negocio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El entorno impone RNFs: (Ej. si el entorno es 'internet público', impone RNF de 'Seguridad'). (Ej. si el entorno es 'móvil', impone RNF de 'Rendimiento/Batería').",
        unidad: 2, orden: 132, subtema: "2.1.2 Entorno operativo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe funcionar en un almacén a -10°C y ser usado con guantes.' ¿De qué fuente proviene este RNF?",
        opciones: { A: "Del Experto de Dominio.", B: "Del Entorno Operativo.", C: "De la Documentación del sistema anterior.", D: "Del programador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las condiciones físicas (temperatura, guantes) del entorno imponen restricciones de hardware y usabilidad. (A), (C) y (D) son incorrectos.",
        unidad: 2, orden: 133, subtema: "2.1.2 Entorno operativo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "EJEMPLO: 'El sistema debe integrarse con la API de PayPal para procesar pagos.' ¿De qué fuente proviene?",
        opciones: { A: "Del Entorno Operativo (Sistemas Externos).", B: "Del Experto de Dominio.", C: "De la imaginación del programador.", D: "Del Estudio de Viabilidad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'entorno técnico' (otros sistemas con los que debe 'convivir') es una fuente de requerimientos de interfaz. (B) y (D) pueden mencionarlo, pero (A) es la fuente directa.",
        unidad: 2, orden: 134, subtema: "2.1.2 Entorno operativo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Qué sucede si se ignora el 'Entorno Operativo' como fuente?",
        opciones: { A: "El sistema será más barato.", B: "El sistema puede ser funcionalmente correcto, pero inútil en la práctica (ej. 'funciona, pero no en la red de la empresa').", C: "El sistema se entregará más rápido.", D: "No sucede nada, es una fuente opcional." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Ignorar el contexto (ej. seguridad de red, hardware del usuario) es una causa común de fracaso. (A) y (C) son falsos. (D) es falso, es mandatorio.",
        unidad: 2, orden: 135, subtema: "2.1.2 Entorno operativo", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2 Técnicas de obtención de requerimientos.
    {
        pregunta: "¿Qué es una 'Técnica de Obtención' (Elicitation Technique)?",
        opciones: { A: "Es el 'método' o 'cómo' el analista extrae información de una 'fuente'.", B: "Es el 'dónde' se encuentra la información (la fuente).", C: "Es el documento SRS.", D: "Es el requerimiento mismo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el 'verbo' (Entrevistar, Observar, Prototipar). (B) es la 'fuente'. (C) y (D) son resultados.",
        unidad: 2, orden: 136, subtema: "2.2 Técnicas (General)", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Por qué es recomendable usar *múltiples* técnicas de obtención?",
        opciones: { A: "Para hacer el proceso más largo y caro.", B: "Para que el analista practique todas las técnicas.", C: "Porque ninguna técnica es perfecta; se complementan (ej. 'Entrevista' + 'Observación').", D: "No es recomendable, se debe usar solo una." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Lo que la gente *dice* (Entrevista) puede ser diferente a lo que *hace* (Observación). (A) es falso. (B) es irrelevante. (D) es una mala práctica.",
        unidad: 2, orden: 137, subtema: "2.2 Técnicas (General)", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "La 'Elicitación' (Obtención) es principalmente una actividad de:",
        opciones: { A: "Programación.", B: "Diseño de bases de datos.", C: "Comunicación y descubrimiento.", D: "Pruebas (Testing)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es una 'habilidad blanda' (soft skill) fundamental en la IR. (A), (B) y (D) son actividades técnicas posteriores.",
        unidad: 2, orden: 138, subtema: "2.2 Técnicas (General)", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "El objetivo de las técnicas de obtención es:",
        opciones: { A: "Descubrir, entender y documentar el 'qué' (el problema).", B: "Definir el 'cómo' (la solución técnica).", C: "Probar el 'cómo' (el código).", D: "Vender el producto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Todas las técnicas buscan aclarar el 'espacio del problema'. (B) es 'Diseño'. (C) es 'Pruebas'. (D) es 'Marketing'.",
        unidad: 2, orden: 139, subtema: "2.2 Técnicas (General)", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Las técnicas de obtención se pueden clasificar en:",
        opciones: { A: "Fáciles y Difíciles.", B: "Caras y Baratas.", C: "Rápidas y Lentas.", D: "Colaborativas (JAD), Individuales (Entrevista) y de Observación (Sombra)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Esta es una clasificación común basada en el enfoque de la técnica. (A), (B) y (C) son atributos, no clasificaciones formales.",
        unidad: 2, orden: 140, subtema: "2.2 Técnicas (General)", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.1 Entrevista.
    {
        pregunta: "¿Qué es una 'Entrevista' en la obtención de requerimientos?",
        opciones: { A: "Una técnica donde el analista 'observa' al usuario trabajar.", B: "Una técnica donde el analista 'pregunta' directamente a un stakeholder.", C: "Una técnica donde un grupo debate (Lluvia de ideas).", D: "Un prototipo de la interfaz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la técnica de 'pregunta-respuesta' uno a uno (o uno a pocos). (A) es Observación. (C) es Brainstorming/JAD. (D) es Prototipo.",
        unidad: 2, orden: 141, subtema: "2.2.1 Entrevista", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una entrevista 'Estructurada' y 'No Estructurada'?",
        opciones: { A: "Estructurada (con guion fijo); No Estructurada (conversación abierta).", B: "Estructurada (larga); No Estructurada (corta).", C: "Estructurada (por email); No Estructurada (en persona).", D: "No hay diferencia." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'Estructurada' es como una encuesta (preguntas fijas), la 'No Estructurada' (o Abierta) es exploratoria. (B) y (C) son falsos.",
        unidad: 2, orden: 142, subtema: "2.2.1 Entrevista", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de la técnica de Entrevista?",
        opciones: { A: "Es la más rápida y barata de todas.", B: "Permite profundizar en temas complejos y captar 'conocimiento tácito' del entrevistado.", C: "Elimina el 100% de la ambigüedad.", D: "Funciona bien si el analista no prepara preguntas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Permite explorar el 'por qué' detrás de las respuestas. (A) es falso (es lenta y costosa). (C) es falso. (D) es una mala práctica.",
        unidad: 2, orden: 143, subtema: "2.2.1 Entrevista", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la principal *desventaja* de la técnica de Entrevista?",
        opciones: { A: "La información obtenida está 'sesgada' por la opinión y perspectiva de una sola persona.", B: "Es imposible de documentar.", C: "No sirve para requerimientos funcionales.", D: "El usuario nunca acepta ser entrevistado." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El resultado depende mucho de *quién* es entrevistado. (B) y (C) son falsos. (D) es un problema de gestión, no de la técnica.",
        unidad: 2, orden: 144, subtema: "2.2.1 Entrevista", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Una 'pregunta cerrada' (ej. '¿El reporte se genera diario?') es útil para confirmar datos, mientras que una 'pregunta abierta' (ej. '¿Qué problemas tiene con el reporte actual?') es útil para...",
        opciones: { A: "Terminar la entrevista rápido.", B: "Confundir al usuario.", C: "Descubrir (elicitar) nuevos requerimientos.", D: "Probar el sistema." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Las preguntas abiertas ('Qué', 'Por qué', 'Cómo') son la herramienta principal de elicitación en una entrevista. (A), (B) y (D) son incorrectos.",
        unidad: 2, orden: 145, subtema: "2.2.1 Entrevista", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.2 Lluvia de ideas.
    {
        pregunta: "¿Qué es la 'Lluvia de Ideas' (Brainstorming)?",
        opciones: { A: "Una entrevista estructurada con el gerente.", B: "Una técnica grupal para generar *muchas* ideas rápidamente.", C: "El proceso de documentar el SRS.", D: "El análisis del entorno operativo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una técnica de creatividad y descubrimiento grupal. (A) es una entrevista. (C) es especificación. (D) es análisis de fuentes.",
        unidad: 2, orden: 146, subtema: "2.2.2 Lluvia de ideas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la 'regla de oro' de una Lluvia de Ideas?",
        opciones: { A: "Solo se permiten ideas realistas y baratas.", B: "Solo el gerente puede proponer ideas.", C: "No se permite 'criticar' ni 'juzgar' las ideas durante la sesión.", D: "Cada idea debe tener 3 páginas de justificación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La crítica se pospone para después. El objetivo es la *cantidad* y la *creatividad*, no la *calidad* inmediata. (A) mata la creatividad. (B) y (D) son incorrectos.",
        unidad: 2, orden: 147, subtema: "2.2.2 Lluvia de ideas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuándo es más útil una Lluvia de Ideas?",
        opciones: { A: "Para definir los detalles técnicos de una API.", B: "En las fases *tempranas*, para explorar el problema y generar ideas de 'alto nivel'.", C: "Al final del proyecto, para validar el SRS.", D: "Para escribir el código." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es excelente para 'abrir la mente' y explorar posibilidades antes de definirlas. (A) es demasiado detallado. (C) es muy tarde. (D) es implementación.",
        unidad: 2, orden: 148, subtema: "2.2.2 Lluvia de ideas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "La fase de 'Lluvia de Ideas' se enfoca en 'generar' (divergencia). ¿Qué fase le sigue?",
        opciones: { A: "Implementación (codificar las ideas).", B: "Una fase de 'Análisis y Agrupación' (convergencia) para filtrar y priorizar.", C: "Cancelar el proyecto.", D: "Otra lluvia de ideas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las ideas crudas (divergencia) deben ser analizadas, agrupadas y priorizadas (convergencia) para ser útiles. (A) es muy pronto. (C) y (D) son incorrectos.",
        unidad: 2, orden: 149, subtema: "2.2.2 Lluvia de ideas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es una *desventaja* o riesgo de la Lluvia de Ideas?",
        opciones: { A: "Genera demasiadas ideas.", B: "Se enfoca solo en una idea.", C: "Puede generar ideas poco realistas o 'ruido' que debe ser filtrado.", D: "Solo funciona con programadores." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El resultado puede ser caótico y requerir un gran esfuerzo de análisis posterior. (A) es el objetivo, no una desventaja. (B) es lo opuesto. (D) es falso.",
        unidad: 2, orden: 150, subtema: "2.2.2 Lluvia de ideas", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.3 Desarrollo de prototipos.
    {
        pregunta: "¿Qué es un 'Prototipo' en la obtención de requerimientos?",
        opciones: { A: "Es el producto final terminado.", B: "Una versión preliminar (ej. dibujos, pantallas) para validar ideas con el usuario.", C: "Un documento SRS.", D: "Un diagrama de base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una 'maqueta' que el usuario puede ver y tocar. (A) es falso. (C) y (D) son artefactos estáticos, no prototipos.",
        unidad: 2, orden: 151, subtema: "2.2.3 Desarrollo de prototipos", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Por qué el prototipado es una *técnica de elicitación*?",
        opciones: { A: "Porque es la versión final del sistema.", B: "Porque el 'acto de usarlo' provoca que el cliente *descubra* nuevos requerimientos ('Esto no es lo que quería').", C: "Porque es un documento contractual.", D: "Porque es rápido de programar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los prototipos vencen el 'No sé lo que quiero, pero lo sabré cuando lo vea'. (A) es falso. (C) es el SRS. (D) es una característica, no el porqué.",
        unidad: 2, orden: 152, subtema: "2.2.3 Desarrollo de prototipos", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Un 'Prototipo Desechable' (Throwaway) es aquel que...",
        opciones: { A: "Se construye con alta calidad para que sea la base del sistema final.", B: "Se construye 'rápido y sucio' (ej. en papel, PowerPoint) solo para validar la idea y luego se tira.", C: "Es un prototipo que falló.", D: "Es un prototipo del hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Su único fin es aprender; no se reutiliza el código. (A) es un 'Prototipo Evolutivo'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 153, subtema: "2.2.3 Desarrollo de prototipos", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Un 'Prototipo Evolutivo' (Evolutionary) es aquel que...",
        opciones: { A: "Se construye 'rápido y sucio' y se tira.", B: "Se construye con buena calidad desde el inicio, para que sirva como 'Versión 1.0' del sistema.", C: "Es un prototipo en papel.", D: "Es solo para probar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se va refinando iterativamente hasta convertirse en el producto final. (A) y (C) son 'Desechables'. (D) es incorrecto.",
        unidad: 2, orden: 154, subtema: "2.2.3 Desarrollo de prototipos", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es el principal *riesgo* del prototipado?",
        opciones: { A: "El cliente odia el prototipo y cancela el proyecto.", B: "El cliente ve el prototipo (aunque sea 'desechable') y cree que el proyecto 'ya casi está listo'.", C: "El prototipo es muy lento.", D: "El prototipo es muy caro." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un riesgo de 'gestión de expectativas'. El cliente no ve todo el 'trabajo de fondo' (backend) que falta. (A), (C) y (D) son otros riesgos, pero (B) es el más común.",
        unidad: 2, orden: 155, subtema: "2.2.3 Desarrollo de prototipos", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.4 Análisis jerárquico.
    {
        pregunta: "¿Qué es el 'Análisis Jerárquico de Tareas' (Hierarchical Task Analysis - HTA)?",
        opciones: { A: "Es un organigrama de la empresa.", B: "Una técnica para descomponer una 'meta' (tarea principal) en 'sub-tareas' y 'operaciones'.", C: "Es un sinónimo de 'Lluvia de Ideas'.", D: "Es un prototipo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Meta: 'Reservar Vuelo'. Sub-tareas: 1. Buscar Vuelo, 2. Seleccionar Asiento, 3. Pagar). (A), (C) y (D) son técnicas diferentes.",
        unidad: 2, orden: 156, subtema: "2.2.4 Análisis jerárquico", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Para qué es útil el Análisis Jerárquico?",
        opciones: { A: "Para entender la *estructura* de las tareas del usuario y asegurar que no falten pasos.", B: "Para definir el hardware.", C: "Para escribir el código de la interfaz.", D: "Para definir la arquitectura." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Ayuda a entender el 'flujo' del trabajo del usuario y es excelente para diseñar menús o flujos de navegación (UX). (B), (C) y (D) son fases de diseño/implementación.",
        unidad: 2, orden: 157, subtema: "2.2.4 Análisis jerárquico", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "El resultado principal del Análisis Jerárquico (HTA) es:",
        opciones: { A: "Un documento SRS.", B: "Un 'diagrama de árbol' (jerarquía) que muestra las tareas y sub-tareas.", C: "Un prototipo.", D: "Un conjunto de Casos de Uso." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El diagrama visual es el artefacto principal que muestra la descomposición. (A), (C) y (D) son artefactos de otras técnicas.",
        unidad: 2, orden: 158, subtema: "2.2.4 Análisis jerárquico", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "El Análisis Jerárquico es una técnica que proviene del campo de...",
        opciones: { A: "La Contabilidad.", B: "La Interacción Humano-Computadora (HCI) y la Ergonomía.", C: "La Ingeniería de Bases de Datos.", D: "El Marketing." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se usa mucho en HCI/UX para entender cómo los humanos estructuran mentalmente las tareas. (A), (C) y (D) son irrelevantes.",
        unidad: 2, orden: 159, subtema: "2.2.4 Análisis jerárquico", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Qué tipo de requerimientos ayuda a definir el Análisis Jerárquico?",
        opciones: { A: "Principalmente Funcionales (las tareas) y de Usabilidad (el flujo).", B: "Solo de Rendimiento.", C: "Solo de Seguridad.", D: "Solo los requerimientos de la base de datos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Al descomponer la 'tarea', define los 'requerimientos funcionales' (las sub-tareas) y ayuda a crear un flujo lógico (RNF de Usabilidad). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 160, subtema: "2.2.4 Análisis jerárquico", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.5 Casos de uso, escenarios e historias del usuario.
    {
        pregunta: "¿Qué es un 'Caso de Uso' (Use Case)?",
        opciones: { A: "Describe una *interacción* (secuencia de pasos) entre un 'actor' (usuario) y el sistema para lograr una 'meta'.", B: "Un prototipo de baja fidelidad.", C: "Un diagrama de la base de datos.", D: "Un requerimiento no funcional." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. Caso de Uso: 'Registrar Usuario'. Actor: 'Cliente'). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 161, subtema: "2.2.5 Casos de uso/Escenarios/Historias", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Qué es una 'Historia de Usuario' (User Story)?",
        opciones: { A: "Un documento SRS muy largo.", B: "Una descripción corta y simple de una funcionalidad, desde la perspectiva del usuario (Como [rol], quiero [meta], para [valor]).", C: "Es exactamente lo mismo que un Caso de Uso.", D: "Un diagrama de flujo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la técnica principal de requerimientos en metodologías Ágiles (Agile). (A) es lo opuesto. (C) es falso, son diferentes. (D) es un diagrama.",
        unidad: 2, orden: 162, subtema: "2.2.5 Casos de uso/Escenarios/Historias", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Escenario'?",
        opciones: { A: "Es lo mismo que un Caso de Uso.", B: "Es un 'camino' o 'instancia' específica a través de un Caso de Uso (ej. el 'camino feliz' o un 'camino de error').", C: "Es una Historia de Usuario.", D: "Un prototipo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un Caso de Uso (ej. 'Comprar Producto') tiene *múltiples* escenarios (Escenario 1: éxito; Escenario 2: tarjeta rechazada). (A) y (C) son falsos.",
        unidad: 2, orden: 163, subtema: "2.2.5 Casos de uso/Escenarios/Historias", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la principal diferencia entre 'Casos de Uso' e 'Historias de Usuario'?",
        opciones: { A: "No hay diferencia.", B: "Los Casos de Uso son 'pesados' (muy detallados, UML); las Historias de Usuario son 'ligeras' (tarjetas, ágiles).", C: "Los Casos de Uso son para RNFs; las Historias para RFs.", D: "Los Casos de Uso los escribe el programador; las Historias el cliente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Ambas definen funcionalidad, pero su 'peso' (nivel de detalle y formalidad) es muy diferente. (A) y (C) son falsos. (D) es una simplificación, ambos se escriben en colaboración.",
        unidad: 2, orden: 164, subtema: "2.2.5 Casos de uso/Escenarios/Historias", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Tanto Casos de Uso como Historias de Usuario son técnicas para definir:",
        opciones: { A: "Requerimientos No Funcionales (RNF).", B: "Requerimientos Funcionales (RF).", C: "La arquitectura del sistema.", D: "El cronograma del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Ambas técnicas se centran en las *funciones* que el usuario necesita. (A) los RNFs se suelen añadir como 'restricciones' a ellas. (C) y (D) son incorrectos.",
        unidad: 2, orden: 165, subtema: "2.2.5 Casos de uso/Escenarios/Historias", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.6 Sombra.
    {
        pregunta: "¿Qué es la técnica de 'Sombra' (Shadowing)?",
        opciones: { A: "Una entrevista con el gerente.", B: "Es un sinónimo de 'Observación', donde el analista 'sigue como una sombra' al usuario.", C: "Un tipo de prototipo oscuro.", D: "Un análisis de la competencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una técnica de 'Observación' pasiva para entender el trabajo del usuario en su contexto real. (A) es Entrevista. (C) y (D) son incorrectos.",
        unidad: 2, orden: 166, subtema: "2.2.6 Sombra", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de la 'Sombra' sobre una 'Entrevista'?",
        opciones: { A: "Es mucho más rápida.", B: "Permite descubrir 'conocimiento tácito' (cosas que el usuario hace pero olvida mencionar).", C: "El usuario se siente menos intimidado.", D: "No requiere preparación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La gente olvida pasos 'obvios' en las entrevistas. (A) es falso, es muy lenta. (C) es falso (puede ser más intimidante). (D) es falso.",
        unidad: 2, orden: 167, subtema: "2.2.6 Sombra", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "La técnica de 'Sombra' (Shadowing) es de tipo:",
        opciones: { A: "Observacional / Contextual.", B: "Colaborativa / Grupal.", C: "De Prototipado.", D: "Documental." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Pertenece a la familia de 'Indagación Contextual' (Contextual Inquiry) u Observación. (B) es JAD. (C) es Prototipo. (D) es Revisión Documental.",
        unidad: 2, orden: 168, subtema: "2.2.6 Sombra", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es una *desventaja* de la técnica de 'Sombra'?",
        opciones: { A: "No descubre conocimiento tácito.", B: "Es muy costosa en tiempo (del analista) y puede ser 'intrusiva' (Efecto Hawthorne).", C: "Solo sirve para RNFs.", D: "Solo sirve para la alta gerencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'Efecto Hawthorne' es cuando el usuario cambia su comportamiento porque sabe que está siendo observado. (A) es falso (es su ventaja). (C) y (D) son falsos.",
        unidad: 2, orden: 169, subtema: "2.2.6 Sombra", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "La 'Sombra' es más útil para entender:",
        opciones: { A: "Reglas de negocio abstractas.", B: "Procesos físicos o flujos de trabajo complejos en el mundo real.", C: "Requerimientos de seguridad.", D: "La arquitectura del sistema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es ideal para entender 'cómo' una enfermera usa el sistema actual, o 'cómo' un operador de almacén maneja los pedidos. (A) es mejor con entrevistas. (C) y (D) son técnicos.",
        unidad: 2, orden: 170, subtema: "2.2.6 Sombra", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.7 Grupos de trabajo.
    {
        pregunta: "¿Qué es un 'Grupo de Trabajo' (Focus Group)?",
        opciones: { A: "Una entrevista uno a uno.", B: "Una reunión grupal (de 5 a 10 personas) dirigida por un 'facilitador' para discutir un tema específico.", C: "Un prototipo.", D: "Una técnica de observación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una entrevista 'grupal' moderada. (A) es individual. (C) es prototipo. (D) es observación.",
        unidad: 2, orden: 171, subtema: "2.2.7 Grupos de trabajo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* de un 'Grupo de Trabajo' sobre entrevistas individuales?",
        opciones: { A: "Es más barato y rápido (se obtiene la opinión de 6 personas en 1 hora).", B: "La interacción del grupo puede generar ideas que no saldrían individualmente.", C: "Es más fácil de organizar.", D: "Las dos primeras (A y B) son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es la ventaja de 'eficiencia'. (B) es la ventaja de 'sinergia'. (C) es falso, suelen ser más difíciles de organizar.",
        unidad: 2, orden: 172, subtema: "2.2.7 Grupos de trabajo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es el rol del 'Facilitador' o 'Moderador' en un Grupo de Trabajo?",
        opciones: { A: "Dar su opinión y convencer al grupo.", B: "Guiar la discusión, mantenerla enfocada y asegurar que todos participen (evitar voces dominantes).", C: "Tomar notas detalladas (Scribe).", D: "Ser el experto de dominio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El facilitador es 'neutral' y gestiona la dinámica del grupo. (A) es incorrecto (pierde neutralidad). (C) es el 'Scribe' (escriba). (D) es un participante.",
        unidad: 2, orden: 173, subtema: "2.2.7 Grupos de trabajo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es el principal *riesgo* o desventaja de un Grupo de Trabajo?",
        opciones: { A: "Que la discusión se desvíe o sea dominada por una persona ('voz alta').", B: "Que nadie quiera hablar.", C: "El 'Pensamiento Grupal' (Groupthink), donde se evita el desacuerdo.", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). La 'dinámica de grupo' es su mayor ventaja y también su mayor riesgo, por eso el rol del facilitador (de la pregunta 173) es tan crítico.",
        unidad: 2, orden: 174, subtema: "2.2.7 Grupos de trabajo", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Un Grupo de Trabajo (Focus Group) es más útil para:",
        opciones: { A: "Obtener consenso y reacciones a ideas (Validación).", B: "Obtener detalles técnicos profundos de una sola persona.", C: "Observar al usuario en su entorno.", D: "Probar el rendimiento del sistema." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Son excelentes para validar prototipos o conceptos iniciales. (B) es para 'Entrevista' con experto. (C) es 'Sombra'. (D) es testing.",
        unidad: 2, orden: 175, subtema: "2.2.7 Grupos de trabajo", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.8 JAD (Joint Application Development).
    {
        pregunta: "¿Qué es 'JAD' (Joint Application Development)?",
        opciones: { A: "Un lenguaje de programación.", B: "Un 'Taller' (Workshop) altamente estructurado y facilitado que reúne a *todos* los stakeholders (clientes, usuarios, desarrolladores).", C: "Una entrevista individual.", D: "Un prototipo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una técnica colaborativa intensiva. (A) es falso. (C) es individual. (D) es otra técnica.",
        unidad: 2, orden: 176, subtema: "2.2.8 JAD", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de una sesión JAD?",
        opciones: { A: "Escribir el código en grupo.", B: "Reemplazar las entrevistas individuales.", C: "Acelerar la elicitación y el análisis, obteniendo consenso y requerimientos de alta calidad en una sola sesión (o pocas).", D: "Vender el producto al cliente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Su meta es la 'aceleración' y el 'consenso' al tener a todos en la misma sala. (A) es falso. (B) es una consecuencia, no el objetivo. (D) es marketing.",
        unidad: 2, orden: 177, subtema: "2.2.8 JAD", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Quién es el 'Facilitador' en JAD?",
        opciones: { A: "El cliente (que da su opinión).", B: "El programador (que da su opinión).", C: "Una persona *neutral* experta en la técnica JAD, que guía la sesión pero no opina sobre el contenido.", D: "El gerente que paga (que da órdenes)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La 'neutralidad' del facilitador es crucial para el éxito de JAD. (A), (B) y (D) son 'participantes', no el facilitador.",
        unidad: 2, orden: 178, subtema: "2.2.8 JAD", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Quién es el 'Scribe' (Escriba) en JAD?",
        opciones: { A: "El facilitador.", B: "El gerente.", C: "La persona dedicada a *documentar* todo lo que se decide en tiempo real.", D: "El que trae el café." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es un rol dedicado para que el facilitador (A) pueda concentrarse en la dinámica grupal. (B) y (D) son incorrectos.",
        unidad: 2, orden: 179, subtema: "2.2.8 JAD", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "La principal *desventaja* de JAD es:",
        opciones: { A: "Es muy lento y no obtiene consenso.", B: "Es muy costoso y difícil de organizar (requiere juntar a muchas personas importantes).", C: "Solo sirve para RNFs.", D: "No produce documentación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Sacar a 8 personas (incluyendo gerentes) de su trabajo por 2 días es un costo logístico y de oportunidad muy alto. (A) es lo opuesto. (C) es falso. (D) es falso (produce mucha).",
        unidad: 2, orden: 180, subtema: "2.2.8 JAD", tituloUnidad: "Obtención de requerimientos"
    },

    // 2.2.9 Otras técnicas (...)
    {
        pregunta: "¿Qué es la 'Revisión Documental' (Document Analysis)?",
        opciones: { A: "Entrevistar al autor del documento.", B: "Analizar 'fuentes documentales' (manuales, formatos, SRS antiguos) para extraer requerimientos.", C: "Escribir el nuevo SRS.", D: "Un tipo de JAD." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la técnica de aplicar sobre fuentes documentales. (A) es entrevista. (C) es especificación. (D) es falso.",
        unidad: 2, orden: 181, subtema: "2.2.9 Otras técnicas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Cuándo es más útil un 'Cuestionario' o 'Encuesta'?",
        opciones: { A: "Para obtener información profunda de 2 personas.", B: "Para obtener información superficial de *muchas* personas (cientos) que están geográficamente dispersas.", C: "Para observar al usuario.", D: "Para diseñar la arquitectura." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una técnica 'cuantitativa' (muchos datos, poca profundidad). (A) es para 'Entrevistas'. (C) es 'Observación'. (D) es diseño.",
        unidad: 2, orden: 182, subtema: "2.2.9 Otras técnicas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "La 'Observación' (Observation) es la categoría que incluye a la técnica de:",
        opciones: { A: "Entrevista.", B: "Sombra (Shadowing).", C: "Lluvia de Ideas.", D: "Prototipos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Sombra' (2.2.6) es un tipo específico de 'Observación' (2.2.9). (A), (C) y (D) son categorías diferentes.",
        unidad: 2, orden: 183, subtema: "2.2.9 Otras técnicas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "Un 'Taller' (Workshop) es un término genérico para técnicas colaborativas como:",
        opciones: { A: "JAD y Lluvia de Ideas.", B: "Entrevistas y Cuestionarios.", C: "Observación y Sombra.", D: "Revisión Documental." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). JAD (2.2.8), Lluvia de Ideas (2.2.2) y Grupos de Trabajo (2.2.7) son tipos de 'Talleres' (Workshops). (B), (C) y (D) no son colaborativos de esta forma.",
        unidad: 2, orden: 184, subtema: "2.2.9 Otras técnicas", tituloUnidad: "Obtención de requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Mapa Conceptual' (Concept Map) en la elicitación?",
        opciones: { A: "Un prototipo.", B: "Un diagrama que muestra las 'relaciones' entre conceptos o ideas (similar a un mapa mental).", C: "Un diagrama de Casos de Uso.", D: "Un cuestionario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una técnica visual (a menudo usada en Lluvia de Ideas o JAD) para organizar conceptos y descubrir relaciones. (A), (C) y (D) son técnicas distintas.",
        unidad: 2, orden: 185, subtema: "2.2.9 Otras técnicas", tituloUnidad: "Obtención de requerimientos"
    },
    // --- UNIDAD 3: Validación de los requerimientos ---

    // 3.1 Conceptos básicos de la validación de requerimientos.
    {
        pregunta: "¿Cuál es el objetivo principal de la 'Validación de Requerimientos'?",
        opciones: { A: "Asegurar que el *código* esté libre de errores (Verificación).", B: "Asegurar que los *requerimientos* (el SRS) sean correctos y representen la necesidad real del cliente.", C: "Escribir el documento SRS.", D: "Probar el producto final." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La validación responde: ¿Estamos construyendo el producto *correcto*?. (A) es Verificación. (C) es Especificación. (D) es Testing (que *usa* los reqs. para validar).",
        unidad: 3, orden: 186, subtema: "3.1 Conceptos básicos de la validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre 'Validación' y 'Verificación'?",
        opciones: { A: "No hay diferencia.", B: "Validación: ¿Es el producto *correcto*? (necesidad) / Verificación: ¿Se construyó el producto *correctamente*? (especificación).", C: "Validación es para RFs, Verificación es para RNFs.", D: "Validación la hace el cliente, Verificación el programador." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la distinción clásica. (A) es falso. (C) es falso. (D) es una simplificación; ambos roles pueden participar en ambas.",
        unidad: 3, orden: 187, subtema: "3.1 Conceptos básicos de la validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Por qué es crucial validar los requerimientos *antes* de empezar a programar?",
        opciones: { A: "Porque es más barato y fácil corregir un error en un documento (SRS) que en el código.", B: "Porque los programadores no pueden empezar sin la validación.", C: "Porque la validación define el lenguaje de programación.", D: "No es crucial, se pueden validar al final." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Un error de requerimientos encontrado en producción es 100 veces más caro de arreglar que uno encontrado en la fase de requerimientos. (B) es falso. (D) es la receta para el fracaso.",
        unidad: 3, orden: 188, subtema: "3.1 Conceptos básicos de la validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué se busca encontrar durante la validación de requerimientos?",
        opciones: { A: "Errores de sintaxis en el código.", B: "Requerimientos ambiguos, incompletos, inconsistentes o faltantes.", C: "La mejor arquitectura de software.", D: "El costo total del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La validación se enfoca en la *calidad* del SRS. (A) es Verificación de código. (C) es Diseño. (D) es Viabilidad.",
        unidad: 3, orden: 189, subtema: "3.1 Conceptos básicos de la validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Quiénes son los 'stakeholders' clave que deben participar en la validación?",
        opciones: { A: "Solo los programadores.", B: "Solo el gerente del proyecto.", C: "Representantes del cliente, usuarios finales y el equipo de desarrollo/QA.", D: "Solo el equipo de marketing." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Se necesita la perspectiva del cliente (¿Es lo que pedí?) y la técnica (¿Se puede construir y probar?). (A), (B) y (D) son insuficientes.",
        unidad: 3, orden: 190, subtema: "3.1 Conceptos básicos de la validación", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.2 Revisiones e inspecciones.
    {
        pregunta: "¿Qué es una 'Revisión de Requerimientos'?",
        opciones: { A: "Una técnica de 'testing' donde se ejecuta el código.", B: "Una técnica de 'validación' donde un grupo de personas lee y analiza el SRS para encontrar defectos.", C: "Una entrevista con el cliente.", D: "Un prototipo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una técnica de validación estática (no se ejecuta nada). (A) es testing. (C) es elicitación. (D) es otra técnica.",
        unidad: 3, orden: 191, subtema: "3.2 Revisiones e inspecciones", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una 'Revisión' (Review) y una 'Inspección' (Inspection)?",
        opciones: { A: "No hay diferencia.", B: "La Revisión es informal (ej. un 'walkthrough'); la Inspección es formal, estructurada y basada en roles.", C: "La Revisión la hace el cliente; la Inspección el programador.", D: "La Revisión es para RFs; la Inspección para RNFs." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las Inspecciones (ej. Fagan) son mucho más rigurosas y usan métricas. (A), (C) y (D) son falsos.",
        unidad: 3, orden: 192, subtema: "3.2 Revisiones e inspecciones", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Walkthrough' (Recorrido)?",
        opciones: { A: "Una inspección formal.", B: "Una reunión informal donde el *autor* del documento guía al grupo para explicarlo y obtener comentarios.", C: "Probar el sistema caminando.", D: "Un tipo de prototipo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una de las técnicas de revisión más comunes y menos formales. (A) es lo opuesto. (C) y (D) son incorrectos.",
        unidad: 3, orden: 193, subtema: "3.2 Revisiones e inspecciones", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "En una 'Inspección Formal', ¿cuál es el rol del 'Moderador'?",
        opciones: { A: "Es el autor del documento.", B: "Es el gerente que paga.", C: "Es una persona neutral que lidera la reunión, asegura que se siga el proceso y mantiene el enfoque.", D: "Es el 'Scribe' (el que toma notas)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El Moderador es clave para el éxito de la inspección. (A) es el Autor. (B) es el Patrocinador. (D) es el Scribe.",
        unidad: 3, orden: 194, subtema: "3.2 Revisiones e inspecciones", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "El objetivo de una revisión/inspección es:",
        opciones: { A: "Encontrar *defectos* (finding defects).", B: "Corregir *defectos* (fixing defects).", C: "Evaluar al autor del documento.", D: "Aprobar el presupuesto." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es una regla clave: la reunión es para 'encontrar' errores (ambigüedades, etc.), no para 'corregirlos' (eso lo hace el autor *después*). (C) es una mala práctica.",
        unidad: 3, orden: 195, subtema: "3.2 Revisiones e inspecciones", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.3 Desarrollo de prototipos para validar requerimientos.
    {
        pregunta: "¿Por qué el prototipado es una *técnica de validación*?",
        opciones: { A: "Porque es el producto final terminado.", B: "Porque el cliente puede 'ver y tocar' la idea, validando si es realmente lo que necesita.", C: "Porque es un documento contractual.", D: "Porque es rápido de programar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Vence el 'No sé lo que quiero, pero lo sabré cuando lo vea'. Es más efectivo que un documento de texto. (A) es falso. (C) es el SRS.",
        unidad: 3, orden: 196, subtema: "3.3 Desarrollo de prototipos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué tipo de requerimientos valida *mejor* un prototipo de interfaz de usuario?",
        opciones: { A: "Requerimientos de Seguridad.", B: "Requerimientos de Rendimiento.", C: "Requerimientos de Usabilidad y el flujo de los Requerimientos Funcionales.", D: "Requerimientos de Base de Datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Permite al usuario 'sentir' el flujo de trabajo y la facilidad de uso. (A), (B) y (D) son RNFs 'invisibles' que un prototipo de UI no valida.",
        unidad: 3, orden: 197, subtema: "3.3 Desarrollo de prototipos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "Un 'Prototipo Desechable' (Throwaway) es aquel que...",
        opciones: { A: "Se construye con alta calidad para que sea la base del sistema final.", B: "Se construye 'rápido y sucio' (ej. en papel, PowerPoint) solo para validar la idea y luego se tira.", C: "Es un prototipo que falló.", D: "Es un prototipo del hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Su único fin es *aprender* y validar. (A) es un 'Prototipo Evolutivo'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 198, subtema: "3.3 Desarrollo de prototipos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "Un 'Prototipo Evolutivo' (Evolutionary) es aquel que...",
        opciones: { A: "Se construye 'rápido y sucio' y se tira.", B: "Se construye con buena calidad desde el inicio, para que sirva como 'Versión 1.0' del sistema.", C: "Es un prototipo en papel.", D: "Es solo para probar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se va refinando iterativamente hasta convertirse en el producto final. (A) y (C) son 'Desechables'. (D) es incorrecto.",
        unidad: 3, orden: 199, subtema: "3.3 Desarrollo de prototipos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cuál es el principal *riesgo* de usar prototipos para validación?",
        opciones: { A: "El cliente odia el prototipo y cancela el proyecto.", B: "El cliente ve el prototipo (aunque sea 'desechable') y cree que el proyecto 'ya casi está listo'.", C: "El prototipo es muy lento.", D: "El prototipo es muy caro." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un riesgo de 'gestión de expectativas'. El cliente no ve todo el 'trabajo de fondo' (backend) que falta. (A), (C) y (D) son otros riesgos, pero (B) es el más común.",
        unidad: 3, orden: 200, subtema: "3.3 Desarrollo de prototipos", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.4 Diseño de prueba de aceptación.
    {
        pregunta: "¿Qué es una 'Prueba de Aceptación' (Acceptance Test)?",
        opciones: { A: "Una prueba unitaria (Unitaria).", B: "La prueba *final* realizada por el *cliente* (o usuario) para validar que el sistema cumple sus necesidades y 'aceptar' la entrega.", C: "Una prueba de rendimiento.", D: "Una inspección del SRS." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la validación final del producto. (A) la hacen los programadores. (C) es un RNF. (D) es validación de requerimientos, no del producto.",
        unidad: 3, orden: 201, subtema: "3.4 Diseño de prueba de aceptación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Quién debe 'diseñar' (escribir) los casos de Prueba de Aceptación?",
        opciones: { A: "Solo el equipo de desarrollo.", B: "Solo el equipo de QA (Testing).", C: "El cliente o 'Product Owner', en colaboración con el analista y QA.", D: "El gerente de proyecto." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El cliente/PO es quien 'acepta', por lo tanto, debe definir los *criterios* de aceptación. (A), (B) y (D) ayudan, pero (C) es el dueño.",
        unidad: 3, orden: 202, subtema: "3.4 Diseño de prueba de aceptación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Sobre qué artefacto se basan los Casos de Prueba de Aceptación?",
        opciones: { A: "Sobre el código fuente.", B: "Sobre los 'Requerimientos' (SRS, Casos de Uso, Historias de Usuario).", C: "Sobre el diagrama de arquitectura.", D: "Sobre el presupuesto del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las pruebas de aceptación validan el *requerimiento* (el 'qué'), no el *código* (el 'cómo'). (A) y (C) son para pruebas de caja blanca o sistema.",
        unidad: 3, orden: 203, subtema: "3.4 Diseño de prueba de aceptación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Criterio de Aceptación' (Acceptance Criteria)?",
        opciones: { A: "El nombre del programador.", B: "Las condiciones (escritas en una Historia de Usuario) que deben cumplirse para que la funcionalidad sea 'aceptada'.", C: "El costo de la prueba.", D: "Un tipo de prueba unitaria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Son la 'definición de hecho' (Definition of Done) para una característica. (Ej. 'Prueba 1: Login con datos correctos. Prueba 2: Mensaje de error con datos incorrectos').",
        unidad: 3, orden: 204, subtema: "3.4 Diseño de prueba de aceptación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "Las 'Pruebas de Aceptación de Usuario' (UAT) son la forma de validación *final* del producto.",
        opciones: { A: "Verdadero.", B: "Falso, las pruebas unitarias son las finales.", C: "Falso, las de integración son las finales.", D: "Falso, las revisiones de SRS son las finales." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Las UAT son el último paso *antes* de la puesta en producción. (B) y (C) son anteriores. (D) es validación de *documentos*, no del *producto*.",
        unidad: 3, orden: 205, subtema: "3.4 Diseño de prueba de aceptación", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.4.1 Conceptos básicos de prueba.
    {
        pregunta: "¿Cuál es el objetivo principal del 'Testing' (Pruebas)?",
        opciones: { A: "Demostrar que el software 'no tiene errores'.", B: "Encontrar 'defectos' (bugs) en el software.", C: "Escribir el código.", D: "Validar los requerimientos (SRS)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un principio clave: las pruebas solo pueden *demostrar la presencia* de defectos, no su *ausencia*. (A) es imposible. (C) es programar. (D) es Validación (revisiones).",
        unidad: 3, orden: 206, subtema: "3.4.1 Conceptos básicos de prueba", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Caso de Prueba' (Test Case)?",
        opciones: { A: "Un plan de proyecto.", B: "Un conjunto de 'pasos', 'datos de entrada' y 'resultados esperados' para probar una funcionalidad.", C: "Un bug o defecto.", D: "Un requerimiento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la unidad atómica de la prueba (ej. 'Probar login válido'). (A) es gestión. (C) es el *resultado* de una prueba fallida. (D) es el *origen* de la prueba.",
        unidad: 3, orden: 207, subtema: "3.4.1 Conceptos básicos de prueba", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Defecto' (Defect) o 'Bug'?",
        opciones: { A: "Un requerimiento que el cliente no quiere.", B: "Una diferencia entre el 'resultado esperado' (según el SRS) y el 'resultado actual' (del software).", C: "Una mala práctica de programación.", D: "Una opinión del usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la definición formal de un 'bug'. (A) es un problema de alcance. (C) puede *causar* un bug, pero no es el bug en sí. (D) es subjetivo.",
        unidad: 3, orden: 208, subtema: "3.4.1 Conceptos básicos de prueba", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "Un 'Plan de Pruebas' (Test Plan) define:",
        opciones: { A: "El 'qué', 'cuándo', 'cómo' y 'quién' probará el sistema (la estrategia).", B: "Solo los resultados esperados.", C: "Solo los bugs encontrados.", D: "El código fuente." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el documento estratégico que guía todo el esfuerzo de QA. (B) es parte del Caso de Prueba. (C) es el 'Defect Log'. (D) es implementación.",
        unidad: 3, orden: 209, subtema: "3.4.1 Conceptos básicos de prueba", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "El 'Ciclo de Vida de Pruebas' (STLC) es...",
        opciones: { A: "Un proceso para gestionar las fases de las pruebas (planeación, diseño, ejecución, cierre).", B: "Es lo mismo que el Ciclo de Vida del Software (SDLC).", C: "Es lo mismo que el Ciclo de Vida de Requerimientos.", D: "Un tipo de prueba de estrés." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Así como la IR y el SDLC, las pruebas tienen su propio proceso estructurado. (B) y (C) son ciclos diferentes. (D) es un tipo de prueba.",
        unidad: 3, orden: 210, subtema: "3.4.1 Conceptos básicos de prueba", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.4.2 Tipos de pruebas.
    {
        pregunta: "¿Qué son las 'Pruebas Unitarias' (Unit Testing)?",
        opciones: { A: "Probar el sistema completo.", B: "Probar la 'unidad' más pequeña de código (una función o método) de forma aislada.", C: "Pruebas hechas por el usuario (UAT).", D: "Probar la seguridad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Son la base de la pirámide de pruebas, hechas por el programador. (A) es Pruebas de Sistema. (C) es Aceptación. (D) es RNF.",
        unidad: 3, orden: 211, subtema: "3.4.2 Tipos de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué son las 'Pruebas de Integración' (Integration Testing)?",
        opciones: { A: "Probar una función aislada.", B: "Probar cómo interactúan *dos o más* módulos/componentes entre sí.", C: "Probar el sistema completo.", D: "Probar la interfaz de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Probar si el módulo 'Carrito' se comunica bien con el módulo 'Pagos'). (A) es Unitaria. (C) es Sistema. (D) es un tipo de prueba de sistema.",
        unidad: 3, orden: 212, subtema: "3.4.2 Tipos de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué son las 'Pruebas de Sistema' (System Testing)?",
        opciones: { A: "Probar la 'unidad' (función).", B: "Probar el sistema completo *integrado* contra los *requerimientos* (SRS).", C: "Probar la interacción entre dos módulos.", D: "Pruebas hechas por el cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la primera prueba del sistema 'como un todo' (generalmente por QA). (A) es Unitaria. (C) es Integración. (D) es Aceptación.",
        unidad: 3, orden: 213, subtema: "3.4.2 Tipos de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué son las 'Pruebas de Regresión' (Regression Testing)?",
        opciones: { A: "Pruebas para encontrar nuevos bugs en nuevas funciones.", B: "Pruebas para asegurar que una nueva función (o arreglo) *no rompió* las funciones antiguas.", C: "Pruebas hechas por el usuario.", D: "Pruebas de rendimiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son vitales para el mantenimiento. (A) son pruebas funcionales. (C) es Aceptación. (D) es un RNF.",
        unidad: 3, orden: 214, subtema: "3.4.2 Tipos de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "Las 'Pruebas No Funcionales' (de Rendimiento, Usabilidad, Seguridad) son parte de:",
        opciones: { A: "Las Pruebas Unitarias.", B: "Las Pruebas de Integración.", C: "Las Pruebas de Sistema.", D: "Las Pruebas de Aceptación (a veces)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Las Pruebas de Sistema (hechas por QA) verifican *tanto* los RF (pruebas funcionales) *como* los RNF (pruebas no funcionales). (D) el cliente también valida RNFs (ej. '¿es lo suficientemente rápido?').",
        unidad: 3, orden: 215, subtema: "3.4.2 Tipos de pruebas", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.4.3 Técnicas de pruebas.
    {
        pregunta: "¿Qué es la 'Prueba de Caja Blanca' (White-Box Testing)?",
        opciones: { A: "Probar basado en el código (estructura interna, lógica, caminos).", B: "Probar basado en el requerimiento (entradas/salidas) sin ver el código.", C: "Probar la interfaz gráfica (UI).", D: "Probar el hardware." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Se necesita ver 'dentro' de la caja (el código). (B) es Caja Negra. (C) y (D) son tipos de prueba, no técnicas.",
        unidad: 3, orden: 216, subtema: "3.4.3 Técnicas de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué es la 'Prueba de Caja Negra' (Black-Box Testing)?",
        opciones: { A: "Probar basado en el código (estructura interna, lógica, caminos).", B: "Probar basado en el requerimiento (entradas/salidas) sin ver el código.", C: "Probar que la pantalla se vea negra.", D: "Probar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). No importa 'cómo' lo hace, solo 'qué' hace (basado en el SRS). (A) es Caja Blanca. (C) y (D) son incorrectos.",
        unidad: 3, orden: 217, subtema: "3.4.3 Técnicas de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "La 'Partición de Equivalencia' (Equivalence Partitioning) es una técnica de:",
        opciones: { A: "Caja Blanca.", B: "Caja Negra.", C: "Pruebas de Integración.", D: "Pruebas de Rendimiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una técnica de Caja Negra que divide las entradas en 'grupos equivalentes' (ej. 'números válidos', 'números inválidos').",
        unidad: 3, orden: 218, subtema: "3.4.3 Técnicas de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "El 'Análisis de Valores Límite' (Boundary Value Analysis) es una técnica de:",
        opciones: { A: "Caja Blanca.", B: "Caja Negra.", C: "Pruebas de Sistema.", D: "Pruebas Unitarias." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una técnica de Caja Negra que prueba los 'bordes' (ej. si el rango es [1, 10], se prueba 0, 1, 2, 9, 10, 11). (A) es incorrecto. (C) y (D) son tipos, no técnicas.",
        unidad: 3, orden: 219, subtema: "3.4.3 Técnicas de pruebas", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "La 'Cobertura de Camino' (Path Coverage) o 'Cobertura de Decisión' (Branch Coverage) son técnicas de:",
        opciones: { A: "Caja Blanca.", B: "Caja Negra.", C: "Pruebas de Aceptación.", D: "Pruebas de Usabilidad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Miden qué porcentaje de los 'caminos lógicos' (if/else) del código han sido probados. (B), (C) y (D) son de Caja Negra.",
        unidad: 3, orden: 220, subtema: "3.4.3 Técnicas de pruebas", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.4.4 Herramientas para automatización de pruebas.
    {
        pregunta: "¿Qué es la 'Automatización de Pruebas'?",
        opciones: { A: "Probar manualmente el sistema.", B: "Usar 'software' (herramientas/scripts) para ejecutar los casos de prueba.", C: "Un tipo de prueba de caja negra.", D: "Un tipo de prueba de caja blanca." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el uso de herramientas para la ejecución. (A) es lo opuesto. (C) y (D) son técnicas que *pueden* ser automatizadas.",
        unidad: 3, orden: 221, subtema: "3.4.4 Herramientas para automatización", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cuál es la *mayor* ventaja de la automatización de pruebas?",
        opciones: { A: "Encuentra más bugs que un humano.", B: "Es ideal para 'Pruebas de Regresión' (repetitivas).", C: "Es más barata de implementar al inicio.", D: "Reemplaza al 100% a los testers humanos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Su fortaleza es ejecutar lo 'aburrido' y 'repetitivo' (regresión) rápido. (A) es falso. (C) es falso (es cara al inicio). (D) es falso (se necesita QA para pruebas exploratorias).",
        unidad: 3, orden: 222, subtema: "3.4.4 Herramientas para automatización", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "'Selenium' y 'Cypress' son herramientas populares para automatizar:",
        opciones: { A: "Pruebas Unitarias.", B: "Pruebas de API.", C: "Pruebas de Interfaz de Usuario (UI) Web.", D: "Pruebas de Base de Datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Son herramientas que 'controlan' un navegador web (Chrome, Firefox) para simular clics y tecleo. (A) usa JUnit/PyTest. (B) usa Postman.",
        unidad: 3, orden: 223, subtema: "3.4.4 Herramientas para automatización", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "'JUnit' (para Java) o 'PyTest' (para Python) son herramientas para automatizar:",
        opciones: { A: "Pruebas Unitarias.", B: "Pruebas de Interfaz de Usuario (UI) Web.", C: "Pruebas de Aceptación (UAT).", D: "Pruebas de Carga (Load Testing)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Son 'frameworks' de pruebas unitarias (xUnit). (B) usa Selenium. (C) es manual o con Selenium. (D) usa JMeter/Gatling.",
        unidad: 3, orden: 224, subtema: "3.4.4 Herramientas para automatización", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "'Postman' o 'Insomnia' son herramientas populares para automatizar:",
        opciones: { A: "Pruebas Unitarias.", B: "Pruebas de API (Backend).", C: "Pruebas de Interfaz de Usuario (UI) Web.", D: "Revisiones de SRS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se usan para probar los 'endpoints' (servicios web, APIs) directamente, sin pasar por la interfaz de usuario. (A) usa JUnit. (C) usa Selenium. (D) es manual.",
        unidad: 3, orden: 225, subtema: "3.4.4 Herramientas para automatización", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.5 Validación de atributos de calidad del producto.
    {
        pregunta: "¿Qué significa 'Validar atributos de calidad del producto'?",
        opciones: { A: "Es lo mismo que probar Requerimientos Funcionales.", B: "Es el proceso de probar los 'Requerimientos No Funcionales' (RNF).", C: "Es revisar el SRS.", D: "Es entrevistar al cliente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los 'atributos de calidad' son los RNFs (Rendimiento, Usabilidad, Seguridad, etc.). (A) es prueba funcional. (C) es revisión. (D) es elicitación.",
        unidad: 3, orden: 226, subtema: "3.5 Validación de atributos de calidad", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cómo se valida el RNF de 'Rendimiento' (Performance)?",
        opciones: { A: "Con 'Pruebas de Carga' (Load Testing) y 'Pruebas de Estrés' (Stress Testing).", B: "Con 'Pruebas Unitarias'.", C: "Con 'Revisiones de Código'.", D: "Con 'Pruebas de Usabilidad'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Se usan herramientas (JMeter, Gatling) para simular miles de usuarios. (B) y (C) no miden rendimiento. (D) mide facilidad de uso.",
        unidad: 3, orden: 227, subtema: "3.5 Validación de atributos de calidad", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cómo se valida el RNF de 'Usabilidad' (Usability)?",
        opciones: { A: "Con 'Pruebas de Carga'.", B: "Con 'Pruebas de Penetración' (Pentesting).", C: "Con 'Pruebas de Usabilidad' (observando a usuarios reales) o 'Evaluación Heurística'.", D: "Con 'Pruebas Unitarias'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Requiere observar a humanos interactuando con el sistema. (A) es Rendimiento. (B) es Seguridad. (D) es funcional.",
        unidad: 3, orden: 228, subtema: "3.5 Validación de atributos de calidad", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cómo se valida el RNF de 'Seguridad' (Security)?",
        opciones: { A: "Con 'Pruebas de Carga'.", B: "Con 'Pruebas de Penetración' (Pentesting) e 'Inspección de Código'.", C: "Con 'Pruebas de Usabilidad'.", D: "Preguntándole al programador si es seguro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'Pentesting' es el intento ético de 'hackear' el sistema para encontrar vulnerabilidades. (A) es Rendimiento. (C) es Usabilidad. (D) es insuficiente.",
        unidad: 3, orden: 229, subtema: "3.5 Validación de atributos de calidad", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Por qué es tan difícil validar los 'atributos de calidad' (RNF)?",
        opciones: { A: "Porque si el RNF original era 'ambiguo' (ej. 'rápido'), es imposible de probar.", B: "Porque no son importantes.", C: "Porque no hay herramientas para probarlos.", D: "Porque solo los programadores pueden hacerlo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La validación (prueba) depende de que el RNF sea 'verificable' (ej. '< 3 seg'). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 230, subtema: "3.5 Validación de atributos de calidad", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.5.1 Técnicas de validación de requerimientos.
    {
        pregunta: "¿Cuál es la técnica de validación de requerimientos *más común* y *barata*?",
        opciones: { A: "Prototipado Evolutivo.", B: "Pruebas de Aceptación.", C: "Revisiones, Walkthroughs e Inspecciones.", D: "Análisis Formal." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Encontrar un error leyendo el SRS (Revisión) es la forma más barata. (A), (B) y (D) son mucho más costosos.",
        unidad: 3, orden: 231, subtema: "3.5.1 Técnicas de validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué técnica de validación es mejor para descubrir problemas de 'Usabilidad'?",
        opciones: { A: "Prototipado.", B: "Inspecciones Formales.", C: "Pruebas de Aceptación.", D: "Análisis Formal." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El prototipo permite al usuario 'sentir' el flujo, lo cual valida la usabilidad muy temprano. (B) y (D) no son buenos para esto. (C) es muy tarde.",
        unidad: 3, orden: 232, subtema: "3.5.1 Técnicas de validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué técnica de validación utiliza 'Casos de Prueba' derivados del SRS?",
        opciones: { A: "Prototipado.", B: "Revisiones.", C: "Diseño de Pruebas de Aceptación.", D: "Observación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El *acto de diseñar* la prueba de aceptación es una forma de *validar* el requerimiento (si no puedes diseñar una prueba, el requerimiento es 'no verificable').",
        unidad: 3, orden: 233, subtema: "3.5.1 Técnicas de validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "La 'Verificación de Requerimientos' (checar consistencia, ambigüedad) es una técnica que se usa DENTRO de:",
        opciones: { A: "Las Revisiones e Inspecciones.", B: "El Prototipado.", C: "Las Pruebas de Aceptación.", D: "La Elicitación." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Durante una 'Revisión' (3.5.2), el equipo 'Verifica' la calidad del documento. (B) y (C) validan el producto. (D) es obtener.",
        unidad: 3, orden: 234, subtema: "3.5.1 Técnicas de validación", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "Combinar 'Prototipado' (para el cliente) y 'Revisiones' (para el equipo) es una buena estrategia de validación.",
        opciones: { A: "Verdadero, porque validan diferentes aspectos.", B: "Falso, solo se debe usar una técnica.", C: "Falso, porque son lo mismo.", D: "Verdadero, pero solo en proyectos Ágiles." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El prototipo valida el 'flujo' y la 'necesidad'; la revisión valida la 'completitud' y 'consistencia' técnica.",
        unidad: 3, orden: 235, subtema: "3.5.1 Técnicas de validación", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.5.2 Revisión de requerimientos.
    {
        pregunta: "El 'Walkthrough' (Recorrido) es una técnica de revisión...",
        opciones: { A: "Altamente formal y estructurada.", B: "Informal y dirigida por el *autor* del documento.", C: "Hecha solo por el cliente.", D: "Que utiliza herramientas de automatización." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la menos formal de las revisiones. (A) es una 'Inspección'. (C) y (D) son falsos.",
        unidad: 3, orden: 236, subtema: "3.5.2 Revisión de requerimientos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "La 'Inspección' (Inspection) es una técnica de revisión...",
        opciones: { A: "Muy informal y dirigida por el autor.", B: "Altamente formal, dirigida por un 'Moderador' y basada en roles.", C: "Que se enfoca solo en la gramática del documento.", D: "Que se enfoca solo en el costo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las Inspecciones (ej. Fagan) son el tipo de revisión más riguroso. (A) es 'Walkthrough'. (C) y (D) son insuficientes.",
        unidad: 3, orden: 237, subtema: "3.5.2 Revisión de requerimientos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "En una revisión de requerimientos, ¿cuál es el rol del 'Scribe' (Escriba)?",
        opciones: { A: "Dirigir la reunión (Moderador).", B: "Ser el autor del documento.", C: "Registrar formalmente los 'defectos' (errores, ambigüedades) encontrados.", D: "Aprobar el presupuesto." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es un rol dedicado a documentar para que el Moderador (A) pueda dirigir. (B) es el Autor. (D) es irrelevante.",
        unidad: 3, orden: 238, subtema: "3.5.2 Revisión de requerimientos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "El resultado principal de una 'Revisión de Requerimientos' es:",
        opciones: { A: "El documento SRS finalizado y aprobado.", B: "Una 'Lista de Defectos' (Defect Log) que el autor debe corregir.", C: "El código fuente.", D: "Un prototipo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La reunión *encuentra* los problemas; el autor los *corrige* después, y luego se valida (A). (C) y (D) son incorrectos.",
        unidad: 3, orden: 239, subtema: "3.5.2 Revisión de requerimientos", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "Una revisión busca principalmente 'ambigüedad', 'incompletitud' e 'inconsistencia'. ¿Qué es 'inconsistencia'?",
        opciones: { A: "Cuando un requerimiento es vago (ej. 'rápido').", B: "Cuando falta un requerimiento.", C: "Cuando dos requerimientos se contradicen (Req 1: 'Todo acceso es con login'; Req 2: 'Invitado accede sin login').", D: "Cuando es muy caro." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es una contradicción lógica. (A) es Ambigüedad. (B) es Incompletitud. (D) es Viabilidad.",
        unidad: 3, orden: 240, subtema: "3.5.2 Revisión de requerimientos", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.6 Análisis de interacción de requisitos
    {
        pregunta: "¿Qué es el 'Análisis de Interacción de Requisitos' (Feature Interaction)?",
        opciones: { A: "Una reunión JAD.", B: "El análisis de cómo dos o más requerimientos (features) se afectan mutuamente, a veces de forma inesperada.", C: "Probar la interfaz de usuario.", D: "Un prototipo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un problema complejo donde dos requerimientos válidos por separado, 'chocan' al combinarse. (A), (C) y (D) son técnicas, no el problema.",
        unidad: 3, orden: 241, subtema: "3.6 Análisis de interacción", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "EJEMPLO: Req 1: 'El coche frena automáticamente si detecta un obstáculo.' Req 2: 'El conductor puede acelerar para esquivar un obstáculo.' ¿Qué es esto?",
        opciones: { A: "Un ejemplo de 'Interacción de Requisitos' (un conflicto).", B: "Un Requerimiento Funcional.", C: "Un Requerimiento No Funcional.", D: "Un Estudio de Viabilidad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). ¿Qué pasa si el conductor acelera y el coche quiere frenar al mismo tiempo? Es un conflicto de interacción que debe resolverse (ej. 'El conductor tiene prioridad').",
        unidad: 3, orden: 242, subtema: "3.6 Análisis de interacción", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿En qué tipo de sistemas es *más crítico* el Análisis de Interacción?",
        opciones: { A: "En páginas web simples (blogs).", B: "En sistemas complejos, de tiempo real o críticos (ej. Telecomunicaciones, Automotriz, Aviónica).", C: "En aplicaciones móviles de juegos.", D: "En todos por igual." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). En sistemas simples, las interacciones son obvias. En sistemas complejos (un coche), las interacciones inesperadas pueden ser catastróficas. (A) y (C) son menos críticos.",
        unidad: 3, orden: 243, subtema: "3.6 Análisis de interacción", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Qué herramienta ayuda a *visualizar* las interacciones y dependencias entre requerimientos?",
        opciones: { A: "Un 'Prototipo' de UI.", B: "Una 'Matriz de Trazabilidad' (Traceability Matrix).", C: "Un 'Plan de Pruebas'.", D: "Un 'Estudio de Viabilidad'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La matriz muestra qué requerimiento depende de qué otro, ayudando a identificar dependencias que pueden causar interacciones problemáticas. (A), (C) y (D) son otros artefactos.",
        unidad: 3, orden: 244, subtema: "3.6 Análisis de interacción", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "El análisis de interacción es una forma de encontrar defectos de:",
        opciones: { A: "Inconsistencia.", B: "Ambigüedad.", C: "Incompletitud.", D: "Volatilidad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Una interacción conflictiva es un tipo de 'inconsistencia' lógica entre requerimientos. (B) es vaguedad. (C) es que falta algo. (D) es cambio.",
        unidad: 3, orden: 245, subtema: "3.6 Análisis de interacción", tituloUnidad: "Validación de los requerimientos"
    },

    // 3.7 Análisis de requerimientos formales.
    {
        pregunta: "¿Qué es el 'Análisis de Requerimientos Formales'?",
        opciones: { A: "Una revisión donde todos visten de traje.", B: "El uso de 'lenguajes matemáticos' (ej. Z, B, VDM) para especificar y probar requerimientos.", C: "Es sinónimo de JAD.", D: "Es sinónimo de Prototipado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la técnica de especificación más rigurosa que existe, basada en lógica y matemáticas. (A), (C) y (D) son incorrectos.",
        unidad: 3, orden: 246, subtema: "3.7 Análisis de requerimientos formales", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cuál es la principal *ventaja* del Análisis Formal?",
        opciones: { A: "Es rápido y barato.", B: "Elimina la 'ambigüedad' por completo y permite 'probar' (matemáticamente) la correctitud.", C: "Es fácil de entender para el cliente.", D: "Es muy flexible y acepta cambios (volatilidad)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la única técnica que puede *probar* que un sistema es correcto antes de construirlo. (A) es falso (es lento y caro). (C) es falso (es ilegible para el cliente). (D) es falso (es rígido).",
        unidad: 3, orden: 247, subtema: "3.7 Análisis de requerimientos formales", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿Cuál es la principal *desventaja* del Análisis Formal?",
        opciones: { A: "Es ambiguo.", B: "Es muy difícil, costoso y requiere personal altamente especializado (matemáticos).", C: "No encuentra errores.", D: "No se puede usar para software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Debido a su alto costo y dificultad, no se usa comúnmente. (A) es lo opuesto. (C) y (D) son falsos.",
        unidad: 3, orden: 248, subtema: "3.7 Análisis de requerimientos formales", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿En qué tipo de sistemas es *necesario* el Análisis Formal?",
        opciones: { A: "En páginas web de marketing.", B: "En juegos móviles.", C: "En sistemas 'críticos' de seguridad o vida (ej. aviónica, reactores nucleares, marcapasos).", D: "En todos los proyectos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Se usa donde un 'bug' (causado por ambigüedad) puede costar vidas o millones. (A) y (B) no justifican el costo. (D) es falso.",
        unidad: 3, orden: 249, subtema: "3.7 Análisis de requerimientos formales", tituloUnidad: "Validación de los requerimientos"
    },
    {
        pregunta: "¿UML (Diagramas de Clases, Estado) es un método de Análisis Formal?",
        opciones: { A: "Sí, es el método formal más usado.", B: "No, UML es 'semi-formal' (es gráfico y tiene reglas, pero no tiene la precisión matemática de Z o B).", C: "Sí, porque lo usan los ingenieros.", D: "No, UML es solo para la elicitación." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). UML es 'semi-formal'; reduce la ambigüedad del lenguaje natural, pero no la elimina como los métodos formales. (A) y (C) son falsos. (D) es falso (es para análisis/diseño).",
        unidad: 3, orden: 250, subtema: "3.7 Análisis de requerimientos formales", tituloUnidad: "Validación de los requerimientos"
    },
    // --- UNIDAD 4: Control de Calidad en los requerimientos ---

    // 4.1 Atributos de Calidad de Software.
    {
        pregunta: "¿Qué son los 'Atributos de Calidad de Software'?",
        opciones: { A: "Son los Requerimientos Funcionales (RF).", B: "Son las 'cualidades' medibles que definen qué tan 'bueno' es el software; son los Requerimientos No Funcionales (RNF).", C: "Es la cantidad de 'features' (características) que tiene el software.", D: "Es el costo total del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los 'atributos de calidad' es el término formal para los RNF (Rendimiento, Usabilidad, Seguridad, etc.). (A) es falso. (C) es el alcance, no la calidad. (D) es una restricción del proyecto.",
        unidad: 4, orden: 251, subtema: "4.1 Atributos de Calidad de Software", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'calidad interna' y 'calidad externa' del software?",
        opciones: { A: "Interna (para el usuario, ej. fácil de usar); Externa (para el programador, ej. código limpio).", B: "Interna (para el programador, ej. mantenibilidad); Externa (para el usuario, ej. rendimiento, usabilidad).", C: "No hay diferencia.", D: "Interna (hardware); Externa (software)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La calidad 'Externa' es la que el usuario *experimenta*. La 'Interna' es la que el desarrollador *experimenta* (ej. facilidad de mantenimiento). (A) es al revés. (C) y (D) son falsos.",
        unidad: 4, orden: 252, subtema: "4.1 Atributos de Calidad de Software", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "El atributo de 'Mantenibilidad' (Maintainability) se refiere a:",
        opciones: { A: "Qué tan rápido funciona el sistema.", B: "Qué tan fácil es de *modificar* (corregir bugs, añadir features) el software.", C: "Qué tan fácil es de *usar* el software.", D: "Qué tan seguro es el software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un atributo de calidad 'Interna', crucial para el costo a largo plazo. (A) es Rendimiento. (C) es Usabilidad. (D) es Seguridad.",
        unidad: 4, orden: 253, subtema: "4.1 Atributos de Calidad de Software", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Qué es la 'Fiabilidad' (Reliability) como atributo de calidad?",
        opciones: { A: "La facilidad de uso.", B: "La capacidad del software de operar sin fallos por un tiempo determinado (ej. MTBF).", C: "La facilidad de modificar el código.", D: "La velocidad de respuesta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se mide en 'tiempo medio entre fallos' (MTBF) o disponibilidad (ej. 99.9% uptime). (A) es Usabilidad. (C) es Mantenibilidad. (D) es Rendimiento.",
        unidad: 4, orden: 254, subtema: "4.1 Atributos de Calidad de Software", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Por qué es vital definir los atributos de calidad (RNF) en la fase de requerimientos?",
        opciones: { A: "No es vital, se pueden definir durante la programación.", B: "Porque impactan *directamente* la 'arquitectura' y el 'diseño' del sistema.", C: "Porque solo los RNFs determinan el costo.", D: "Porque son fáciles de programar." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Un RNF de 'alta seguridad' o 'alto rendimiento' define la arquitectura desde el día 1; no se puede 'añadir' al final. (A) es falso y muy costoso. (C) y (D) son falsos.",
        unidad: 4, orden: 255, subtema: "4.1 Atributos de Calidad de Software", tituloUnidad: "Control de Calidad en los requerimientos"
    },

    // 4.2 Modelo de calidad FURPS +
    {
        pregunta: "¿Qué significa el acrónimo 'FURPS+' (un modelo de calidad)?",
        opciones: { A: "Functionality, Usability, Reliability, Performance, Supportability.", B: "Fast, Usable, Robust, Practical, Secure.", C: "Function, User, Requirement, Pattern, System.", D: "Feature, User, Role, Process, State." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es un modelo de HP para clasificar RNFs (U, R, P, S) junto a los RFs (F). (B), (C) y (D) son acrónimos incorrectos.",
        unidad: 4, orden: 256, subtema: "4.2 Modelo FURPS +", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "En el modelo FURPS+, la 'F' (Functionality) se refiere a:",
        opciones: { A: "Los Requerimientos No Funcionales (RNF).", B: "La velocidad (Fast).", C: "Los Requerimientos Funcionales (RF) - las características y funciones.", D: "La facilidad (Feasibility)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La 'F' es la única letra que representa a los RF; el resto (URPS+) son los RNF. (A), (B) y (D) son incorrectos.",
        unidad: 4, orden: 257, subtema: "4.2 Modelo FURPS +", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "En FURPS+, la 'U' (Usability) se refiere a:",
        opciones: { A: "El rendimiento.", B: "La facilidad de uso, estética y facilidad de aprendizaje.", C: "La fiabilidad (que no falle).", D: "La facilidad de mantenimiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se centra en la experiencia del usuario (UX). (A) es Performance. (C) es Reliability. (D) es Supportability.",
        unidad: 4, orden: 258, subtema: "4.2 Modelo FURPS +", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "En FURPS+, la 'P' (Performance) se refiere a:",
        opciones: { A: "La facilidad de uso.", B: "La velocidad de respuesta, el 'throughput' (capacidad) y la utilización de recursos.", C: "La fiabilidad (que no falle).", D: "La facilidad de mantenimiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el atributo de calidad de 'velocidad' y 'eficiencia'. (A) es Usability. (C) es Reliability. (D) es Supportability.",
        unidad: 4, orden: 259, subtema: "4.2 Modelo FURPS +", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "La 'S+' en FURPS+ (Supportability) se refiere a:",
        opciones: { A: "La facilidad de uso (Usabilidad).", B: "La velocidad (Rendimiento).", C: "Restricciones de 'calidad interna' (Mantenibilidad, Portabilidad, Testabilidad).", D: "Las funciones (Funcionalidad)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El '+' incluye todas las 'restricciones' que no son U, R, o P, como las de implementación, legales, de interfaz y de calidad interna. (A), (B) y (D) ya están en FURP.",
        unidad: 4, orden: 260, subtema: "4.2 Modelo FURPS +", tituloUnidad: "Control de Calidad en los requerimientos"
    },

    // 4.3 Análisis de tareas y análisis de usuario.
    {
        pregunta: "¿Qué es el 'Análisis de Usuario' (User Analysis)?",
        opciones: { A: "Es analizar el código que escribió el usuario.", B: "Es entender las *características* de la audiencia (ej. edad, habilidad técnica, contexto).", C: "Es analizar las tareas que hace el usuario.", D: "Es analizar el costo del usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Busca responder: ¿*Quién* usará el sistema? (A) es falso. (C) es 'Análisis de Tareas'. (D) es irrelevante.",
        unidad: 4, orden: 261, subtema: "4.3 Análisis de tareas y usuario", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Qué es el 'Análisis de Tareas' (Task Analysis)?",
        opciones: { A: "Es analizar las características demográficas del usuario.", B: "Es descomponer las 'metas' del usuario en 'pasos' (tareas y sub-tareas).", C: "Es analizar el rendimiento del sistema.", D: "Es analizar la seguridad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Busca responder: ¿*Qué* quiere hacer el usuario? (A) es 'Análisis de Usuario'. (C) y (D) son RNFs.",
        unidad: 4, orden: 262, subtema: "4.3 Análisis de tareas y usuario", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Para qué atributo de calidad (RNF) es *fundamental* el Análisis de Tareas y Usuario?",
        opciones: { A: "Rendimiento.", B: "Seguridad.", C: "Usabilidad (Facilidad de uso).", D: "Mantenibilidad." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). No se puede diseñar un sistema 'fácil de usar' si no se sabe *quién* lo usa (Análisis de Usuario) y *qué* quiere hacer (Análisis de Tareas). (A), (B) y (D) no están tan ligados.",
        unidad: 4, orden: 263, subtema: "4.3 Análisis de tareas y usuario", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "La creación de 'Personas' (arquetipos de usuario, ej. 'Ana, 30 años, contadora experta') es una técnica de:",
        opciones: { A: "Análisis de Tareas.", B: "Análisis de Usuario.", C: "Análisis de Rendimiento.", D: "Análisis de Seguridad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las 'Personas' son una herramienta clave del 'Análisis de Usuario' para empatizar con la audiencia. (A), (C) y (D) son incorrectos.",
        unidad: 4, orden: 264, subtema: "4.3 Análisis de tareas y usuario", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "El 'Análisis Jerárquico de Tareas' (HTA) es una técnica formal para realizar:",
        opciones: { A: "Análisis de Usuario.", B: "Análisis de Tareas.", C: "Análisis de Seguridad.", D: "Análisis de Costo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). HTA (visto en la Unidad 2) es la técnica principal para el Análisis de Tareas. (A), (C) y (D) son incorrectos.",
        unidad: 4, orden: 265, subtema: "4.3 Análisis de tareas y usuario", tituloUnidad: "Control de Calidad en los requerimientos"
    },

    // 4.4 Importancia de los tipos de requerimientos en el diseño del software.
    {
        pregunta: "¿Cuál es la importancia general de los requerimientos en el diseño?",
        opciones: { A: "Ninguna, el diseño es independiente de los requerimientos.", B: "Los requerimientos (el 'qué') son el *insumo* (input) para el diseño (el 'cómo').", C: "El diseño (el 'cómo') es el insumo para los requerimientos (el 'qué').", D: "Solo los RNFs importan para el diseño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El SRS (requerimientos) define el *problema* que el SDS (diseño) debe *resolver*. (A) es falso. (C) es al revés. (D) es falso (ambos importan).",
        unidad: 4, orden: 266, subtema: "4.4 Importancia (General)", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Qué tipo de requerimiento impacta *más* en la 'Arquitectura' (el diseño de alto nivel)?",
        opciones: { A: "Los Requerimientos Funcionales (RF).", B: "Los Requerimientos No Funcionales (RNF).", C: "Ambos, pero los RNF (ej. seguridad, rendimiento) suelen tener un impacto *mayor*.", D: "Ninguno, la arquitectura es una decisión técnica aislada." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Un RF (ej. 'login') se puede añadir luego, pero un RNF (ej. 'debe soportar 1 millón de usuarios') define la arquitectura desde el inicio. (D) es falso.",
        unidad: 4, orden: 267, subtema: "4.4 Importancia (General)", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Una 'Matriz de Trazabilidad' (RF -> Diseño -> Código -> Prueba) es importante porque:",
        opciones: { A: "Asegura que *cada* requerimiento tenga un *diseño* asociado (y viceversa).", B: "Asegura que el código sea rápido.", C: "Asegura que el usuario esté feliz.", D: "Es solo burocracia innecesaria." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es la herramienta de 'control de calidad' que conecta el 'qué' (RF) con el 'cómo' (Diseño). (B) es RNF. (C) es validación. (D) es falso.",
        unidad: 4, orden: 268, subtema: "4.4 Importancia (General)", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Si el diseño *no* se basa en los requerimientos, ¿cuál es el riesgo?",
        opciones: { A: "El sistema será más barato.", B: "El sistema será de 'alta calidad técnica' pero 'baja calidad de uso' (no resuelve el problema).", C: "No hay riesgo.", D: "El sistema será más seguro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el riesgo de 'sobre-ingeniería' o 'gold plating', construyendo un sistema que no cumple las metas del usuario. (A) y (D) son falsos.",
        unidad: 4, orden: 269, subtema: "4.4 Importancia (General)", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "El diseño de la 'Interfaz de Usuario' (UI) se basa *directamente* en:",
        opciones: { A: "Los RNF de Seguridad.", B: "El Análisis de Usuario y Tareas, y los RFs asociados.", C: "La elección de la base de datos.", D: "El RNF de Mantenibilidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El diseño de la UI (el 'cómo') debe reflejar *directamente* las tareas del usuario (el 'qué'). (A), (C) y (D) son RNFs técnicos que no definen la UI.",
        unidad: 4, orden: 270, subtema: "4.4 Importancia (General)", tituloUnidad: "Control de Calidad en los requerimientos"
    },

    // 4.4.1 Para los usuarios.
    {
        pregunta: "¿Cuál es la importancia de los requerimientos (SRS) *para el usuario*?",
        opciones: { A: "Le permite al usuario escribir el código.", B: "Es el 'contrato' que le asegura *qué* va a recibir y le permite 'validar' la entrega.", C: "Le permite elegir el hardware.", D: "No tienen importancia para el usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El SRS es la base de la 'Prueba de Aceptación' (UAT). (A) y (C) son falsos. (D) es falso, es lo más importante.",
        unidad: 4, orden: 271, subtema: "4.4.1 Para los usuarios", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Qué tipo de requerimientos son más importantes *para el usuario*?",
        opciones: { A: "Los RNF de 'Mantenibilidad' (código limpio).", B: "Los RF (que haga lo que necesita) y los RNF 'externos' (que sea fácil de usar, rápido y fiable).", C: "Los RNF de 'Portabilidad'.", D: "Los requerimientos de 'Diseño' (arquitectura)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Al usuario le importa la 'calidad externa' (lo que experimenta). (A) y (C) son 'calidad interna', que no le importa directamente al usuario.",
        unidad: 4, orden: 272, subtema: "4.4.1 Para los usuarios", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "La 'Validación' (¿Construimos el producto correcto?) es la actividad de control de calidad *principal* del...",
        opciones: { A: "Usuario/Cliente.", B: "Programador.", C: "Arquitecto de software.", D: "Administrador de la Base de Datos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El usuario/cliente es el *único* que puede 'validar' que el producto cumple la necesidad de negocio. (B), (C) y (D) realizan 'verificación'.",
        unidad: 4, orden: 273, subtema: "4.4.1 Para los usuarios", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Un SRS bien escrito sirve *para el usuario* como herramienta de:",
        opciones: { A: "Programación.", B: "Comprensión y consenso.", C: "Diseño.", D: "Pruebas unitarias." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Asegura que *todos* los stakeholders (incluyendo al usuario) estén en la misma página sobre lo que se construirá. (A), (C) y (D) son para el desarrollador.",
        unidad: 4, orden: 274, subtema: "4.4.1 Para los usuarios", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Sin un SRS claro, el usuario *no puede*:",
        opciones: { A: "Pagar el proyecto.", B: "Realizar 'Pruebas de Aceptación' (UAT) objetivas.", C: "Contratar al gerente.", D: "Elegir el hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si no está escrito lo que debe hacer, la aceptación se vuelve subjetiva ('No me gusta') en lugar de objetiva ('No cumple el Req. 4.1.2'). (A), (C) y (D) son falsos.",
        unidad: 4, orden: 275, subtema: "4.4.1 Para los usuarios", tituloUnidad: "Control de Calidad en los requerimientos"
    },

    // 4.4.2 Para los desarrolladores.
    {
        pregunta: "¿Cuál es la importancia de los requerimientos (SRS) *para el desarrollador*?",
        opciones: { A: "Son el 'contrato' que los protege del 'Scope Creep' (corrupción de alcance).", B: "Son la 'especificación' (el 'qué') que necesitan para crear el 'diseño' (el 'cómo').", C: "Son la base para sus 'Pruebas Unitarias' y de 'Sistema'.", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). Para el desarrollador, el SRS es (A) protección, (B) insumo de diseño y (C) base para las pruebas (verificación).",
        unidad: 4, orden: 276, subtema: "4.4.2 Para los desarrolladores", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "¿Qué tipo de requerimientos son más importantes *para el desarrollador*?",
        opciones: { A: "Los RF y los RNF 'externos' (Usabilidad).", B: "Los RF y los RNF 'internos' (Mantenibilidad, Portabilidad) y 'técnicos' (Rendimiento, Seguridad).", C: "Solo los RF.", D: "Solo los RNF." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Al desarrollador le importan *todos*, pero los RNFs 'internos' (calidad de código) y 'técnicos' (arquitectura) son su responsabilidad directa. (A) es la visión del usuario.",
        unidad: 4, orden: 277, subtema: "4.4.2 Para los desarrolladores", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "La 'Verificación' (¿Construimos el producto correctamente?) es la actividad de control de calidad *principal* del...",
        opciones: { A: "Usuario/Cliente.", B: "Equipo de Desarrollo (Programadores y QA).", C: "Gerente de Proyecto.", D: "Equipo de Marketing." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El desarrollador 'Verifica' que su código cumpla el SRS (ej. Pruebas Unitarias). (A) realiza 'Validación'.",
        unidad: 4, orden: 278, subtema: "4.4.2 Para los desarrolladores", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Un RNF 'ambiguo' (ej. 'rápido') *para el desarrollador* es un problema porque:",
        opciones: { A: "No sabe *qué* construir (¿O(n) es 'rápido'? ¿O(1)?) ni *cómo* probarlo.", B: "No le importa la velocidad.", C: "Es demasiado trabajo.", D: "Prefiere que sea lento." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La ambigüedad impide el diseño (¿Necesito un caché?) y la verificación (¿Cuál es el resultado esperado?). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 279, subtema: "4.4.2 Para los desarrolladores", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Un SRS de baja calidad (incompleto, ambiguo) *para el desarrollador* resulta en:",
        opciones: { A: "Un proyecto rápido y barato.", B: "Mucho 're-trabajo' (rework), código incorrecto y frustración.", C: "Un producto de alta calidad.", D: "Un ascenso para el desarrollador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la principal causa de 're-trabajo': construir algo, que el cliente lo rechace (porque no era lo que quería) y tener que rehacerlo. (A), (C) y (D) son falsos.",
        unidad: 4, orden: 280, subtema: "4.4.2 Para los desarrolladores", tituloUnidad: "Control de Calidad en los requerimientos"
    },

    // 4.5 Prototipado.
    {
        pregunta: "¿Cuál es el rol del 'Prototipado' en el *Control de Calidad*?",
        opciones: { A: "Es el producto final (control de calidad 100%).", B: "Es una técnica de 'validación temprana' (calidad) para encontrar errores de *comprensión*.", C: "Es una técnica de 'testing' de rendimiento.", D: "No tiene rol en el control de calidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El prototipado es una técnica de *validación* (visto en 3.3). Es una de las formas más efectivas de 'control de calidad' *antes* de escribir código. (A) es falso. (C) es incorrecto.",
        unidad: 4, orden: 281, subtema: "4.5 Prototipado", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Un prototipo de 'Baja Fidelidad' (Lo-Fi), como un dibujo en papel (Paper Prototype), es útil para:",
        opciones: { A: "Validar la *arquitectura* y la *seguridad*.", B: "Validar el *flujo de trabajo* (workflow) y la *navegación* básica.", C: "Probar el rendimiento con 1000 usuarios.", D: "Reemplazar el SRS final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es una forma muy barata y rápida de validar el 'flujo' antes de gastar tiempo en el diseño visual. (A) y (C) son imposibles. (D) es falso.",
        unidad: 4, orden: 282, subtema: "4.5 Prototipado", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "Un prototipo de 'Alta Fidelidad' (Hi-Fi), como un 'mockup' interactivo (ej. en Figma), es útil para:",
        opciones: { A: "Validar la 'Usabilidad' (look & feel, estética) y el 'Análisis de Tareas'.", B: "Validar la base de datos.", C: "Validar la seguridad.", D: "Reemplazar las pruebas unitarias." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Al ser 'cliqueable' y parecer 'real', es la mejor herramienta para validar RNFs de Usabilidad. (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 283, subtema: "4.5 Prototipado", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "El prototipado ayuda al 'Control de Calidad' porque reduce el riesgo de...",
        opciones: { A: "Errores de sintaxis en el código.", B: "Mal rendimiento de la base de datos.", C: "Ambigüedad y 'Problemas de Comprensión' (1.6.2).", D: "Fallos de hardware." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Un prototipo es 'No Ambiguo' por naturaleza. El cliente ve el flujo y puede decir 'Eso está mal' mucho antes que leyendo un SRS. (A), (B) y (D) son problemas técnicos.",
        unidad: 4, orden: 284, subtema: "4.5 Prototipado", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    {
        pregunta: "En metodologías Ágiles (Agile), el 'Sprint Review' (donde se muestra el incremento) actúa como una forma de...",
        opciones: { A: "Prototipado Evolutivo.", B: "Prototipado Desechable.", C: "Revisión Formal de SRS.", D: "Análisis de Viabilidad." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El incremento funcional que se muestra al cliente *es* un prototipo evolutivo; es la 'Versión N' del producto, que se valida y sobre la cual se itera. (B) es falso. (C) y (D) son de Cascada.",
        unidad: 4, orden: 285, subtema: "4.5 Prototipado", tituloUnidad: "Control de Calidad en los requerimientos"
    },
    // --- UNIDAD 5: Administración de requerimientos ---

    // 5.1 Identificación de requerimientos estables y volátiles.
    {
        pregunta: "¿Qué es un 'Requerimiento Volátil' (Volatile)?",
        opciones: { A: "Un requerimiento que es ambiguo.", B: "Un requerimiento que tiene una alta probabilidad de cambiar durante el ciclo de vida del proyecto.", C: "Un requerimiento que es estable y no cambia.", D: "Un requerimiento que es imposible de implementar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La 'volatilidad' se refiere a la tasa de cambio. (A) es Ambigüedad. (C) es un requerimiento 'Estable'. (D) es 'No Factible'.",
        unidad: 5, orden: 286, subtema: "5.1 Req. estables y volátiles", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Requerimiento Estable' (Stable)?",
        opciones: { A: "Un requerimiento que cambia constantemente.", B: "Un requerimiento que es fácil de probar.", C: "Un requerimiento fundamental (core) del negocio que es poco probable que cambie.", D: "Un requerimiento sobre la interfaz de usuario." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Son la base del sistema (ej. 'un banco debe gestionar cuentas'). (A) es 'Volátil'. (B) es 'Verificable'. (D) es, de hecho, un ejemplo común de requerimiento *volátil*.",
        unidad: 5, orden: 287, subtema: "5.1 Req. estables y volátiles", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de un requerimiento 'Volátil'?",
        opciones: { A: "Las 'tasas de impuestos' (ej. IVA) que dicta el gobierno.", B: "La necesidad de 'sumar dos números' en una calculadora.", C: "La necesidad de 'almacenar datos' de forma persistente.", D: "El nombre de la empresa." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Las leyes, regulaciones y políticas de mercado son fuentes de alta volatilidad. (B) y (C) son extremadamente estables. (D) es estable.",
        unidad: 5, orden: 288, subtema: "5.1 Req. estables y volátiles", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de un requerimiento 'Estable'?",
        opciones: { A: "El color de los botones de la interfaz de usuario.", B: "Las promociones de descuento de la tienda online.", C: "Las preferencias estéticas del cliente.", D: "La 'regla de negocio' (core) de que 'un cliente debe tener una cuenta para comprar'." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Es una regla de negocio fundamental. (A), (B) y (C) son ejemplos clásicos de requerimientos altamente volátiles.",
        unidad: 5, orden: 289, subtema: "5.1 Req. estables y volátiles", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Por qué es importante identificar los requerimientos volátiles *temprano*?",
        opciones: { A: "Para eliminarlos del proyecto, ya que no se pueden implementar.", B: "Para diseñar una 'arquitectura flexible' que pueda absorber esos cambios fácilmente.", C: "Para asignarlos a los programadores junior.", D: "No es importante, todos los requerimientos se tratan igual." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Identificarlos permite tomar decisiones de diseño (ej. 'poner las tasas de impuestos en una tabla de configuración') para gestionar el riesgo. (A) es falso. (C) y (D) son malas prácticas.",
        unidad: 5, orden: 290, subtema: "5.1 Req. estables y volátiles", tituloUnidad: "Administración de requerimientos"
    },

    // 5.2 Análisis del problema y especificación de cambios.
    {
        pregunta: "¿Qué es un 'Change Request' (CR) o Solicitud de Cambio?",
        opciones: { A: "Es el SRS (documento de requerimientos).", B: "Es un bug o defecto en el código.", C: "Es el documento *formal* que un stakeholder presenta para proponer un cambio a un requerimiento ya aprobado.", D: "Es la implementación del cambio." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el 'ticket' o 'formulario' que inicia el proceso de gestión de cambio. (A) es la línea base. (B) es un defecto. (D) es la fase final.",
        unidad: 5, orden: 291, subtema: "5.2 Análisis y especificación de cambios", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "El 'Análisis del Problema' (en este contexto) se refiere a:",
        opciones: { A: "Entender la *causa raíz* y la *justificación de negocio* detrás de la solicitud de cambio.", B: "Analizar el código para ver quién cometió el error.", C: "La fase inicial de todo el proyecto.", D: "Probar el cambio." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el primer paso: ¿*Por qué* se necesita este cambio? ¿Es válido?. (B) es irrelevante. (C) es la fase 1.5.1. (D) es posterior.",
        unidad: 5, orden: 292, subtema: "5.2 Análisis y especificación de cambios", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "La 'Especificación de Cambios' consiste en:",
        opciones: { A: "Rechazar el cambio.", B: "Implementar el cambio en el código.", C: "Estimar el costo del cambio.", D: "Documentar formalmente el 'qué' (la solución propuesta) del cambio, una vez analizado el problema." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Es similar a una 'mini-especificación' (como un SRS) pero solo para el cambio propuesto. (A) y (C) son parte del análisis de impacto, no de la especificación.",
        unidad: 5, orden: 293, subtema: "5.2 Análisis y especificación de cambios", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Cuál es el *primer* paso cuando un stakeholder sugiere un cambio?",
        opciones: { A: "Empezar a programar el cambio inmediatamente (Gold Plating).", B: "Realizar el 'Análisis del Problema' (¿Por qué?) y registrar un 'Change Request' (CR).", C: "Ignorar al stakeholder.", D: "Culpar al stakeholder por no pedirlo antes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Ningún cambio debe implementarse sin un análisis y registro formal. (A) es una pésima práctica. (C) y (D) son peores.",
        unidad: 5, orden: 294, subtema: "5.2 Análisis y especificación de cambios", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Qué *NO* es parte del 'Análisis del Problema y Especificación de Cambios' (esta fase)?",
        opciones: { A: "Entender la justificación del cambio.", B: "Registrar formalmente el 'Change Request'.", C: "La 'implementación' (codificación) del cambio.", D: "Definir claramente cómo debe funcionar el nuevo feature." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Esta fase es solo de 'Análisis' y 'Documentación' del cambio propuesto; la implementación (5.4) ocurre *después* de la aprobación.",
        unidad: 5, orden: 295, subtema: "5.2 Análisis y especificación de cambios", tituloUnidad: "Administración de requerimientos"
    },

    // 5.3 Cambios en el análisis, costos y riesgos.
    {
        pregunta: "¿Qué es el 'Análisis de Impacto' (Impact Analysis)?",
        opciones: { A: "El análisis del problema original (5.2).", B: "El proceso de evaluar las *consecuencias* (costo, tiempo, riesgo, esfuerzo) de implementar un cambio.", C: "La implementación del cambio.", D: "La prueba de regresión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la fase de 'evaluación' del 'Change Request'. (A) es la fase anterior. (C) y (D) son fases posteriores.",
        unidad: 5, orden: 296, subtema: "5.3 Análisis, costos y riesgos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "El 'costo' de un cambio NO incluye solamente el 'tiempo de codificación', sino también...",
        opciones: { A: "El costo de 're-diseñar', 're-documentar' y 're-probar' (regresión).", B: "El costo del hardware.", C: "El salario del gerente.", D: "El costo original del proyecto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El costo 'oculto' (re-trabajo en otras áreas) suele ser mayor que el costo de la nueva codificación. (B), (C) y (D) son costos generales, no del cambio.",
        unidad: 5, orden: 297, subtema: "5.3 Análisis, costos y riesgos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Qué es un 'Change Control Board' (CCB) o Comité de Control de Cambios?",
        opciones: { A: "El equipo de programadores.", B: "El equipo de QA (testing).", C: "Una herramienta de software (como Git).", D: "El grupo de stakeholders (ej. gerentes, cliente, líder técnico) que *revisa* el análisis de impacto y *aprueba* o *rechaza* los cambios." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Es el 'filtro' formal que toma la decisión de Go/No-Go sobre un cambio. (A) y (B) *informan* al CCB, pero no son el CCB. (C) es una herramienta.",
        unidad: 5, orden: 298, subtema: "5.3 Análisis, costos y riesgos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Cuál es el mayor 'riesgo' técnico al implementar un cambio?",
        opciones: { A: "Que el cliente no pague.", B: "La 'regresión' (introducir un nuevo bug que rompa una funcionalidad antigua).", C: "Que el programador se aburra.", D: "Que el cambio sea muy fácil." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El riesgo de regresión es el principal costo/riesgo técnico que se analiza. (A) es un riesgo de proyecto. (C) y (D) son irrelevantes.",
        unidad: 5, orden: 299, subtema: "5.3 Análisis, costos y riesgos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿En qué se basa el CCB (Comité de Control de Cambios) para aprobar un cambio?",
        opciones: { A: "En si el cliente 'grita' más fuerte.", B: "En si el programador dice que es 'fácil'.", C: "En el 'Análisis de Impacto' (Costos, Riesgos, Beneficios) presentado por el equipo.", D: "Nunca aprueban cambios." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El análisis de impacto (5.3) es el insumo para la decisión del CCB. (A) y (B) son malas prácticas (aunque comunes). (D) es falso.",
        unidad: 5, orden: 300, subtema: "5.3 Análisis, costos y riesgos", tituloUnidad: "Administración de requerimientos"
    },

    // 5.4 Cambio en la implementación.
    {
        pregunta: "¿Cuándo ocurre la 'implementación del cambio'?",
        opciones: { A: "*Después* de que el CCB (Comité de Control de Cambios) aprueba formalmente el 'Change Request'.", B: "*Antes* de analizar el impacto, para ver si es fácil.", C: "Tan pronto como el cliente lo menciona (Scope Creep).", D: "Nunca, los cambios no se implementan." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el paso lógico: Análisis -> Aprobación -> Implementación. (B) y (C) son malas prácticas que llevan al caos.",
        unidad: 5, orden: 301, subtema: "5.4 Cambio en la implementación", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Qué es una 'Línea Base' (Baseline) de requerimientos?",
        opciones: { A: "Un borrador inicial de los requerimientos.", B: "El hardware mínimo para correr el sistema.", C: "La versión 'congelada' y aprobada (firmada) del SRS, contra la cual se miden los cambios.", D: "Una herramienta de testing." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es el SRS v1.0. Cualquier cambio (CR) se aplica *sobre* esta línea base para crear la v1.1. (A) es un borrador. (B) y (D) son incorrectos.",
        unidad: 5, orden: 302, subtema: "5.4 Cambio en la implementación", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "La implementación de un cambio *no* solo implica escribir código nuevo, sino también...",
        opciones: { A: "Ignorar los requerimientos antiguos.", B: "Actualizar la 'documentación' (SRS), el 'diseño' y las 'pruebas' (unitarias y de regresión).", C: "Contratar nuevos programadores.", D: "Celebrar que el cambio fue aprobado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si el código cambia pero la documentación y las pruebas no, el proyecto se vuelve inmantenible. (A) es un error. (C) y (D) son irrelevantes.",
        unidad: 5, orden: 303, subtema: "5.4 Cambio en la implementación", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Qué herramienta es *esencial* para gestionar los 'cambios en la implementación' (código fuente)?",
        opciones: { A: "Microsoft Word (para el SRS).", B: "Figma (para prototipos).", C: "JMeter (para pruebas de carga).", D: "Un 'Sistema de Control de Versiones' (VCS), como Git." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Git (o similar) es fundamental para gestionar los cambios en el código, fusionarlos y revertirlos si es necesario. (A), (B) y (C) son para otras fases.",
        unidad: 5, orden: 304, subtema: "5.4 Cambio en la implementación", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "Después de implementar un cambio, ¿cuál es el paso de 'verificación' más importante?",
        opciones: { A: "Ejecutar las 'Pruebas de Regresión' (para asegurar que nada se rompió) y las 'Pruebas Funcionales' (para el nuevo feature).", B: "Enviar un email al cliente diciendo 'listo'.", C: "Actualizar el SRS.", D: "Borrar el 'Change Request'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La implementación no está 'terminada' hasta que pasa las pruebas. (B) es una mala práctica. (C) se debe hacer, pero (A) es la verificación.",
        unidad: 5, orden: 305, subtema: "5.4 Cambio en la implementación", tituloUnidad: "Administración de requerimientos"
    },

    // 5.5 Trazabilidad de requerimientos.
    {
        pregunta: "¿Qué es la 'Trazabilidad de Requerimientos' (Traceability)?",
        opciones: { A: "Es el proceso de cambiar un requerimiento.", B: "La habilidad de 'rastrear' la vida de un requerimiento (hacia adelante y hacia atrás).", C: "Es un sinónimo de Prototipado.", D: "Es el proceso de probar el software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el 'hilo' que conecta el por qué, el qué y el cómo. (A) es Gestión de Cambio. (C) es Prototipado. (D) es Testing.",
        unidad: 5, orden: 306, subtema: "5.5 Trazabilidad de requerimientos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "La 'Trazabilidad hacia Adelante' (Forward Traceability) rastrea...",
        opciones: { A: "Del 'Requerimiento' (SRS) -> al 'Diseño', 'Código' y 'Casos de Prueba'.", B: "Del 'Código' -> al 'Requerimiento' (SRS).", C: "Del 'Requerimiento' (SRS) -> a la 'Meta de Negocio' (Business Case).", D: "Del 'Caso de Prueba' -> al 'Bug'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Responde: ¿Estamos implementando *todos* los requerimientos?. (B) y (C) son 'Trazabilidad hacia Atrás'. (D) es gestión de defectos.",
        unidad: 5, orden: 307, subtema: "5.5 Trazabilidad de requerimientos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "La 'Trazabilidad hacia Atrás' (Backward Traceability) rastrea...",
        opciones: { A: "Del 'Requerimiento' (SRS) -> al 'Código'.", B: "Del 'Código' -> al 'Requerimiento'.", C: "Del 'Requerimiento' (SRS) -> a su 'origen' (Meta de Negocio o Stakeholder).", D: "Del 'Bug' -> al 'Caso de Prueba'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Responde: ¿Estamos implementando *solo* lo necesario? (Evita 'Gold Plating'). (A) es 'Adelante'. (B) y (D) son otros tipos de trazabilidad.",
        unidad: 5, orden: 308, subtema: "5.5 Trazabilidad de requerimientos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Qué es una 'Matriz de Trazabilidad de Requerimientos' (RTM)?",
        opciones: { A: "Un diagrama de Casos de Uso.", B: "Un prototipo.", C: "Un documento SRS.", D: "Una 'tabla' (matriz) que cruza los Requerimientos (ej. RF-01) con los Casos de Prueba (ej. CP-01, CP-02)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). Es la herramienta (artefacto) más común para implementar la trazabilidad. (A), (B) y (C) son otros artefactos.",
        unidad: 5, orden: 309, subtema: "5.5 Trazabilidad de requerimientos", tituloUnidad: "Administración de requerimientos"
    },
    {
        pregunta: "¿Por qué la Trazabilidad es *esencial* para la 'Gestión del Cambio' (Unidad 5)?",
        opciones: { A: "Porque la trazabilidad evita que los requerimientos cambien.", B: "Porque es la *única* forma de hacer un 'Análisis de Impacto' (5.3) preciso.", C: "Porque es muy cara de hacer.", D: "Porque es solo burocracia." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Si el Req-05 cambia, la trazabilidad te dice qué módulos de código, qué APIs y qué 10 casos de prueba se ven afectados. (A) es falso. (C) es una desventaja, no el porqué. (D) es falso.",
        unidad: 5, orden: 310, subtema: "5.5 Trazabilidad de requerimientos", tituloUnidad: "Administración de requerimientos"
    }
];