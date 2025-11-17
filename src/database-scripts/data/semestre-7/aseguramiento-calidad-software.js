// ID del curso
export const ID_ASEGURAMIENTO_CALIDAD_SOFTWARE = "aseguramiento-calidad-software";

// Array de preguntas
export const preguntasAseguramientoCalidadSoftware = [
    // --- UNIDAD 1: Conceptos fundamentales de Calidad del software ---

    // 1.1 Conceptos de calidad.
    {
        pregunta: "¿Qué es la 'Calidad', según la definición formal (ISO 9000)?",
        opciones: { A: "Es el 'grado' en que un conjunto de 'características inherentes' (de un objeto) 'cumple' con los 'requisitos'.", B: "Es la 'ausencia' total de 'defectos' (bugs).", C: "Es 'qué tan caro' (costo) es un producto.", D: "Es 'qué tan rápido' (velocidad) es un producto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Perfección' (imposible). (C) es 'Costo'. (D) es 'Rendimiento'.",
        unidad: 1, orden: 1, subtema: "1.1 Conceptos de calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué significa 'Apto para el Uso' (Fitness for Use)?",
        opciones: { A: "Que el producto 'cumple' su 'propósito' (función) para el 'usuario'.", B: "Que el producto 'cumple' la 'especificación' (diseño).", C: "Que el producto 'no tiene' bugs.", D: "Que el producto es 'caro'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Conformidad con los Requisitos'. (C) es 'Perfección'. (D) es 'Costo'.",
        unidad: 1, orden: 2, subtema: "1.1 Conceptos de calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué significa 'Conformidad con los Requisitos' (Conformance to Requirements)?",
        opciones: { A: "Que el producto 'cumple' su 'propósito' (uso).", B: "Que el producto 'cumple' (conforma) 'exactamente' lo que 'dice' la 'especificación' (SRS).", C: "Que el producto 'gusta' al usuario (subjetivo).", D: "Que el producto es 'barato'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Apto para el Uso'. (C) es 'Subjetivo'. (D) es 'Costo'.",
        unidad: 1, orden: 3, subtema: "1.1 Conceptos de calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Puede un producto tener 'Alta Calidad' (Apto para el Uso) pero 'Baja Conformidad'?",
        opciones: { A: "No, son lo mismo.", B: "Sí (ej. el 'SRS' estaba 'mal', el producto 'no cumple' el SRS (Baja Conformidad), pero 'sí resuelve' el problema (Alta Calidad/Apto)).", C: "No, si no cumple el SRS, es Baja Calidad.", D: "Sí, pero solo si es 'caro'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 1, orden: 4, subtema: "1.1 Conceptos de calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "La 'Calidad' es 'responsabilidad' de...",
        opciones: { A: "Solo el 'Equipo de Pruebas' (QA).", B: "Solo el 'Programador'.", C: "Solo el 'PM' (Gerente).", D: "*Todo* el 'equipo' (Cultura de Calidad)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son 'silos' (mala práctica).",
        unidad: 1, orden: 5, subtema: "1.1 Conceptos de calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.2 Conceptos de calidad de software.
    {
        pregunta: "¿Qué es la 'Calidad del Software'?",
        opciones: { A: "Es 'solo' la 'ausencia de bugs' (defectos).", B: "Es el 'grado' en que el software 'cumple' los 'Requerimientos Funcionales' (RF) y 'No Funcionales' (RNF).", C: "Es 'solo' qué tan 'rápido' es (Rendimiento).", D: "Es 'solo' qué tan 'bonito' es (Usabilidad)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Correctitud' (parte de la calidad). (C) es 'Rendimiento' (un RNF). (D) es 'Usabilidad' (un RNF).",
        unidad: 1, orden: 6, subtema: "1.2 Conceptos de calidad de software", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es la 'Verificación' (Verification)?",
        opciones: { A: "¿Estamos construyendo el producto 'correcto'? (Validación).", B: "¿Estamos construyendo el producto 'correctamente'? (vs. la 'especificación').", C: "¿Al 'cliente' le 'gusta' el producto?", D: "¿El producto 'no tiene' bugs?" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Validación'. (C) es 'Aceptación'. (D) es 'Perfección'.",
        unidad: 1, orden: 7, subtema: "1.2 Conceptos de calidad de software", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es la 'Validación' (Validation)?",
        opciones: { A: "¿Estamos construyendo el producto 'correcto'? (vs. la 'necesidad' del usuario).", B: "¿Estamos construyendo el producto 'correctamente'? (Verificación).", C: "¿El 'código' está 'limpio'?", D: "¿El 'código' 'compila'?" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Verificación'. (C) es 'Mantenibilidad'. (D) es 'Compilación'.",
        unidad: 1, orden: 8, subtema: "1.2 Conceptos de calidad de software", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es el 'Aseguramiento de la Calidad' (Software Quality Assurance - SQA)?",
        opciones: { A: "Es 'encontrar' bugs (Testing/QC).", B: "Es 'arreglar' bugs (Debugging).", C: "Es un 'conjunto de actividades' (proceso) para 'asegurar' (garantizar) que el 'proceso de desarrollo' *produce* 'calidad'.", D: "Es 'ignorar' los bugs." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (SQA es 'proactivo'/'preventivo'). (A) es 'Control de Calidad' (QC) (reactivo). (B) es 'Debugging'. (D) es mala práctica.",
        unidad: 1, orden: 9, subtema: "1.2 Conceptos de calidad de software", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es el 'Control de Calidad' (Software Quality Control - SQC)?",
        opciones: { A: "Es 'prevenir' bugs (SQA).", B: "Es 'encontrar' (detectar) bugs (ej. 'Testing', 'Revisiones de Código').", C: "Es 'ignorar' bugs.", D: "Es 'arreglar' bugs (Debugging)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'SQA'. (C) es mala práctica. (D) es 'Debugging'.",
        unidad: 1, orden: 10, subtema: "1.2 Conceptos de calidad de software", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.3 Cultura de la calidad.
    {
        pregunta: "¿Qué es la 'Cultura de la Calidad'?",
        opciones: { A: "Es la 'creencia' (mindset) de que la 'calidad' es 'responsabilidad' *solo* del 'equipo de QA'.", B: "Es la 'creencia' (mindset) de que la 'calidad' es 'responsabilidad' *de todos* (equipo completo).", C: "Es 'gastar' 'mucho dinero' en 'pruebas' *al final* del proyecto.", D: "Es 'no' hacer 'pruebas' (para ir 'rápido')." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Cultura de Silos' (mala). (C) es 'Testing' (QC), no 'Cultura'. (D) es 'Baja Calidad'.",
        unidad: 1, orden: 11, subtema: "1.3 Cultura de la calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "En una 'Cultura de Calidad' (ej. DevOps, Agile), ¿cuándo se 'introduce' la 'calidad'?",
        opciones: { A: "Se 'introduce' *al final* (Testing/QA).", B: "Se 'introduce' *desde el inicio* (Shift-Left) (en 'Requerimientos', 'Diseño', 'Código').", C: "Se 'ignora' (no se introduce).", D: "Se 'introduce' *después* del 'release' (Mantenimiento)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Tradicional' (Cascada). (C) es mala práctica. (D) es 'Correctivo'.",
        unidad: 1, orden: 12, subtema: "1.3 Cultura de la calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es 'Shift-Left Testing' (Pruebas Desplazadas a la Izquierda)?",
        opciones: { A: "Es 'mover' las 'actividades de calidad' (pruebas) 'tan temprano' (a la izquierda) como 'sea posible' en el 'ciclo de vida'.", B: "Es 'mover' las 'pruebas' 'al final' (a la derecha) del 'ciclo de vida'.", C: "Es 'eliminar' las 'pruebas'.", D: "Es 'probar' solo el 'lado izquierdo' del 'software'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Tradicional' (Cascada). (C) es mala práctica. (D) es falso.",
        unidad: 1, orden: 13, subtema: "1.3 Cultura de la calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "Una 'Cultura de Calidad' (Agile) prefiere...",
        opciones: { A: "'Prevenir' defectos (SQA).", B: "'Encontrar' defectos (SQC/Testing).", C: "'Arreglar' defectos (Debugging).", D: "Ambas (A) y (B), pero con 'énfasis' en (A)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es el 'ideal'. (B) es 'necesario'. (C) es 'consecuencia'.",
        unidad: 1, orden: 14, subtema: "1.3 Cultura de la calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es la 'Mejora Continua' (Continuous Improvement) (ej. Kaizen, Retrospectivas)?",
        opciones: { A: "Es 'no cambiar' el 'proceso'.", B: "Es 'buscar' (analizar) 'errores' en el 'proceso' (no en las 'personas') para 'mejorarlo' 'iterativamente'.", C: "Es 'culpar' (blaming) a las 'personas' por los 'errores'.", D: "Es 'ignorar' los 'errores'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'estático'. (C) es 'Cultura de Culpa' (mala). (D) es 'negligencia'.",
        unidad: 1, orden: 15, subtema: "1.3 Cultura de la calidad", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.4 Estándares principales para el manejo de calidad del software
    {
        pregunta: "¿Por qué son 'importantes' los 'Estándares' (Standards) (ej. ISO, IEEE) para la 'Calidad'?",
        opciones: { A: "Porque 'garantizan' (100%) un 'producto sin bugs'.", B: "Porque 'proveen' un 'marco de referencia' (framework) y 'mejores prácticas' (best practices) para 'implementar' un 'Proceso de Calidad' (SQA).", C: "Porque 'reemplazan' al 'PM' (Gerente).", D: "Porque 'reemplazan' al 'Equipo de QA'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (no garantizan). (C) y (D) son falsos.",
        unidad: 1, orden: 16, subtema: "1.4 Estándares principales", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "La 'ISO' (International Organization for Standardization) es una 'organización' que crea 'estándares...'",
        opciones: { A: "'Voluntarios' e 'Internacionales'.", B: "'Obligatorios' y 'Locales' (de un país).", C: "'Solo' para 'Software'.", D: "'Solo' para 'Hardware'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (son 'voluntarios'). (C) es falso (es 'general'). (D) es falso.",
        unidad: 1, orden: 17, subtema: "1.4 Estándares principales", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "La 'IEEE' (Institute of Electrical and Electronics Engineers) es una 'organización' que crea 'estándares' (ej. 802.11 WiFi) y...",
        opciones: { A: "También 'estándares' de 'Ingeniería de Software' (ej. IEEE 730 SQA).", B: "Solo 'estándares' de 'Hardware'.", C: "Solo 'estándares' de 'Redes' (WiFi).", D: "Solo 'estándares' de 'Calidad' (ISO 9000)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'incompletos'. (D) es 'ISO'.",
        unidad: 1, orden: 18, subtema: "1.4 Estándares principales", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El 'PMBOK' (del PMI) e 'ITIL' (Service Management) son '...'",
        opciones: { A: "'Estándares' (Standards).", B: "'Marcos de Trabajo' (Frameworks) / 'Cuerpos de Conocimiento' (Bodies of Knowledge).", C: "'Leyes' (Laws).", D: "'Lenguajes' (Languages)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'ISO/IEEE'. (C) es 'Legal'. (D) es 'Python'.",
        unidad: 1, orden: 19, subtema: "1.4 Estándares principales", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El 'propósito' de 'implementar' (certificar) un 'estándar' (ej. ISO 9001) es:",
        opciones: { A: "'Mejorar' el 'proceso' y 'demostrar' (a clientes) un 'compromiso' con la 'calidad'.", B: "'Reemplazar' la 'innovación'.", C: "'Reemplazar' la 'velocidad'.", D: "'Reemplazar' al 'equipo de QA'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 20, subtema: "1.4 Estándares principales", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.4.1 Familia ISO 9000.
    {
        pregunta: "¿Qué es la 'Familia ISO 9000'?",
        opciones: { A: "Es un 'estándar' específico de 'Software' (ISO 90003).", B: "Es una 'familia' de 'estándares' (genéricos) sobre 'Gestión de Calidad' (Quality Management Systems - QMS).", C: "Es un 'estándar' específico de 'Hardware'.", D: "Es un 'estándar' específico de 'Redes'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'ISO 90003' (una *guía* de (B)). (C) y (D) son falsos.",
        unidad: 1, orden: 21, subtema: "1.4.1 Familia ISO 9000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Cuál es el 'estándar' de la 'Familia ISO 9000' que 'contiene los *requisitos*' (el 'qué') y es 'certificable'?",
        opciones: { A: "ISO 9000 (Fundamentos y Vocabulario).", B: "ISO 9001 (Requisitos).", C: "ISO 9004 (Mejora del Desempeño).", D: "ISO 90003 (Guía de Software)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'vocabulario'. (C) es 'mejora'. (D) es 'guía'.",
        unidad: 1, orden: 22, subtema: "1.4.1 Familia ISO 9000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "La 'Familia ISO 9000' se 'enfoca' en...",
        opciones: { A: "La 'calidad' del 'producto' (Testing/QC).", B: "La 'calidad' del 'proceso' (SQA).", C: "La 'velocidad' del 'proceso'.", D: "El 'costo' del 'proceso'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'QC'. (C) y (D) son falsos.",
        unidad: 1, orden: 23, subtema: "1.4.1 Familia ISO 9000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Cuál de los 'principios de gestión de calidad' (ISO 9000) es el *más importante*?",
        opciones: { A: "Enfoque en el Cliente (Customer Focus).", B: "Liderazgo (Leadership).", C: "Mejora (Improvement).", D: "Toma de decisiones basada en evidencia (Evidence-based)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son *otros* principios (todos son importantes, pero (A) es el 'núcleo').",
        unidad: 1, orden: 24, subtema: "1.4.1 Familia ISO 9000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El 'Ciclo PDCA' (Plan-Do-Check-Act) (Planificar-Hacer-Verificar-Actuar) es la 'base' de la 'mejora continua' en ISO 9000.",
        opciones: { A: "Verdadero.", B: "Falso, es la base de 'ISO 12207'.", C: "Falso, es la base de 'ITIL'.", D: "Falso, es la base de 'IEEE 730'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 25, subtema: "1.4.1 Familia ISO 9000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.4.2 Estándar ISO/IEC 90003.
    {
        pregunta: "¿Qué es el 'Estándar ISO/IEC 90003'?",
        opciones: { A: "Es el 'estándar' (genérico) 'certificable' (ISO 9001).", B: "Es una 'guía' (guidelines) para 'aplicar' 'ISO 9001' *específicamente* al 'Software'.", C: "Es el 'estándar' (genérico) de 'vocabulario' (ISO 9000).", D: "Es el 'estándar' (ciclo de vida) 'ISO 12207'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es '9001'. (C) es '9000'. (D) es '12207'.",
        unidad: 1, orden: 26, subtema: "1.4.2 Estándar ISO/IEC 90003", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El 'ISO/IEC 90003' *NO* es un 'estándar certificable' por sí mismo.",
        opciones: { A: "Verdadero (es una 'guía' para certificar 'ISO 9001').", B: "Falso (es 'más' certificable que 'ISO 9001').", C: "Falso (es 'igual' de certificable).", D: "Falso (es 'reemplazo' de 'ISO 9001')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 27, subtema: "1.4.2 Estándar ISO/IEC 90003", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Por qué se 'necesita' 'ISO 90003' (guía de software) si ya existe 'ISO 9001' (genérico)?",
        opciones: { A: "Porque 'ISO 9001' es 'demasiado específico' (habla de 'código').", B: "Porque 'ISO 9001' es 'demasiado genérico' (habla de 'producto') y 'difícil' de 'traducir' a 'software'.", C: "Porque 'ISO 9001' es 'obsoleto'.", D: "Porque 'ISO 90003' es 'más barato'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es 'genérico'). (C) es falso. (D) es falso.",
        unidad: 1, orden: 28, subtema: "1.4.2 Estándar ISO/IEC 90003", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'ISO 90003' provee 'orientación' (guidance) sobre 'cómo' aplicar ISO 9001 a...",
        opciones: { A: "La 'adquisición', 'suministro', 'desarrollo', 'operación' y 'mantenimiento' de 'software'.", B: "Solo la 'operación' (ITIL).", C: "Solo el 'desarrollo' (SDLC).", D: "Solo el 'hardware'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'ITIL'. (C) es 'SDLC'. (D) es falso.",
        unidad: 1, orden: 29, subtema: "1.4.2 Estándar ISO/IEC 90003", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'ISO 90003' *recomienda* el uso de 'ISO/IEC 12207' (Ciclo de Vida).",
        opciones: { A: "Verdadero.", B: "Falso, son 'competencia'.", C: "Falso, 90003 es 'reemplazo' de 12207.", D: "Falso, 12207 es 'reemplazo' de 90003." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 30, subtema: "1.4.2 Estándar ISO/IEC 90003", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.4.3 Estándar ISO/IEC/IEEE 12207.
    {
        pregunta: "¿Qué 'define' el estándar 'ISO/IEC/IEEE 12207'?",
        opciones: { A: "Define el 'Sistema de Gestión de Calidad' (ISO 9001).", B: "Define un 'marco de trabajo' (framework) para los 'Procesos del Ciclo de Vida del Software' (SDLC).", C: "Define los 'requerimientos' del 'Hardware'.", D: "Define la 'Gestión de Servicios' (ITIL)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'ISO 9001'. (C) es falso. (D) es 'ITIL'/'ISO 20000'.",
        unidad: 1, orden: 31, subtema: "1.4.3 Estándar ISO/IEC/IEEE 12207", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'ISO 12207' *no* define 'un' modelo (ej. Cascada), sino 'un conjunto' de 'procesos' (ej. Adquisición, Desarrollo, Mantenimiento) que 'deben' existir.",
        opciones: { A: "Verdadero.", B: "Falso, 'define' el modelo 'Cascada'.", C: "Falso, 'define' el modelo 'Ágil'.", D: "Falso, 'define' el modelo 'en V'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 32, subtema: "1.4.3 Estándar ISO/IEC/IEEE 12207", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El 'ISO 12207' (Ciclo de Vida) y el 'ISO 9001' (Gestión de Calidad) son...",
        opciones: { A: "Competencia (solo se puede usar uno).", B: "Complementarios (12207 'define' los procesos, 9001 'asegura' la calidad de esos procesos).", C: "Idénticos (son lo mismo).", D: "No relacionados." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 1, orden: 33, subtema: "1.4.3 Estándar ISO/IEC/IEEE 12207", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El estándar 'ISO 12207' agrupa los procesos en 3 categorías:",
        opciones: { A: "Principales (Adquisición, Suministro, Desarrollo...), Soporte (Documentación, SQA, Verificación, Validación...) y Organización (Gestión, Infraestructura...).", B: "Rápidos, Medios y Lentos.", C: "Baratos, Medios y Caros.", D: "Fácil, Medio y Difícil." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 34, subtema: "1.4.3 Estándar ISO/IEC/IEEE 12207", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El proceso de 'SQA' (Aseguramiento de Calidad) en 'ISO 12207' es un 'Proceso de...'",
        opciones: { A: "Principal' (Desarrollo).", B: "Soporte' (Support).", C: "Organización' (Management).", D: "No existe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Desarrollo'. (C) es 'Gestión'. (D) es falso.",
        unidad: 1, orden: 35, subtema: "1.4.3 Estándar ISO/IEC/IEEE 12207", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.4.4 Framework ITIL e ISO/IEC 20000
    {
        pregunta: "¿Qué es 'ITIL' (Information Technology Infrastructure Library)?",
        opciones: { A: "Es un 'estándar' (ISO) para 'gestión de calidad' (ISO 9001).", B: "Es un 'marco de trabajo' (framework) de 'mejores prácticas' para la 'Gestión de Servicios de TI' (ITSM).", C: "Es un 'estándar' (ISO) para el 'ciclo de vida' (ISO 12207).", D: "Es un 'estándar' (IEEE) para 'SQA' (IEEE 730)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'ISO 9001'. (C) es 'ISO 12207'. (D) es 'IEEE 730'.",
        unidad: 1, orden: 36, subtema: "1.4.4 Framework ITIL e ISO/IEC 20000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'ITIL' se enfoca en el 'Desarrollo' (SDLC) de *nuevos* proyectos.",
        opciones: { A: "Verdadero.", B: "Falso, ITIL se enfoca en la 'Operación' y 'Servicio' (Mantenimiento) de proyectos *ya existentes*.", C: "Falso, ITIL se enfoca en 'Redes'.", D: "Falso, ITIL se enfoca en 'Bases de Datos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'ISO 12207' / 'PMBOK'. (C) y (D) son falsos.",
        unidad: 1, orden: 37, subtema: "1.4.4 Framework ITIL e ISO/IEC 20000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es 'ISO/IEC 20000'?",
        opciones: { A: "Es el 'estándar formal' (ISO) para la 'Gestión de Servicios de TI' (ITSM).", B: "Es el 'marco de trabajo' (no estándar) de 'Gestión de Servicios de TI' (ITIL).", C: "Es el 'estándar' (ISO) de 'Gestión de Calidad' (ISO 9001).", D: "Es el 'estándar' (ISO) de 'Ciclo de Vida' (ISO 12207)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'ITIL' (el 'cómo'). (A) es 'ISO 20000' (el 'qué' certificable). (C) es 'ISO 9001'. (D) es 'ISO 12207'.",
        unidad: 1, orden: 38, subtema: "1.4.4 Framework ITIL e ISO/IEC 20000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "La relación 'ITIL' e 'ISO 20000' es:",
        opciones: { A: "Son 'competencia' (solo se usa uno).", B: "'ITIL' (el 'framework') es la 'base' (el 'cómo') para 'implementar' 'ISO 20000' (el 'estándar').", C: "Son 'idénticos' (lo mismo).", D: "'ISO 20000' es la 'base' para 'ITIL'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 1, orden: 39, subtema: "1.4.4 Framework ITIL e ISO/IEC 20000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "La 'Gestión de Incidentes' (Incident Management) y 'Gestión de Problemas' (Problem Management) son 'procesos' clave de:",
        opciones: { A: "ITIL / ISO 20000 (Gestión de Servicios).", B: "ISO 9001 (Gestión de Calidad).", C: "ISO 12207 (Desarrollo).", D: "IEEE 730 (SQA)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son otros estándares.",
        unidad: 1, orden: 40, subtema: "1.4.4 Framework ITIL e ISO/IEC 20000", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.5 El estándar IEEE 730 para procesos de aseguramiento de la calidad de software. (Corregido de 370)
    {
        pregunta: "¿Qué 'define' el estándar 'IEEE 730'?",
        opciones: { A: "Define el 'Plan de Aseguramiento de la Calidad del Software' (SQAP).", B: "Define el 'Ciclo de Vida' (SDLC) (ISO 12207).", C: "Define la 'Gestión de Calidad' (QMS) (ISO 9001).", D: "Define la 'Gestión de Servicios' (ITIL)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'ISO 12207'. (C) es 'ISO 9001'. (D) es 'ITIL'.",
        unidad: 1, orden: 41, subtema: "1.5 Estándar IEEE 730 (SQA)", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El 'SQAP' (Plan SQA) definido por 'IEEE 730' es:",
        opciones: { A: "Un 'documento' que 'describe' 'qué' 'actividades de SQA' se 'realizarán' en 'un proyecto'.", B: "Un 'documento' que 'describe' los 'requerimientos' (SRS).", C: "Un 'documento' que 'describe' el 'diseño' (SDS).", D: "Un 'documento' que 'describe' las 'pruebas' (Test Plan)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'SRS'. (C) es 'SDS'. (D) es 'Test Plan' (que es *parte* de (A)).",
        unidad: 1, orden: 42, subtema: "1.5 Estándar IEEE 730 (SQA)", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'IEEE 730' (SQA) se 'enfoca' en el 'proceso' (preventivo), no en el 'producto' (detectivo).",
        opciones: { A: "Verdadero.", B: "Falso, se enfoca en 'probar' (detectar) el 'producto'.", C: "Falso, se enfoca en 'arreglar' (debuggear) el 'producto'.", D: "Falso, se enfoca en 'ignorar' el 'proceso'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'QC/Testing'. (C) es 'Debugging'. (D) es mala práctica.",
        unidad: 1, orden: 43, subtema: "1.5 Estándar IEEE 730 (SQA)", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "El 'SQAP' (IEEE 730) debe 'definir' las 'tareas' (tasks), 'responsabilidades' (roles) y 'herramientas' (tools) de 'SQA'.",
        opciones: { A: "Verdadero.", B: "Falso, solo define 'tareas'.", C: "Falso, solo define 'roles'.", D: "Falso, solo define 'herramientas'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incompletos'.",
        unidad: 1, orden: 44, subtema: "1.5 Estándar IEEE 730 (SQA)", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'IEEE 730' (SQA Plan) es 'complementario' a 'ISO 12207' (SDLC Processes).",
        opciones: { A: "Verdadero.", B: "Falso, son 'competencia'.", C: "Falso, 730 'reemplaza' a 12207.", D: "Falso, 12207 'reemplaza' a 730." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 45, subtema: "1.5 Estándar IEEE 730 (SQA)", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },

    // 1.6 Actividades y tareas del aseguramiento de la calidad de software.
    {
        pregunta: "¿Cuál es la 'actividad' (tarea) *principal* de 'SQA' (Aseguramiento)?",
        opciones: { A: "La 'Planificación' (Crear el 'Plan SQA' - SQAP).", B: "La 'Ejecución' (Correr 'pruebas').", C: "La 'Auditoría' (Revisar el 'proceso').", D: "A y C (Planificar y Auditar el proceso)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (B) es 'QC' (Testing).",
        unidad: 1, orden: 46, subtema: "1.6 Actividades y tareas de SQA", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "¿Qué es una 'Auditoría de SQA' (SQA Audit)?",
        opciones: { A: "Es 'probar' el 'software' (QC).", B: "Es 'revisar' ('auditar') que el 'equipo de desarrollo' esté 'siguiendo' el 'proceso' (ej. el 'SQAP').", C: "Es 'revisar' las 'finanzas' (Costo).", D: "Es 'revisar' el 'tiempo' (Cronograma)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'QC'. (C) y (D) son 'Auditorías de Proyecto'.",
        unidad: 1, orden: 47, subtema: "1.6 Actividades y tareas de SQA", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'Revisar' (Review) y 'Auditar' los 'artefactos' (ej. SRS, SDS, Test Plan) es una 'tarea' de:",
        opciones: { A: "SQA (Aseguramiento de Calidad).", B: "Programación (Implementation).", C: "Gestión (Management).", D: "Diseño (Design)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son los 'auditados', (A) es el 'auditor'.",
        unidad: 1, orden: 48, subtema: "1.6 Actividades y tareas de SQA", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'Definir' (o 'seleccionar') los 'estándares' (ej. 'Coding Standards') que usará el equipo es una 'tarea' de:",
        opciones: { A: "SQA (Aseguramiento de Calidad).", B: "Programación (Implementation).", C: "Cliente (Customer).", D: "PM (Project Manager)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) 'usa' el estándar. (C) y (D) 'aprueban' el estándar.",
        unidad: 1, orden: 49, subtema: "1.6 Actividades y tareas de SQA", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    {
        pregunta: "'SQA' (Aseguramiento) vs 'SQC' (Control/Testing):",
        opciones: { A: "SQA (Preventivo, enfocado en el Proceso); SQC (Detectivo, enfocado en el Producto).", B: "SQA (Detectivo, enfocado en el Producto); SQC (Preventivo, enfocado en el Proceso).", C: "Son lo mismo.", D: "SQA (Programador); SQC (Tester)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es falso (SQA es un rol, SQC es una actividad).",
        unidad: 1, orden: 50, subtema: "1.6 Actividades y tareas de SQA", tituloUnidad: "Conceptos fundamentales de Calidad del software"
    },
    // --- UNIDAD 2: Proceso de aseguramiento de la calidad ---

    // 2.1 La naturaleza del proceso de aseguramiento de la calidad.
    {
        pregunta: "¿Cuál es la 'naturaleza' (objetivo) principal del 'proceso SQA' (Aseguramiento de Calidad)?",
        opciones: { A: "Es 'preventivo' (enfocado en el 'proceso') para 'evitar' que ocurran defectos.", B: "Es 'detectivo' (enfocado en el 'producto') para 'encontrar' defectos (Testing/QC).", C: "Es 'correctivo' (enfocado en 'arreglar' defectos) (Debugging).", D: "Es 'administrativo' (enfocado en 'costos') (PM)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Control de Calidad' (QC). (C) es 'Debugging'. (D) es 'Gestión'.",
        unidad: 2, orden: 51, subtema: "2.1 Naturaleza del proceso SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El SQA (Aseguramiento) se enfoca en el 'Proceso', mientras que el QC (Control) se enfoca en el...",
        opciones: { A: "Proceso (también).", B: "Producto (el software).", C: "Personal (el equipo).", D: "Presupuesto (el costo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es SQA. (C) es 'Recursos'. (D) es 'Costo'.",
        unidad: 2, orden: 52, subtema: "2.1 Naturaleza del proceso SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'naturaleza' del SQA es 'proactiva' (prevenir) en lugar de 'reactiva' (encontrar).",
        opciones: { A: "Verdadero.", B: "Falso, SQA es 'reactivo' (arreglar bugs).", C: "Falso, SQA es 'detectivo' (encontrar bugs).", D: "Falso, SQA es 'administrativo' (ignorar bugs)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Debugging'. (C) es 'QC/Testing'. (D) es mala gestión.",
        unidad: 2, orden: 53, subtema: "2.1 Naturaleza del proceso SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'proceso SQA' eficaz *reduce* el 'costo' total del proyecto al...",
        opciones: { A: "Prevenir' errores (que son 'baratos' de arreglar al inicio) en lugar de 'detectarlos' (que son 'caros' de arreglar al final).", B: "Ignorar' errores.", C: "Añadir' 'más programadores'.", D: "Añadir' 'más features'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala gestión. (C) y (D) 'aumentan' el costo.",
        unidad: 2, orden: 54, subtema: "2.1 Naturaleza del proceso SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'proceso SQA' (preventivo) *elimina* la necesidad de 'QC/Testing' (detectivo).",
        opciones: { A: "Verdadero (si el proceso es perfecto, no hay bugs).", B: "Falso (SQA y QC son 'complementarios').", C: "Verdadero (son lo mismo).", D: "Falso (QC elimina la necesidad de SQA)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (es imposible). (C) es falso. (D) es falso.",
        unidad: 2, orden: 55, subtema: "2.1 Naturaleza del proceso SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.1.1 Análisis de riesgos.
    {
        pregunta: "¿Cuál es el 'rol' del 'Análisis de Riesgos' (Risk Analysis) dentro del 'proceso SQA'?",
        opciones: { A: "Es 'identificar' los 'riesgos' (Amenazas) *del proceso* (ej. 'Requerimientos Ambiguos') que 'afectan' la 'calidad'.", B: "Es 'ignorar' los riesgos.", C: "Es 'aceptar' todos los riesgos.", D: "Es 'probar' (testing) los riesgos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala gestión. (C) es una 'respuesta' (no 'análisis'). (D) es 'testing'.",
        unidad: 2, orden: 56, subtema: "2.1.1 Análisis de riesgos", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Análisis de Riesgos' (SQA) es 'Proactivo' (Preventivo).",
        opciones: { A: "Verdadero.", B: "Falso, es 'Reactivo' (espera al bug).", C: "Falso, es 'Detectivo' (busca el bug).", D: "Falso, es 'Correctivo' (arregla el bug)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Debugging'. (C) es 'QC/Testing'. (D) es 'Debugging'.",
        unidad: 2, orden: 57, subtema: "2.1.1 Análisis de riesgos", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Riesgo' (Risk) se define por su '...' y su '...'",
        opciones: { A: "Nombre y Fecha.", B: "Causa y Efecto.", C: "Probabilidad (Probability) e Impacto (Impact).", D: "Costo y Tiempo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Risk = P * I). (A) es irrelevante. (B) es análisis. (D) son *tipos* de impacto.",
        unidad: 2, orden: 58, subtema: "2.1.1 Análisis de riesgos", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Análisis de Riesgos' (SQA) se 'enfoca' en los 'riesgos del producto' (calidad), mientras que el 'Análisis de Riesgos' (PM) se 'enfoca' en los 'riesgos del proyecto' (costo/tiempo).",
        opciones: { A: "Verdadero.", B: "Falso, SQA se enfoca en 'Costo'.", C: "Falso, PM se enfoca en 'Calidad'.", D: "Falso, son lo mismo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 59, subtema: "2.1.1 Análisis de riesgos", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Plan de Contingencia' es una 'respuesta' (output) del 'Análisis de Riesgos'.",
        opciones: { A: "Verdadero.", B: "Falso, es un 'input' (entrada).", C: "Falso, es un 'proceso'.", D: "Falso, es un 'defecto'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 60, subtema: "2.1.1 Análisis de riesgos", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.1.2 Estimación.
    {
        pregunta: "¿Por qué el 'SQA' (Aseguramiento de Calidad) debe 'participar' en la 'Estimación' del proyecto?",
        opciones: { A: "Porque SQA 'no' cuesta dinero.", B: "Porque SQA 'no' toma tiempo.", C: "Porque las 'actividades de SQA' (revisiones, auditorías, pruebas) 'consumen' 'tiempo' y 'recursos' (costo).", D: "Porque SQA 'define' el 'alcance'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son falsos. (D) es falso.",
        unidad: 2, orden: 61, subtema: "2.1.2 Estimación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Si un 'proyecto' *no* 'estima' (asigna) 'tiempo' para 'SQA/QC', ¿qué 'sucede' (riesgo)?",
        opciones: { A: "El 'proyecto' saldrá 'sin bugs' (perfecto).", B: "El 'proyecto' saldrá 'más rápido' y 'con calidad'.", C: "El 'proyecto' saldrá 'a tiempo', pero 'sin calidad' (con bugs).", D: "El 'proyecto' saldrá 'tarde' (porque QA lo 'atrasa')." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son falsos. (D) es 'echar la culpa' (mala práctica).",
        unidad: 2, orden: 62, subtema: "2.1.2 Estimación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'regla' (general) de 'estimación de esfuerzo' para 'pruebas' (QC) es (tradicionalmente):",
        opciones: { A: "0% (no se estima).", B: "1-5% (muy bajo).", C: "30-50% del 'esfuerzo' (tiempo) de 'desarrollo'.", D: "100% (el mismo tiempo que desarrollo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son 'irreales' (mala práctica). (D) es 'excesivo' (en la mayoría de casos).",
        unidad: 2, orden: 63, subtema: "2.1.2 Estimación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'SQA' (Aseguramiento de Calidad) 'ayuda' a 'mejorar' las 'futuras estimaciones' mediante:",
        opciones: { A: "El 'Análisis de Defectos' (datos históricos).", B: "El 'Análisis de Riesgos'.", C: "La 'Planificación (SQAP)'.", D: "Las 'Auditorías'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'actividades', pero (A) es el 'input' para 'futuras' estimaciones.",
        unidad: 2, orden: 64, subtema: "2.1.2 Estimación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué es 'Calidad' vs 'Costo'?",
        opciones: { A: "A 'mayor' calidad (más SQA/QC), 'mayor' costo (de 'prevención') pero 'menor' costo (de 'fallo').", B: "A 'mayor' calidad, 'menor' costo (total).", C: "A 'menor' calidad, 'menor' costo (total).", D: "No hay relación." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso (a 'mayor' calidad, 'mayor' costo de 'prevención'). (C) es falso (a 'menor' calidad, 'mayor' costo de 'fallo'). (D) es falso.",
        unidad: 2, orden: 65, subtema: "2.1.2 Estimación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.1.3 Planeación.
    {
        pregunta: "¿Qué es la 'Planeación de la Calidad' (SQA Planning)?",
        opciones: { A: "Es 'ejecutar' las pruebas (QC).", B: "Es 'definir' el 'proceso', 'estándares', 'actividades' y 'recursos' de 'SQA' (el 'SQAP').", C: "Es 'definir' el 'cronograma' (Gantt) del 'proyecto'.", D: "Es 'definir' el 'presupuesto' (Costo) del 'proyecto'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Ejecución QC'. (C) es 'PM'. (D) es 'PM'.",
        unidad: 2, orden: 66, subtema: "2.1.3 Planeación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'artefacto' (documento) *principal* de la 'Planeación SQA'?",
        opciones: { A: "El 'SQAP' (Software Quality Assurance Plan).", B: "El 'SRS' (Software Requirements Specification).", C: "El 'Project Plan' (Plan del Proyecto).", D: "El 'Test Plan' (Plan de Pruebas)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Input'. (C) es 'PM'. (D) es *parte* de (A) (o un documento separado *derivado*).",
        unidad: 2, orden: 67, subtema: "2.1.3 Planeación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Planeación SQA' (SQAP) *debe* 'alinearse' con...",
        opciones: { A: "El 'Plan del Proyecto' (general).", B: "Solo con el 'Plan de Riesgos'.", C: "Solo con el 'Plan de Costos'.", D: "Solo con el 'Plan de Alcance'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incompletos'.",
        unidad: 2, orden: 68, subtema: "2.1.3 Planeación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué estándar 'define' el 'contenido' (lo que debe llevar) un 'SQAP'?",
        opciones: { A: "ISO 9001 (QMS).", B: "ISO 12207 (SDLC).", C: "IEEE 730 (SQAP).", D: "ITIL (Servicios)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son otros estándares.",
        unidad: 2, orden: 69, subtema: "2.1.3 Planeación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Planeación SQA' es una 'actividad única' (se hace una vez al inicio).",
        opciones: { A: "Verdadero (en Cascada).", B: "Falso (en Ágil).", C: "Falso (es 'iterativa'; el 'SQAP' debe 'revisarse' y 'actualizarse' durante el proyecto).", D: "Verdadero (en Ágil)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'mala práctica'. (B) y (D) son 'incompletos' (aplica a *ambos*).",
        unidad: 2, orden: 70, subtema: "2.1.3 Planeación", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.1.4 Organización.
    {
        pregunta: "¿Qué es la 'Organización' del equipo de SQA?",
        opciones: { A: "Es 'definir' los 'roles', 'responsabilidades' y 'estructura' (jerarquía) del 'equipo de calidad'.", B: "Es 'definir' el 'cronograma' (Tiempo).", C: "Es 'definir' el 'presupuesto' (Costo).", D: "Es 'definir' el 'alcance' (Scope)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Tiempo'. (C) es 'Costo'. (D) es 'Alcance'.",
        unidad: 2, orden: 71, subtema: "2.1.4 Organización", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es la 'organización' (estructura) *más deseable* para el 'equipo de SQA'?",
        opciones: { A: "El 'equipo SQA' (Auditores) debe ser 'independiente' (organizacionalmente) del 'equipo de Desarrollo' (PM/Developers).", B: "El 'equipo SQA' debe 'reportar' (ser subordinado) al 'PM' (Project Manager).", C: "El 'equipo SQA' debe 'reportar' (ser subordinado) al 'Líder de Desarrollo' (Tech Lead).", D: "No debe 'existir' un equipo SQA (el 'desarrollador' se audita a 'sí mismo')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) crean 'conflicto de interés' (presión por 'tiempo' vs 'calidad'). (D) es 'mala práctica' (falta de 'objetividad').",
        unidad: 2, orden: 72, subtema: "2.1.4 Organización", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Por qué es 'importante' la 'independencia' (Independence) del SQA?",
        opciones: { A: "Para 'garantizar' la 'objetividad' (evitar 'conflicto de interés').", B: "Para 'gastar' más 'dinero'.", C: "Para 'crear' más 'burocracia'.", D: "Para 'retrasar' el proyecto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'consecuencias' (percibidas), no el 'objetivo'.",
        unidad: 2, orden: 73, subtema: "2.1.4 Organización", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "En 'Scrum' (Ágil), ¿existe un 'rol' (organización) de 'SQA' o 'Tester' *separado*?",
        opciones: { A: "Sí, hay un 'rol' formal de 'Tester' (QA).", B: "No, el 'Equipo de Desarrollo' (Development Team) es 'multifuncional' (Cross-functional) y 'colectivamente' 'responsable' de la 'calidad'.", C: "Sí, el 'Scrum Master' (SM) es el 'Tester'.", D: "Sí, el 'Product Owner' (PO) es el 'Tester'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Tradicional'. (C) es falso (SM es 'facilitador'). (D) es falso (PO es 'cliente').",
        unidad: 2, orden: 74, subtema: "2.1.4 Organización", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'organización' de la 'calidad' en 'Ágil' se basa en...",
        opciones: { A: "Un 'equipo externo' (Policía de Calidad) (SQA Tradicional).", B: "La 'calidad integrada' (Built-in Quality) (responsabilidad de *todo* el equipo).", C: "Un 'equipo interno' (QA) 'separado'.", D: "No 'existe' calidad en Ágil." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Tradicional'. (C) es 'Tradicional'. (D) es falso.",
        unidad: 2, orden: 75, subtema: "2.1.4 Organización", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.1.5 Monitoreo y control.
    {
        pregunta: "¿Qué es el 'Monitoreo y Control' del 'Proceso SQA'?",
        opciones: { A: "Es 'medir' (Monitoreo) si el 'proceso' (ej. 'revisiones de código') se 'está siguiendo', y 'actuar' (Control) si 'no' se sigue.", B: "Es 'medir' el 'costo' (CPI).", C: "Es 'medir' el 'tiempo' (SPI).", D: "Es 'ignorar' el proceso." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Control de Costo'. (C) es 'Control de Tiempo'. (D) es mala gestión.",
        unidad: 2, orden: 76, subtema: "2.1.5 Monitoreo y control", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'técnica' de 'Monitoreo SQA' se usa para 'verificar' si el equipo 'sigue' el 'proceso'?",
        opciones: { A: "Pruebas Unitarias (Unit Testing).", B: "Pruebas de Estrés (Stress Testing).", C: "Auditorías de Proceso (Process Audits).", D: "Análisis de Requerimientos (Requirements Analysis)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son 'QC' (pruebas de 'producto'). (D) es 'Análisis'.",
        unidad: 2, orden: 77, subtema: "2.1.5 Monitoreo y control", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Control' (Control) en SQA es una 'acción correctiva' sobre...",
        opciones: { A: "El 'Producto' (el 'bug').", B: "El 'Proceso' (la 'causa raíz' del bug).", C: "El 'Presupuesto' (el 'costo').", D: "El 'Cronograma' (el 'tiempo')." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Debugging'. (C) es 'Control de Costo'. (D) es 'Control de Tiempo'.",
        unidad: 2, orden: 78, subtema: "2.1.5 Monitoreo y control", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Monitoreo SQA' revisa los 'artefactos' (SRS, Diseño) para 'asegurar' que 'cumplan' los 'estándares' (IEEE 730).",
        opciones: { A: "Verdadero.", B: "Falso, SQA solo revisa el 'código'.", C: "Falso, SQA solo revisa el 'costo'.", D: "Falso, SQA solo revisa el 'tiempo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'incompleto' (es QC). (C) y (D) son 'PM'.",
        unidad: 2, orden: 79, subtema: "2.1.5 Monitoreo y control", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Revisión Técnica Formal' (FTR) es una 'técnica' de 'Monitoreo SQA' (y QC).",
        opciones: { A: "Verdadero.", B: "Falso, es 'Programación'.", C: "Falso, es 'Diseño'.", D: "Falso, es 'Gestión'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 80, subtema: "2.1.5 Monitoreo y control", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.1.6 Análisis de defectos/problemas.
    {
        pregunta: "¿Qué es el 'Análisis de Defectos' (Defect Analysis)?",
        opciones: { A: "Es 'encontrar' defectos (Testing).", B: "Es 'arreglar' defectos (Debugging).", C: "Es 'analizar' (estadísticamente) los 'defectos' para 'encontrar' la 'causa raíz' (Root Cause Analysis).", D: "Es 'ignorar' defectos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'QC'. (B) es 'Debugging'. (D) es mala gestión.",
        unidad: 2, orden: 81, subtema: "2.1.6 Análisis de defectos/problemas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Análisis de Defectos' es una 'actividad' de...",
        opciones: { A: "SQA (Preventivo).", B: "QC (Detectivo).", C: "Ambos (SQA usa el 'análisis' (Causa Raíz) para 'mejorar el proceso'; QC lo usa para 'enfocar las pruebas').", D: "PM (Administración)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son 'incompletos'. (D) es 'PM'.",
        unidad: 2, orden: 82, subtema: "2.1.6 Análisis de defectos/problemas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Diagrama de Pareto' (Pareto Chart) (80/20) se usa en 'Análisis de Defectos' para:",
        opciones: { A: "Mostrar 'todos' los defectos 'por igual'.", B: "Identificar el '20%' de 'causas' (ej. módulos) que 'generan' el '80%' de los 'defectos'.", C: "Mostrar la 'causa-efecto' (Ishikawa).", D: "Mostrar el 'cronograma' (Gantt)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'Ishikawa'. (D) es 'Gantt'.",
        unidad: 2, orden: 83, subtema: "2.1.6 Análisis de defectos/problemas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Diagrama Causa-Efecto' (o 'Ishikawa' / 'Espina de Pescado') se usa para:",
        opciones: { A: "Encontrar la 'Causa Raíz' (Root Cause) de un 'defecto' (efecto).", B: "Mostrar la 'distribución' (Pareto).", C: "Mostrar el 'cronograma' (Gantt).", D: "Mostrar el 'costo' (EVM)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Pareto'. (C) es 'Gantt'. (D) es 'EVM'.",
        unidad: 2, orden: 84, subtema: "2.1.6 Análisis de defectos/problemas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Si el 'Análisis de Defectos' (Causa Raíz) revela que el 60% de los bugs son por 'Requerimientos Ambiguos', ¿qué 'acción SQA' (Control) se toma?",
        opciones: { A: "'Culpar' a los 'programadores'.", B: "'Mejorar' el 'proceso' de 'Revisión/Validación' de 'Requerimientos' (Shift-Left).", C: "'Probar' (Test) 'más' al 'final'.", D: "'Ignorar' el análisis." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Cultura de Culpa'. (C) es 'Reactivo' (caro). (D) es mala gestión.",
        unidad: 2, orden: 85, subtema: "2.1.6 Análisis de defectos/problemas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.1.7 Reportes.
    {
        pregunta: "¿Cuál es el 'propósito' de los 'Reportes' de SQA?",
        opciones: { A: "Hacer 'visible' (visible) la 'calidad' (del 'proceso' y 'producto') a los 'stakeholders'.", B: "Culpar' (blame) a los 'programadores'.", C: "Justificar' el 'salario' de SQA.", D: "Reemplazar' las 'pruebas'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es mala cultura. (C) es irrelevante. (D) es falso.",
        unidad: 2, orden: 86, subtema: "2.1.7 Reportes", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Reporte de SQA' (Proceso) *NO* es lo mismo que un 'Reporte de Pruebas' (QC/Producto).",
        opciones: { A: "Verdadero (SQA=Auditorías; QC=Resultados de Pruebas).", B: "Falso (Son lo mismo).", C: "Falso (SQA=Pruebas; QC=Auditorías).", D: "Falso (SQA=Bugs; QC=Proceso)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es al revés. (D) es al revés.",
        unidad: 2, orden: 87, subtema: "2.1.7 Reportes", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'reporte' (métrica) de SQA/QC mide la 'Densidad de Defectos' (Defect Density)?",
        opciones: { A: "('Defectos' / 'Tamaño' (KLOC o Puntos de Función)).", B: "('Defectos' / 'Tiempo').", C: "('Tiempo' / 'Costo').", D: "('Costo' / 'Defectos')." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Tasa de Defectos'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 88, subtema: "2.1.7 Reportes", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'reporte' (métrica) de SQA/QC mide la 'Eficiencia de Remoción de Defectos' (Defect Removal Efficiency - DRE)?",
        opciones: { A: "('Defectos encontrados *antes* del release' / 'Defectos encontrados *antes* + *después*').", B: "('Defectos encontrados *después* del release').", C: "('Defectos' / 'Costo').", D: "('Defectos' / 'Tiempo')." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Defectos en Producción'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 89, subtema: "2.1.7 Reportes", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Reporte de Auditoría SQA' (Audit Report) debe 'reportar'...",
        opciones: { A: "Solo los 'hallazgos positivos'.", B: "Solo los 'hallazgos negativos' (Non-conformances).", C: "Tanto 'hallazgos positivos' como 'negativos' (No Conformidades) y 'recomendaciones'.", D: "Solo 'opiniones' (subjetivo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es incompleto. (B) es incompleto. (D) es mala práctica.",
        unidad: 2, orden: 90, subtema: "2.1.7 Reportes", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.2 Planeación de la calidad de software.
    {
        pregunta: "¿Qué es la 'Planeación de la Calidad' (Quality Planning)?",
        opciones: { A: "Es 'ejecutar' las pruebas (QC).", B: "Es 'definir' el 'proceso', 'estándares', 'actividades' y 'recursos' de 'SQA' (el 'SQAP').", C: "Es 'definir' el 'cronograma' (Gantt) del 'proyecto'.", D: "Es 'definir' el 'presupuesto' (Costo) del 'proyecto'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Ejecución QC'. (C) es 'PM'. (D) es 'PM'.",
        unidad: 2, orden: 91, subtema: "2.2 Planeación de la calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'artefacto' (documento) *principal* de la 'Planeación de la Calidad'?",
        opciones: { A: "El 'SQAP' (Software Quality Assurance Plan).", B: "El 'SRS' (Software Requirements Specification).", C: "El 'Project Plan' (Plan del Proyecto).", D: "El 'Test Plan' (Plan de Pruebas)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Input'. (C) es 'PM'. (D) es *parte* de (A) (o un documento separado *derivado*).",
        unidad: 2, orden: 92, subtema: "2.2 Planeación de la calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Planeación de la Calidad' (SQAP) *debe* 'alinearse' con...",
        opciones: { A: "El 'Plan del Proyecto' (general).", B: "Solo con el 'Plan de Riesgos'.", C: "Solo con el 'Plan de Costos'.", D: "Solo con el 'Plan de Alcance'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incompletos'.",
        unidad: 2, orden: 93, subtema: "2.2 Planeación de la calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué estándar 'define' el 'contenido' (lo que debe llevar) un 'SQAP'?",
        opciones: { A: "ISO 9001 (QMS).", B: "ISO 12207 (SDLC).", C: "IEEE 730 (SQAP).", D: "ITIL (Servicios)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son otros estándares.",
        unidad: 2, orden: 94, subtema: "2.2 Planeación de la calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Planeación de la Calidad' es una 'actividad única' (se hace una vez al inicio).",
        opciones: { A: "Verdadero (en Cascada).", B: "Falso (en Ágil).", C: "Falso (es 'iterativa'; el 'SQAP' debe 'revisarse' y 'actualizarse' durante el proyecto).", D: "Verdadero (en Ágil)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'mala práctica'. (B) y (D) son 'incompletos' (aplica a *ambos*).",
        unidad: 2, orden: 95, subtema: "2.2 Planeación de la calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.3 Técnicas de aseguramiento de la calidad de software.
    {
        pregunta: "¿Qué es una 'Técnica de SQA'?",
        opciones: { A: "Es 'cualquier' 'actividad' (preventiva o detectiva) 'diseñada' para 'mejorar' o 'medir' la 'calidad'.", B: "Es 'solo' 'ejecutar pruebas' (Testing).", C: "Es 'solo' 'escribir código'.", D: "Es 'solo' 'planear' (PM)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'QC'. (C) es 'Implementación'. (D) es 'PM'.",
        unidad: 2, orden: 96, subtema: "2.3 Técnicas de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Las 'Revisiones Técnicas' (Reviews) y 'Auditorías' (Audits) son 'técnicas' de SQA...",
        opciones: { A: "'Estáticas' (no se 'ejecuta' el código).", B: "'Dinámicas' (se 'ejecuta' el código).", C: "'De Costo'.", D: "'De Tiempo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Testing'. (C) y (D) son 'PM'.",
        unidad: 2, orden: 97, subtema: "2.3 Técnicas de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Las 'Pruebas' (Testing) (ej. Funcionales, Estrés) son 'técnicas' de SQA...",
        opciones: { A: "'Estáticas' (no se 'ejecuta' el código).", B: "'Dinámicas' (se 'ejecuta' el código).", C: "'De Costo'.", D: "'De Tiempo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Reviews'. (C) y (D) son 'PM'.",
        unidad: 2, orden: 98, subtema: "2.3 Técnicas de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "'Six Sigma' (Seis Sigma) es una 'técnica' (metodología) de SQA 'estadística' y 'enfocada en el proceso'.",
        opciones: { A: "Verdadero.", B: "Falso, es 'Testing'.", C: "Falso, es 'Programación'.", D: "Falso, es 'Gestión de Proyecto'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 99, subtema: "2.3 Técnicas de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Análisis de Causa Raíz' (Root Cause Analysis) es una 'técnica' de SQA...",
        opciones: { A: "'Preventiva' (para el 'futuro').", B: "'Detectiva' (para el 'presente').", C: "'Correctiva' (para el 'pasado').", D: "'Predictiva' (para el 'futuro')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Testing'. (C) es 'Debugging'. (D) es 'Riesgos'.",
        unidad: 2, orden: 100, subtema: "2.3 Técnicas de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.3.1 Revisiones técnicas.
    {
        pregunta: "¿Qué es una 'Revisión Técnica' (Technical Review)?",
        opciones: { A: "Es 'ejecutar' el 'código' (Testing).", B: "Es una 'reunión' (técnica) para 'evaluar' un 'artefacto' (SRS, Diseño, Código) y 'encontrar' 'defectos'.", C: "Es 'ignorar' el 'código'.", D: "Es 'auditar' el 'proceso' (Auditoría)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Testing'. (C) es mala práctica. (D) es 'Auditoría'.",
        unidad: 2, orden: 101, subtema: "2.3.1 Revisiones técnicas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Revisión Técnica' es una 'técnica de prueba estática' (Static Testing).",
        opciones: { A: "Verdadero.", B: "Falso, es 'Prueba Dinámica' (se ejecuta).", C: "Falso, es 'Prueba de Estrés'.", D: "Falso, es 'Prueba Funcional'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'Dinámicas'.",
        unidad: 2, orden: 102, subtema: "2.3.1 Revisiones técnicas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué es un 'Walkthrough' (Recorrido)?",
        opciones: { A: "Una 'Inspección' (formal).", B: "Una 'Revisión' (informal) 'dirigida' por el 'autor' del artefacto.", C: "Una 'Auditoría' (proceso).", D: "Una 'Prueba' (dinámica)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'formal' (dirigida por 'Moderador'). (C) es 'proceso'. (D) es 'dinámica'.",
        unidad: 2, orden: 103, subtema: "2.3.1 Revisiones técnicas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Peer Review' (Revisión por Pares) (ej. 'Pair Programming' o 'Code Review' en GitHub) es un tipo de 'Revisión Técnica'.",
        opciones: { A: "Verdadero.", B: "Falso, es 'Testing'.", C: "Falso, es 'Gestión'.", D: "Falso, es 'Análisis'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 104, subtema: "2.3.1 Revisiones técnicas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'objetivo' de una 'Revisión Técnica' es 'encontrar' defectos, *no* 'arreglarlos' (en la reunión).",
        opciones: { A: "Verdadero.", B: "Falso, el objetivo es 'arreglarlos' en la reunión.", C: "Falso, el objetivo es 'culpar' al autor.", D: "Falso, el objetivo es 'ignorar' los defectos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'ineficiente'. (C) es 'mala cultura'. (D) es 'mala práctica'.",
        unidad: 2, orden: 105, subtema: "2.3.1 Revisiones técnicas", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.3.2 Auditorías.
    {
        pregunta: "¿Qué es una 'Auditoría' (Audit) de SQA?",
        opciones: { A: "Es 'probar' el 'producto' (Testing/QC).", B: "Es 'revisar' ('auditar') que el 'equipo' esté 'siguiendo' el 'proceso' (SQA).", C: "Es 'revisar' las 'finanzas' (Costo).", D: "Es 'revisar' el 'tiempo' (Cronograma)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'QC'. (C) y (D) son 'Auditorías de Proyecto'.",
        unidad: 2, orden: 106, subtema: "2.3.2 Auditorías", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Auditoría (Audit) vs. Revisión (Review):",
        opciones: { A: "Auditoría (revisa el 'Proceso'); Revisión (revisa el 'Producto'/Artefacto).", B: "Auditoría (revisa el 'Producto'); Revisión (revisa el 'Proceso').", C: "Son lo mismo.", D: "Auditoría (la hace el 'Autor'); Revisión (la hace el 'Auditor')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es al revés.",
        unidad: 2, orden: 107, subtema: "2.3.2 Auditorías", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Quién 'realiza' la 'Auditoría' de SQA?",
        opciones: { A: "El 'Programador' (que está siendo auditado).", B: "Un 'Auditor' (QA) 'independiente' del equipo/proyecto.", C: "El 'Cliente'.", D: "El 'PM'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es el 'Auditado'. (C) y (D) son 'stakeholders' (pueden 'solicitarla').",
        unidad: 2, orden: 108, subtema: "2.3.2 Auditorías", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'resultado' (output) de una 'Auditoría'?",
        opciones: { A: "Un 'Reporte de Auditoría' (con 'No Conformidades').", B: "Un 'Reporte de Pruebas' (con 'Bugs').", C: "El 'Código Fuente'.", D: "El 'SRS'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Testing'. (C) es 'Implementación'. (D) es 'Requerimientos'.",
        unidad: 2, orden: 109, subtema: "2.3.2 Auditorías", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Una 'Auditoría' es una 'técnica estática' (no se ejecuta el código).",
        opciones: { A: "Verdadero.", B: "Falso, es 'dinámica' (se ejecuta).", C: "Falso, es 'correctiva' (arregla).", D: "Falso, es 'preventiva'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Testing'. (C) es 'Debugging'. (D) es el 'objetivo' (no la 'técnica').",
        unidad: 2, orden: 110, subtema: "2.3.2 Auditorías", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.3.3 Inspecciones de código.
    {
        pregunta: "¿Qué es una 'Inspección de Código' (Code Inspection)?",
        opciones: { A: "Es 'ejecutar' el 'código' (Testing).", B: "Es una 'Revisión Técnica Formal' (estática) del 'código fuente'.", C: "Es 'ignorar' el 'código'.", D: "Es 'auditar' el 'proceso'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Testing'. (C) es mala práctica. (D) es 'Auditoría'.",
        unidad: 2, orden: 111, subtema: "2.3.3 Inspecciones de código", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'objetivo' de una 'Inspección de Código'?",
        opciones: { A: "Encontrar 'defectos' (bugs) y 'violaciones de estándares' (standards) *antes* de la 'prueba dinámica'.", B: "'Ejecutar' el código.", C: "'Evaluar' (humillar) al 'programador' (autor).", D: "'Aprobar' el 'presupuesto'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Testing'. (C) es 'mala cultura'. (D) es 'PM'.",
        unidad: 2, orden: 112, subtema: "2.3.3 Inspecciones de código", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Una 'Inspección' (formal) es 'dirigida' por...",
        opciones: { A: "El 'Autor' (programador).", B: "Un 'Moderador' (entrenado).", C: "El 'Cliente'.", D: "El 'PM'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es un 'Walkthrough'. (C) y (D) son 'stakeholders'.",
        unidad: 2, orden: 113, subtema: "2.3.3 Inspecciones de código", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Las 'Inspecciones de Código' (Reviews) son una 'actividad' de...",
        opciones: { A: "SQA (Aseguramiento).", B: "QC (Control).", C: "SQA (Proceso) y QC (Producto).", D: "PM (Gestión)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (SQA 'audita' que se 'hagan'; QC 'ejecuta' la 'inspección').",
        unidad: 2, orden: 114, subtema: "2.3.3 Inspecciones de código", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Code Review' (Pull Request) en 'GitHub' es una 'versión moderna' (menos formal) de una 'Inspección de Código'.",
        opciones: { A: "Verdadero.", B: "Falso, es 'Testing'.", C: "Falso, es 'Auditoría'.", D: "Falso, es 'Costo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 115, subtema: "2.3.3 Inspecciones de código", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.3.4 Pruebas funcionales.
    {
        pregunta: "¿Qué son las 'Pruebas Funcionales' (Functional Testing)?",
        opciones: { A: "Es 'probar' (QC) los 'Requerimientos Funcionales' (RF) (el 'qué' hace el sistema).", B: "Es 'probar' (QC) los 'Requerimientos No Funcionales' (RNF) (el 'cómo' lo hace).", C: "Es 'revisar' (SQA) el 'proceso'.", D: "Es 'revisar' (SQA) el 'código'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Pruebas No Funcionales'. (C) es 'Auditoría'. (D) es 'Inspección'.",
        unidad: 2, orden: 116, subtema: "2.3.4 Pruebas funcionales", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Las 'Pruebas Funcionales' son (generalmente) 'Pruebas de Caja...'",
        opciones: { A: "Blanca' (White-Box) (se ve el 'código').", B: "Negra' (Black-Box) (se ve 'solo' el 'SRS' / 'UI').", C: "Gris' (Gray-Box) (se ve 'un poco' el 'código').", D: "No son pruebas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Pruebas Unitarias' o 'Estructurales'. (C) es 'Gray-Box'. (D) es falso.",
        unidad: 2, orden: 117, subtema: "2.3.4 Pruebas funcionales", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Las 'Pruebas Unitarias' (Unit), 'Integración' (Integration), 'Sistema' (System) y 'Aceptación' (UAT) son 'niveles' de 'Pruebas Funcionales' (y No Funcionales).",
        opciones: { A: "Verdadero.", B: "Falso, son 'técnicas'.", C: "Falso, son 'roles'.", D: "Falso, son 'costos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Caja Negra/Blanca'. (C) es 'Tester'. (D) es 'Costo'.",
        unidad: 2, orden: 118, subtema: "2.3.4 Pruebas funcionales", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "'Probar que el botón de Login (dando usuario/pass correcto) *sí* inicia sesión' es una 'Prueba Funcional'.",
        opciones: { A: "Verdadero.", B: "Falso, es 'Prueba No Funcional'.", C: "Falso, es 'Prueba de Estrés'.", D: "Falso, es 'Auditoría'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) sería 'qué tan *rápido*' inicia. (C) sería 'cuántos' inician. (D) es 'proceso'.",
        unidad: 2, orden: 119, subtema: "2.3.4 Pruebas funcionales", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Las 'Pruebas Funcionales' son una 'actividad' de 'Control de Calidad' (QC).",
        opciones: { A: "Verdadero.", B: "Falso, son 'Aseguramiento de Calidad' (SQA).", C: "Falso, son 'Gestión de Proyecto' (PM).", D: "Falso, son 'Implementación'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'proceso' (preventivo). (C) es 'PM'. (D) es 'Programación'.",
        unidad: 2, orden: 120, subtema: "2.3.4 Pruebas funcionales", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.3.5 Pruebas de estrés.
    {
        pregunta: "¿Qué son las 'Pruebas de Estrés' (Stress Testing)?",
        opciones: { A: "Son 'Pruebas Funcionales' (probar 'qué' hace).", B: "Son 'Pruebas No Funcionales' (probar 'cómo' (RNF) reacciona).", C: "Son 'Revisiones de Código' (Estáticas).", D: "Son 'Auditorías' (Proceso)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Funcional'. (C) es 'Estática'. (D) es 'Auditoría'.",
        unidad: 2, orden: 121, subtema: "2.3.5 Pruebas de estrés", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'objetivo' de las 'Pruebas de Estrés'?",
        opciones: { A: "Ver 'cómo' y 'cuándo' (el 'punto de quiebre') 'falla' el sistema *más allá* de sus 'límites normales'.", B: "Ver 'cómo' 'funciona' el sistema *dentro* de sus 'límites normales' (Pruebas de Carga).", C: "Ver 'cómo' 'funciona' la 'UI' (Usabilidad).", D: "Ver 'cómo' 'funciona' el 'login' (Funcional)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Pruebas de Carga' (Load Testing). (C) es 'Usabilidad'. (D) es 'Funcional'.",
        unidad: 2, orden: 122, subtema: "2.3.5 Pruebas de estrés", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'RNF' (Atributo de Calidad) 'validan' las 'Pruebas de Estrés'?",
        opciones: { A: "Usabilidad (Usability).", B: "Mantenibilidad (Maintainability).", C: "Robustez (Robustness) y Fiabilidad (Reliability).", D: "Funcionalidad (Functionality)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Pruebas de Usabilidad'. (B) es 'Análisis Estático'. (D) es 'Pruebas Funcionales'.",
        unidad: 2, orden: 123, subtema: "2.3.5 Pruebas de estrés", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Las 'Pruebas de Estrés' (Stress Testing) vs 'Pruebas de Carga' (Load Testing):",
        opciones: { A: "Son lo mismo.", B: "Estrés (sobrecargar); Carga (carga normal/esperada).", C: "Estrés (carga normal); Carga (sobrecargar).", D: "Estrés (Funcional); Carga (No Funcional)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso (ambas son 'No Funcionales').",
        unidad: 2, orden: 124, subtema: "2.3.5 Pruebas de estrés", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "'Probar qué pasa si 1000 usuarios entran (límite 100)' o 'quitarle RAM' al servidor, son ejemplos de 'Pruebas de Estrés'.",
        opciones: { A: "Verdadero.", B: "Falso, son 'Pruebas de Carga'.", C: "Falso, son 'Pruebas Funcionales'.", D: "Falso, son 'Pruebas Unitarias'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) sería 'probar con 100 usuarios'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 125, subtema: "2.3.5 Pruebas de estrés", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.3.6 Seis Sigma.
    {
        pregunta: "¿Qué es 'Seis Sigma' (Six Sigma)?",
        opciones: { A: "Es una 'metodología' (disciplina) 'basada en datos' (estadística) para 'eliminar defectos' y 'mejorar procesos'.", B: "Es un 'estándar' de 'redes' (IEEE).", C: "Es un 'estándar' de 'ciclo de vida' (ISO 12207).", D: "Es un 'tipo de prueba' (Testing)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'IEEE'. (C) es 'ISO'. (D) es 'Testing'.",
        unidad: 2, orden: 126, subtema: "2.3.6 Seis Sigma", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es la 'meta' (objetivo) de 'Seis Sigma'?",
        opciones: { A: "Alcanzar '6' (seis) 'defectos' por 'lote'.", B: "Alcanzar '3.4' (tres punto cuatro) 'defectos' por 'millón de oportunidades' (DPMO).", C: "Alcanzar 'cero' (0) 'defectos' (Perfección).", D: "Alcanzar '3.4%' de 'defectos'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 127, subtema: "2.3.6 Seis Sigma", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué significa 'DMAIC' (el 'ciclo' de 'Seis Sigma')?",
        opciones: { A: "Definir, Medir, Analizar, Implementar, Controlar.", B: "Definir, Medir, Analizar, Innovar, Controlar.", C: "Definir, Medir, Analizar, Mejorar (Improve), Controlar.", D: "Diseñar, Medir, Analizar, Implementar, Controlar." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son incorrectos.",
        unidad: 2, orden: 128, subtema: "2.3.6 Seis Sigma", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "'Seis Sigma' (Six Sigma) es una 'técnica' de '...",
        opciones: { A: "SQA' (Aseguramiento/Mejora del Proceso).", B: "QC' (Control/Detección de Producto).", C: "PM' (Gestión de Proyecto).", D: "Implementación' (Código)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 129, subtema: "2.3.6 Seis Sigma", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "'Seis Sigma' (Six Sigma) se 'originó' en '...",
        opciones: { A: "Motorola' (Manufactura).", B: "Google' (Software).", C: "Microsoft' (Software).", D: "Toyota' (Lean)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) y (C) son 'Software'. (D) es 'Lean Manufacturing'.",
        unidad: 2, orden: 130, subtema: "2.3.6 Seis Sigma", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.4. Procesos de aseguramiento de la calidad de software.
    {
        pregunta: "¿Qué es un 'Proceso SQA'?",
        opciones: { A: "Es el 'conjunto' de 'actividades' (pasos) 'definidos' para 'asegurar' la 'calidad'.", B: "Es el 'producto' (software) en sí.", C: "Es el 'defecto' (bug).", D: "Es el 'programador'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Producto'. (C) es 'Defecto'. (D) es 'Rol'.",
        unidad: 2, orden: 131, subtema: "2.4 Procesos de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Proceso SQA' debe estar 'definido', 'documentado' y '...",
        opciones: { A: "Oculto'.", B: "Ser 'comunicado' (conocido) y 'seguido' (auditado).", C: "Ser 'ignorado'.", D: "Ser 'flexible' (cambiar diario)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son malas prácticas.",
        unidad: 2, orden: 132, subtema: "2.4 Procesos de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Proceso SQA' se 'define' en la 'fase' de '...",
        opciones: { A: "Planeación' (en el 'SQAP').", B: "Ejecución'.", C: "Control'.", D: "Cierre'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'hacer'. (C) es 'medir'. (D) es 'cerrar'.",
        unidad: 2, orden: 133, subtema: "2.4 Procesos de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Proceso SQA' se 'ejecuta' (audita, monitorea) en la 'fase' de '...",
        opciones: { A: "Planeación'.", B: "Ejecución' y 'Monitoreo/Control'.", C: "Inicio'.", D: "Cierre'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'definir'. (C) es 'inicio'. (D) es 'cierre'.",
        unidad: 2, orden: 134, subtema: "2.4 Procesos de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'proceso SQA' 'maduro' (ej. CMMI Nivel 5) es 'cuantitativo' (medido) y 'optimizado' (mejora continua).",
        opciones: { A: "Verdadero.", B: "Falso, es 'inicial' (caótico) (Nivel 1).", C: "Falso, es 'repetible' (Nivel 2).", D: "Falso, es 'definido' (Nivel 3)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'niveles inferiores' de 'madurez' (CMMI).",
        unidad: 2, orden: 135, subtema: "2.4 Procesos de SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.5 Los costos e impactos de la mala calidad.
    {
        pregunta: "¿Qué es el 'Costo de la Mala Calidad' (Cost of Poor Quality - CoPQ)?",
        opciones: { A: "Es el 'costo' de 'prevenir' bugs (ej. 'Capacitación', 'SQA').", B: "Es el 'costo' de 'encontrar' bugs (ej. 'Testing', 'Revisiones').", C: "Es el 'costo' (dinero, tiempo, reputación) 'incurrido' *porque* 'hubo' bugs (fallos).", D: "Es el 'costo' (salario) del 'equipo de QA'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Costo de Prevención'. (B) es 'Costo de Evaluación'. (D) es (A) o (B).",
        unidad: 2, orden: 136, subtema: "2.5 Costos e impactos (Mala calidad)", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuáles son los 'dos tipos' de 'Costo de la Mala Calidad' (CoPQ)?",
        opciones: { A: "Prevención y Evaluación (Costos de 'Buena' Calidad).", B: "Fallo Interno (Internal Failure) y Fallo Externo (External Failure).", C: "Fijo y Variable.", D: "Directo e Indirecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) son 'Costos de Buena Calidad'. (C) y (D) son 'tipos de costo'.",
        unidad: 2, orden: 137, subtema: "2.5 Costos e impactos (Mala calidad)", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Fallo Interno' (Internal Failure Cost) es:",
        opciones: { A: "Un 'costo' (ej. 're-trabajo') de un 'bug' 'encontrado' *después* del 'release' (por el cliente).", B: "Un 'costo' (ej. 're-trabajo') de un 'bug' 'encontrado' *antes* del 'release' (por QA).", C: "Un 'costo' de 'prevención' (SQA).", D: "Un 'costo' de 'evaluación' (Testing)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Fallo Externo'. (C) y (D) son 'Buena Calidad'.",
        unidad: 2, orden: 138, subtema: "2.5 Costos e impactos (Mala calidad)", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Fallo Externo' (External Failure Cost) es:",
        opciones: { A: "Un 'costo' (ej. 'soporte', 'pérdida de reputación') de un 'bug' 'encontrado' *después* del 'release' (por el cliente).", B: "Un 'costo' (ej. 're-trabajo') de un 'bug' 'encontrado' *antes* del 'release' (por QA).", C: "Un 'costo' de 'prevención' (SQA).", D: "Un 'costo' de 'evaluación' (Testing)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Fallo Interno'. (C) y (D) son 'Buena Calidad'.",
        unidad: 2, orden: 139, subtema: "2.5 Costos e impactos (Mala calidad)", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'impacto' (costo) *más alto* (peor) de la 'mala calidad'?",
        opciones: { A: "El 'Fallo Externo' (External Failure).", B: "El 'Fallo Interno' (Internal Failure).", C: "El 'Costo de Prevención' (Prevention Cost).", D: "El 'Costo de Evaluación' (Appraisal Cost)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'más baratos' que (A).",
        unidad: 2, orden: 140, subtema: "2.5 Costos e impactos (Mala calidad)", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.6 Roles de las personas en el aseguramiento de la calidad.
    {
        pregunta: "El 'Aseguramiento de la Calidad' (SQA) es 'responsabilidad' de:",
        opciones: { A: "Solo el 'Equipo de QA' (Testers).", B: "*Todo* el 'equipo' (Cultura de Calidad).", C: "Solo el 'Programador'.", D: "Solo el 'PM'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'QC'. (C) es 'Programador'. (D) es 'PM'.",
        unidad: 2, orden: 141, subtema: "2.6 Roles de las personas en SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'rol' del 'Programador' (Developer) en la 'calidad'?",
        opciones: { A: "Escribir 'código limpio' (mantenible) y 'Pruebas Unitarias' (Unit Tests).", B: "Escribir 'Pruebas de Sistema' (System Tests).", C: "'Auditar' el 'proceso'.", D: "'Ignorar' la 'calidad' (solo 'codificar')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'QA'. (C) es 'Auditor SQA'. (D) es mala práctica.",
        unidad: 2, orden: 142, subtema: "2.6 Roles de las personas en SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'rol' del 'Tester' (QA/QC Engineer) en la 'calidad'?",
        opciones: { A: "Es 'responsable' de *toda* la 'calidad'.", B: "Es 'responsable' de 'diseñar' y 'ejecutar' 'pruebas' (Integración, Sistema, Aceptación) para 'encontrar' 'defectos' (QC).", C: "Es 'responsable' de 'escribir' el 'código'.", D: "Es 'responsable' de 'auditar' el 'proceso' (SQA)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Cultura de Silos' (malo). (C) es 'Programador'. (D) es 'Auditor SQA'.",
        unidad: 2, orden: 143, subtema: "2.6 Roles de las personas en SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'rol' del 'Gerente de Proyecto' (PM) en la 'calidad'?",
        opciones: { A: "'Balancear' la 'calidad' (restricción) con 'alcance', 'tiempo' y 'costo', y 'proveer' 'recursos' para SQA/QC.", B: "'Ignorar' la 'calidad' (solo 'tiempo' y 'costo').", C: "'Escribir' 'pruebas'.", D: "'Escribir' 'código'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala gestión. (C) es 'QA'. (D) es 'Programador'.",
        unidad: 2, orden: 144, subtema: "2.6 Roles de las personas en SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'rol' del 'Cliente' (Customer) en la 'calidad'?",
        opciones: { A: "Es 'definir' (claramente) los 'requerimientos' (calidad) y 'realizar' las 'Pruebas de Aceptación' (UAT).", B: "Es 'ignorar' el proceso.", C: "Es 'escribir' el 'código'.", D: "Es 'encontrar' *todos* los 'bugs'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala gestión. (C) es 'Programador'. (D) es 'irreal' (es 'trabajo' de QA).",
        unidad: 2, orden: 145, subtema: "2.6 Roles de las personas en SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.6.1 Ingeniero de calidad.
    {
        pregunta: "¿Qué es un 'Ingeniero de Calidad' (Quality Engineer - QE)?",
        opciones: { A: "Es un 'sinónimo' de 'Tester' (Control de Calidad - QC).", B: "Es un 'rol' (híbrido) que 'combina' 'SQA' (proceso), 'QC' (pruebas) y 'habilidades técnicas' (ej. automatización).", C: "Es un 'sinónimo' de 'Auditor SQA'.", D: "Es un 'sinónimo' de 'Programador' (Developer)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'incompleto'. (C) es 'incompleto'. (D) es 'incorrecto'.",
        unidad: 2, orden: 146, subtema: "2.6.1 Ingeniero de calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Ingeniero de Calidad' (QE) se 'enfoca' *más* en...",
        opciones: { A: "'Prevenir' defectos (SQA) y 'automatizar' (DevOps).", B: "'Encontrar' defectos 'manualmente' (Tester Manual).", C: "'Arreglar' defectos (Programador).", D: "'Planear' el 'costo' (PM)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Tester Manual'. (C) es 'Programador'. (D) es 'PM'.",
        unidad: 2, orden: 147, subtema: "2.6.1 Ingeniero de calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Ingeniero de Automatización de Pruebas' (Test Automation Engineer) es un 'tipo' de 'Ingeniero de Calidad'.",
        opciones: { A: "Verdadero.", B: "Falso, es un 'PM'.", C: "Falso, es un 'Auditor'.", D: "Falso, es un 'Programador'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 148, subtema: "2.6.1 Ingeniero de calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'habilidad' (skill) *distingue* a un 'Ingeniero de Calidad' (QE) de un 'Tester Manual'?",
        opciones: { A: "Habilidad de 'programación' (scripting, automatización).", B: "Habilidad de 'encontrar' bugs (manual).", C: "Habilidad de 'comunicación'.", D: "Habilidad de 'gestión'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Tester Manual'. (C) y (D) son 'habilidades blandas'.",
        unidad: 2, orden: 149, subtema: "2.6.1 Ingeniero de calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Ingeniero de Calidad' (QE) es un 'rol' clave en 'DevOps' y 'Agile'.",
        opciones: { A: "Verdadero.", B: "Falso, solo en 'Cascada'.", C: "Falso, solo en 'ISO 9001'.", D: "Falso, solo en 'ITIL'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 150, subtema: "2.6.1 Ingeniero de calidad", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.6.2 Auditor.
    {
        pregunta: "¿Cuál es el 'rol' (tarea) de un 'Auditor' de SQA?",
        opciones: { A: "Es 'probar' el 'producto' (Testing/QC).", B: "Es 'revisar' ('auditar') que el 'equipo' esté 'siguiendo' el 'proceso' (SQA).", C: "Es 'revisar' las 'finanzas' (Costo).", D: "Es 'revisar' el 'tiempo' (Cronograma)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tester'. (C) y (D) son 'Auditor de Proyecto' (PM).",
        unidad: 2, orden: 151, subtema: "2.6.2 Auditor", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Auditor' debe ser 'independiente' (organizacionalmente) del 'equipo auditado'.",
        opciones: { A: "Verdadero (para 'objetividad').", B: "Falso (debe ser el 'mismo' equipo).", C: "Falso (debe ser el 'PM' del equipo).", D: "Falso (debe ser el 'Cliente')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Revisión por Pares' (no Auditoría). (C) es 'conflicto de interés'. (D) es 'stakeholder'.",
        unidad: 2, orden: 152, subtema: "2.6.2 Auditor", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Auditor' (SQA) 'compara' el 'proceso real' (lo que se 'hace') contra...",
        opciones: { A: "El 'Proceso Planeado' (el 'SQAP' / 'Estándar').", B: "Su 'opinión' (subjetivo).", C: "El 'código' (Testing).", D: "El 'presupuesto' (Costo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'mala práctica'. (C) es 'QC'. (D) es 'PM'.",
        unidad: 2, orden: 153, subtema: "2.6.2 Auditor", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'documento' (output) 'produce' un 'Auditor'?",
        opciones: { A: "El 'Reporte de Auditoría' (con 'No Conformidades').", B: "El 'Reporte de Pruebas' (con 'Bugs').", C: "El 'Código Fuente'.", D: "El 'SRS'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Tester'. (C) es 'Programador'. (D) es 'Analista'.",
        unidad: 2, orden: 154, subtema: "2.6.2 Auditor", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Auditor' (SQA) *no* 'arregla' los 'problemas' (no conformidades).",
        opciones: { A: "Verdadero (solo 'reporta'; el 'equipo' los 'arregla').", B: "Falso (el Auditor 'arregla' el 'proceso').", C: "Falso (el Auditor 'arregla' el 'código').", D: "Falso (el Auditor 'arregla' el 'presupuesto')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'Programador'. (D) es 'PM'.",
        unidad: 2, orden: 155, subtema: "2.6.2 Auditor", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },

    // 2.7 Herramientas para el aseguramiento de la calidad.
    {
        pregunta: "¿Qué 'tipo' de 'herramienta SQA' (preventiva) 'revisa' el 'código fuente' (sin ejecutarlo) en 'busca' de 'malas prácticas'?",
        opciones: { A: "Herramienta de 'Análisis Estático' (Static Analysis) (ej. SonarQube, Lint).", B: "Herramienta de 'Análisis Dinámico' (Dynamic Analysis) (ej. Pruebas Unitarias).", C: "Herramienta de 'Gestión' (Jira).", D: "Herramienta de 'Diseño' (UML)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'QC' (dinámico). (C) es 'Gestión'. (D) es 'Diseño'.",
        unidad: 2, orden: 156, subtema: "2.7 Herramientas para SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'tipo' de 'herramienta SQA/QC' 'gestiona' los 'Casos de Prueba', 'Ejecuciones' y 'Reportes' de 'pruebas'?",
        opciones: { A: "Herramienta de 'Gestión de Pruebas' (Test Management) (ej. TestRail, Zephyr).", B: "Herramienta de 'Análisis Estático' (SonarQube).", C: "Herramienta de 'Control de Versiones' (Git).", D: "Herramienta de 'CI/CD' (Jenkins)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Análisis Estático'. (C) es 'SCM'. (D) es 'CI/CD'.",
        unidad: 2, orden: 157, subtema: "2.7 Herramientas para SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'tipo' de 'herramienta SQA/QC' 'gestiona' el 'ciclo de vida' de los 'defectos' (bugs)?",
        opciones: { A: "Herramienta de 'Gestión de Defectos' (Defect Tracking) (ej. Jira, Bugzilla).", B: "Herramienta de 'Análisis Estático' (SonarQube).", C: "Herramienta de 'Control de Versiones' (Git).", D: "Herramienta de 'CI/CD' (Jenkins)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Análisis Estático'. (C) es 'SCM'. (D) es 'CI/CD'.",
        unidad: 2, orden: 158, subtema: "2.7 Herramientas para SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'tipo' de 'herramienta SQA' (preventiva) 'automatiza' el 'proceso' de 'compilar' y 'probar' (CI)?",
        opciones: { A: "Herramienta de 'CI/CD' (Integración/Entrega Continua) (ej. Jenkins, GitLab CI).", B: "Herramienta de 'Análisis Estático' (SonarQube).", C: "Herramienta de 'Control de Versiones' (Git).", D: "Herramienta de 'Gestión de Defectos' (Jira)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Análisis Estático'. (C) es 'SCM'. (D) es 'Defectos'.",
        unidad: 2, orden: 159, subtema: "2.7 Herramientas para SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    {
        pregunta: "Herramientas como 'Selenium' (Web) o 'Appium' (Móvil) son 'herramientas' de...",
        opciones: { A: "'Automatización de Pruebas' (Test Automation) (QC).", B: "'Gestión de Proyectos' (PM).", C: "'Gestión de Configuración' (SCM).", D: "'Análisis Estático' (SQA)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Jira/Project'. (C) es 'Git'. (D) es 'SonarQube'.",
        unidad: 2, orden: 160, subtema: "2.7 Herramientas para SQA", tituloUnidad: "Proceso de aseguramiento de la calidad"
    },
    // --- UNIDAD 3: Calidad del producto ---

    // 3.1 La naturaleza del aseguramiento de la calidad del producto.
    {
        pregunta: "¿Cuál es la 'naturaleza' del 'Aseguramiento de la Calidad del Producto' (SQA de Producto)?",
        opciones: { A: "Es 'preventivo' (enfocado en el 'proceso') (SQA de Proceso).", B: "Es 'detectivo' (enfocado en el 'producto') (Control de Calidad - QC).", C: "Es 'correctivo' (enfocado en 'arreglar') (Debugging).", D: "Es 'administrativo' (enfocado en 'costos') (PM)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'SQA de Proceso'. (C) es 'Debugging'. (D) es 'PM'.",
        unidad: 3, orden: 161, subtema: "3.1 Naturaleza del SQA (Producto)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'Aseguramiento de la Calidad del Producto' (QC) se enfoca en 'encontrar' defectos *después* de que 'ocurren'.",
        opciones: { A: "Verdadero (Detectivo/Reactivo).", B: "Falso (es 'Preventivo').", C: "Falso (es 'Correctivo').", D: "Falso (es 'Administrativo')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SQA de Proceso'. (C) es 'Debugging'. (D) es 'PM'.",
        unidad: 3, orden: 162, subtema: "3.1 Naturaleza del SQA (Producto)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'Testing' (Pruebas) es la 'actividad principal' del 'Aseguramiento de la Calidad del Producto' (QC).",
        opciones: { A: "Verdadero.", B: "Falso, es la 'Auditoría' (SQA).", C: "Falso, es la 'Estimación' (PM).", D: "Falso, es la 'Programación'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SQA de Proceso'. (C) es 'PM'. (D) es 'Implementación'.",
        unidad: 3, orden: 163, subtema: "3.1 Naturaleza del SQA (Producto)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'naturaleza' del QC (Producto) es 'evaluar' si el 'producto' (software)...",
        opciones: { A: "Cumple' con los 'requerimientos' (especificaciones).", B: "Cumple' con el 'proceso' (auditoría).", C: "Cumple' con el 'presupuesto' (costo).", D: "Cumple' con el 'cronograma' (tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'SQA de Proceso'. (C) es 'PM'. (D) es 'PM'.",
        unidad: 3, orden: 164, subtema: "3.1 Naturaleza del SQA (Producto)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'Aseguramiento de la Calidad del Producto' (QC) 'mide' la calidad, mientras que el 'Aseguramiento de la Calidad del Proceso' (SQA) la 'construye'.",
        opciones: { A: "Verdadero.", B: "Falso, es al revés.", C: "Falso, ambos la 'miden'.", D: "Falso, ambos la 'construyen'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 165, subtema: "3.1 Naturaleza del SQA (Producto)", tituloUnidad: "Calidad del producto"
    },

    // 3.2 Distinciones entre aseguramiento y validación y verificación.
    {
        pregunta: "La 'Verificación' (Verification) responde a:",
        opciones: { A: "¿Estamos construyendo el producto 'correcto'? (Validación).", B: "¿Estamos construyendo el producto 'correctamente'? (vs. 'especificación').", C: "¿Al 'cliente' le 'gusta'?", D: "¿El 'proceso' es 'correcto'?" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Validación'. (C) es 'Aceptación'. (D) es 'SQA'.",
        unidad: 3, orden: 166, subtema: "3.2 Distinciones (SQA, V&V)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'Validación' (Validation) responde a:",
        opciones: { A: "¿Estamos construyendo el producto 'correcto'? (vs. 'necesidad' del usuario).", B: "¿Estamos construyendo el producto 'correctamente'? (Verificación).", C: "¿El 'código' está 'limpio'?", D: "¿El 'código' 'compila'?" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Verificación'. (C) es 'Calidad Interna'. (D) es 'Build'.",
        unidad: 3, orden: 167, subtema: "3.2 Distinciones (SQA, V&V)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'Aseguramiento de la Calidad' (SQA) se enfoca en:",
        opciones: { A: "¿Estamos construyendo el producto 'correcto'? (Validación).", B: "¿Estamos construyendo el producto 'correctamente'? (Verificación).", C: "¿Estamos 'siguiendo' el 'proceso' 'correcto'?", D: "¿Estamos 'arreglando' el 'bug'?" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Validación'. (B) es 'Verificación'. (D) es 'Debugging'.",
        unidad: 3, orden: 168, subtema: "3.2 Distinciones (SQA, V&V)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "'V&V' (Verificación y Validación) son 'actividades' de 'QC' (Control de Calidad).",
        opciones: { A: "Verdadero.", B: "Falso, son 'actividades' de 'SQA' (Aseguramiento).", C: "Falso, son 'actividades' de 'PM' (Gestión).", D: "Falso, son 'actividades' de 'Programación'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Proceso'. (C) es 'Gestión'. (D) es 'Implementación'.",
        unidad: 3, orden: 169, subtema: "3.2 Distinciones (SQA, V&V)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "SQA (Proceso) es 'Preventivo'; V&V (Producto) es 'Detectivo'.",
        opciones: { A: "Verdadero.", B: "Falso, SQA (Detectivo); V&V (Preventivo).", C: "Falso, SQA (Detectivo); V&V (Correctivo).", D: "Falso, SQA (Correctivo); V&V (Preventivo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 170, subtema: "3.2 Distinciones (SQA, V&V)", tituloUnidad: "Calidad del producto"
    },

    // 3.3 Modelos de calidad de producto.
    {
        pregunta: "¿Qué es un 'Modelo de Calidad de Producto' (ej. McCall, Boehm, ISO 25000)?",
        opciones: { A: "Es un 'modelo' (framework) que 'descompone' el concepto 'abstracto' de 'Calidad' en 'atributos' (factores) 'medibles'.", B: "Es un 'modelo' (framework) de 'Ciclo de Vida' (ej. Cascada, Ágil).", C: "Es un 'modelo' (framework) de 'Gestión de Proyecto' (ej. PMBOK).", D: "Es un 'modelo' (framework) de 'Gestión de Servicios' (ej. ITIL)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SDLC'. (C) es 'PM'. (D) es 'ITSM'.",
        unidad: 3, orden: 171, subtema: "3.3 Modelos de calidad de producto", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Para qué 'sirve' un 'Modelo de Calidad'?",
        opciones: { A: "Para 'especificar' (definir) los 'RNF' (Requerimientos No Funcionales) de 'calidad'.", B: "Para 'evaluar' (medir) la 'calidad' del 'producto'.", C: "Ambas (A y B).", D: "Para 'escribir' el 'código'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Planificación'. (B) es 'Control'. (D) es 'Implementación'.",
        unidad: 3, orden: 172, subtema: "3.3 Modelos de calidad de producto", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "Los modelos de calidad (McCall, Boehm, ISO 25000) son 'jerárquicos'.",
        opciones: { A: "Verdadero (Calidad -> Factores -> Criterios -> Métricas).", B: "Falso (son 'planos').", C: "Falso (son 'lineales').", D: "Falso (son 'aleatorios')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 173, subtema: "3.3 Modelos de calidad de producto", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "Un 'Factor' (ej. 'Usabilidad') es un 'atributo de alto nivel' (externo). Un 'Criterio' (ej. 'Aprendizaje') es un 'atributo de bajo nivel' (interno).",
        opciones: { A: "Verdadero.", B: "Falso, es al revés.", C: "Falso, ambos son 'externos'.", D: "Falso, ambos son 'internos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A).",
        unidad: 3, orden: 174, subtema: "3.3 Modelos de calidad de producto", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "Una 'Métrica' (Metric) es una 'medida cuantitativa' (un 'número') que 'mide' un 'Criterio'.",
        opciones: { A: "Verdadero (ej. Criterio='Aprendizaje' -> Métrica='Tiempo (seg) en Tarea 1').", B: "Falso (Métrica mide 'Factor').", C: "Falso (Métrica es 'Factor').", D: "Falso (Métrica es 'Criterio')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 175, subtema: "3.3 Modelos de calidad de producto", tituloUnidad: "Calidad del producto"
    },

    // 3.3.1 Atributos de calidad para el software: internos y externos.
    {
        pregunta: "¿Qué es un 'Atributo de Calidad Externo'?",
        opciones: { A: "Una 'cualidad' (RNF) 'visible' (experimentada) por el 'usuario' (ej. 'Usabilidad', 'Rendimiento').", B: "Una 'cualidad' (RNF) 'visible' *solo* por el 'programador' (ej. 'Mantenibilidad').", C: "Un 'Requerimiento Funcional' (RF).", D: "Un 'bug'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Interno'. (C) es 'RF'. (D) es 'defecto'.",
        unidad: 3, orden: 176, subtema: "3.3.1 Atributos (Internos/Externos)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué es un 'Atributo de Calidad Interno'?",
        opciones: { A: "Una 'cualidad' (RNF) 'visible' (experimentada) por el 'usuario' (ej. 'Usabilidad').", B: "Una 'cualidad' (RNF) 'visible' *solo* por el 'programador' (ej. 'Mantenibilidad', 'Legibilidad').", C: "Un 'Requerimiento Funcional' (RF).", D: "Un 'bug'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Externo'. (C) es 'RF'. (D) es 'defecto'.",
        unidad: 3, orden: 177, subtema: "3.3.1 Atributos (Internos/Externos)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'Usabilidad' (Usability) (facilidad de uso) es un 'Atributo...'",
        opciones: { A: "Externo.", B: "Interno.", C: "Funcional.", D: "No es un atributo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Interno'. (C) es 'RF'. (D) es falso.",
        unidad: 3, orden: 178, subtema: "3.3.1 Atributos (Internos/Externos)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'Mantenibilidad' (Maintainability) (facilidad de modificar) es un 'Atributo...'",
        opciones: { A: "Externo.", B: "Interno.", C: "Funcional.", D: "No es un atributo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Externo'. (C) es 'RF'. (D) es falso.",
        unidad: 3, orden: 179, subtema: "3.3.1 Atributos (Internos/Externos)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Cuál es la 'relación' entre 'Calidad Interna' y 'Calidad Externa'?",
        opciones: { A: "No hay relación.", B: "Una 'buena Calidad Interna' (ej. 'Mantenibilidad') 'habilita' (facilita) una 'buena Calidad Externa' (ej. 'Fiabilidad') a 'largo plazo'.", C: "Una 'mala Calidad Interna' (código espagueti) 'mejora' la 'Calidad Externa' (velocidad).", D: "Son lo mismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 180, subtema: "3.3.1 Atributos (Internos/Externos)", tituloUnidad: "Calidad del producto"
    },

    // 3.3.2 Valoración cualitativa y cuantitativa de la calidad.
    {
        pregunta: "¿Qué es una 'Valoración Cualitativa' de la Calidad?",
        opciones: { A: "Es una 'medición' 'numérica' (ej. '5 segundos', '10 bugs').", B: "Es una 'evaluación' 'descriptiva' (ej. 'rápido', 'lento', 'fácil', 'difícil').", C: "Es una 'métrica'.", D: "Es 'contar' bugs." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Cuantitativa'. (C) es 'Cuantitativa'. (D) es 'Cuantitativa'.",
        unidad: 3, orden: 181, subtema: "3.3.2 Valoración cualitativa/cuantitativa", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué es una 'Valoración Cuantitativa' de la Calidad?",
        opciones: { A: "Es una 'medición' 'numérica' (ej. '5 segundos', '10 bugs') (Métrica).", B: "Es una 'evaluación' 'descriptiva' (ej. 'fácil', 'difícil') (Cualitativa).", C: "Es una 'opinión' (Cualitativa).", D: "Es una 'sensación' (Cualitativa)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'Cualitativas'.",
        unidad: 3, orden: 182, subtema: "3.3.2 Valoración cualitativa/cuantitativa", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'requerimiento' 'El sistema debe ser rápido' es una 'valoración...'",
        opciones: { A: "Cualitativa' (ambigua).", B: "Cuantitativa' (precisa).", C: "Numérica'.", D: "Métrica'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'cuantitativos'.",
        unidad: 3, orden: 183, subtema: "3.3.2 Valoración cualitativa/cuantitativa", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'requerimiento' 'La página debe cargar en < 3 segundos' es una 'valoración...'",
        opciones: { A: "Cualitativa' (ambigua).", B: "Cuantitativa' (medible/verificable).", C: "Subjetiva'.", D: "Inútil'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'rápido'. (C) es 'Cualitativa'. (D) es falso.",
        unidad: 3, orden: 184, subtema: "3.3.2 Valoración cualitativa/cuantitativa", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'objetivo' del 'SQA' es 'convertir' las 'valoraciones cualitativas' (del cliente) en 'métricas cuantitativas' (verificables).",
        opciones: { A: "Verdadero.", B: "Falso, es al revés.", C: "Falso, SQA solo usa 'cualitativas'.", D: "Falso, SQA solo usa 'cuantitativas'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 185, subtema: "3.3.2 Valoración cualitativa/cuantitativa", tituloUnidad: "Calidad del producto"
    },

    // 3.3.3 Modelo de McCall y modelo de Boehm
    {
        pregunta: "¿Qué es el 'Modelo de Calidad de McCall'?",
        opciones: { A: "Es un 'modelo' (antiguo) que 'clasifica' la 'calidad' en 3 'perspectivas' (Operación, Revisión, Transición).", B: "Es un 'modelo' (moderno) (ISO 25000).", C: "Es un 'modelo' de 'costos' (COCOMO).", D: "Es un 'modelo' de 'ciclo de vida' (Cascada)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'ISO 25000'. (C) es 'Boehm' (COCOMO). (D) es 'Cascada'.",
        unidad: 3, orden: 186, subtema: "3.3.3 Modelo de McCall y Boehm", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "En el 'Modelo de McCall', la 'Operación del Producto' (Product Operation) incluye 'factores' (externos) como:",
        opciones: { A: "Correctitud (Correctness), Fiabilidad (Reliability), Usabilidad (Usability).", B: "Mantenibilidad (Maintainability), Testeabilidad (Testability).", C: "Portabilidad (Portability), Reusabilidad (Reusability).", D: "Costo (Cost)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Revisión'. (C) es 'Transición'. (D) es 'Costo'.",
        unidad: 3, orden: 187, subtema: "3.3.3 Modelo de McCall y Boehm", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "En el 'Modelo de McCall', la 'Revisión del Producto' (Product Revision) incluye 'factores' (internos) como:",
        opciones: { A: "Correctitud (Correctness), Fiabilidad (Reliability).", B: "Mantenibilidad (Maintainability), Testeabilidad (Testability), Flexibilidad.", C: "Portabilidad (Portability), Reusabilidad (Reusability).", D: "Costo (Cost)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Operación'. (C) es 'Transición'. (D) es 'Costo'.",
        unidad: 3, orden: 188, subtema: "3.3.3 Modelo de McCall y Boehm", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué es el 'Modelo de Calidad de Boehm'?",
        opciones: { A: "Es un 'modelo' (similar a McCall) 'jerárquico' (Alto Nivel, Nivel Intermedio, Primitivas).", B: "Es un 'modelo' (moderno) (ISO 25000).", C: "Es un 'modelo' de 'costos' (COCOMO).", D: "Es un 'modelo' de 'ciclo de vida' (Espiral)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'ISO 25000'. (C) y (D) son *otros* modelos *también* de Boehm, pero (A) es el 'Modelo de Calidad'.",
        unidad: 3, orden: 189, subtema: "3.3.3 Modelo de McCall y Boehm", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "Tanto 'McCall' como 'Boehm' son 'modelos fijos' (taxonomías) (antiguos), mientras que 'ISO 25000' es 'extensible' (moderno).",
        opciones: { A: "Verdadero.", B: "Falso, McCall es 'moderno'.", C: "Falso, Boehm es 'moderno'.", D: "Falso, ISO 25000 es 'antiguo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 190, subtema: "3.3.3 Modelo de McCall y Boehm", tituloUnidad: "Calidad del producto"
    },

    // 3.3.4 Modelo IEEE 1061
    {
        pregunta: "¿Qué 'define' el estándar 'IEEE 1061'?",
        opciones: { A: "Define un 'Modelo de Calidad' (como McCall).", B: "Define una 'Metodología' (framework) para 'establecer' un 'Sistema de Métricas de Calidad de Software' (Software Quality Metrics Methodology).", C: "Define el 'Plan SQA' (IEEE 730).", D: "Define el 'Ciclo de Vida' (ISO 12207)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'McCall'. (C) es 'IEEE 730'. (D) es 'ISO 12207'.",
        unidad: 3, orden: 191, subtema: "3.3.4 Modelo IEEE 1061", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "'IEEE 1061' *no* 'define' los 'factores' (como McCall), sino que 'define' el 'proceso' para 'crear' tus 'propios' factores y métricas.",
        opciones: { A: "Verdadero.", B: "Falso, 'define' los 'mismos' factores que 'McCall'.", C: "Falso, 'define' los 'mismos' factores que 'ISO 25000'.", D: "Falso, 'no define' 'procesos'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 192, subtema: "3.3.4 Modelo IEEE 1061", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'IEEE 1061' es un 'estándar' (standard).",
        opciones: { A: "Verdadero.", B: "Falso, es un 'modelo' (como McCall).", C: "Falso, es un 'framework' (como ITIL).", D: "Falso, es un 'proceso' (como Scrum)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 193, subtema: "3.3.4 Modelo IEEE 1061", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'objetivo' de 'IEEE 1061' es 'ayudar' a una 'organización' a 'definir' y 'medir' la 'calidad' de 'forma cuantitativa' (métricas).",
        opciones: { A: "Verdadero.", B: "Falso, es 'cualitativa' (subjetiva).", C: "Falso, es 'ignorar' la 'calidad'.", D: "Falso, es 'definir' el 'costo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es mala práctica. (D) es 'Costos'.",
        unidad: 3, orden: 194, subtema: "3.3.4 Modelo IEEE 1061", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "'IEEE 1061' (Metodología de Métricas) es 'complementario' a 'ISO 25000' (Modelo de Calidad).",
        opciones: { A: "Verdadero.", B: "Falso, son 'competencia'.", C: "Falso, 1061 'reemplaza' a 25000.", D: "Falso, 25000 'reemplaza' a 1061." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 195, subtema: "3.3.4 Modelo IEEE 1061", tituloUnidad: "Calidad del producto"
    },

    // 3.3.5 Modelo estandarizado ISO 25000 (conjunto de estándares)
    {
        pregunta: "¿Qué es el 'Estándar ISO/IEC 25000' (SQuaRE)?",
        opciones: { A: "Es el 'estándar' (antiguo) 'fijo' (McCall).", B: "Es el 'estándar moderno' (evolución de ISO 9126) para 'evaluar' la 'Calidad del Producto de Software'.", C: "Es el 'estándar' de 'Gestión de Calidad' (ISO 9001).", D: "Es el 'estándar' de 'Ciclo de Vida' (ISO 12207)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'McCall'. (C) es 'ISO 9001'. (D) es 'ISO 12207'.",
        unidad: 3, orden: 196, subtema: "3.3.5 Modelo ISO 25000 (SQuaRE)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué significa 'SQuaRE' (ISO 25000)?",
        opciones: { A: "Software Quality Requirements and Evaluation (Requisitos y Evaluación de Calidad de Software).", B: "Software Quality Assurance (SQA).", C: "Software Quality Control (SQC).", D: "Software Quality (Calidad de Software)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'SQA'. (C) es 'QC'. (D) es 'Calidad'.",
        unidad: 3, orden: 197, subtema: "3.3.5 Modelo ISO 25000 (SQuaRE)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "El 'Modelo de Calidad' (ISO 25010) de 'ISO 25000' define '8 características' (Factores). ¿Cuáles son?",
        opciones: { A: "Funcionalidad, Rendimiento, Compatibilidad, Usabilidad, Fiabilidad, Seguridad, Mantenibilidad, Portabilidad.", B: "Planear, Hacer, Verificar, Actuar (PDCA).", C: "Inicio, Planificación, Ejecución, Control, Cierre.", D: "Análisis, Diseño, Código, Pruebas." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Mejora'. (C) es 'PMBOK'. (D) es 'SDLC'.",
        unidad: 3, orden: 198, subtema: "3.3.5 Modelo ISO 25000 (SQuaRE)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "'ISO 25000' (SQuaRE) 'reemplaza' al 'estándar' 'ISO 9126'.",
        opciones: { A: "Verdadero.", B: "Falso, '9126' reemplaza a '25000'.", C: "Falso, 'reemplaza' a 'ISO 9001'.", D: "Falso, 'reemplaza' a 'IEEE 730'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 199, subtema: "3.3.5 Modelo ISO 25000 (SQuaRE)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'división' de 'ISO 25000' (SQuaRE) 'ISO 2501n' (ej. 25010) 'define'...",
        opciones: { A: "El 'Modelo de Calidad' (los 'Factores').", B: "Las 'Métricas' (Mediciones).", C: "Los 'Requerimientos' (Especificación).", D: "La 'Evaluación' (Proceso)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'ISO 2502n'. (C) es 'ISO 2503n'. (D) es 'ISO 2504n'.",
        unidad: 3, orden: 200, subtema: "3.3.5 Modelo ISO 25000 (SQuaRE)", tituloUnidad: "Calidad del producto"
    },

    // 3.4 Análisis de causa raíz y prevención de defectos.
    {
        pregunta: "¿Qué es el 'Análisis de Causa Raíz' (Root Cause Analysis - RCA)?",
        opciones: { A: "Es 'encontrar' defectos (Testing).", B: "Es 'arreglar' defectos (Debugging).", C: "Es 'analizar' (investigar) un 'defecto' para 'encontrar' la 'causa fundamental' (raíz) que lo 'originó'.", D: "Es 'ignorar' defectos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'QC'. (B) es 'Debugging'. (D) es mala gestión.",
        unidad: 3, orden: 201, subtema: "3.4 Análisis causa raíz (RCA)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué es la 'Prevención de Defectos' (Defect Prevention)?",
        opciones: { A: "Es 'arreglar' defectos (Debugging).", B: "Es 'encontrar' defectos (Testing).", C: "Es 'cambiar' el 'proceso' (basado en el RCA) para 'evitar' que el 'mismo error' 'vuelva a ocurrir'.", D: "Es 'ignorar' defectos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Correctivo'. (B) es 'Detectivo'. (D) es mala gestión.",
        unidad: 3, orden: 202, subtema: "3.4 Análisis causa raíz (RCA)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'Prevención de Defectos' (basada en RCA) es la 'actividad' *clave* de:",
        opciones: { A: "SQA (Aseguramiento/Preventivo).", B: "QC (Control/Detectivo).", C: "Debugging (Correctivo).", D: "PM (Administrativo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 203, subtema: "3.4 Análisis causa raíz (RCA)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué 'técnica' (herramienta) se usa para el 'Análisis de Causa Raíz'?",
        opciones: { A: "Los '5 Porqués' (5 Whys).", B: "El 'Diagrama de Ishikawa' (Espina de Pescado).", C: "El 'Diagrama de Pareto' (para 'priorizar' qué RCA hacer).", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son herramientas de RCA.",
        unidad: 3, orden: 204, subtema: "3.4 Análisis causa raíz (RCA)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "Si el 'bug' (Defecto) es 'el usuario no puede iniciar sesión', ¿cuál es la 'Causa Raíz' (RCA)?",
        opciones: { A: "El 'síntoma' (el 'bug').", B: "La 'causa' (el 'programador' olvidó 'validar' el 'password').", C: "La 'causa raíz' (el 'proceso' de 'Revisión de Código' (Code Review) 'falló').", D: "El 'arreglo' (el 'parche')." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es 'Síntoma'. (B) es 'Causa'. (C) es 'Causa Raíz' (el 'Proceso'). (D) es 'Arreglo'.",
        unidad: 3, orden: 205, subtema: "3.4 Análisis causa raíz (RCA)", tituloUnidad: "Calidad del producto"
    },

    // 3.5 Métricas y medición de la calidad del producto.
    {
        pregunta: "¿Qué es una 'Métrica' (Metric) de Calidad?",
        opciones: { A: "Es una 'medición cuantitativa' (numérica) de un 'atributo' de 'calidad'.", B: "Es una 'medición cualitativa' (subjetiva).", C: "Es una 'opinión' del 'cliente'.", D: "Es el 'costo' del 'proyecto'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Cualitativa'. (C) es 'Opinión'. (D) es 'Costo'.",
        unidad: 3, orden: 206, subtema: "3.5 Métricas y medición", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué 'mide' la 'Densidad de Defectos' (Defect Density)?",
        opciones: { A: "('Defectos' / 'Tiempo').", B: "('Defectos' / 'Tamaño' (KLOC o Puntos de Función)).", C: "('Defectos' / 'Costo').", D: "('Defectos' / 'Equipo')." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Tasa de Defectos'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 207, subtema: "3.5 Métricas y medición", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué 'mide' la 'Eficiencia de Remoción de Defectos' (DRE)?",
        opciones: { A: "('Defectos encontrados *antes*' / ('Defectos *antes*' + 'Defectos *después*')).", B: "('Defectos encontrados *después*').", C: "('Defectos' / 'Costo').", D: "('Defectos' / 'Tiempo')." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Defectos en Producción'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 208, subtema: "3.5 Métricas y medición", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Qué 'mide' la 'Complejidad Ciclomática' (Cyclomatic Complexity)?",
        opciones: { A: "Mide la 'complejidad' (número de 'caminos') de un 'método' (Calidad Interna).", B: "Mide la 'velocidad' (Rendimiento) (Calidad Externa).", C: "Mide la 'facilidad de uso' (Usabilidad) (Calidad Externa).", D: "Mide la 'seguridad' (Security) (Calidad Externa)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'Externas'.",
        unidad: 3, orden: 209, subtema: "3.5 Métricas y medición", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "Las 'métricas' de 'Cobertura de Código' (Code Coverage) (ej. '80% de líneas cubiertas') miden...",
        opciones: { A: "La 'calidad' del 'código'.", B: "La 'calidad' (exhaustividad) de las 'Pruebas Unitarias'.", C: "La 'velocidad' del 'código'.", D: "La 'seguridad' del 'código'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (código 'cubierto' no es 'código bueno'). (C) es 'Performance'. (D) es 'Security'.",
        unidad: 3, orden: 210, subtema: "3.5 Métricas y medición", tituloUnidad: "Calidad del producto"
    },

    // 3.6 Evaluación de los atributos de calidad del producto: internos, externos.
    {
        pregunta: "¿Cómo se 'evalúan' (miden) los 'Atributos Externos' (ej. 'Usabilidad')?",
        opciones: { A: "Con 'Pruebas Dinámicas' (ej. 'Pruebas de Usabilidad' con usuarios reales).", B: "Con 'Análisis Estático' (ej. SonarQube) (Calidad Interna).", C: "Con 'Revisiones de Código' (Calidad Interna).", D: "Con 'Auditorías de Proceso' (SQA)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'Internos'. (D) es 'Proceso'.",
        unidad: 3, orden: 211, subtema: "3.6 Evaluación de atributos (Int/Ext)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "¿Cómo se 'evalúan' (miden) los 'Atributos Internos' (ej. 'Mantenibilidad')?",
        opciones: { A: "Con 'Pruebas Dinámicas' (ej. 'Pruebas de Usabilidad') (Calidad Externa).", B: "Con 'Análisis Estático' (ej. 'Complejidad Ciclomática') y 'Revisiones de Código'.", C: "Con 'Pruebas de Aceptación' (UAT) (Calidad Externa).", D: "Con 'Pruebas de Carga' (Calidad Externa)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son 'Externos'.",
        unidad: 3, orden: 212, subtema: "3.6 Evaluación de atributos (Int/Ext)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'Evaluación de Calidad del Producto' es una 'actividad' de 'Control de Calidad' (QC).",
        opciones: { A: "Verdadero.", B: "Falso, es 'Aseguramiento de Calidad' (SQA).", C: "Falso, es 'Gestión de Proyecto' (PM).", D: "Falso, es 'Implementación'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Proceso'. (C) es 'Gestión'. (D) es 'Implementación'.",
        unidad: 3, orden: 213, subtema: "3.6 Evaluación de atributos (Int/Ext)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'Calidad Externa' (ej. 'Fiabilidad', 'Rendimiento') es 'consecuencia' (resultado) de la 'Calidad Interna' (ej. 'Mantenibilidad', 'Testeabilidad').",
        opciones: { A: "Verdadero.", B: "Falso, es al revés.", C: "Falso, no tienen relación.", D: "Falso, son lo mismo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 214, subtema: "3.6 Evaluación de atributos (Int/Ext)", tituloUnidad: "Calidad del producto"
    },
    {
        pregunta: "La 'Evaluación' (Medición) de 'Atributos de Calidad' (RNFs) *requiere* que estos sean '...",
        opciones: { A: "Cualitativos' (ej. 'rápido').", B: "Cuantitativos' (ej. '< 2 segundos').", C: "Funcionales' (RFs).", D: "Baratos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'inmedible'. (C) es 'RF'. (D) es 'Costo'.",
        unidad: 3, orden: 215, subtema: "3.6 Evaluación de atributos (Int/Ext)", tituloUnidad: "Calidad del producto"
    },
    // --- UNIDAD 4: Planes de aseguramiento de la calidad ---

    // 4.1 Propósito y alcance.
    {
        pregunta: "¿Cuál es el 'propósito' principal de un 'Plan de Aseguramiento de la Calidad' (SQAP)?",
        opciones: { A: "Es 'definir' (planear) 'cómo' se 'implementará' y 'verificará' la 'calidad' en un proyecto.", B: "Es 'ejecutar' las 'pruebas' (QC).", C: "Es 'arreglar' los 'bugs' (Debugging).", D: "Es 'escribir' los 'requerimientos' (SRS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'QC'. (C) es 'Debugging'. (D) es 'Requerimientos'.",
        unidad: 4, orden: 216, subtema: "4.1 Propósito y alcance", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué estándar 'define' el 'propósito' y 'contenido' (alcance) de un 'SQAP'?",
        opciones: { A: "ISO 9001 (QMS).", B: "ISO 12207 (SDLC).", C: "IEEE 730 (SQAP).", D: "ITIL (Servicios)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son otros estándares.",
        unidad: 4, orden: 217, subtema: "4.1 Propósito y alcance", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'alcance' (Scope) del 'SQAP' (Plan SQA) define:",
        opciones: { A: "Las 'características' (features) del 'software' (Alcance del Producto).", B: "Las 'actividades de SQA' (ej. 'auditorías', 'revisiones') que se 'aplicarán' al 'proyecto'.", C: "El 'costo' del 'proyecto'.", D: "El 'tiempo' del 'proyecto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Alcance del Producto' (SRS). (C) es 'Costo'. (D) es 'Tiempo'.",
        unidad: 4, orden: 218, subtema: "4.1 Propósito y alcance", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'propósito' del 'SQAP' es 'preventivo' (asegurar el 'proceso').",
        opciones: { A: "Verdadero.", B: "Falso, es 'detectivo' (encontrar 'bugs').", C: "Falso, es 'correctivo' (arreglar 'bugs').", D: "Falso, es 'administrativo' (ignorar 'bugs')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'QC' (Testing). (C) es 'Debugging'. (D) es mala gestión.",
        unidad: 4, orden: 219, subtema: "4.1 Propósito y alcance", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'alcance' del 'SQAP' debe 'cubrir' *todo* el 'Ciclo de Vida del Software' (SDLC).",
        opciones: { A: "Verdadero (desde 'Requerimientos' hasta 'Mantenimiento').", B: "Falso, solo cubre 'Pruebas' (Testing).", C: "Falso, solo cubre 'Implementación' (Código).", D: "Falso, solo cubre 'Requerimientos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incompletos'.",
        unidad: 4, orden: 220, subtema: "4.1 Propósito y alcance", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.2 Definiciones y acrónimos.
    {
        pregunta: "¿Qué significa el 'acrónimo' 'SQA'?",
        opciones: { A: "Software Quality Assurance (Aseguramiento de la Calidad del Software).", B: "Software Quality Assessment (Evaluación de Calidad del Software).", C: "Software Quality Application (Aplicación de Calidad de Software).", D: "Software Quality Analysis (Análisis de Calidad de Software)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 221, subtema: "4.2 Definiciones y acrónimos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué significa el 'acrónimo' 'SQC'?",
        opciones: { A: "Software Quality Control (Control de Calidad del Software).", B: "Software Quality Change (Cambio de Calidad de Software).", C: "Software Quality Cost (Costo de Calidad de Software).", D: "Software Quality Code (Código de Calidad de Software)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 222, subtema: "4.2 Definiciones y acrónimos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué significa el 'acrónimo' 'V&V'?",
        opciones: { A: "Verification & Validation (Verificación y Validación).", B: "Version & Validation (Versión y Validación).", C: "Verification & Volatility (Verificación y Volatilidad).", D: "Value & Velocity (Valor y Velocidad)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 223, subtema: "4.2 Definiciones y acrónimos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué significa el 'acrónimo' 'SQAP'?",
        opciones: { A: "Software Quality Assurance Process (Proceso SQA).", B: "Software Quality Assurance Plan (Plan SQA).", C: "Software Quality Assurance Product (Producto SQA).", D: "Software Quality Assurance People (Personas SQA)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son incorrectos.",
        unidad: 4, orden: 224, subtema: "4.2 Definiciones y acrónimos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué significa el 'acrónimo' 'CMMI'?",
        opciones: { A: "Capability Maturity Model Integration (Integración del Modelo de Madurez de Capacidad).", B: "Cost Maturity Model Integration (Integración del Modelo de Madurez de Costo).", C: "Code Maturity Model Integration (Integración del Modelo de Madurez de Código).", D: "Change Maturity Model Integration (Integración del Modelo de Madurez de Cambio)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 225, subtema: "4.2 Definiciones y acrónimos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.3 Proceso de aseguramiento: Actividades, tareas y entregables.
    {
        pregunta: "La 'Actividad' SQA de 'Planificación' tiene como 'Entregable' principal el...",
        opciones: { A: "SQAP (Plan SQA).", B: "SRS (Requerimientos).", C: "Reporte de Auditoría.", D: "Reporte de Pruebas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Input'. (C) y (D) son 'Outputs' de 'Monitoreo'.",
        unidad: 4, orden: 226, subtema: "4.3 Proceso SQA (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Actividad' SQA de 'Monitoreo de Proceso' tiene como 'Tarea' principal la...",
        opciones: { A: "Auditoría de Proceso.", B: "Prueba de Estrés.", C: "Prueba Funcional.", D: "Prueba Unitaria." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'QC' (Producto), no 'SQA' (Proceso).",
        unidad: 4, orden: 227, subtema: "4.3 Proceso SQA (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Actividad' SQA de 'Monitoreo de Proceso' tiene como 'Entregable' principal el...",
        opciones: { A: "SQAP (Plan SQA).", B: "Reporte de Auditoría (con No Conformidades).", C: "Reporte de Pruebas (con Bugs).", D: "SRS (Requerimientos)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Input'. (C) es 'QC'. (D) es 'Input'.",
        unidad: 4, orden: 228, subtema: "4.3 Proceso SQA (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Actividad' SQA de 'Análisis de Defectos' tiene como 'Tarea' principal el...",
        opciones: { A: "Análisis de Causa Raíz (RCA).", B: "Ejecución de Pruebas.", C: "Redacción del SQAP.", D: "Monitoreo del Gantt." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'QC'. (C) es 'Planeación'. (D) es 'PM'.",
        unidad: 4, orden: 229, subtema: "4.3 Proceso SQA (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Entregable' (output) del 'Análisis de Causa Raíz' (RCA) es:",
        opciones: { A: "Un 'Reporte de Bug'.", B: "Un 'Reporte de Recomendación' (para 'mejorar' el 'proceso' y 'prevenir' futuros bugs).", C: "Un 'Plan de Pruebas'.", D: "Un 'Plan de Proyecto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es el 'Input'. (C) es 'QC'. (D) es 'PM'.",
        unidad: 4, orden: 230, subtema: "4.3 Proceso SQA (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.4 Calidad del producto: Actividades, tareas y entregables.
    {
        pregunta: "La 'Calidad del Producto' (QC - Control de Calidad) se enfoca en 'actividades'...",
        opciones: { A: "'Detectivas' (encontrar defectos) (ej. 'Pruebas', 'Revisiones').", B: "'Preventivas' (evitar defectos) (ej. 'Auditorías').", C: "'Correctivas' (arreglar defectos) (ej. 'Debugging').", D: "'Administrativas' (planear) (ej. 'PM')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SQA'. (C) es 'Debugging'. (D) es 'PM'.",
        unidad: 4, orden: 231, subtema: "4.4 Calidad del producto (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Actividad' QC de 'Planificación de Pruebas' tiene como 'Entregable' principal el...",
        opciones: { A: "Test Plan (Plan de Pruebas).", B: "Test Case (Caso de Prueba).", C: "Test Report (Reporte de Pruebas).", D: "Defect Log (Registro de Defectos)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Diseño'. (C) y (D) son 'Ejecución/Cierre'.",
        unidad: 4, orden: 232, subtema: "4.4 Calidad del producto (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Actividad' QC de 'Diseño de Pruebas' tiene como 'Entregable' principal el...",
        opciones: { A: "Test Plan (Plan de Pruebas).", B: "Test Case (Caso de Prueba).", C: "Test Report (Reporte de Pruebas).", D: "Defect Log (Registro de Defectos)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Planificación'. (C) y (D) son 'Ejecución/Cierre'.",
        unidad: 4, orden: 233, subtema: "4.4 Calidad del producto (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Actividad' QC de 'Ejecución de Pruebas' tiene como 'Entregable' principal el...",
        opciones: { A: "Test Plan (Plan de Pruebas).", B: "Test Case (Caso de Prueba).", C: "Defect Log (Registro de Defectos) y Test Report (Reporte de Pruebas).", D: "SQAP (Plan SQA)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Planificación'. (B) es 'Diseño'. (D) es 'SQA'.",
        unidad: 4, orden: 234, subtema: "4.4 Calidad del producto (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Tarea' QC de 'Revisión Técnica' (ej. 'Code Review') es una 'actividad' de 'Prueba...'",
        opciones: { A: "Estática' (no se ejecuta el código).", B: "Dinámica' (se ejecuta el código).", C: "Funcional'.", D: "No Funcional'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Testing'. (C) y (D) son 'tipos' de (B).",
        unidad: 4, orden: 235, subtema: "4.4 Calidad del producto (Act, Tar, Ent)", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.4 Herramientas. (Duplicado)
    {
        pregunta: "¿Qué 'tipo' de 'herramienta' (software) se usa para 'SQA' (Proceso)?",
        opciones: { A: "Herramienta de 'Análisis Estático' (ej. SonarQube).", B: "Herramienta de 'Análisis Dinámico' (ej. Selenium).", C: "Herramienta de 'Gestión de Pruebas' (ej. TestRail).", D: "Herramienta de 'Gestión de Defectos' (ej. Jira)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'QC' (Producto).",
        unidad: 4, orden: 236, subtema: "4.4 Herramientas", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué 'tipo' de 'herramienta' (software) se usa para 'QC' (Producto)?",
        opciones: { A: "Herramienta de 'Análisis Estático' (ej. SonarQube).", B: "Herramienta de 'Análisis Dinámico' (ej. Selenium, JMeter).", C: "Herramienta de 'Gestión de Pruebas' (ej. TestRail).", D: "Todas las anteriores (B y C)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es 'SQA'.",
        unidad: 4, orden: 237, subtema: "4.4 Herramientas", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Herramientas como 'Jira' o 'Bugzilla' se usan para 'QC' (Gestión de Defectos).",
        opciones: { A: "Verdadero.", B: "Falso, son para 'SQA' (Proceso).", C: "Falso, son para 'PM' (Gantt).", D: "Falso, son para 'Código' (Git)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 238, subtema: "4.4 Herramientas", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Herramientas como 'SonarQube' o 'ESLint' se usan para 'SQA' (Análisis Estático).",
        opciones: { A: "Verdadero.", B: "Falso, son para 'QC' (Testing Dinámico).", C: "Falso, son para 'PM' (Gantt).", D: "Falso, son para 'Código' (Git)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 239, subtema: "4.4 Herramientas", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Herramientas como 'Jenkins' o 'GitLab CI' se usan para 'SQA' (CI/CD).",
        opciones: { A: "Verdadero (automatizan el 'proceso' de build y testing).", B: "Falso (son para 'escribir' código).", C: "Falso (son para 'diseñar' UI).", D: "Falso (son para 'gestionar' costos)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 240, subtema: "4.4 Herramientas", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.5 Estándares y convenciones.
    {
        pregunta: "¿Qué es un 'Estándar' (Standard) en SQA?",
        opciones: { A: "Es una 'opinión' (subjetiva) del 'programador'.", B: "Es una 'regla' (formal, ej. ISO, IEEE) o 'guía' (de-facto, ej. 'Google Java Style') 'aprobada'.", C: "Es una 'herramienta' (Jira).", D: "Es un 'bug' (Defecto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'subjetivo'. (C) es 'herramienta'. (D) es 'defecto'.",
        unidad: 4, orden: 241, subtema: "4.5 Estándares y convenciones", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué es una 'Convención' (Convention) (ej. 'Coding Convention')?",
        opciones: { A: "Es un 'estándar' (formal, ISO).", B: "Es un 'acuerdo' (mejor práctica) *interno* del 'equipo' (ej. 'usar camelCase').", C: "Es un 'error' (Bug).", D: "Es una 'herramienta' (Jira)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Estándar Formal'. (C) es 'Bug'. (D) es 'Herramienta'.",
        unidad: 4, orden: 242, subtema: "4.5 Estándares y convenciones", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál es el 'propósito' de usar 'Estándares y Convenciones'?",
        opciones: { A: "Hacer el código 'más lento' y 'difícil' de leer.", B: "Aumentar la 'consistencia', 'legibilidad' y 'mantenibilidad' (Calidad Interna).", C: "Aumentar los 'bugs'.", D: "Hacer el código 'más caro'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son lo opuesto.",
        unidad: 4, orden: 243, subtema: "4.5 Estándares y convenciones", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Proceso SQA' (Auditorías) 'verifica' que el 'equipo' 'siga' los 'estándares' y 'convenciones' definidos.",
        opciones: { A: "Verdadero.", B: "Falso, SQA 'ignora' los estándares.", C: "Falso, SQA 'define' pero 'no verifica'.", D: "Falso, SQA 'solo' 'define' estándares." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 244, subtema: "4.5 Estándares y convenciones", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Herramientas de 'Análisis Estático' (ej. 'Lint', 'SonarQube') se usan para 'automatizar' la 'verificación' de 'Estándares/Convenciones'.",
        opciones: { A: "Verdadero.", B: "Falso, se usan 'Pruebas Dinámicas'.", C: "Falso, se usan 'Pruebas de Estrés'.", D: "Falso, se usan 'Pruebas de Aceptación'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'Pruebas Dinámicas'.",
        unidad: 4, orden: 245, subtema: "4.5 Estándares y convenciones", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.6 Factores de riesgo.
    {
        pregunta: "¿Qué es un 'Factor de Riesgo' (Risk Factor)?",
        opciones: { A: "Es el 'Riesgo' (evento) en sí mismo.", B: "Es la 'Causa Raíz' (Root Cause) o 'fuente' (source) de un 'Riesgo'.", C: "Es el 'Impacto' (Impact) del riesgo.", D: "Es el 'Plan de Contingencia'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Riesgo'. (C) es 'Impacto'. (D) es 'Respuesta'.",
        unidad: 4, orden: 246, subtema: "4.6 Factores de riesgo", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Requerimiento Ambiguo' (ej. 'rápido') es un 'Factor de Riesgo' para la 'Calidad'.",
        opciones: { A: "Verdadero (Riesgo: 'construir el producto incorrecto').", B: "Falso (es un 'Riesgo', no un 'Factor').", C: "Falso (es un 'Impacto').", D: "Falso (es un 'Plan')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 247, subtema: "4.6 Factores de riesgo", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Un 'Equipo Inexperto' (en la tecnología) es un 'Factor de Riesgo'.",
        opciones: { A: "Verdadero (Riesgo: 'baja calidad', 'retrasos').", B: "Falso (es un 'Riesgo', no un 'Factor').", C: "Falso (es un 'Impacto').", D: "Falso (es un 'Plan')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 248, subtema: "4.6 Factores de riesgo", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "La 'Alta Volatilidad' (cambios constantes) es un 'Factor de Riesgo'.",
        opciones: { A: "Verdadero (Riesgo: 'Scope Creep', 're-trabajo').", B: "Falso (es un 'Riesgo', no un 'Factor').", C: "Falso (es un 'Impacto').", D: "Falso (es un 'Plan')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 249, subtema: "4.6 Factores de riesgo", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Análisis de Riesgos' (PM) se enfoca en 'Factores de Riesgo' del 'Proyecto' (Alcance, Tiempo, Costo).",
        opciones: { A: "Verdadero.", B: "Falso, se enfoca en 'Producto' (Calidad).", C: "Falso, se enfoca en 'Proceso' (SQA).", D: "Verdadero, y también en (B) y (C)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son 'incompletos'.",
        unidad: 4, orden: 250, subtema: "4.6 Factores de riesgo", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.7 Calendario y recursos.
    {
        pregunta: "¿Qué es el 'Calendario' (Schedule) del 'Plan SQA'?",
        opciones: { A: "Es 'cuándo' (fechas) se 'realizarán' las 'actividades de SQA' (ej. 'Auditorías', 'Revisiones').", B: "Es 'cuándo' (fechas) se 'entregará' el 'producto' (Release Plan).", C: "Es 'quién' (personas) 'realizará' las 'actividades de SQA'.", D: "Es 'cuánto' ('dinero') 'costarán' las 'actividades de SQA'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Release Plan'. (C) es 'Recursos SQA'. (D) es 'Costo SQA'.",
        unidad: 4, orden: 251, subtema: "4.7 Calendario y recursos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Calendario de SQA' debe estar 'integrado' con el 'Calendario del Proyecto' (Gantt).",
        opciones: { A: "Verdadero.", B: "Falso, SQA es 'independiente' del proyecto.", C: "Falso, SQA 'no' tiene 'calendario'.", D: "Falso, SQA 'solo' tiene 'costo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 252, subtema: "4.7 Calendario y recursos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Qué son los 'Recursos' del 'Plan SQA'?",
        opciones: { A: "Son las 'personas' (ej. 'Auditores', 'Testers'), 'herramientas' (ej. 'Jira', 'SonarQube') y 'presupuesto' (ej. '$') 'asignados' a 'calidad'.", B: "Son 'solo' las 'personas'.", C: "Son 'solo' las 'herramientas'.", D: "Son 'solo' el 'presupuesto'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incompletos'.",
        unidad: 4, orden: 253, subtema: "4.7 Calendario y recursos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Calendario' (Tiempo) y los 'Recursos' (Costo) de SQA/QC son 'costos' de la 'Buena Calidad' (Prevención/Evaluación).",
        opciones: { A: "Verdadero.", B: "Falso, son 'Costos de Mala Calidad' (Fallos).", C: "Falso, SQA 'no' cuesta dinero.", D: "Falso, SQA 'no' toma tiempo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Mala Calidad'. (C) es falso. (D) es falso.",
        unidad: 4, orden: 254, subtema: "4.7 Calendario y recursos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Si el 'Calendario' del proyecto se 'acorta' (Crashing), ¿qué pasa con los 'Recursos' de SQA?",
        opciones: { A: "Se 'reducen' (menos tiempo para probar).", B: "Se 'mantienen' (igual tiempo para probar).", C: "Se 'ignoran'.", D: "Se 'incrementan' (más pruebas en paralelo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos (o malas prácticas).",
        unidad: 4, orden: 255, subtema: "4.7 Calendario y recursos", tituloUnidad: "Planes de aseguramiento de la calidad"
    },

    // 4.8 Registros del aseguramiento de la calidad.
    {
        pregunta: "¿Qué es un 'Registro de Calidad' (Quality Record)?",
        opciones: { A: "Es el 'SQAP' (el 'Plan').", B: "Es la 'evidencia' (documento) 'objetiva' de que una 'actividad de SQA' (ej. auditoría, revisión) se 'realizó'.", C: "Es el 'código fuente'.", D: "Es el 'software' final." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es el 'Plan'. (C) es el 'Producto'. (D) es el 'Producto'.",
        unidad: 4, orden: 256, subtema: "4.8 Registros del SQA", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Cuál de los siguientes *NO* es un 'Registro de Calidad'?",
        opciones: { A: "Reporte de Auditoría.", B: "Minuta (Acta) de Revisión Técnica.", C: "Reporte de Pruebas (Test Report).", D: "El 'Plan de Proyecto' (Project Plan)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son 'evidencia' (Registros). (D) es el 'Plan' (Línea Base).",
        unidad: 4, orden: 257, subtema: "4.8 Registros del SQA", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "¿Para qué sirven los 'Registros de Calidad' (ej. Reporte de Auditoría)?",
        opciones: { A: "Para 'demostrar' (evidencia) 'conformidad' (compliance) con el 'proceso' (ej. ISO 9001).", B: "Para 'ignorar' los 'problemas'.", C: "Para 'reemplazar' las 'pruebas'.", D: "Para 'reemplazar' el 'código'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala gestión. (C) y (D) son falsos.",
        unidad: 4, orden: 258, subtema: "4.8 Registros del SQA", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "El 'Registro de Defectos' (Defect Log) (ej. en Jira) es un 'Registro de Calidad' (QC).",
        opciones: { A: "Verdadero.", B: "Falso, es un 'Plan'.", C: "Falso, es un 'Riesgo'.", D: "Falso, es un 'Costo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Plan'. (C) es 'Riesgo'. (D) es 'Costo'.",
        unidad: 4, orden: 259, subtema: "4.8 Registros del SQA", tituloUnidad: "Planes de aseguramiento de la calidad"
    },
    {
        pregunta: "Los 'Registros de Calidad' (ej. Reportes de Pruebas, Registros de Defectos) se usan como 'Datos Históricos' (Lecciones Aprendidas) para 'mejorar' (estimar) 'futuros' proyectos.",
        opciones: { A: "Verdadero.", B: "Falso, se 'destruyen' (borran) al 'finalizar' el proyecto.", C: "Falso, 'no' sirven para 'estimar'.", D: "Falso, 'solo' sirven para 'culpar' (blame)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala práctica. (C) es falso. (D) es mala cultura.",
        unidad: 4, orden: 260, subtema: "4.8 Registros del SQA", tituloUnidad: "Planes de aseguramiento de la calidad"
    }
];