// ID del curso
export const ID_ADMIN_PROYECTOS_SOFTWARE = "administracion-proyectos-software";

// Array de preguntas
export const preguntasAdminProyectosSoftware = [
    // --- UNIDAD 1: Introducción a la administración de proyectos de software ---

    // 1.1 Naturaleza de los proyectos de software
    {
        pregunta: "¿Qué es un 'Proyecto'?",
        opciones: { A: "Es un 'esfuerzo temporal' (con inicio y fin) para crear un 'producto, servicio o resultado único'.", B: "Es una 'operación continua' (del día a día) que nunca termina.", C: "Es solo la 'idea' de un producto, sin un plan.", D: "Es el 'mantenimiento' de un sistema ya existente." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La clave es 'temporal' y 'único'. (B) y (D) son 'Operaciones', no 'Proyectos'. (C) es solo una idea.",
        unidad: 1, orden: 1, subtema: "1.1 Naturaleza de los proyectos de software", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué característica hace que los proyectos de 'software' sean *únicos* o 'especiales'?",
        opciones: { A: "Son 'físicos' y 'visibles' (como construir un puente).", B: "Son 'intangibles' (invisibles), 'complejos' y tienen 'alta volatilidad' (cambios).", C: "Nunca cambian una vez que se definen.", D: "Son baratos y rápidos de hacer." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La 'invisibilidad' y la 'alta volatilidad' (cambios) son los mayores retos. (A) es lo opuesto. (C) es falso (es alta volatilidad). (D) es falso.",
        unidad: 1, orden: 2, subtema: "1.1 Naturaleza de los proyectos de software", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "El 'software' (producto) es 'intangible', lo que significa que...",
        opciones: { A: "Es 'fácil' de medir el 'progreso' (ej. 50% de líneas escritas).", B: "Es 'difícil' medir el 'progreso real' (un 90% completo puede tardar otro 90% en terminarse).", C: "No se puede 'tocar' (físico).", D: "B y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (C) es la definición literal, y (B) es la *consecuencia* administrativa de esa intangibilidad. (A) es falso.",
        unidad: 1, orden: 3, subtema: "1.1 Naturaleza de los proyectos de software", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Alta Volatilidad' en proyectos de software se refiere a:",
        opciones: { A: "Que los 'requerimientos' (lo que el cliente quiere) 'cambian constantemente'.", B: "Que el 'hardware' (servidor) se 'cae' constantemente.", C: "Que el 'código' es 'inestable' (tiene bugs).", D: "Que el 'software' es 'rápido' (volátil)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es uno de los mayores retos (visto en 'Ingeniería de Requerimientos'). (B) es Fiabilidad. (C) es Calidad. (D) es un error conceptual.",
        unidad: 1, orden: 4, subtema: "1.1 Naturaleza de los proyectos de software", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué es la 'Administración de Proyectos de Software' (APSW)?",
        opciones: { A: "Es 'programar' el software.", B: "Es 'probar' el software.", C: "Es 'planear, monitorear y controlar' los recursos (personas, tiempo, dinero) para 'mitigar' la complejidad y volatilidad.", D: "Es 'diseñar' la base de datos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son roles 'técnicos', (C) es el rol 'administrativo'.",
        unidad: 1, orden: 5, subtema: "1.1 Naturaleza de los proyectos de software", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.2 Modelos de desarrollo de software: el papel de la administración
    {
        pregunta: "¿Qué es un 'Modelo de Desarrollo de Software' (SDLC)?",
        opciones: { A: "Es el 'lenguaje de programación' (Python, Java).", B: "Es el 'marco de trabajo' (framework) que define las 'fases' (qué) y el 'orden' (cuándo) del desarrollo.", C: "Es el 'rol' del administrador (PM).", D: "Es el 'software' terminado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. Cascada, Ágil/Scrum). (A) es la herramienta. (C) es un rol. (D) es el producto.",
        unidad: 1, orden: 6, subtema: "1.2 Modelos de desarrollo (Rol Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es el 'papel' de la 'administración' (PM) en el SDLC?",
        opciones: { A: "Elegir el 'modelo' (ej. Cascada o Ágil) 'adecuado' para el proyecto y 'gestionar' (administrar) ese proceso.", B: "Escribir 'todo' el código.", C: "Probar 'todo' el software.", D: "Pagar por el software." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es rol técnico. (C) es QA. (D) es el Cliente/Sponsor.",
        unidad: 1, orden: 7, subtema: "1.2 Modelos de desarrollo (Rol Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "En un modelo 'Cascada' (Waterfall), ¿cómo es el 'papel de la administración'?",
        opciones: { A: "Es 'flexible' y 'adaptativo' (Ágil).", B: "Es 'rígido' y enfocado en 'planear todo al inicio' y 'controlar el cambio' (Control).", C: "Es 'inexistente' (el equipo se auto-gestiona).", D: "Es 'técnico' (el PM programa)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Ágil. (C) es Ágil (parcialmente). (D) es falso.",
        unidad: 1, orden: 8, subtema: "1.2 Modelos de desarrollo (Rol Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "En un modelo 'Ágil' (Scrum), ¿cómo es el 'papel de la administración' (Scrum Master)?",
        opciones: { A: "Es 'rígido' y 'dictatorial' (Cascada).", B: "Es un 'líder servicial' (servant-leader) enfocado en 'facilitar' al equipo y 'remover impedimentos'.", C: "Es 'asignar tareas' (Project Manager tradicional).", D: "Es 'escribir' los requerimientos (Product Owner)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Cascada. (C) es Cascada (el equipo Ágil se auto-asigna). (D) es el PO.",
        unidad: 1, orden: 9, subtema: "1.2 Modelos de desarrollo (Rol Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Por qué el 'modelo de desarrollo' (SDLC) *afecta* a la 'administración'?",
        opciones: { A: "Porque define 'qué' (fases) debe 'administrar' (controlar) el PM.", B: "No afecta, la administración es siempre igual.", C: "Porque define el 'salario' del PM.", D: "Porque define el 'lenguaje' de programación." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (Cascada vs Ágil son opuestos). (C) y (D) son falsos.",
        unidad: 1, orden: 10, subtema: "1.2 Modelos de desarrollo (Rol Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.2.1 Los modelos tradicionales
    {
        pregunta: "¿Qué es un 'Modelo Tradicional' (Predictivo)?",
        opciones: { A: "Es un modelo 'flexible' y 'adaptativo' (Ágil).", B: "Es un modelo 'secuencial' y 'rígido' (ej. Cascada) que asume que los 'requerimientos' son 'estables'.", C: "Es un modelo 'mixto'.", D: "Es un modelo 'orientado a objetos'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Ágil. (C) es Mixto. (D) es un paradigma, no un modelo de proceso.",
        unidad: 1, orden: 11, subtema: "1.2.1 Los modelos tradicionales", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es el 'Modelo Tradicional' *más* conocido?",
        opciones: { A: "Scrum (Ágil).", B: "Kanban (Ágil).", C: "Cascada (Waterfall).", D: "Modelo en V (V-Model)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (D) es una *variante* de Cascada (enfocada en Testing). (A) y (B) son Ágiles.",
        unidad: 1, orden: 12, subtema: "1.2.1 Los modelos tradicionales", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es la *desventaja* principal del 'Modelo en Cascada' (Waterfall)?",
        opciones: { A: "Es 'muy flexible' (permite cambios).", B: "Es 'muy rápido' (entrega valor pronto).", C: "Es 'muy rígido' (no maneja bien la 'volatilidad' (cambio) de requerimientos).", D: "No requiere 'documentación'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (es rígido). (B) es falso (el valor se entrega *solo al final*). (D) es falso (requiere *mucha* documentación).",
        unidad: 1, orden: 13, subtema: "1.2.1 Los modelos tradicionales", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿En qué tipo de proyecto *sí* funcionaría bien un 'Modelo Tradicional'?",
        opciones: { A: "En un 'proyecto innovador' (Start-up) donde los requerimientos *no se conocen*.", B: "En un 'proyecto con requerimientos *estables* y *bien definidos* (ej. 'migrar un sistema existente').", C: "En un 'proyecto de software' (que son volátiles).", D: "En 'ningún' proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (C) requieren 'Modelos Ágiles'. (D) es falso.",
        unidad: 1, orden: 14, subtema: "1.2.1 Los modelos tradicionales", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué es el 'Modelo en V' (V-Model)?",
        opciones: { A: "Es un 'Modelo Ágil' (Scrum).", B: "Es una 'variación' del 'Modelo en Cascada' que 'enfatiza' la 'relación' entre las 'fases de desarrollo' y las 'fases de prueba'.", C: "Es un 'Modelo Mixto'.", D: "Es un 'Modelo de Prototipos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Requerimientos (V-izquierda) se valida con Pruebas de Aceptación (V-derecha)). (A) y (C) son falsos. (D) es Iterativo.",
        unidad: 1, orden: 15, subtema: "1.2.1 Los modelos tradicionales", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.2.2 Las metodologías ágiles
    {
        pregunta: "¿Qué es una 'Metodología Ágil' (Agile)?",
        opciones: { A: "Es un 'modelo tradicional' (rígido) (Cascada).", B: "Es un 'enfoque' (Mindset) 'iterativo' e 'incremental' que 'acepta' (abraza) el 'cambio' (volatilidad).", C: "Es un 'lenguaje de programación'.", D: "Es un 'software' de gestión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) y (D) son falsos.",
        unidad: 1, orden: 16, subtema: "1.2.2 Las metodologías ágiles", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es el 'Manifiesto Ágil' (Agile Manifesto)?",
        opciones: { A: "Un 'documento' (creado en 2001) que define los '4 valores' y '12 principios' de Agile.", B: "Un 'software' (Jira).", C: "Un 'modelo' (Cascada).", D: "Un 'libro' de PMBOK." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es una herramienta. (C) es lo opuesto. (D) es gestión tradicional.",
        unidad: 1, orden: 17, subtema: "1.2.2 Las metodologías ágiles", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "El Manifiesto Ágil valora 'Software funcionando' sobre...",
        opciones: { A: "Colaboración con el cliente.", B: "Respuesta al cambio.", C: "Documentación extensiva.", D: "Individuos e interacciones." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son *otros* valores del manifiesto.",
        unidad: 1, orden: 18, subtema: "1.2.2 Las metodologías ágiles", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuáles son los *dos* 'marcos de trabajo' (frameworks) Ágiles *más populares*?",
        opciones: { A: "Cascada (Waterfall) y Modelo en V.", B: "Scrum y Kanban.", C: "RUP y XP (Extreme Programming).", D: "PMBOK y PRINCE2." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son Tradicionales. (C) son Ágiles, pero (B) son los más populares. (D) son Tradicionales (PMI).",
        unidad: 1, orden: 19, subtema: "1.2.2 Las metodologías ágiles", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿En qué tipo de proyecto *sí* funcionaría bien 'Ágil'?",
        opciones: { A: "En un 'proyecto innovador' (Start-up) donde los requerimientos *no se conocen* (alta volatilidad).", B: "En un 'proyecto con requerimientos *estables* y *fijos* (baja volatilidad).", C: "En un 'proyecto' donde el 'cliente' *no* quiere participar.", D: "En 'ningún' proyecto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es para 'Cascada'. (C) es un error (Agile *requiere* alta participación del cliente). (D) es falso.",
        unidad: 1, orden: 20, subtema: "1.2.2 Las metodologías ágiles", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.2.3 Los modelos mixtos
    {
        pregunta: "¿Qué es un 'Modelo Mixto' (Híbrido)?",
        opciones: { A: "Es '100% Cascada'.", B: "Es '100% Ágil'.", C: "Es una 'combinación' de 'Modelos Tradicionales' (ej. Cascada) y 'Modelos Ágiles' (ej. Scrum).", D: "Es un 'Modelo Lógico' (Prolog)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son 'puros'. (D) es un paradigma.",
        unidad: 1, orden: 21, subtema: "1.2.3 Los modelos mixtos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Por qué usaría una empresa un 'Modelo Mixto'?",
        opciones: { A: "Para 'aprovechar' lo 'mejor de ambos mundos' (ej. 'planificación' de Cascada + 'flexibilidad' de Ágil).", B: "Porque es 'más simple' que los puros.", C: "Porque es 'más rápido' que Ágil.", D: "Porque es 'más rígido' que Cascada." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (es más complejo). (C) es falso. (D) es falso.",
        unidad: 1, orden: 22, subtema: "1.2.3 Los modelos mixtos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "Un ejemplo de Modelo Mixto es 'Wagile' (Waterfall-Agile), que consiste en:",
        opciones: { A: "Hacer *todo* el 'Análisis' y 'Diseño' al 'inicio' (Cascada), pero hacer la 'Implementación' en 'Sprints' (Ágil).", B: "Hacer *todo* en 'Sprints' (Ágil puro).", C: "Hacer *todo* en 'Fases' (Cascada puro).", D: "No hacer nada." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Ágil. (C) es Cascada. (D) es falso.",
        unidad: 1, orden: 23, subtema: "1.2.3 Los modelos mixtos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "Un ejemplo de Modelo Mixto es 'Scrumfall' (Scrum-Waterfall), que es:",
        opciones: { A: "Es lo 'mismo' que 'Wagile'.", B: "Es 'Scrum' (Ágil) 'dentro' de 'Cascada' (Tradicional).", C: "Es 'Cascada' 'dentro' de 'Scrum'.", D: "Es 'Scrum' (Ágil) puro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (son similares, pero (B) es la definición). (C) y (D) son falsos.",
        unidad: 1, orden: 24, subtema: "1.2.3 Los modelos mixtos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es el *riesgo* de un 'Modelo Mixto' (Híbrido)?",
        opciones: { A: "Que *no* tiene riesgos, es perfecto.", B: "Que puede tomar 'lo peor' de ambos mundos (ej. 'rigidez' de Cascada + 'caos' de Ágil).", C: "Que es 'demasiado flexible'.", D: "Que es 'demasiado rápido'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son falsos.",
        unidad: 1, orden: 25, subtema: "1.2.3 Los modelos mixtos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.3 Los roles y tareas en los procesos de desarrollo de software
    {
        pregunta: "¿Qué es un 'Rol' (Role) en un proceso de software?",
        opciones: { A: "Es el 'nombre' de una 'persona' (ej. 'Juan Pérez').", B: "Es el 'sombrero' (responsabilidad) que una 'persona' asume (ej. 'Programador', 'Tester').", C: "Es el 'software' (Jira).", D: "Es el 'modelo' (Cascada)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es la 'persona'. (C) es la 'herramienta'. (D) es el 'proceso'.",
        unidad: 1, orden: 26, subtema: "1.3 Roles y tareas", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Puede una 'persona' desempeñar 'múltiples roles'?",
        opciones: { A: "No, nunca (1 persona = 1 rol).", B: "Sí, especialmente en 'equipos pequeños' (ej. el 'Programador' también es 'Tester').", C: "Solo en 'Cascada'.", D: "Solo en 'Ágil'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son falsos (pasa en ambos).",
        unidad: 1, orden: 27, subtema: "1.3 Roles y tareas", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'tarea' (task) de 'Escribir el SRS' (Especificación) pertenece al rol de:",
        opciones: { A: "Programador (Developer).", B: "Analista de Requerimientos (o Analista de Negocio).", C: "Tester (QA).", D: "Administrador de Base de Datos (DBA)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) implementa. (C) prueba. (D) diseña la BBDD.",
        unidad: 1, orden: 28, subtema: "1.3 Roles y tareas", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'tarea' (task) de 'Diseñar la Arquitectura' (Design) pertenece al rol de:",
        opciones: { A: "Arquitecto de Software (o Programador Senior).", B: "Analista de Requerimientos.", C: "Tester (QA).", D: "Cliente (Customer)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) define el 'qué'. (C) prueba. (D) paga.",
        unidad: 1, orden: 29, subtema: "1.3 Roles y tareas", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "Los roles se dividen (generalmente) en dos grandes categorías:",
        opciones: { A: "Roles 'Fáciles' y 'Difíciles'.", B: "Roles 'Administrativos' (Gestión) y 'Técnicos' (Desarrollo).", C: "Roles 'Importantes' y 'No Importantes'.", D: "Roles 'Internos' y 'Externos' (Cliente)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) son falsos. (D) es otra clasificación (Stakeholders).",
        unidad: 1, orden: 30, subtema: "1.3 Roles y tareas", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.3.1 Roles administrativos
    {
        pregunta: "¿Qué es un 'Rol Administrativo' (Management Role)?",
        opciones: { A: "Un rol enfocado en 'escribir código' (Técnico).", B: "Un rol enfocado en 'planear, organizar y controlar' el proyecto (Gestión).", C: "Un rol enfocado en 'probar' (QA).", D: "Un rol enfocado en 'diseñar' (Arquitecto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son 'Roles Técnicos'.",
        unidad: 1, orden: 31, subtema: "1.3.1 Roles administrativos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es el 'Rol Administrativo' *principal* en un 'Modelo Tradicional' (Cascada)?",
        opciones: { A: "El 'Administrador de Proyecto' (Project Manager - PM).", B: "El 'Scrum Master' (SM).", C: "El 'Dueño del Producto' (Product Owner - PO).", D: "El 'Programador Líder' (Tech Lead)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son roles 'Ágiles' (Scrum). (D) es un rol 'Técnico'.",
        unidad: 1, orden: 32, subtema: "1.3.1 Roles administrativos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "En 'Scrum' (Ágil), ¿quién es el *dueño* del 'presupuesto' y 'define' (administra) los 'requerimientos' (Product Backlog)?",
        opciones: { A: "El 'Scrum Master' (SM).", B: "El 'Dueño del Producto' (Product Owner - PO).", C: "El 'Administrador de Proyecto' (PM).", D: "El 'Equipo' (Team)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) administra el 'proceso'. (C) es un rol tradicional (no existe en Scrum puro). (D) administra la 'ejecución' (Sprint).",
        unidad: 1, orden: 33, subtema: "1.3.1 Roles administrativos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "En 'Scrum' (Ágil), ¿quién es el *dueño* del 'proceso' Scrum (facilita las ceremonias, remueve impedimentos)?",
        opciones: { A: "El 'Scrum Master' (SM).", B: "El 'Dueño del Producto' (Product Owner - PO).", C: "El 'Administrador de Proyecto' (PM).", D: "El 'Equipo' (Team)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) administra el 'producto'. (C) es rol tradicional. (D) administra la 'ejecución'.",
        unidad: 1, orden: 34, subtema: "1.3.1 Roles administrativos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es la 'tarea' principal de un 'Administrador de Proyecto' (PM) tradicional?",
        opciones: { A: "Escribir código.", B: "Crear el 'Plan del Proyecto' (Project Plan), 'controlar' el 'Alcance, Costo y Tiempo' (Triple Restricción).", C: "Probar el software.", D: "Definir los requerimientos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es rol técnico. (C) es QA. (D) es Analista (aunque el PM lo 'supervisa').",
        unidad: 1, orden: 35, subtema: "1.3.1 Roles administrativos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.3.2 Roles técnicos
    {
        pregunta: "¿Qué es un 'Rol Técnico' (Technical Role)?",
        opciones: { A: "Un rol enfocado en 'planear' y 'controlar' (Gestión).", B: "Un rol enfocado en 'construir' (diseñar, programar, probar) el producto.", C: "Un rol enfocado en 'vender' (Marketing).", D: "Un rol enfocado en 'pagar' (Cliente)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Administrativo'. (C) y (D) son 'Stakeholders' externos.",
        unidad: 1, orden: 36, subtema: "1.3.2 Roles técnicos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál de los siguientes *NO* es un 'Rol Técnico'?",
        opciones: { A: "Programador (Developer).", B: "Analista de Requerimientos (Business Analyst).", C: "Tester (QA Engineer).", D: "Administrador de Proyecto (Project Manager)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son roles 'técnicos' (de construcción). (D) es 'administrativo'.",
        unidad: 1, orden: 37, subtema: "1.3.2 Roles técnicos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es la 'tarea' principal del 'Arquitecto de Software'?",
        opciones: { A: "Definir el 'diseño de alto nivel' (componentes, tecnologías, RNF) del sistema.", B: "Definir el 'presupuesto' (Costo).", C: "Definir el 'cronograma' (Tiempo).", D: "Probar los 'botones' (UI)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son del PM. (D) es de QA/Tester.",
        unidad: 1, orden: 38, subtema: "1.3.2 Roles técnicos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es la 'tarea' principal del 'Programador' (Developer)?",
        opciones: { A: "Escribir el 'SRS' (Requerimientos).", B: "Traducir el 'Diseño' (Especificación Técnica) a 'código funcional'.", C: "Diseñar el 'Plan de Pruebas'.", D: "Controlar el 'presupuesto'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es del Analista. (C) es de QA. (D) es del PM.",
        unidad: 1, orden: 39, subtema: "1.3.2 Roles técnicos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Cuál es la 'tarea' principal del 'Tester' (QA Engineer)?",
        opciones: { A: "Escribir el 'código' del producto.", B: "Escribir el 'SRS' (Requerimientos).", C: "'Diseñar' y 'ejecutar' 'Casos de Prueba' para 'encontrar defectos' (bugs).", D: "Definir la 'arquitectura'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es del Programador. (B) es del Analista. (D) es del Arquitecto.",
        unidad: 1, orden: 40, subtema: "1.3.2 Roles técnicos", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.4 Las fases de la administración de proyectos de software
    {
        pregunta: "¿Cuál es la 'triple restricción' (Iron Triangle) de la administración de proyectos?",
        opciones: { A: "Programador, Tester, Cliente.", B: "Alcance (Scope), Costo (Cost), Tiempo (Time).", C: "Hardware, Software, Red.", D: "Análisis, Diseño, Pruebas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son roles. (C) son componentes. (D) son fases técnicas.",
        unidad: 1, orden: 41, subtema: "1.4 Fases de la admón.", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "El 'trabajo' del Administrador de Proyecto (PM) es 'balancear' la 'Triple Restricción' para entregar...",
        opciones: { A: "El 'Alcance' máximo, en el 'Tiempo' mínimo, al 'Costo' mínimo (y con 'Calidad').", B: "Solo el 'Alcance' (sin importar costo/tiempo).", C: "Solo el 'Tiempo' (sin importar alcance/costo).", D: "Solo el 'Costo' (sin importar alcance/tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos (están desbalanceados).",
        unidad: 1, orden: 42, subtema: "1.4 Fases de la admón.", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Calidad' (Quality) a veces se incluye en el 'Triángulo de Hierro' (Iron Triangle). ¿Cómo se relaciona?",
        opciones: { A: "La 'Calidad' es 'independiente' del Alcance, Costo y Tiempo.", B: "La 'Calidad' (el 'centro' del triángulo) está 'restringida' por el Alcance, Costo y Tiempo.", C: "La 'Calidad' es lo 'opuesto' al 'Alcance'.", D: "La 'Calidad' es lo 'mismo' que el 'Costo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 1, orden: 43, subtema: "1.4 Fases de la admón.", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "Si el 'Cliente' quiere 'más Alcance' (features), ¿qué debe 'negociar' (balancear) el PM?",
        opciones: { A: "Nada, solo se añade (Scope Creep).", B: "Debe 'aumentar' el 'Costo' (más dinero) o el 'Tiempo' (más plazo), o 'reducir' la 'Calidad'.", C: "Debe 'reducir' el 'Costo' y el 'Tiempo'.", D: "Debe 'ignorar' al Cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Scope Creep'. (C) es imposible. (D) es mala práctica.",
        unidad: 1, orden: 44, subtema: "1.4 Fases de la admón.", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Administración de Proyectos' (Project Management) es...",
        opciones: { A: "Lo 'mismo' que el 'Ciclo de Vida del Software' (SDLC).", B: "Una 'capa de gestión' (gestión) que 'envuelve' al 'Ciclo de Vida del Software' (ejecución).", C: "Es 'menos' importante que el SDLC.", D: "Es 'solo' crear un cronograma (Gantt)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es incompleto (es solo 'Planear').",
        unidad: 1, orden: 45, subtema: "1.4 Fases de la admón.", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.4.1 Las fases genéricas de la administración
    {
        pregunta: "¿Cuáles son las '5 fases genéricas' (Grupos de Procesos) de la Administración de Proyectos (según el PMBOK)?",
        opciones: { A: "Inicio, Planificación, Ejecución, Monitoreo y Control, Cierre.", B: "Análisis, Diseño, Implementación, Pruebas, Mantenimiento.", C: "Requerimientos, Diseño, Código, Pruebas.", D: "Scrum, Kanban, XP, Cascada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son 'fases técnicas' (SDLC). (D) son 'modelos'.",
        unidad: 1, orden: 46, subtema: "1.4.1 Fases genéricas (Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué se hace en la fase de 'Inicio' (Initiation)?",
        opciones: { A: "Se 'crea' el 'Project Charter' (Acta de Constitución) y se 'identifica' a los 'Stakeholders'.", B: "Se 'crea' el 'Plan detallado' (Cronograma, Presupuesto).", C: "Se 'ejecuta' el 'trabajo' (escribir código).", D: "Se 'cierra' el 'proyecto' (lecciones aprendidas)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Planificación'. (C) es 'Ejecución'. (D) es 'Cierre'.",
        unidad: 1, orden: 47, subtema: "1.4.1 Fases genéricas (Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué se hace en la fase de 'Planificación' (Planning)?",
        opciones: { A: "Se 'autoriza' el proyecto (Inicio).", B: "Se 'detalla' el 'Alcance', 'Tiempo' (Cronograma), 'Costo' (Presupuesto) y 'Riesgos'.", C: "Se 'ejecuta' el 'trabajo' (Ejecución).", D: "Se 'mide' el 'progreso' (Monitoreo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Inicio'. (C) es 'Ejecución'. (D) es 'Monitoreo'.",
        unidad: 1, orden: 48, subtema: "1.4.1 Fases genéricas (Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué se hace en la fase de 'Ejecución' (Execution)?",
        opciones: { A: "Se 'autoriza' el proyecto (Inicio).", B: "Se 'detalla' el 'Plan' (Planificación).", C: "Se 'realiza' el 'trabajo' (ej. programar) y se 'gestiona' al equipo.", D: "Se 'mide' el 'progreso' (Monitoreo)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Inicio'. (B) es 'Planificación'. (D) es 'Monitoreo'.",
        unidad: 1, orden: 49, subtema: "1.4.1 Fases genéricas (Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué se hace en la fase de 'Monitoreo y Control' (Monitoring & Controlling)?",
        opciones: { A: "Se 'autoriza' el proyecto (Inicio).", B: "Se 'realiza' el 'trabajo' (Ejecución).", C: "Se 'mide' el 'progreso' (vs. el Plan), se 'identifican' 'desviaciones' y se 'controla' el 'cambio'.", D: "Se 'cierra' el 'proyecto' (Cierre)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Inicio'. (B) es 'Ejecución'. (D) es 'Cierre'.",
        unidad: 1, orden: 50, subtema: "1.4.1 Fases genéricas (Admón.)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.4.2 Las fases de la administración de un proyecto de software
    {
        pregunta: "¿Cómo se 'relacionan' las 'fases de administración' (PMBOK) con las 'fases técnicas' (SDLC)?",
        opciones: { A: "Son 'enemigas' (no se relacionan).", B: "Las 'fases técnicas' (SDLC) ocurren *dentro* de la 'fase de Ejecución' (PMBOK).", C: "Las 'fases de administración' (PMBOK) ocurren *dentro* de la 'fase de Implementación' (SDLC).", D: "Son 'lo mismo'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso.",
        unidad: 1, orden: 51, subtema: "1.4.2 Fases (Admón. de Software)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La fase de 'Requerimientos' (SDLC) se 'solapa' (overlaps) con la fase de 'Planificación' (PMBOK).",
        opciones: { A: "Verdadero (se 'planifica' el 'alcance').", B: "Falso (Requerimientos es 'Ejecución').", C: "Falso (Requerimientos es 'Cierre').", D: "Falso (Requerimientos es 'Inicio')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 52, subtema: "1.4.2 Fases (Admón. de Software)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "Las fases de 'Diseño', 'Implementación' y 'Pruebas' (SDLC) son parte de la fase de '...' (PMBOK).",
        opciones: { A: "Inicio.", B: "Planificación.", C: "Ejecución (y Monitoreo/Control).", D: "Cierre." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son falsos.",
        unidad: 1, orden: 53, subtema: "1.4.2 Fases (Admón. de Software)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "En un 'Modelo en Cascada', ¿cómo se ven las 5 fases de PMBOK?",
        opciones: { A: "Se ejecutan 'una tras otra' (Inicio -> Plan -> Eje -> Monit -> Cierre).", B: "Se ejecutan 'iterativamente' (Inicio, Plan, Eje, Monit, Cierre) en *cada Sprint*.", C: "Se ejecutan 'solo' la 'Planificación'.", D: "Se ejecutan 'solo' la 'Ejecución'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Ágil' (Scrum). (C) y (D) son falsos.",
        unidad: 1, orden: 54, subtema: "1.4.2 Fases (Admón. de Software)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "En un 'Modelo Ágil' (Scrum), ¿cómo se ven las 5 fases de PMBOK?",
        opciones: { A: "Se ejecutan 'una tras otra' (Cascada).", B: "Se ejecutan 'iterativamente' (las 5 fases) en *cada Sprint* (Mini-Proyecto).", C: "No existen, Ágil no tiene 'administración'.", D: "Se ejecutan 'solo' la 'Ejecución'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Cascada'. (C) es falso. (D) es falso.",
        unidad: 1, orden: 55, subtema: "1.4.2 Fases (Admón. de Software)", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.5 Las competencias del rol administrador de proyectos de software
    {
        pregunta: "¿Qué es una 'Competencia' (Competency) para un PM?",
        opciones: { A: "Es 'solo' el 'conocimiento técnico' (saber programar).", B: "Es 'solo' la 'habilidad de gestión' (saber planear).", C: "Es la 'combinación' de 'Conocimiento' (saber), 'Habilidades' (saber hacer) y 'Actitud' (querer hacer).", D: "Es 'solo' la 'personalidad' (ser extrovertido)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son 'incompletos'.",
        unidad: 1, orden: 56, subtema: "1.5 Competencias del rol PM", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "El 'Triángulo de Talento' (Talent Triangle) del PMI (Project Management Institute) define 3 competencias clave:",
        opciones: { A: "Técnica, Liderazgo y Estratégica/Negocio.", B: "Técnica, Administrativa y Financiera.", C: "Comunicación, Negociación y Ventas.", D: "Rapidez, Calidad y Costo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es incompleto. (C) es parte de 'Liderazgo'. (D) es la 'Triple Restricción'.",
        unidad: 1, orden: 57, subtema: "1.5 Competencias del rol PM", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Un PM de 'Software' necesita 'competencias técnicas' (saber de software)?",
        opciones: { A: "No, solo necesita saber de 'gestión' (PMBOK).", B: "Sí, es *crucial* (aunque no programe) para 'entender' los riesgos, 'estimar' mejor y 'ganar credibilidad' (Competencia Técnica).", C: "Sí, debe ser el 'mejor programador' del equipo.", D: "No, solo necesita 'habilidades de comunicación'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (no necesita ser el *mejor*). (D) es incompleto.",
        unidad: 1, orden: 58, subtema: "1.5 Competencias del rol PM", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué es la 'Competencia Estratégica y de Negocio' (Strategic & Business) para un PM?",
        opciones: { A: "Es 'saber programar'.", B: "Es 'entender' el 'por qué' (el negocio) del proyecto y 'alinearlo' con la 'estrategia' de la empresa.", C: "Es 'saber usar' MS Project (Gestión).", D: "Es 'saber hablar' (Comunicación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Técnica. (C) es Gestión. (D) es Liderazgo/Comunicación.",
        unidad: 1, orden: 59, subtema: "1.5 Competencias del rol PM", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Inteligencia Emocional' (Emotional Intelligence) es una competencia clave de:",
        opciones: { A: "Gestión (Técnica del PMBOK).", B: "Liderazgo (Habilidad Blanda).", C: "Estratégica (Negocio).", D: "Técnica (Programación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son 'habilidades duras'.",
        unidad: 1, orden: 60, subtema: "1.5 Competencias del rol PM", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.5.1 La personalidad
    {
        pregunta: "¿Qué rasgo de 'personalidad' (innato o aprendido) es *crucial* para un PM?",
        opciones: { A: "Ser 'introvertido' (no hablar con nadie).", B: "Ser 'reactivo' (esperar a que ocurran los problemas).", C: "Ser 'proactivo' (anticipar problemas) y 'orientado a la acción' (resolver).", D: "Ser 'pesimista' (creer que todo fallará)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es malo. (B) es mala gestión. (D) es malo (aunque el 'optimismo cauto' es bueno).",
        unidad: 1, orden: 61, subtema: "1.5.1 La personalidad", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Resiliencia' (Resilience) (capacidad de 'recuperarse' del fracaso) es un rasgo de personalidad vital para un PM.",
        opciones: { A: "Verdadero, porque los proyectos (especialmente de software) *siempre* tienen problemas.", B: "Falso, un buen PM nunca falla.", C: "Falso, la resiliencia es para los programadores.", D: "Verdadero, pero solo en Cascada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (es imposible). (C) es falso (es para todos). (D) es falso.",
        unidad: 1, orden: 62, subtema: "1.5.1 La personalidad", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "Un PM debe tener una personalidad 'orientada al detalle' (detail-oriented) pero *sin* caer en:",
        opciones: { A: "La 'visión global' (Big Picture).", B: "El 'Micromanagement' (controlar excesivamente las tareas del equipo).", C: "La 'delegación' (Delegating).", D: "La 'planificación'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (necesita *ambas*). (C) y (D) son *habilidades* clave.",
        unidad: 1, orden: 63, subtema: "1.5.1 La personalidad", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Integridad' (Honestidad) como rasgo de personalidad es clave para:",
        opciones: { A: "Generar 'confianza' (trust) con el equipo y el cliente.", B: "Escribir código más rápido.", C: "Ocultar los problemas (mentir).", D: "Ser un 'dictador'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es irrelevante. (C) es lo opuesto. (D) es un mal liderazgo.",
        unidad: 1, orden: 64, subtema: "1.5.1 La personalidad", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué rasgo de personalidad ayuda a un PM a manejar la 'ambigüedad' y 'volatilidad'?",
        opciones: { A: "La 'rigidez' (necesidad de un plan perfecto).", B: "La 'flexibilidad' y 'adaptabilidad' (capacidad de cambiar el plan).", C: "El 'miedo' al cambio.", D: "El 'desorden'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (C) son fatales en software. (D) es mala gestión.",
        unidad: 1, orden: 65, subtema: "1.5.1 La personalidad", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.5.2 Las capacidades de gestión
    {
        pregunta: "¿Qué es una 'Capacidad de Gestión' (Management Skill)?",
        opciones: { A: "Es una 'habilidad dura' (hard skill) (ej. 'Planear', 'Estimar', 'Gestionar Riesgos').", B: "Es una 'habilidad blanda' (soft skill) (ej. 'Comunicar', 'Liderar').", C: "Es la 'personalidad' (innato).", D: "Es 'saber programar' (técnico)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Liderazgo/Comunicación'. (C) es 'Personalidad'. (D) es 'Técnica'.",
        unidad: 1, orden: 66, subtema: "1.5.2 Las capacidades de gestión", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Capacidad de Planificación' (Planning) incluye crear:",
        opciones: { A: "El 'Cronograma' (Gantt) y el 'Presupuesto' (Costos).", B: "El 'código fuente'.", C: "Las 'pruebas unitarias'.", D: "El 'prototipo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Implementación. (C) es Pruebas. (D) es Diseño/Análisis.",
        unidad: 1, orden: 67, subtema: "1.5.2 Las capacidades de gestión", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Capacidad de Gestión de Riesgos' (Risk Management) es:",
        opciones: { A: "Ignorar los problemas (Reactivo).", B: "Identificar, analizar y planear 'respuestas' (contingencias) a 'problemas *potenciales*' (Proactivo).", C: "Culpar al equipo cuando algo falla.", D: "Evitar todos los riesgos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es mala gestión. (C) es mal liderazgo. (D) es imposible.",
        unidad: 1, orden: 68, subtema: "1.5.2 Las capacidades de gestión", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Capacidad de Gestión del Alcance' (Scope Management) es:",
        opciones: { A: "Aceptar *todos* los cambios del cliente (Scope Creep).", B: "Rechazar *todos* los cambios del cliente.", C: "'Definir' el alcance (WBS) y 'controlar' (gestionar) los cambios (CCB).", D: "Escribir el código." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Scope Creep'. (B) es 'rígido'. (D) es Implementación.",
        unidad: 1, orden: 69, subtema: "1.5.2 Las capacidades de gestión", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Capacidad de Estimación' (Estimation) (de tiempo y costo) es:",
        opciones: { A: "Una 'ciencia exacta' (siempre es precisa).", B: "Una 'habilidad de gestión' *difícil* (especialmente en software).", C: "Una 'habilidad técnica' (programar).", D: "Una 'habilidad de comunicación'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es una 'suposición educada'). (C) y (D) son incorrectos.",
        unidad: 1, orden: 70, subtema: "1.5.2 Las capacidades de gestión", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.5.3 Las habilidades de comunicación
    {
        pregunta: "¿Qué es una 'Habilidad de Comunicación'?",
        opciones: { A: "Es una 'habilidad dura' (hard skill) (Gestión).", B: "Es una 'habilidad blanda' (soft skill) (Liderazgo).", C: "Es una 'habilidad técnica' (Programación).", D: "Es una 'habilidad financiera' (Costos)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son 'habilidades duras'.",
        unidad: 1, orden: 71, subtema: "1.5.3 Las habilidades de comunicación", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Por qué la 'Comunicación' es considerada la habilidad *más importante* del PM?",
        opciones: { A: "Porque el PM (según el PMBOK) pasa el 90% de su tiempo 'comunicando'.", B: "Porque el PM debe 'programar' (Técnico).", C: "Porque el PM debe 'estimar' (Gestión).", D: "Porque el PM debe 'firmar' (Personalidad)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 72, subtema: "1.5.3 Las habilidades de comunicación", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Escucha Activa' (Active Listening) es una habilidad de comunicación que significa:",
        opciones: { A: "Oír (hearing) pasivamente.", B: "Esperar a que el otro termine para 'hablar tú'.", C: "'Entender' (comprender) el 'mensaje completo' (verbal y no verbal) del emisor.", D: "Estar en 'desacuerdo' (argüir)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son 'oír', no 'escuchar'. (D) es 'negociar'.",
        unidad: 1, orden: 73, subtema: "1.5.3 Las habilidades de comunicación", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La habilidad de 'adaptar' el 'mensaje' a la 'audiencia' (ej. 'técnico' para programadores, 'negocio' para el cliente) es:",
        opciones: { A: "Una habilidad de 'Comunicación'.", B: "Una habilidad de 'Gestión' (Estimación).", C: "Una habilidad 'Técnica' (Programación).", D: "Una habilidad 'innecesaria'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 74, subtema: "1.5.3 Las habilidades de comunicación", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué es la 'Gestión de Expectativas' (Expectation Management)?",
        opciones: { A: "Es 'prometer' todo lo que el cliente pida (sobre-vender).", B: "Es una 'habilidad de comunicación' clave para 'alinear' lo que el cliente 'espera' con lo que el proyecto 'puede' entregar.", C: "Es 'ignorar' al cliente.", D: "Es 'sorprender' al cliente al final (sin comunicación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es una mala práctica. (C) y (D) son malas prácticas.",
        unidad: 1, orden: 75, subtema: "1.5.3 Las habilidades de comunicación", tituloUnidad: "Introducción a la administración de proyectos de software"
    },

    // 1.5.4 La actitud de liderazgo
    {
        pregunta: "¿Qué es el 'Liderazgo' (Leadership)?",
        opciones: { A: "Es 'dar órdenes' (Administración/Gestión).", B: "Es 'influenciar', 'motivar' y 'guiar' a un equipo hacia un 'objetivo común' (Liderazgo).", C: "Es 'controlar' el presupuesto (Gestión).", D: "Es 'escribir' el código (Técnico)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) son 'Gestión'. (D) es 'Técnico'.",
        unidad: 1, orden: 76, subtema: "1.5.4 La actitud de liderazgo", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "Diferencia entre 'Administración' (Management) y 'Liderazgo' (Leadership):",
        opciones: { A: "No hay diferencia.", B: "Administración es 'hacer las cosas bien' (eficiencia); Liderazgo es 'hacer las cosas correctas' (visión).", C: "Administración es 'gestionar complejidad'; Liderazgo es 'gestionar el cambio'.", D: "B y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). 'Administración' (PM) maneja el 'plan'. 'Liderazgo' (Leader) maneja a las 'personas' y la 'visión'.",
        unidad: 1, orden: 77, subtema: "1.5.4 La actitud de liderazgo", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "¿Qué es un 'Líder Servicial' (Servant Leader)?",
        opciones: { A: "Un 'jefe' que 'ordena' (dictatorial).", B: "Un 'líder' (ej. Scrum Master) que 'sirve' al equipo, 'removiendo impedimentos' y 'protegiéndolos'.", C: "Un 'cliente' que 'paga'.", D: "Un 'programador' (técnico)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el estilo de liderazgo 'Ágil'. (A) es 'Autocrático'. (C) es Cliente. (D) es rol técnico.",
        unidad: 1, orden: 78, subtema: "1.5.4 La actitud de liderazgo", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "La 'Actitud de Liderazgo' de un PM de software debe ser:",
        opciones: { A: "De 'culpar' (blaming) al equipo por los fallos.", B: "De 'asumir la responsabilidad' (accountability) por los fallos y 'dar el crédito' (credit) al equipo por los éxitos.", C: "De 'ignorar' al equipo.", D: "De 'tomar el crédito' por los éxitos y 'culpar' al equipo por los fallos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (D) son 'mal liderazgo'. (C) es 'mal liderazgo'.",
        unidad: 1, orden: 79, subtema: "1.5.4 La actitud de liderazgo", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    {
        pregunta: "El 'Liderazgo' es una 'actitud' (competencia) que...",
        opciones: { A: "Solo la tiene el 'Administrador de Proyecto' (PM).", B: "Cualquier 'miembro del equipo' (ej. un programador senior) puede (y debe) ejercer.", C: "Solo la tiene el 'Cliente'.", D: "Es 'innata' (no se puede aprender)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso (es una habilidad que se desarrolla).",
        unidad: 1, orden: 80, subtema: "1.5.4 La actitud de liderazgo", tituloUnidad: "Introducción a la administración de proyectos de software"
    },
    // --- UNIDAD 2: Planeación de un proyecto de software ---

    // 2.1 Especificación del proyecto
    {
        pregunta: "¿Qué es la 'Especificación del Proyecto' (Project Specification)?",
        opciones: { A: "Es el 'código fuente' del proyecto.", B: "Es el 'plan de marketing' del proyecto.", C: "Es un 'documento' (o conjunto de) que define 'qué' se va a construir, 'por qué' y 'para quién'.", D: "Es el 'cronograma' (Gantt) del proyecto." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el 'plano' conceptual. (A) es implementación. (B) es marketing. (D) es *parte* de la planeación, no la especificación.",
        unidad: 2, orden: 81, subtema: "2.1 Especificación del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Especificación del Proyecto' es el resultado de la fase de...",
        opciones: { A: "Inicio (Initiation) y Planificación (Planning).", B: "Ejecución (Execution).", C: "Cierre (Closing).", D: "Mantenimiento (Maintenance)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son fases posteriores.",
        unidad: 2, orden: 82, subtema: "2.1 Especificación del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el *propósito* de la 'Especificación del Proyecto'?",
        opciones: { A: "Establecer una 'línea base' (baseline) y un 'entendimiento común' entre el 'cliente' y el 'equipo'.", B: "Escribir el código.", C: "Probar el código.", D: "Asignar tareas." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es implementación. (C) es pruebas. (D) es ejecución.",
        unidad: 2, orden: 83, subtema: "2.1 Especificación del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Una buena 'Especificación del Proyecto' debe ser...",
        opciones: { A: "Larga, compleja y ambigua.", B: "Corta, simple e incompleta.", C: "Clara, completa, no ambigua y verificable.", D: "Flexible (cambiar todos los días)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son malos. (D) es 'volatilidad', un 'riesgo' a gestionar.",
        unidad: 2, orden: 84, subtema: "2.1 Especificación del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Especificación del Proyecto' *NO* debe incluir...",
        opciones: { A: "Los 'Objetivos' (el 'por qué').", B: "El 'Alcance' (el 'qué').", C: "El 'Diseño detallado' (el 'cómo' técnico, ej. `class MiClase...`).", D: "Los 'Criterios de Aceptación'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La 'Especificación' (Requerimientos) es el 'qué'. El 'Diseño' (el 'cómo') viene *después*. (A), (B) y (D) son *partes* de la especificación.",
        unidad: 2, orden: 85, subtema: "2.1 Especificación del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.1.1 Fuentes de ideas/necesidades para generar un proyecto
    {
        pregunta: "¿Qué es una 'fuente de ideas' para un proyecto?",
        opciones: { A: "Es el 'origen' de donde nace la 'necesidad' del proyecto.", B: "Es el 'dinero' (presupuesto) del proyecto.", C: "Es el 'programador' (equipo).", D: "Es el 'código' (producto)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es un recurso. (C) es un rol. (D) es el resultado.",
        unidad: 2, orden: 86, subtema: "2.1.1 Fuentes de ideas/necesidades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Un 'problema de negocio' (ej. 'las ventas han caído 20%') es una 'fuente interna' (organizacional) de ideas.",
        opciones: { A: "Verdadero.", B: "Falso, es una 'fuente externa'.", C: "Falso, es un 'riesgo'.", D: "Falso, es una 'solución'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) es un riesgo (que *genera* la idea). (D) es lo opuesto.",
        unidad: 2, orden: 87, subtema: "2.1.1 Fuentes de ideas/necesidades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Una 'nueva regulación' o 'ley' (ej. 'Ley de Protección de Datos') es una 'fuente...' de ideas.",
        opciones: { A: "'Interna' (de la empresa).", B: "'Externa' (del entorno, ej. gobierno).", C: "'Técnica' (del programador).", D: "No es una fuente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso (es una fuente *obligatoria*).",
        unidad: 2, orden: 88, subtema: "2.1.1 Fuentes de ideas/necesidades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Una 'nueva tecnología' (ej. 'Inteligencia Artificial') es una 'fuente...' de ideas (oportunidad).",
        opciones: { A: "'Interna'.", B: "'Externa' (del mercado/tecnología).", C: "'Legal'.", D: "No es una fuente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es otro tipo de fuente externa. (D) es falso.",
        unidad: 2, orden: 89, subtema: "2.1.1 Fuentes de ideas/necesidades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'petición de un cliente' (ej. 'Necesito un botón para X') es una 'fuente...' de ideas.",
        opciones: { A: "'Interna' (del equipo).", B: "'Externa' (del stakeholder).", C: "'Tecnológica'.", D: "No es una fuente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es otro tipo. (D) es falso.",
        unidad: 2, orden: 90, subtema: "2.1.1 Fuentes de ideas/necesidades", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.1.2 Determinación de la naturaleza de un proyecto
    {
        pregunta: "¿Qué significa 'determinar la naturaleza' de un proyecto?",
        opciones: { A: "Es 'clasificar' el proyecto (ej. ¿es 'Innovación', 'Mejora', 'Mantenimiento', 'Legal'?).", B: "Es 'asignar' el 'presupuesto' (Costo).", C: "Es 'asignar' el 'tiempo' (Cronograma).", D: "Es 'asignar' a los 'programadores'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'planificación', no 'determinación de naturaleza'.",
        unidad: 2, orden: 91, subtema: "2.1.2 Determinación de la naturaleza", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Determinar la 'naturaleza' (ej. 'Innovación' vs 'Mantenimiento') *afecta*...",
        opciones: { A: "Nada, todos los proyectos se gestionan igual.", B: "El 'nivel de riesgo', la 'incertidumbre' (volatilidad) y el 'modelo de desarrollo' (SDLC) a elegir.", C: "Solo el 'lenguaje' de programación.", D: "Solo el 'costo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son 'parcialmente' ciertos (afecta a todo).",
        unidad: 2, orden: 92, subtema: "2.1.2 Determinación de la naturaleza", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Un proyecto de 'Innovación' (ej. crear un producto nuevo) tiene 'Naturaleza' de:",
        opciones: { A: "Alto Riesgo y Alta Incertidumbre (ideal para 'Ágil').", B: "Bajo Riesgo y Baja Incertidumbre (ideal para 'Cascada').", C: "Riesgo Cero.", D: "Costo Cero." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Mantenimiento'. (C) y (D) son falsos.",
        unidad: 2, orden: 93, subtema: "2.1.2 Determinación de la naturaleza", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Un proyecto de 'Mantenimiento Correctivo' (ej. 'arreglar un bug') tiene 'Naturaleza' de:",
        opciones: { A: "Alto Riesgo y Alta Incertidumbre.", B: "Bajo Riesgo y Baja Incertidumbre (requerimiento claro).", C: "Innovación.", D: "No es un proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Innovación'. (C) es lo opuesto. (D) es falso (es un 'proyecto' pequeño).",
        unidad: 2, orden: 94, subtema: "2.1.2 Determinación de la naturaleza", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Un proyecto de 'Cumplimiento Legal' (ej. 'adaptar a nueva ley') tiene 'Naturaleza' de:",
        opciones: { A: "Opcional (si queremos).", B: "Obligatorio (Mandatory) (alta prioridad, fecha límite fija).", C: "Innovación (Alto Riesgo).", D: "Mejora (Bajo Riesgo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son incorrectos (la 'naturaleza' es 'Legal').",
        unidad: 2, orden: 95, subtema: "2.1.2 Determinación de la naturaleza", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.1.3 Criterios para la selección de un proyecto
    {
        pregunta: "¿Qué son los 'Criterios de Selección' de proyectos?",
        opciones: { A: "Son los 'programadores' del equipo.", B: "Son las 'métricas' (financieras, estratégicas) que usa una empresa para 'decidir' cuál proyecto 'aprobar'.", C: "Son las 'fases' del proyecto (plan, ejecución).", D: "Son los 'riesgos' del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'recurso'. (C) son 'fases'. (D) es un 'criterio', pero no el único.",
        unidad: 2, orden: 96, subtema: "2.1.3 Criterios para la selección", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el 'criterio financiero' *más importante* para seleccionar un proyecto?",
        opciones: { A: "Que sea 'barato' (Costo).", B: "Que 'genere ganancias' (ROI - Retorno de Inversión, o VAN - Valor Actual Neto).", C: "Que sea 'caro' (Prestigio).", D: "Que 'no tenga' presupuesto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (puede ser 'barato' e 'inútil'). (C) y (D) son falsos.",
        unidad: 2, orden: 97, subtema: "2.1.3 Criterios para la selección", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'criterio estratégico' para seleccionar un proyecto?",
        opciones: { A: "Qué 'ROI' (ganancia) tiene.", B: "Qué tan 'alineado' está el proyecto con la 'estrategia' (metas) de la empresa.", C: "Qué 'tecnología' (lenguaje) usa.", D: "Qué 'rápido' se hace." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'financiero'. (C) es 'técnico'. (D) es 'tiempo'.",
        unidad: 2, orden: 98, subtema: "2.1.3 Criterios para la selección", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Ponderado' (Weighted Scoring Model) para selección de proyectos?",
        opciones: { A: "Es 'elegir' el proyecto 'más barato'.", B: "Es 'elegir' el proyecto 'más rápido'.", C: "Es 'asignar pesos' (importancia) a 'múltiples criterios' (ROI, Estrategia, Riesgo) y 'calificarlos'.", D: "Es 'elegir' al azar." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son 'un solo' criterio. (D) es mala gestión.",
        unidad: 2, orden: 99, subtema: "2.1.3 Criterios para la selección", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Viabilidad/Factibilidad' (¿Podemos hacerlo?) es un 'criterio de selección' clave.",
        opciones: { A: "Verdadero.", B: "Falso, no importa si se puede hacer.", C: "Falso, solo importa el costo.", D: "Falso, solo importa el tiempo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 100, subtema: "2.1.3 Criterios para la selección", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.1.4 Técnicas de especificación de proyectos
    {
        pregunta: "¿Qué es una 'Técnica de Especificación' de proyectos?",
        opciones: { A: "Es el 'método' o 'herramienta' (ej. Prototipo, Caso de Uso) usado para 'documentar' el 'qué' (Alcance).", B: "Es el 'criterio' (ROI) para 'seleccionar' el proyecto.", C: "Es el 'modelo' (Cascada) para 'ejecutar' el proyecto.", D: "Es la 'herramienta' (Gantt) para 'calendarizar' el proyecto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Selección'. (C) es 'Modelo de Desarrollo'. (D) es 'Planificación'.",
        unidad: 2, orden: 101, subtema: "2.1.4 Técnicas de especificación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Project Charter' (Acta de Constitución del Proyecto)?",
        opciones: { A: "Es el 'documento' (técnica) que 'autoriza' formalmente el proyecto y define el 'qué' (alcance) y 'por qué' (justificación) a 'alto nivel'.", B: "Es el 'código fuente'.", C: "Es el 'cronograma' (Gantt).", D: "Es el 'prototipo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es implementación. (C) es planificación. (D) es una técnica de elicitación.",
        unidad: 2, orden: 102, subtema: "2.1.4 Técnicas de especificación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'WBS' (Work Breakdown Structure) o 'EDT' (Estructura de Desglose del Trabajo)?",
        opciones: { A: "Es una 'lista' de 'ideas'.", B: "Es una 'descomposición jerárquica' (en árbol) de 'todo' el 'trabajo' (alcance) del proyecto.", C: "Es el 'código'.", D: "Es el 'presupuesto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la 'técnica' *clave* para definir el 'Alcance Total'. (A) es 'Lluvia de Ideas'. (C) es implementación. (D) es costo.",
        unidad: 2, orden: 103, subtema: "2.1.4 Técnicas de especificación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'WBS' (EDT) se enfoca en 'desglosar' los...",
        opciones: { A: "'Entregables' (Deliverables - el 'qué').", B: "'Actividades' (Activities - el 'cómo').", C: "'Recursos' (Humanos).", D: "'Riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El WBS define el 'Alcance' (Nombres/Sustantivos, ej. 'Módulo de Pagos'). (B) Las 'Actividades' (Verbos, ej. 'Programar Módulo') vienen *después* (son el 'Cronograma').",
        unidad: 2, orden: 104, subtema: "2.1.4 Técnicas de especificación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'SRS' (Software Requirements Specification) y los 'Prototipos' son técnicas de 'especificación' (detallada) del...",
        opciones: { A: "Alcance (Scope).", B: "Tiempo (Time).", C: "Costo (Cost).", D: "Riesgo (Risk)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otras áreas de la gestión.",
        unidad: 2, orden: 105, subtema: "2.1.4 Técnicas de especificación", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.2 Características del proyecto
    {
        pregunta: "¿Cuáles son las 'características' (atributos) que definen a *todo* proyecto?",
        opciones: { A: "Alcance (Scope), Tiempo (Time) y Costo (Cost).", B: "Análisis, Diseño y Pruebas.", C: "Programador, Cliente y Gerente.", D: "Hardware, Software y Red." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Son la 'Triple Restricción'. (B) son 'fases'. (C) son 'roles'. (D) son 'componentes'.",
        unidad: 2, orden: 106, subtema: "2.2 Características del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Calidad' (Quality) es una característica (restricción) 'central' del proyecto.",
        opciones: { A: "Verdadero, la Calidad (el 'centro' del triángulo) está 'restringida' por el Alcance, Tiempo y Costo.", B: "Falso, la Calidad es 'independiente' del Alcance, Tiempo y Costo.", C: "Falso, la Calidad es lo 'mismo' que el Costo.", D: "Falso, la Calidad es lo 'mismo' que el Alcance." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 107, subtema: "2.2 Características del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Riesgo' (Risk) es una característica (incertidumbre) 'inherente' a *todo* proyecto.",
        opciones: { A: "Verdadero, todo proyecto tiene riesgos.", B: "Falso, solo los proyectos 'malos' tienen riesgos.", C: "Falso, solo los proyectos 'Ágiles' tienen riesgos.", D: "Falso, solo los proyectos 'Cascada' tienen riesgos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 108, subtema: "2.2 Características del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Los 'Stakeholders' (Interesados) son una característica clave de todo proyecto.",
        opciones: { A: "Verdadero, todo proyecto tiene 'Stakeholders' (personas interesadas/afectadas).", B: "Falso, solo los proyectos 'grandes' tienen Stakeholders.", C: "Falso, 'Stakeholder' es un sinónimo de 'Programador'.", D: "Falso, 'Stakeholder' es un sinónimo de 'Cliente'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) y (D) son falsos (son *tipos* de Stakeholders).",
        unidad: 2, orden: 109, subtema: "2.2 Características del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Equipo de Proyecto' (Project Team) es una característica clave del proyecto.",
        opciones: { A: "Verdadero (los 'recursos humanos' que realizan el trabajo).", B: "Falso (es un 'costo').", C: "Falso (es un 'riesgo').", D: "Falso (es 'alcance')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 110, subtema: "2.2 Características del proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.2.1 Los requerimientos del sistema (“product backlog”)
    {
        pregunta: "El 'Product Backlog' (Pila del Producto) es...",
        opciones: { A: "El 'artefacto' (documento) de 'Scrum' (Ágil) que contiene la 'lista priorizada' de *todos* los 'requerimientos' (features, bugs, etc.).", B: "El 'SRS' (Especificación) de 'Cascada' (Tradicional).", C: "El 'código fuente'.", D: "El 'cronograma' (Gantt)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es el 'equivalente' en Cascada, pero el 'Product Backlog' es 'vivo' (volátil). (C) y (D) son falsos.",
        unidad: 2, orden: 111, subtema: "2.2.1 Requerimientos (Product Backlog)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Quién es el 'dueño' (responsable) de 'priorizar' y 'gestionar' el 'Product Backlog'?",
        opciones: { A: "El 'Scrum Master' (SM).", B: "El 'Equipo' (Team).", C: "El 'Dueño del Producto' (Product Owner - PO).", D: "El 'Jefe' (CEO)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) gestiona el 'proceso'. (B) gestiona la 'ejecución' (Sprint Backlog). (D) es un stakeholder.",
        unidad: 2, orden: 112, subtema: "2.2.1 Requerimientos (Product Backlog)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Product Backlog' es un documento 'estático' (fijo) que 'nunca' cambia.",
        opciones: { A: "Verdadero, es la 'línea base' (Cascada).", B: "Falso, es un documento 'vivo' (dinámico) que 'evoluciona' (se reprioriza) constantemente.", C: "Verdadero, solo cambia al final.", D: "Falso, solo cambia al inicio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es la filosofía de 'Cascada' (SRS), no 'Ágil' (Backlog). (C) y (D) son falsos.",
        unidad: 2, orden: 113, subtema: "2.2.1 Requerimientos (Product Backlog)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Los 'requerimientos' (items) en un 'Product Backlog' suelen escribirse como:",
        opciones: { A: "Casos de Uso (UML).", B: "Historias de Usuario (User Stories).", C: "Diagramas de Flujo.", D: "Diagramas de Red." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son de metodologías tradicionales/estructuradas.",
        unidad: 2, orden: 114, subtema: "2.2.1 Requerimientos (Product Backlog)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "En el 'Product Backlog', los items en la 'parte superior' (top) son...",
        opciones: { A: "Los de 'menor prioridad' y 'menos detallados'.", B: "Los de 'mayor prioridad' y 'más detallados' (listos para el Sprint).", C: "Los que 'nunca' se harán.", D: "Los que 'ya se hicieron'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es la 'parte inferior' (bottom). (C) es falso. (D) es el 'Incremento'.",
        unidad: 2, orden: 115, subtema: "2.2.1 Requerimientos (Product Backlog)", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.2.2 Alcance y objetivos del proyecto
    {
        pregunta: "¿Qué es el 'Alcance' (Scope) del proyecto?",
        opciones: { A: "Es 'todo' el 'trabajo' (y *solo* el trabajo) 'requerido' para 'completar' los 'entregables' (deliverables).", B: "Es el 'tiempo' (Time) del proyecto.", C: "Es el 'costo' (Cost) del proyecto.", D: "Es el 'riesgo' (Risk) del proyecto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son las otras restricciones.",
        unidad: 2, orden: 116, subtema: "2.2.2 Alcance y objetivos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué son los 'Objetivos' (Objectives) del proyecto?",
        opciones: { A: "Son las 'tareas' (ej. 'programar módulo').", B: "Son las 'metas' (el 'por qué') que el proyecto debe 'lograr' (ej. 'reducir costos 20%').", C: "Son el 'equipo' (personas).", D: "Son el 'código'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son 'actividades'. (C) es 'recurso'. (D) es 'producto'.",
        unidad: 2, orden: 117, subtema: "2.2.2 Alcance y objetivos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La diferencia entre 'Alcance' (Scope) y 'Objetivos' (Objectives) es:",
        opciones: { A: "Son lo mismo.", B: "Alcance es el 'qué' (trabajo); Objetivos son el 'por qué' (meta).", C: "Alcance es el 'por qué'; Objetivos son el 'qué'.", D: "Alcance es 'Costo'; Objetivos son 'Tiempo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 118, subtema: "2.2.2 Alcance y objetivos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Project Charter' (Acta de Constitución) y el 'WBS' (EDT) son las herramientas *clave* para definir:",
        opciones: { A: "El 'Alcance' y los 'Objetivos'.", B: "El 'Riesgo'.", C: "La 'Calidad'.", D: "La 'Comunicación'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otras áreas de la gestión.",
        unidad: 2, orden: 119, subtema: "2.2.2 Alcance y objetivos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Scope Creep' (Corrupción de Alcance)?",
        opciones: { A: "Es 'reducir' el alcance.", B: "Es 'añadir' 'alcance' (features) 'extra' de forma 'descontrolada'.", C: "Es 'terminar' el alcance.", D: "Es 'medir' el alcance." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'descoping'. (C) es 'cierre'. (D) es 'monitoreo'.",
        unidad: 2, orden: 120, subtema: "2.2.2 Alcance y objetivos", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.2.3 Definición infraestructura
    {
        pregunta: "¿Qué es la 'Definición de Infraestructura'?",
        opciones: { A: "Es definir el 'Alcance' (features).", B: "Es definir el 'hardware' (servidores, red) y 'software' (OS, BBDD) 'base' (plataforma) donde correrá el sistema.", C: "Es definir el 'Equipo' (personas).", D: "Es definir el 'Costo'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Alcance. (C) es Recursos Humanos. (D) es Costo.",
        unidad: 2, orden: 121, subtema: "2.2.3 Definición infraestructura", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Infraestructura' (ej. 'usar AWS' o 'servidores propios') es un 'Requerimiento...'",
        opciones: { A: "Funcional' (RF).", B: "No Funcional' (RNF) (de 'Entorno Operativo').", C: "De 'Usuario'.", D: "De 'Diseño'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (no es una 'función'). (C) es de alto nivel. (D) es la 'solución' (aunque RNF (B) es la 'restricción' que guía el diseño (D)).",
        unidad: 2, orden: 122, subtema: "2.2.3 Definición infraestructura", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La definición de 'Ambientes' (ej. 'Desarrollo', 'Pruebas/QA', 'Producción') es parte de:",
        opciones: { A: "La 'Definición de Infraestructura'.", B: "La 'Definición de Alcance'.", C: "La 'Definición de Costo'.", D: "La 'Definición de Calidad'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 123, subtema: "2.2.3 Definición infraestructura", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "'Infraestructura como Código' (IaC) (ej. Terraform, Ansible) es:",
        opciones: { A: "Una 'técnica' para 'automatizar' y 'gestionar' la 'Definición de Infraestructura' usando 'código'.", B: "Una 'técnica' para 'programar' (lógica de negocio).", C: "Una 'técnica' para 'probar' (QA).", D: "Una 'técnica' para 'planear' (Gantt)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Programación. (C) es Pruebas. (D) es Planificación.",
        unidad: 2, orden: 124, subtema: "2.2.3 Definición infraestructura", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La elección de 'Infraestructura' (ej. 'Cloud' vs 'On-Premise') afecta *fuertemente* a:",
        opciones: { A: "El 'Costo', 'Rendimiento' y 'Mantenibilidad' (RNFs).", B: "Solo al 'color' de la UI.", C: "Solo al 'nombre' del proyecto.", D: "Solo al 'PM'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 125, subtema: "2.2.3 Definición infraestructura", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.2.4 Definición de características y actividades
    {
        pregunta: "Las 'Características' (Features) son:",
        opciones: { A: "Los 'Requerimientos Funcionales' (el 'qué').", B: "Las 'tareas' (el 'cómo').", C: "Las 'personas' (el 'quién').", D: "Los 'riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) son 'Actividades'. (C) son 'Recursos'. (D) son 'Riesgos'.",
        unidad: 2, orden: 126, subtema: "2.2.4 Características y actividades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Las 'Actividades' (Activities) o 'Tareas' (Tasks) son:",
        opciones: { A: "Los 'Requerimientos' (el 'qué').", B: "El 'trabajo' (verbos) necesario para 'construir' las 'Características' (el 'cómo').", C: "Las 'personas' (el 'quién').", D: "Los 'riesgos'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son 'Características'. (C) son 'Recursos'. (D) son 'Riesgos'.",
        unidad: 2, orden: 127, subtema: "2.2.4 Características y actividades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'WBS' (EDT) define las 'Características' (Entregables). ¿Qué define las 'Actividades'?",
        opciones: { A: "El 'Cronograma' (Schedule) (ej. Diagrama de Gantt).", B: "El 'Presupuesto' (Budget).", C: "El 'Plan de Riesgos'.", D: "El 'Plan de Calidad'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son otros planes.",
        unidad: 2, orden: 128, subtema: "2.2.4 Características y actividades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "EJEMPLO: 'Módulo de Login' (Entregable/WBS) vs 'Programar el Módulo de Login' (Tarea/Actividad).",
        opciones: { A: "Verdadero, el primero es 'qué' (Alcance), el segundo es 'cómo' (Actividad/Tiempo).", B: "Falso, son lo mismo.", C: "Falso, el primero es 'cómo' y el segundo es 'qué'.", D: "Falso, ambos son 'Riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 129, subtema: "2.2.4 Características y actividades", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Definición de Actividades' es el *puente* entre:",
        opciones: { A: "La 'Planificación del Alcance' (WBS) y la 'Planificación del Tiempo' (Cronograma).", B: "El 'Costo' y la 'Calidad'.", C: "El 'Riesgo' y el 'Alcance'.", D: "El 'Inicio' y el 'Cierre'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 130, subtema: "2.2.4 Características y actividades", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.3.5 La determinación de recursos humanos (equipo de trabajo)
    {
        pregunta: "¿Qué es la 'Determinación de Recursos Humanos'?",
        opciones: { A: "Es 'definir' los 'roles' (ej. Programador, QA) y 'habilidades' (ej. Java, SQL) necesarios para el proyecto.", B: "Es 'definir' el 'hardware' (Infraestructura).", C: "Es 'definir' el 'costo' (Presupuesto).", D: "Es 'definir' el 'tiempo' (Cronograma)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Infraestructura. (C) es Costo. (D) es Tiempo.",
        unidad: 2, orden: 131, subtema: "2.3.5 Recursos humanos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Determinación de Recursos Humanos' (Equipo) *impacta* directamente en:",
        opciones: { A: "El 'Costo' (salarios) y el 'Tiempo' (velocidad del equipo).", B: "Solo el 'Alcance'.", C: "Solo la 'Calidad'.", D: "No impacta en nada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 132, subtema: "2.3.5 Recursos humanos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es una 'Matriz RACI' (o RASCI)?",
        opciones: { A: "Es un 'diagrama de Gantt'.", B: "Es una 'herramienta' para 'definir roles y responsabilidades' (Responsible, Accountable, Consulted, Informed).", C: "Es un 'WBS'.", D: "Es un 'Presupuesto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Cronograma. (C) es Alcance. (D) es Costo.",
        unidad: 2, orden: 133, subtema: "2.3.5 Recursos humanos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "En una Matriz RACI, el 'Accountable' (Responsable 'A') es...",
        opciones: { A: "El que 'hace' el trabajo (Responsible 'R').", B: "El 'dueño' (propietario) 'último' de la tarea (solo *uno* por tarea).", C: "El que es 'consultado' (Consulted 'C').", D: "El que es 'informado' (Informed 'I')." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'R' (puede haber varios 'R'). (C) es 'C'. (D) es 'I'.",
        unidad: 2, orden: 134, subtema: "2.3.5 Recursos humanos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Ley de Brooks' (Brooks's Law)?",
        opciones: { A: "Dice que 'añadir más gente (recursos humanos) a un proyecto de software *atrasado*, lo atrasa *más*'.", B: "Dice que 'añadir más gente' *siempre* lo 'acelera'.", C: "Dice que 'el costo es lo más importante'.", D: "Dice que 'la calidad es lo más importante'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (Debido al 'costo de comunicación' y 'curva de aprendizaje'). (B) es falso. (C) y (D) son falsos.",
        unidad: 2, orden: 135, subtema: "2.3.5 Recursos humanos", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.3 Viabilidad y factibilidad del proyecto
    {
        pregunta: "¿Qué es la 'Viabilidad' (Viability)?",
        opciones: { A: "Es 'si *podemos* hacerlo' (Factibilidad).", B: "Es 'si *deberíamos* hacerlo' (¿Vale la pena? ¿Es 'viable' para el negocio?).", C: "Es 'cuánto cuesta'.", D: "Es 'cuánto tarda'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Factibilidad'. (C) es Costo. (D) es Tiempo.",
        unidad: 2, orden: 136, subtema: "2.3 Viabilidad y factibilidad", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Factibilidad' (Feasibility)?",
        opciones: { A: "Es 'si *podemos* hacerlo' (¿Es 'factible' con nuestra tecnología/recursos?).", B: "Es 'si *deberíamos* hacerlo' (Viabilidad).", C: "Es 'cuánto cuesta'.", D: "Es 'cuánto tarda'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Viabilidad'. (C) es Costo. (D) es Tiempo.",
        unidad: 2, orden: 137, subtema: "2.3 Viabilidad y factibilidad", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Estudio de Viabilidad/Factibilidad' se realiza...",
        opciones: { A: "Al 'final' del proyecto (Cierre).", B: "Durante la 'ejecución' (Implementación).", C: "Al 'inicio' del proyecto (Inicio/Planificación).", D: "Durante el 'mantenimiento'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son 'demasiado tarde'.",
        unidad: 2, orden: 138, subtema: "2.3 Viabilidad y factibilidad", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Un proyecto puede ser 'Factible' (se puede construir) pero 'No Viable' (no da ganancias).",
        opciones: { A: "Verdadero.", B: "Falso, si es factible, es viable.", C: "Falso, si no es viable, no es factible.", D: "Falso, son lo mismo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 139, subtema: "2.3 Viabilidad y factibilidad", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Un proyecto puede ser 'Viable' (da ganancias) pero 'No Factible' (no tenemos la tecnología).",
        opciones: { A: "Verdadero.", B: "Falso, si es viable, es factible.", C: "Falso, si no es factible, no es viable.", D: "Falso, son lo mismo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 140, subtema: "2.3 Viabilidad y factibilidad", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.3.1 Viabilidad técnica, económica, operacional
    {
        pregunta: "¿Qué es la 'Viabilidad Técnica'?",
        opciones: { A: "Es 'si el proyecto *vale la pena* (ROI)' (Económica).", B: "Es 'si el proyecto *se puede construir* (factibilidad) con la 'tecnología' y 'habilidad' actual'.", C: "Es 'si el proyecto *será usado*' (Operacional).", D: "Es 'si el proyecto es 'legal'' (Legal)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Económica. (C) es Operacional. (D) es Legal.",
        unidad: 2, orden: 141, subtema: "2.3.1 Viabilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Viabilidad Económica'?",
        opciones: { A: "Es 'si el proyecto *vale la pena*' (Análisis Costo-Beneficio, ROI).", B: "Es 'si el proyecto *se puede construir*' (Técnica).", C: "Es 'si el proyecto *será usado*' (Operacional).", D: "Es 'si el proyecto es 'legal'' (Legal)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Técnica. (C) es Operacional. (D) es Legal.",
        unidad: 2, orden: 142, subtema: "2.3.1 Viabilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Viabilidad Operacional'?",
        opciones: { A: "Es 'si el proyecto *vale la pena*' (Económica).", B: "Es 'si el proyecto *se puede construir*' (Técnica).", C: "Es 'si el proyecto *encaja* con la 'cultura' y 'procesos' de la empresa y si los 'usuarios' lo *aceptarán*.'", D: "Es 'si el proyecto es 'legal'' (Legal)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Económica. (B) es Técnica. (D) es Legal.",
        unidad: 2, orden: 143, subtema: "2.3.1 Viabilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Análisis Costo-Beneficio' (BCA) es la herramienta *clave* de la Viabilidad...",
        opciones: { A: "Técnica.", B: "Económica.", C: "Operacional.", D: "Legal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son incorrectos.",
        unidad: 2, orden: 144, subtema: "2.3.1 Viabilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'prueba de concepto' (Proof of Concept - PoC) es una herramienta para *reducir* el riesgo de la Viabilidad...",
        opciones: { A: "Técnica.", B: "Económica.", C: "Operacional.", D: "Legal." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Un PoC 'prueba' si la 'tecnología' (lo 'difícil') es 'factible'. (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 145, subtema: "2.3.1 Viabilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.3.2 Factibilidad técnica económica, operacional (Redundante, pero siguiendo instrucciones)
    {
        pregunta: "¿Qué es la 'Factibilidad Técnica'?",
        opciones: { A: "Es 'si *podemos* construirlo' (¿Tenemos la tecnología?).", B: "Es 'si *deberíamos* construirlo' (¿Da ganancias?).", C: "Es 'si *lo usarán*'.", D: "Es 'si *es legal*'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Viabilidad Económica. (C) es Factibilidad Operacional. (D) es Factibilidad Legal.",
        unidad: 2, orden: 146, subtema: "2.3.2 Factibilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Factibilidad Económica'?",
        opciones: { A: "Es 'si *podemos* construirlo' (Técnica).", B: "Es 'si *tenemos* el 'dinero' (fondos) y si el 'beneficio' *supera* al 'costo' (Viabilidad).", C: "Es 'si *lo usarán*'.", D: "Es 'si *es legal*'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Técnica. (C) es Operacional. (D) es Legal.",
        unidad: 2, orden: 147, subtema: "2.3.2 Factibilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Factibilidad Operacional'?",
        opciones: { A: "Es 'si *podemos* construirlo' (Técnica).", B: "Es 'si *tenemos* el 'dinero' (Económica).", C: "Es 'si *encaja*' con los 'procesos' de la empresa y si los 'usuarios' lo 'aceptarán'.", D: "Es 'si *es legal*'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Técnica. (B) es Económica. (D) es Legal.",
        unidad: 2, orden: 148, subtema: "2.3.2 Factibilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "'Viabilidad' (Viability) vs 'Factibilidad' (Feasibility):",
        opciones: { A: "Son sinónimos exactos.", B: "'Viabilidad' es '¿Deberíamos?' (Estratégico/Valor); 'Factibilidad' es '¿Podemos?' (Técnico/Recursos).", C: "'Viabilidad' es '¿Podemos?'; 'Factibilidad' es '¿Deberíamos?'.", D: "Viabilidad (Técnica); Factibilidad (Económica)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso.",
        unidad: 2, orden: 149, subtema: "2.3.2 Factibilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Estudio de Factibilidad' es un 'artefacto' de la fase de:",
        opciones: { A: "Inicio / Planificación.", B: "Ejecución.", C: "Cierre.", D: "Mantenimiento." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son posteriores.",
        unidad: 2, orden: 150, subtema: "2.3.2 Factibilidad (Téc, Econ, Op)", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.4 Plan de ejecución
    {
        pregunta: "¿Qué es el 'Plan de Ejecución' (Project Plan)?",
        opciones: { A: "Es el 'documento maestro' (compuesto de *muchos* planes) que 'guía' la 'ejecución' y 'control' del proyecto.", B: "Es el 'Project Charter' (Acta de Constitución).", C: "Es el 'SRS' (Requerimientos).", D: "Es el 'código fuente'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Inicio'. (C) es 'Alcance'. (D) es 'Implementación'.",
        unidad: 2, orden: 151, subtema: "2.4 Plan de ejecución", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "El 'Plan de Ejecución' *integra* (unifica) planes secundarios como:",
        opciones: { A: "Plan de Alcance (WBS), Plan de Tiempo (Cronograma), Plan de Costo (Presupuesto).", B: "Plan de Calidad, Plan de Riesgos, Plan de Comunicación.", C: "Plan de Recursos Humanos, Plan de Adquisiciones.", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son las 'Áreas de Conocimiento' del PMBOK que componen el Plan.",
        unidad: 2, orden: 152, subtema: "2.4 Plan de ejecución", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el *propósito* del 'Plan de Ejecución'?",
        opciones: { A: "Definir el 'trabajo' (Alcance).", B: "Definir la 'Línea Base' (Baseline) contra la cual se 'medirá' el 'progreso' y el 'éxito'.", C: "Definir los 'riesgos'.", D: "Definir el 'costo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son *partes* del plan, pero (B) es el *propósito*.",
        unidad: 2, orden: 153, subtema: "2.4 Plan de ejecución", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "En 'Modelos Tradicionales' (Cascada), el 'Plan de Ejecución' es...",
        opciones: { A: "'Detallado' (Big Plan Up Front) y 'difícil' de cambiar.", B: "'Ligero' (Lightweight) y 'fácil' de cambiar (Ágil).", C: "'Inexistente'.", D: "'Secreto'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Ágil'. (C) y (D) son falsos.",
        unidad: 2, orden: 154, subtema: "2.4 Plan de ejecución", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "En 'Modelos Ágiles' (Scrum), el 'Plan de Ejecución' es...",
        opciones: { A: "'Detallado' (Big Plan Up Front) y 'rígido' (Cascada).", B: "'Adaptativo' (Adaptive) (ej. el 'Product Backlog' es el plan, que 'evoluciona').", C: "'Inexistente'.", D: "'Secreto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Cascada'. (C) es falso. (D) es falso.",
        unidad: 2, orden: 155, subtema: "2.4 Plan de ejecución", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.4.1 Calendarización del Proyecto
    {
        pregunta: "¿Qué es la 'Calendarización' (Scheduling) del Proyecto?",
        opciones: { A: "Es 'definir' el 'qué' (Alcance).", B: "Es 'definir' el 'cuánto' (Costo).", C: "Es 'definir' el 'cuándo' (Tiempo) y el 'orden' (Secuencia) de las 'actividades'.", D: "Es 'definir' el 'quién' (Recursos)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Alcance'. (B) es 'Costo'. (D) es 'Recursos'.",
        unidad: 2, orden: 156, subtema: "2.4.1 Calendarización del Proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'herramienta' (artefacto) *más común* para 'visualizar' la 'Calendarización'?",
        opciones: { A: "Un 'Diagrama de Gantt' (Gantt Chart).", B: "Un 'WBS' (EDT).", C: "Una 'Matriz RACI'.", D: "Un 'SRS'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Alcance'. (C) es 'Recursos'. (D) es 'Requerimientos'.",
        unidad: 2, orden: 157, subtema: "2.4.1 Calendarización del Proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Ruta Crítica' (Critical Path Method - CPM)?",
        opciones: { A: "Es la 'secuencia de actividades' *más corta* (la más rápida).", B: "Es la 'secuencia de actividades' *más larga* (la que define la 'duración total' del proyecto).", C: "Es la 'secuencia de actividades' *más barata*.", D: "Es la 'secuencia de actividades' *más riesgosa*." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son otros análisis.",
        unidad: 2, orden: 158, subtema: "2.4.1 Calendarización del Proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "En la 'Ruta Crítica', ¿cuál es la 'Holgura' (Float / Slack) de las actividades?",
        opciones: { A: "Es 'Cero' (0).", B: "Es 'Infinita'.", C: "Es 'Positiva' (tienen tiempo de sobra).", D: "Es 'Negativa' (ya van tarde)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). 'Crítico' significa que *no tienen* holgura; si se retrasan, *todo* el proyecto se retrasa. (C) son actividades 'No Críticas'.",
        unidad: 2, orden: 159, subtema: "2.4.1 Calendarización del Proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Calendarización' (Schedule) es parte de la 'Línea Base' (Baseline) del proyecto.",
        opciones: { A: "Verdadero.", B: "Falso, solo el 'Costo' es la Línea Base.", C: "Falso, solo el 'Alcance' es la Línea Base.", D: "Falso, el 'Riesgo' es la Línea Base." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'Línea Base' (Baseline) es la 'Triple Restricción' (Alcance, Tiempo, Costo). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 160, subtema: "2.4.1 Calendarización del Proyecto", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.4.2 Disposición de recursos
    {
        pregunta: "¿Qué es la 'Disposición de Recursos' (Resource Allocation)?",
        opciones: { A: "Es 'asignar' los 'recursos' (humanos, materiales, dinero) a las 'actividades' (tareas).", B: "Es 'definir' las 'actividades' (Calendarización).", C: "Es 'definir' el 'alcance' (WBS).", D: "Es 'definir' los 'riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Cronograma. (C) es Alcance. (D) es Riesgos.",
        unidad: 2, orden: 161, subtema: "2.4.2 Disposición de recursos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Sobreasignación' (Over-allocation) de un recurso?",
        opciones: { A: "Cuando un 'recurso' (ej. 'Juan') está 'asignado' a 'menos' trabajo del que puede hacer.", B: "Cuando un 'recurso' (ej. 'Juan') está 'asignado' a 'más' trabajo del que puede hacer (ej. 16 horas en 1 día).", C: "Cuando un 'recurso' es 'barato'.", D: "Cuando un 'recurso' es 'caro'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Subasignación' (Under-allocation). (C) y (D) son Costo.",
        unidad: 2, orden: 162, subtema: "2.4.2 Disposición de recursos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Nivelación de Recursos' (Resource Leveling)?",
        opciones: { A: "Es 'ignorar' la 'sobreasignación'.", B: "Es 'contratar' más gente.", C: "Es una 'técnica' para 'ajustar' el 'cronograma' (ej. 'retrasar tareas no críticas') para 'resolver' la 'sobreasignación'.", D: "Es 'despedir' gente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es mala gestión. (B) es 'Crashing' (aumentar recursos/costo). (D) es incorrecto.",
        unidad: 2, orden: 163, subtema: "2.4.2 Disposición de recursos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Disposición de Recursos' (Plan de Recursos Humanos) incluye:",
        opciones: { A: "El 'Cronograma' (Gantt).", B: "La 'Matriz RACI' (Roles y Responsabilidades).", C: "El 'WBS' (Alcance).", D: "El 'Plan de Riesgos'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Tiempo. (C) es Alcance. (D) es Riesgos.",
        unidad: 2, orden: 164, subtema: "2.4.2 Disposición de recursos", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'Disposición de Recursos' (Dinero) es el 'Plan de Gestión de...'",
        opciones: { A: "Costo' (Presupuesto).", B: "Alcance'.", C: "Tiempo'.", D: "Riesgo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otras áreas.",
        unidad: 2, orden: 165, subtema: "2.4.2 Disposición de recursos", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.4.3 Estrategias de comunicación
    {
        pregunta: "¿Qué es el 'Plan de Gestión de Comunicaciones'?",
        opciones: { A: "Es el 'Cronograma' (Tiempo).", B: "Es el 'Presupuesto' (Costo).", C: "Es el 'plan' que define 'quién' necesita 'qué' información, 'cuándo' la necesita y 'cómo' (en qué formato) se la entregarás.", D: "Es el 'Plan de Riesgos'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son otros planes.",
        unidad: 2, orden: 166, subtema: "2.4.3 Estrategias de comunicación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Por qué es *vital* una 'Estrategia de Comunicación'?",
        opciones: { A: "Porque 'evita' que el 'cliente' pregunte (mala práctica).", B: "Porque 'asegura' que 'todos' los 'stakeholders' estén 'informados' y 'alineados' (gestión de expectativas).", C: "Porque 'reemplaza' al cronograma.", D: "Porque 'reemplaza' al presupuesto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) y (D) son falsos.",
        unidad: 2, orden: 167, subtema: "2.4.3 Estrategias de comunicación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Una 'Reunión de Avance Semanal' (Weekly Status Meeting) es una 'estrategia' de comunicación:",
        opciones: { A: "'Push' (Empujar - ej. Email).", B: "'Pull' (Jalar - ej. Wiki).", C: "'Interactiva' (Conversación).", D: "No es comunicación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Email'. (B) es 'Wiki/SharePoint'. (D) es falso.",
        unidad: 2, orden: 168, subtema: "2.4.3 Estrategias de comunicación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Enviar un 'Email de Reporte de Estatus' es una 'estrategia' de comunicación:",
        opciones: { A: "'Push' (Empujar).", B: "'Pull' (Jalar).", C: "'Interactiva'.", D: "No es comunicación." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Wiki'. (C) es 'Reunión'. (D) es falso.",
        unidad: 2, orden: 169, subtema: "2.4.3 Estrategias de comunicación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "Tener un 'Dashboard' (Tablero) o 'Wiki' del proyecto (ej. SharePoint, Confluence) es una 'estrategia' de comunicación:",
        opciones: { A: "'Push' (Empujar).", B: "'Pull' (Jalar).", C: "'Interactiva'.", D: "No es comunicación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (El stakeholder 'jala' la información *cuando* la necesita). (A) es 'Email'. (C) es 'Reunión'. (D) es falso.",
        unidad: 2, orden: 170, subtema: "2.4.3 Estrategias de comunicación", tituloUnidad: "Planeación de un proyecto de software"
    },

    // 2.5 Herramientas para la planeación de proyectos
    {
        pregunta: "¿Cuál es la 'herramienta' *más común* para la 'Calendarización' (Cronograma)?",
        opciones: { A: "Microsoft Excel (Celdas).", B: "Microsoft Project (o similares, que crean 'Diagramas de Gantt').", C: "Microsoft Word (Documento).", D: "Figma (Prototipo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es genérico. (C) es para documentos. (D) es para diseño.",
        unidad: 2, orden: 171, subtema: "2.5 Herramientas para la planeación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Diagrama de Gantt' (Gantt Chart)?",
        opciones: { A: "Es un 'gráfico de barras' que 'visualiza' las 'tareas' (actividades) contra el 'tiempo'.", B: "Es un 'gráfico de pastel' (Pie Chart) que 'visualiza' el 'costo'.", C: "Es un 'WBS' (Árbol) que 'visualiza' el 'alcance'.", D: "Es una 'Matriz RACI' (Tabla) que 'visualiza' los 'roles'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Costo. (C) es Alcance. (D) es Recursos.",
        unidad: 2, orden: 172, subtema: "2.5 Herramientas para la planeación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Diagrama PERT' (PERT Chart)?",
        opciones: { A: "Es un 'Diagrama de Gantt' (Barras).", B: "Es un 'Diagrama de Red' (Nodos y Flechas) que 'visualiza' las 'dependencias' y la 'Ruta Crítica'.", C: "Es un 'WBS' (Árbol).", D: "Es una 'Matriz RACI' (Tabla)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Gantt. (C) es Alcance. (D) es Recursos.",
        unidad: 2, orden: 173, subtema: "2.5 Herramientas para la planeación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "¿Qué herramienta es 'común' para la 'gestión de proyectos Ágiles' (Scrum/Kanban)?",
        opciones: { A: "Microsoft Project (Gantt, Cascada).", B: "Jira, Trello, o Asana (Tableros Kanban/Scrum).", C: "Microsoft Word (SRS).", D: "Excel (Presupuesto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Tradicional. (C) es Documentación. (D) es Costos.",
        unidad: 2, orden: 174, subtema: "2.5 Herramientas para la planeación", tituloUnidad: "Planeación de un proyecto de software"
    },
    {
        pregunta: "La 'WBS' (Estructura de Desglose del Trabajo) es una 'herramienta' para planear el...",
        opciones: { A: "Alcance (Scope).", B: "Tiempo (Time).", C: "Costo (Cost).", D: "Riesgo (Risk)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Gantt. (C) es Presupuesto. (D) es Matriz de Riesgos.",
        unidad: 2, orden: 175, subtema: "2.5 Herramientas para la planeación", tituloUnidad: "Planeación de un proyecto de software"
    },
    // --- UNIDAD 3: La estimación de un proyecto de software ---

    // 3.1 Estimación de tiempo
    {
        pregunta: "¿Qué es la 'Estimación de Tiempo'?",
        opciones: { A: "Es el 'costo' (dinero) total del proyecto.", B: "Es el 'esfuerzo' (horas-hombre) total del proyecto.", C: "Es la 'duración' (ej. en semanas o meses) del proyecto.", D: "Es el 'alcance' (features) del proyecto." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Costo'. (B) es 'Esfuerzo'. (D) es 'Alcance'.",
        unidad: 3, orden: 176, subtema: "3.1 Estimación de tiempo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación de Tiempo' es una de las 3 variables de la 'Triple Restricción' (Iron Triangle). ¿Cuáles son las otras dos?",
        opciones: { A: "Alcance y Costo.", B: "Calidad y Riesgo.", C: "Recursos y Esfuerzo.", D: "Equipo y Cliente." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otros factores, pero (A) son las restricciones clásicas.",
        unidad: 3, orden: 177, subtema: "3.1 Estimación de tiempo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Cronograma' (Schedule) o 'Diagrama de Gantt' es el 'artefacto' (resultado) principal de la:",
        opciones: { A: "Estimación de Costo.", B: "Estimación de Alcance.", C: "Estimación de Tiempo.", D: "Estimación de Calidad." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es el 'Presupuesto'. (B) es el 'WBS'. (D) es el 'Plan de Calidad'.",
        unidad: 3, orden: 178, subtema: "3.1 Estimación de tiempo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Duración' (Tiempo) y 'Esfuerzo'?",
        opciones: { A: "Son lo mismo.", B: "'Duración' (Tiempo) es 'calendario' (ej. 3 semanas); 'Esfuerzo' es 'trabajo' (ej. 40 horas-hombre).", C: "'Duración' es 'horas-hombre'; 'Esfuerzo' es 'semanas'.", D: "'Duración' es 'costo'; 'Esfuerzo' es 'calidad'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso.",
        unidad: 3, orden: 179, subtema: "3.1 Estimación de tiempo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Si una tarea tiene un 'Esfuerzo' de 40 horas-hombre, y asignas a 2 personas (Full-Time, 8h/día), ¿cuál es la 'Duración' (Tiempo)?",
        opciones: { A: "40 horas (5 días laborales).", B: "20 horas (2.5 días laborales).", C: "80 horas (10 días laborales).", D: "8 horas (1 día laboral)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Esfuerzo (40) / (Recursos (2) * Horas (8)) = 2.5 días. (A) sería con 1 persona. (C) es incorrecto. (D) es incorrecto.",
        unidad: 3, orden: 180, subtema: "3.1 Estimación de tiempo", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.1.1 El tiempo como factor base del desarrollo de un proyecto
    {
        pregunta: "¿Por qué el 'tiempo' es un 'factor base' (crítico) en la gestión de proyectos?",
        opciones: { A: "Porque es el 'único' recurso que 'no se puede recuperar' (no renovable).", B: "Porque es 'infinito' (no importa).", C: "Porque es 'flexible' (se puede extender siempre).", D: "Porque es 'barato'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 181, subtema: "3.1.1 El tiempo como factor base", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Si un proyecto tiene una 'fecha límite fija' (Fixed Deadline), ¿qué 'factor' (restricción) es dominante?",
        opciones: { A: "El 'Tiempo'.", B: "El 'Costo'.", C: "El 'Alcance'.", D: "La 'Calidad'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) deben 'ajustarse' al (A). (D) es la víctima.",
        unidad: 3, orden: 182, subtema: "3.1.1 El tiempo como factor base", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "En la 'Triple Restricción', si el 'Tiempo' se 'reduce' (acelera), ¿qué pasa con el 'Costo' y/o 'Alcance'?",
        opciones: { A: "El 'Costo' y 'Alcance' *no* se ven afectados.", B: "El 'Costo' *aumenta* (ej. más gente) y/o el 'Alcance' se *reduce* (ej. menos features).", C: "El 'Costo' *disminuye* y el 'Alcance' *aumenta*.", D: "El 'Alcance' *siempre* se mantiene igual." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el 'trade-off' (balanceo). (A), (C) y (D) son falsos.",
        unidad: 3, orden: 183, subtema: "3.1.1 El tiempo como factor base", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Ley de Parkinson' (Parkinson's Law) aplicada a la estimación?",
        opciones: { A: "El 'trabajo se expande' (work expands) para 'llenar el tiempo disponible' para su finalización.", B: "El 'trabajo se contrae' (work contracts) para 'terminar antes'.", C: "El 'tiempo' es 'igual' al 'costo'.", D: "Añadir 'más gente' a un proyecto 'atrasado', lo 'atrasa más'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es lo opuesto. (C) es falso. (D) es la 'Ley de Brooks'.",
        unidad: 3, orden: 184, subtema: "3.1.1 El tiempo como factor base", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Tiempo' (Time) es la 'variable' que 'conecta' el 'Costo' (Cost) y el 'Alcance' (Scope).",
        opciones: { A: "Verdadero.", B: "Falso, el 'Costo' es el factor base.", C: "Falso, el 'Alcance' es el factor base.", D: "Falso, el 'Riesgo' es el factor base." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 185, subtema: "3.1.1 El tiempo como factor base", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.1.2 Técnicas de estimación de la duración de un proyecto
    {
        pregunta: "¿Qué es la 'Estimación Análoga' (Analogous Estimation)?",
        opciones: { A: "Es 'desglosar' (Bottom-up) todas las tareas.", B: "Es 'usar' (por analogía) la 'duración' de un 'proyecto anterior similar' (Top-down).", C: "Es 'calcular' (Paramétrico) (ej. $50 por LOC).", D: "Es 'promediar' 3 puntos (PERT)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Bottom-up'. (C) es 'Paramétrico'. (D) es 'PERT'.",
        unidad: 3, orden: 186, subtema: "3.1.2 Técnicas de estimación (Duración)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Estimación Paramétrica' (Parametric Estimation)?",
        opciones: { A: "Es 'usar' un 'proyecto anterior' (Análoga).", B: "Es 'usar' un 'algoritmo' o 'ratio' (parámetro) (ej. 'horas por punto de función', 'días por feature').", C: "Es 'desglosar' (Bottom-up).", D: "Es 'promediar' 3 puntos (PERT)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Análoga'. (C) es 'Bottom-up'. (D) es 'PERT'.",
        unidad: 3, orden: 187, subtema: "3.1.2 Técnicas de estimación (Duración)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Estimación Ascendente' (Bottom-up Estimation)?",
        opciones: { A: "Es 'usar' un 'proyecto anterior' (Análoga/Top-down).", B: "Es 'desglosar' el 'WBS' en 'actividades', 'estimar' cada 'actividad' y 'sumarlas' (Bottom-up).", C: "Es 'promediar' 3 puntos (PERT).", D: "Es 'adivinar' (Guessing)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Análoga'. (C) es 'PERT'. (D) es 'Guessing'.",
        unidad: 3, orden: 188, subtema: "3.1.2 Técnicas de estimación (Duración)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Estimación de Tres Puntos' (Three-Point Estimation)?",
        opciones: { A: "Es 'desglosar' (Bottom-up).", B: "Es 'usar' 3 estimaciones: 'Optimista' (O), 'Pesimista' (P) y 'Más Probable' (M).", C: "Es 'usar' 3 'proyectos anteriores' (Análoga).", D: "Es 'usar' 3 'parámetros' (Paramétrica)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Bottom-up'. (C) es 'Análoga'. (D) es 'Paramétrica'.",
        unidad: 3, orden: 189, subtema: "3.1.2 Técnicas de estimación (Duración)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "En la técnica 'PERT' (Three-Point), ¿cuál es la 'fórmula' (Beta) para la 'Estimación Ponderada'?",
        opciones: { A: "(O + P + M) / 3 (Promedio Simple).", B: "(O + 4M + P) / 6 (Ponderada).", C: "(O + P) / 2.", D: "(O + M) / 2." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Promedio Triangular'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 190, subtema: "3.1.2 Técnicas de estimación (Duración)", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.2 Estimación de esfuerzo
    {
        pregunta: "¿Qué es la 'Estimación de Esfuerzo' (Effort Estimation)?",
        opciones: { A: "Es 'estimar' la 'duración' (tiempo) del proyecto (ej. '3 meses').", B: "Es 'estimar' la 'cantidad de trabajo' (ej. '500 horas-hombre') necesaria.", C: "Es 'estimar' el 'costo' (dinero) del proyecto (ej. '$50,000').", D: "Es 'estimar' el 'alcance' (features)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Duración'. (C) es 'Costo'. (D) es 'Alcance'.",
        unidad: 3, orden: 191, subtema: "3.2 Estimación de esfuerzo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿En qué 'unidades' se mide el 'Esfuerzo'?",
        opciones: { A: "En 'Dólares' ($) o 'Euros' (€).", B: "En 'Meses' o 'Semanas'.", C: "En 'Horas-Hombre' (Person-Hours) o 'Días-Hombre' (Person-Days).", D: "En 'Puntos de Función' (Function Points)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Costo'. (B) es 'Duración'. (D) es una *técnica* para *calcular* (C).",
        unidad: 3, orden: 192, subtema: "3.2 Estimación de esfuerzo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación de Esfuerzo' (horas) es el 'insumo' (input) *clave* para calcular:",
        opciones: { A: "El 'Costo' (Esfuerzo * Tarifa) y el 'Tiempo' (Esfuerzo / Recursos).", B: "Solo el 'Alcance'.", C: "Solo la 'Calidad'.", D: "El 'Riesgo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 193, subtema: "3.2 Estimación de esfuerzo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Esfuerzo' (ej. 100 horas) *no* es lo mismo que la 'Duración' (ej. 1 semana).",
        opciones: { A: "Verdadero.", B: "Falso, son sinónimos.", C: "Falso, el Esfuerzo es en Dólares.", D: "Falso, la Duración es en Dólares." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 194, subtema: "3.2 Estimación de esfuerzo", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿La 'Ley de Brooks' ('Añadir gente atrasa el proyecto') se aplica a la estimación de 'Esfuerzo'?",
        opciones: { A: "No, solo al 'Tiempo'.", B: "Sí, porque 'añadir gente' (recursos) 'aumenta' el 'esfuerzo' total (costo de comunicación).", C: "No, solo al 'Costo'.", D: "No, solo al 'Alcance'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (lo atrasa *porque* aumenta el esfuerzo). (C) y (D) son falsos.",
        unidad: 3, orden: 195, subtema: "3.2 Estimación de esfuerzo", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.2.1 Esfuerzo vs complejidad
    {
        pregunta: "¿Qué es la 'Complejidad' (Complexity) de un software?",
        opciones: { A: "Es el 'esfuerzo' (horas-hombre).", B: "Es la 'duración' (meses).", C: "Es la 'dificultad' (intelectual) de 'entender' y 'resolver' el problema (ej. algorítmica, de dependencias).", D: "Es el 'costo' ($)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son 'estimaciones', (C) es una 'característica'.",
        unidad: 3, orden: 196, subtema: "3.2.1 Esfuerzo vs complejidad", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Una tarea de 'Alta Complejidad' (ej. 'crear un algoritmo de IA')...",
        opciones: { A: "Siempre implica 'Alto Esfuerzo' (muchas horas).", B: "Siempre implica 'Bajo Esfuerzo' (pocas horas).", C: "Puede implicar 'Alto Esfuerzo' (si es difícil) o 'Bajo Esfuerzo' (si el programador es experto).", D: "No se relaciona con el Esfuerzo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (un experto puede hacerlo en 1 hora). (B) es falso. (D) es falso.",
        unidad: 3, orden: 197, subtema: "3.2.1 Esfuerzo vs complejidad", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Una tarea de 'Baja Complejidad' (ej. 'crear 100 formularios de captura de datos')...",
        opciones: { A: "Siempre implica 'Bajo Esfuerzo' (pocas horas).", B: "Puede implicar 'Alto Esfuerzo' (muchas horas) si es 'laboriosa' (repetitiva).", C: "Siempre implica 'Alto Esfuerzo'.", D: "No se relaciona con el Esfuerzo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 198, subtema: "3.2.1 Esfuerzo vs complejidad", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Esfuerzo' es el 'trabajo'. La 'Complejidad' es la 'dificultad'.",
        opciones: { A: "Verdadero.", B: "Falso, son lo mismo.", C: "Falso, Esfuerzo (dificultad) vs Complejidad (trabajo).", D: "Falso, Esfuerzo (costo) vs Complejidad (tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 199, subtema: "3.2.1 Esfuerzo vs complejidad", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué se debe 'estimar' (medir) en un proyecto?",
        opciones: { A: "Solo la 'Complejidad'.", B: "Solo el 'Esfuerzo'.", C: "La 'Complejidad' (ej. Story Points) se 'usa' para 'derivar' la 'Estimación de Esfuerzo' (ej. horas).", D: "Ninguna." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son incompletos. (D) es falso.",
        unidad: 3, orden: 200, subtema: "3.2.1 Esfuerzo vs complejidad", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.2.2 Técnicas de estimación de esfuerzo
    {
        pregunta: "¿Qué es la 'Estimación de Esfuerzo' Ágil basada en 'Story Points' (Puntos de Historia)?",
        opciones: { A: "Es una 'medida absoluta' (ej. '8 horas').", B: "Es una 'medida relativa' (de 'complejidad' o 'tamaño', ej. '8 puntos').", C: "Es una 'medida de costo' (ej. '$8').", D: "Es una 'medida de tiempo' (ej. '8 días')." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son 'absolutos'.",
        unidad: 3, orden: 201, subtema: "3.2.2 Técnicas de estimación (Esfuerzo)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Planning Poker' (Póker de Planeación)?",
        opciones: { A: "Es una 'técnica de consenso' (Ágil) para 'estimar' (en 'Story Points') el 'esfuerzo' (complejidad).", B: "Es una 'técnica de Cascada' (Tradicional).", C: "Es un 'juego de azar' (apostar).", D: "Es una 'técnica' para 'calendarizar' (Tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 202, subtema: "3.2.2 Técnicas de estimación (Esfuerzo)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué son los 'Puntos de Función' (Function Points - FP)?",
        opciones: { A: "Son 'Story Points' (Ágil).", B: "Es una 'medida' (estándar) de la 'funcionalidad' (alcance) del software, 'independiente' de la 'tecnología'.", C: "Son 'Líneas de Código' (LOC).", D: "Son 'Casos de Uso'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es Ágil (relativo). (C) es dependiente de la tecnología. (D) es una técnica (que *puede* usarse para calcular FP).",
        unidad: 3, orden: 203, subtema: "3.2.2 Técnicas de estimación (Esfuerzo)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Modelo COCOMO' (Constructive Cost Model)?",
        opciones: { A: "Es un 'modelo algorítmico' (Paramétrico) para 'estimar' el 'esfuerzo' (y costo) basado en 'KLOC' (Miles de Líneas de Código).", B: "Es un 'modelo Ágil' (Scrum).", C: "Es un 'modelo' para 'estimar' 'Story Points'.", D: "Es un 'modelo' para 'gestionar riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso (es 'Tradicional'). (C) es 'Planning Poker'. (D) es 'Risk Management'.",
        unidad: 3, orden: 204, subtema: "3.2.2 Técnicas de estimación (Esfuerzo)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación de Esfuerzo' (ej. Story Points) en Ágil se usa para 'calcular' la 'Velocidad' (Velocity) del equipo.",
        opciones: { A: "Verdadero.", B: "Falso, se usa para calcular el 'Costo'.", C: "Falso, se usa para calcular el 'Riesgo'.", D: "Falso, no se usa." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). 'Velocidad' = 'Puntos de Esfuerzo' completados por 'Sprint'. (B), (C) y (D) son falsos.",
        unidad: 3, orden: 205, subtema: "3.2.2 Técnicas de estimación (Esfuerzo)", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.3 Estimación de costos
    {
        pregunta: "¿Qué es la 'Estimación de Costos'?",
        opciones: { A: "Es 'predecir' (aproximar) el 'costo total' (dinero) de 'completar' el 'alcance' del proyecto.", B: "Es 'predecir' el 'tiempo' (duración).", C: "Es 'predecir' el 'esfuerzo' (horas-hombre).", D: "Es 'predecir' el 'riesgo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Tiempo'. (C) es 'Esfuerzo'. (D) es 'Riesgo'.",
        unidad: 3, orden: 206, subtema: "3.3 Estimación de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el 'insumo' (input) *más importante* para la 'Estimación de Costos'?",
        opciones: { A: "La 'Estimación de Esfuerzo' (ej. 500 horas-hombre).", B: "El 'nombre' del proyecto.", C: "El 'color' de la UI.", D: "El 'número' de riesgos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Costo = Esfuerzo * Tarifa/hora). (B), (C) y (D) son irrelevantes.",
        unidad: 3, orden: 207, subtema: "3.3 Estimación de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación de Costos' (Costo) es parte de la 'Triple Restricción' (Alcance, Tiempo, Costo).",
        opciones: { A: "Verdadero.", B: "Falso, solo el Tiempo es la restricción.", C: "Falso, solo el Alcance es la restricción.", D: "Falso, el Costo es 'ilimitado'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 208, subtema: "3.3 Estimación de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Presupuesto' (Budget) es...",
        opciones: { A: "La 'Estimación de Costos' (la predicción).", B: "La 'cantidad de dinero' (fondos) 'autorizada' (aprobada) para el proyecto.", C: "El 'gasto real' (Actual Cost).", D: "El 'cronograma' (Tiempo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es la 'base' para (B). (C) es lo que se 'mide' contra (B). (D) es Tiempo.",
        unidad: 3, orden: 209, subtema: "3.3 Estimación de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Gestión del Valor Ganado' (Earned Value Management - EVM) es una técnica para 'controlar'...",
        opciones: { A: "El 'Costo' y el 'Tiempo' (Cronograma) 'juntos'.", B: "Solo el 'Alcance'.", C: "Solo la 'Calidad'.", D: "Solo los 'Riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 210, subtema: "3.3 Estimación de costos", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.3.1 Tipos de costos
    {
        pregunta: "¿Qué es un 'Costo Directo' (Direct Cost)?",
        opciones: { A: "Un costo 'compartido' (ej. 'luz' de la oficina).", B: "Un costo 'atribuible' *directamente* al 'proyecto' (ej. 'salario' del programador del proyecto).", C: "Un costo 'fijo' (ej. 'renta').", D: "Un costo 'variable' (ej. 'materiales')." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Indirecto'. (C) y (D) son otra clasificación.",
        unidad: 3, orden: 211, subtema: "3.3.1 Tipos de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Costo Indirecto' (Indirect Cost / Overhead)?",
        opciones: { A: "Un costo 'compartido' (ej. 'luz', 'renta', 'RRHH') que *no* es atribuible a un *solo* proyecto.", B: "Un costo 'atribuible' *directamente* al 'proyecto' (ej. 'salario' del programador).", C: "Un costo 'fijo'.", D: "Un costo 'variable'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Directo'. (C) y (D) son otra clasificación.",
        unidad: 3, orden: 212, subtema: "3.3.1 Tipos de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Costo Fijo' (Fixed Cost)?",
        opciones: { A: "Un costo que 'cambia' con la 'producción' (ej. 'materiales').", B: "Un costo que 'no cambia' (ej. 'renta' mensual).", C: "Un costo 'directo'.", D: "Un costo 'indirecto'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Variable'. (C) y (D) son otra clasificación.",
        unidad: 3, orden: 213, subtema: "3.3.1 Tipos de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Costo Variable' (Variable Cost)?",
        opciones: { A: "Un costo que 'cambia' con la 'producción' (ej. 'horas extras', 'servidores cloud por uso').", B: "Un costo que 'no cambia' (ej. 'renta').", C: "Un costo 'directo'.", D: "Un costo 'indirecto'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Fijo'. (C) y (D) son otra clasificación.",
        unidad: 3, orden: 214, subtema: "3.3.1 Tipos de costos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'salario' de un 'programador' (costo directo) es un 'Costo...'",
        opciones: { A: "Fijo (si es salario mensual).", B: "Variable (si es pago por horas).", C: "Ambos (A o B, dependiendo del contrato).", D: "No es un costo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es correcto (si es mensual). (B) es correcto (si es por hora). (D) es falso.",
        unidad: 3, orden: 215, subtema: "3.3.1 Tipos de costos", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.3.2 Técnicas y modelos de estimación de costos
    {
        pregunta: "La 'Estimación Ascendente' (Bottom-up) de 'Costo' consiste en:",
        opciones: { A: "'Estimar' el 'costo' de *cada* 'actividad' (WBS) y 'sumarlos'.", B: "'Estimar' el 'costo' total 'comparando' con un 'proyecto anterior' (Análoga).", C: "'Estimar' el 'costo' usando un 'ratio' (ej. '$ por KLOC') (Paramétrica).", D: "'Estimar' el 'costo' usando '3 puntos' (PERT)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Análoga'. (C) es 'Paramétrica'. (D) es 'PERT'.",
        unidad: 3, orden: 216, subtema: "3.3.2 Técnicas de estimación (Costos)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación Análoga' (Analogous) de 'Costo'...",
        opciones: { A: "Es 'muy precisa' (Bottom-up).", B: "Es 'poco precisa' (Top-down) pero 'rápida' (usa datos históricos).", C: "Es 'muy compleja' (Paramétrica).", D: "Es 'muy lenta' (Bottom-up)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Bottom-up'. (C) es 'Paramétrica'. (D) es 'Bottom-up'.",
        unidad: 3, orden: 217, subtema: "3.3.2 Técnicas de estimación (Costos)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Modelo COCOMO' es un modelo 'Paramétrico' para estimar 'Esfuerzo' (KLOC). ¿Cómo se usa para 'Costo'?",
        opciones: { A: "No se usa para costo.", B: "El 'Esfuerzo' (Horas-Hombre) 'resultante' se 'multiplica' por la 'Tarifa' ($/Hora).", C: "El 'KLOC' se 'multiplica' por '$'.", D: "Los 'Story Points' se 'multiplican' por '$'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es incorrecto. (D) es 'Ágil'.",
        unidad: 3, orden: 218, subtema: "3.3.2 Técnicas de estimación (Costos)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación de Tres Puntos' (PERT) (O, M, P) se puede usar para 'Costo'.",
        opciones: { A: "Verdadero.", B: "Falso, solo es para 'Tiempo'.", C: "Falso, solo es para 'Esfuerzo'.", D: "Falso, solo es para 'Alcance'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 219, subtema: "3.3.2 Técnicas de estimación (Costos)", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Reserva de Contingencia' (Contingency Reserve) en la estimación de costos?",
        opciones: { A: "Es 'dinero' (presupuesto) 'adicional' para 'manejar' 'riesgos conocidos' (identificados).", B: "Es 'dinero' 'adicional' para 'manejar' 'riesgos desconocidos' (no identificados).", C: "Es 'dinero' para 'pagar' al PM.", D: "Es 'dinero' que 'sobró'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es la 'Reserva de Gestión' (Management Reserve). (C) es 'Costo Directo'. (D) es 'ganancia'.",
        unidad: 3, orden: 220, subtema: "3.3.2 Técnicas de estimación (Costos)", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.4 Manejo de riesgos e incertidumbres
    {
        pregunta: "¿Qué es un 'Riesgo' (Risk)?",
        opciones: { A: "Un 'evento incierto' (futuro) que, si 'ocurre', tiene un 'impacto' (positivo o negativo) en el proyecto.", B: "Un 'problema' (issue) que 'ya ocurrió'.", C: "Un 'costo' (cost).", D: "Un 'tiempo' (time)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es un 'Problema', no un 'Riesgo'. (C) y (D) son restricciones.",
        unidad: 3, orden: 221, subtema: "3.4 Manejo de riesgos e incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Incertidumbre' (Uncertainty)?",
        opciones: { A: "Es un 'evento' (Riesgo).", B: "Es la 'falta de conocimiento' (información) sobre un 'evento'.", C: "Es un 'problema' (Issue).", D: "Es un 'costo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Riesgo'. (C) es 'Problema'. (D) es 'Costo'.",
        unidad: 3, orden: 222, subtema: "3.4 Manejo de riesgos e incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Manejo de Riesgos' (Risk Management) es un proceso...",
        opciones: { A: "'Reactivo' (esperar a que ocurran los problemas).", B: "'Proactivo' (identificar y planear *antes* de que ocurran).", C: "'Inútil' (los riesgos no se pueden manejar).", D: "'Barato' (no cuesta nada)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Manejo de Crisis'. (C) es falso. (D) es falso (cuesta tiempo/dinero).",
        unidad: 3, orden: 223, subtema: "3.4 Manejo de riesgos e incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Gestión de Riesgos' incluye 'Identificación', 'Análisis', 'Planificación de Respuesta' y 'Monitoreo'.",
        opciones: { A: "Verdadero.", B: "Falso, solo incluye 'Identificación'.", C: "Falso, solo incluye 'Planes de Contingencia'.", D: "Falso, solo incluye 'Monitoreo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incompletos.",
        unidad: 3, orden: 224, subtema: "3.4 Manejo de riesgos e incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Un 'Riesgo Positivo' (Oportunidad) es:",
        opciones: { A: "Un 'evento incierto' que, si 'ocurre', tiene un 'impacto negativo' (Amenaza).", B: "Un 'evento incierto' que, si 'ocurre', tiene un 'impacto positivo' (Oportunidad).", C: "Un 'evento cierto' (Problema).", D: "No existe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Amenaza'. (C) es 'Problema'. (D) es falso.",
        unidad: 3, orden: 225, subtema: "3.4 Manejo de riesgos e incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.4.1 Los tipos de incertidumbres en los proyectos de software
    {
        pregunta: "¿Qué es la 'Incertidumbre de Alcance' (Scope Uncertainty)?",
        opciones: { A: "La 'duda' sobre 'qué' (features) quiere 'realmente' el cliente (Volatilidad).", B: "La 'duda' sobre 'si' la 'tecnología' (ej. IA) 'funcionará'.", C: "La 'duda' sobre 'si' el 'equipo' (personas) 'podrá' hacerlo.", D: "La 'duda' sobre 'cuánto' 'costará'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Incertidumbre Técnica'. (C) es 'Recursos'. (D) es 'Costo'.",
        unidad: 3, orden: 226, subtema: "3.4.1 Tipos de incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Incertidumbre Técnica' (Technical Uncertainty)?",
        opciones: { A: "La 'duda' sobre 'qué' quiere el 'cliente'.", B: "La 'duda' sobre 'si' la 'tecnología' elegida 'funcionará', 'escalará' o 'si el equipo sabe usarla'.", C: "La 'duda' sobre 'cuánto' 'costará'.", D: "La 'duda' sobre 'cuánto' 'tardará'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Alcance'. (C) es 'Costo'. (D) es 'Tiempo'.",
        unidad: 3, orden: 227, subtema: "3.4.1 Tipos de incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Incertidumbre de Estimación' (Estimation Uncertainty) es:",
        opciones: { A: "La 'duda' sobre 'si' la 'estimación' (tiempo/costo) es 'correcta'.", B: "La 'duda' sobre 'qué' quiere el 'cliente'.", C: "La 'duda' sobre 'si' la 'tecnología' funcionará.", D: "La 'duda' sobre 'si' el 'cliente' pagará." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Alcance'. (C) es 'Técnica'. (D) es 'Financiera'.",
        unidad: 3, orden: 228, subtema: "3.4.1 Tipos de incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cómo se 'maneja' la 'Incertidumbre de Alcance' (Volatilidad)?",
        opciones: { A: "Usando 'Modelos Ágiles' (Scrum) (que aceptan el cambio).", B: "Usando 'Modelos en Cascada' (Waterfall) (que 'congelan' el cambio).", C: "Usando 'Prototipos' (para 'descubrir' el alcance).", D: "A y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) y (C) son las 'mejores' formas. (B) es la 'peor' forma.",
        unidad: 3, orden: 229, subtema: "3.4.1 Tipos de incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Incertidumbre' (Uncertainty) es 'mayor'...",
        opciones: { A: "Al 'final' del proyecto.", B: "Al 'inicio' del proyecto.", C: "A la 'mitad' del proyecto.", D: "Nunca existe." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (El 'Cono de la Incertidumbre' - Cone of Uncertainty). (A) es falso (es 'menor'). (C) es falso. (D) es falso.",
        unidad: 3, orden: 230, subtema: "3.4.1 Tipos de incertidumbres", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.4.2 Identificación de riesgos
    {
        pregunta: "¿Qué es la 'Identificación de Riesgos' (Risk Identification)?",
        opciones: { A: "Es 'resolver' los riesgos.", B: "Es 'ignorar' los riesgos.", C: "Es 'encontrar' (listar) los 'riesgos *potenciales*' (amenazas y oportunidades) *antes* de que ocurran.", D: "Es 'medir' los riesgos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Respuesta'. (B) es mala gestión. (D) es 'Análisis'.",
        unidad: 3, orden: 231, subtema: "3.4.2 Identificación de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Registro de Riesgos' (Risk Register)?",
        opciones: { A: "Es el 'documento' (artefacto) 'principal' donde se 'lista' cada 'riesgo identificado' (y su análisis/respuesta).", B: "Es el 'presupuesto'.", C: "Es el 'cronograma'.", D: "Es el 'SRS'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otros documentos.",
        unidad: 3, orden: 232, subtema: "3.4.2 Identificación de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es una 'técnica' común para 'Identificar Riesgos'?",
        opciones: { A: "Lluvia de Ideas (Brainstorming).", B: "Análisis FODA (SWOT).", C: "Juicio de Expertos (Expert Judgment).", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son técnicas válidas.",
        unidad: 3, orden: 233, subtema: "3.4.2 Identificación de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Identificación de Riesgos' es una actividad que se hace...",
        opciones: { A: "Solo *una vez* (al inicio del proyecto).", B: "*Continuamente* (iterativamente) a lo largo *todo* el proyecto.", C: "Solo al 'final' del proyecto.", D: "Nunca." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es una mala práctica. (C) es inútil. (D) es falso.",
        unidad: 3, orden: 234, subtema: "3.4.2 Identificación de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Un 'Riesgo' se define (analiza) por su '...' y su '...'",
        opciones: { A: "Nombre y Fecha.", B: "Causa y Efecto.", C: "Probabilidad (Probability) e Impacto (Impact).", D: "Costo y Tiempo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Risk = P * I). (A) es irrelevante. (B) es análisis. (D) son *tipos* de impacto.",
        unidad: 3, orden: 235, subtema: "3.4.2 Identificación de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.4.3 Manejo de riesgos
    {
        pregunta: "¿Qué es el 'Manejo de Riesgos' (Risk Management)?",
        opciones: { A: "Es el 'proceso' de 'identificar, analizar, planear respuestas y monitorear' los riesgos.", B: "Es 'ignorar' los riesgos.", C: "Es 'aceptar' todos los riesgos.", D: "Es 'solo' identificar los riesgos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es mala gestión. (C) es *una* respuesta, no la única. (D) es *una* fase, no el proceso.",
        unidad: 3, orden: 236, subtema: "3.4.3 Manejo de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la estrategia de respuesta para 'Amenazas' (Riesgos Negativos) que busca 'eliminar' la 'causa' del riesgo?",
        opciones: { A: "Mitigar (Mitigate).", B: "Evitar (Avoid).", C: "Transferir (Transfer).", D: "Aceptar (Accept)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. 'Evitar' usar una tecnología nueva). (A) es 'reducir' (no eliminar). (C) es 'pasarlo'. (D) es 'no hacer nada'.",
        unidad: 3, orden: 237, subtema: "3.4.3 Manejo de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la estrategia de respuesta para 'Amenazas' que busca 'reducir' la 'probabilidad' o el 'impacto'?",
        opciones: { A: "Mitigar (Mitigate).", B: "Evitar (Avoid).", C: "Transferir (Transfer).", D: "Aceptar (Accept)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'eliminar'. (C) es 'pasarlo'. (D) es 'no hacer nada'.",
        unidad: 3, orden: 238, subtema: "3.4.3 Manejo de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Comprar un 'seguro' o 'contratar' a un 'tercero' (outsourcing) para manejar una parte riesgosa, es la estrategia de:",
        opciones: { A: "Mitigar (Mitigate).", B: "Evitar (Avoid).", C: "Transferir (Transfer).", D: "Aceptar (Accept)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'reducir'. (B) es 'eliminar'. (D) es 'no hacer nada'.",
        unidad: 3, orden: 239, subtema: "3.4.3 Manejo de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la estrategia de respuesta para 'Oportunidades' (Riesgos Positivos) que busca 'aumentar' la 'probabilidad' y el 'impacto'?",
        opciones: { A: "Explotar (Exploit).", B: "Mejorar (Enhance).", C: "Compartir (Share).", D: "Aceptar (Accept)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'asegurar' que ocurra. (C) es 'transferir' (socio). (D) es 'no hacer nada'.",
        unidad: 3, orden: 240, subtema: "3.4.3 Manejo de riesgos", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.4.4 Planes de contingencia
    {
        pregunta: "¿Qué es un 'Plan de Contingencia'?",
        opciones: { A: "Es un 'Plan B' (un 'plan de respuesta') que se 'ejecuta' *solo si* un 'riesgo' (amenaza) 'ocurre'.", B: "Es un 'Plan de Mitigación' (un 'plan preventivo') que se 'ejecuta' *antes* de que el 'riesgo' 'ocurra'.", C: "Es el 'Plan de Proyecto' (Plan A).", D: "Es el 'Registro de Riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Mitigación'. (C) es el Plan A. (D) es el 'log'.",
        unidad: 3, orden: 241, subtema: "3.4.4 Planes de contingencia", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "Un 'Plan de Mitigación' es 'proactivo', mientras que un 'Plan de Contingencia' es '...",
        opciones: { A: "Proactivo' (también).", B: "Reactivo' (se activa *después* del 'trigger').", C: "Inútil'.", D: "Incierto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son falsos.",
        unidad: 3, orden: 242, subtema: "3.4.4 Planes de contingencia", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Disparador' (Risk Trigger)?",
        opciones: { A: "Es el 'riesgo' en sí mismo.", B: "Es el 'Plan de Contingencia'.", C: "Es la 'causa' (causa raíz) del riesgo.", D: "Es la 'señal de advertencia' (evento) que 'indica' que el 'riesgo' *ha ocurrido* (o está a punto de) y que el 'Plan B' debe 'activarse'." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). (A), (B) y (C) son incorrectos.",
        unidad: 3, orden: 243, subtema: "3.4.4 Planes de contingencia", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Reserva de Contingencia' (dinero o tiempo) es el 'presupuesto' para...",
        opciones: { A: "Ejecutar el 'Plan de Contingencia'.", B: "Ejecutar el 'Plan A' (Proyecto).", C: "Pagarle al PM.", D: "Pagarle al Cliente." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es el 'Presupuesto Base'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 244, subtema: "3.4.4 Planes de contingencia", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "EJEMPLO: 'Si el Servidor A (Plan A) falla, activaremos el Servidor B (Back-up)'. El 'Servidor B' es:",
        opciones: { A: "El Plan de Mitigación.", B: "El Plan de Contingencia.", C: "El Disparador (Trigger).", D: "El Riesgo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) sería 'ponerle un UPS al Servidor A'. (C) es 'el fallo del Servidor A'. (D) es 'Fallo del Servidor A'.",
        unidad: 3, orden: 245, subtema: "3.4.4 Planes de contingencia", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.5 Herramientas y técnicas para la estimación
    {
        pregunta: "¿Por qué es 'necesario' usar 'técnicas de estimación' (en lugar de 'adivinar')?",
        opciones: { A: "Para 'reducir' la 'incertidumbre' y 'aumentar' la 'precisión' (accuracy) de la 'Planificación'.", B: "Para 'garantizar' un '100%' de 'precisión'.", C: "Para 'eliminar' todos los 'riesgos'.", D: "Para 'reemplazar' al PM." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (ninguna estimación es 100% precisa). (C) es falso. (D) es falso.",
        unidad: 3, orden: 246, subtema: "3.5 Herramientas y técnicas", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación Ascendente' (Bottom-up) (desglosar el WBS) es:",
        opciones: { A: "La 'menos' precisa y 'más' rápida.", B: "La 'más' precisa y 'más' lenta (costosa).", C: "La 'menos' precisa y 'más' lenta.", D: "La 'más' precisa y 'más' rápida." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Análoga' (Top-down). (C) y (D) son contradictorios.",
        unidad: 3, orden: 247, subtema: "3.5 Herramientas y técnicas", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación Análoga' (Top-down) (comparar con proyectos pasados) es:",
        opciones: { A: "La 'menos' precisa y 'más' rápida.", B: "La 'más' precisa y 'más' lenta (costosa).", C: "La 'menos' precisa y 'más' lenta.", D: "La 'más' precisa y 'más' rápida." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Ascendente' (Bottom-up). (C) y (D) son contradictorios.",
        unidad: 3, orden: 248, subtema: "3.5 Herramientas y técnicas", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación Paramétrica' (ej. COCOMO, Puntos de Función) es:",
        opciones: { A: "Más 'precisa' que 'Análoga', pero 'menos' precisa que 'Bottom-up'.", B: "La 'más' precisa de todas.", C: "La 'menos' precisa de todas.", D: "Un 'juego de azar' (Planning Poker)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso (Bottom-up es más precisa). (C) es falso (Análoga es menos precisa). (D) es 'Consenso'.",
        unidad: 3, orden: 249, subtema: "3.5 Herramientas y técnicas", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "El 'Juicio de Expertos' (Expert Judgment) es una 'técnica'...",
        opciones: { A: "Que 'utiliza' la 'opinión' y 'experiencia' de 'expertos' (SMEs).", B: "Que 'utiliza' un 'algoritmo' (Paramétrica).", C: "Que 'utiliza' un 'desglose' (Bottom-up).", D: "Que 'utiliza' 'datos históricos' (Análoga)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Paramétrica. (C) es Bottom-up. (D) es Análoga.",
        unidad: 3, orden: 250, subtema: "3.5 Herramientas y técnicas", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.5.1 Uso de datos históricos
    {
        pregunta: "¿Qué 'técnica' de estimación se 'basa' *directamente* en el 'Uso de Datos Históricos'?",
        opciones: { A: "La 'Estimación Análoga' (Analogous Estimation).", B: "La 'Estimación Ascendente' (Bottom-up).", C: "El 'Juicio de Expertos' (Expert Judgment).", D: "La 'Estimación de Tres Puntos' (PERT)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) se basa en 'desglose'. (C) se basa en 'opinión'. (D) se basa en 'rangos'.",
        unidad: 3, orden: 251, subtema: "3.5.1 Uso de datos históricos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Repositorio de Lecciones Aprendidas' (Lessons Learned Repository)?",
        opciones: { A: "Es una 'base de datos' de 'datos históricos' (ej. estimaciones vs reales) de 'proyectos pasados'.", B: "Es el 'código' de proyectos pasados.", C: "Es el 'cronograma' del proyecto actual.", D: "Es el 'presupuesto' del proyecto actual." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Código Fuente'. (C) y (D) son del proyecto actual.",
        unidad: 3, orden: 252, subtema: "3.5.1 Uso de datos históricos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la *desventaja* de usar 'Datos Históricos' (Estimación Análoga)?",
        opciones: { A: "Es 'muy lenta' y 'muy precisa'.", B: "Es 'rápida', pero 'poco precisa' (si el proyecto nuevo es 'diferente' al histórico).", C: "Es 'muy cara'.", D: "Es 'muy compleja'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Bottom-up'. (C) y (D) son falsos.",
        unidad: 3, orden: 253, subtema: "3.5.1 Uso de datos históricos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "La 'Estimación Paramétrica' (ej. '$500 por feature') *también* se basa en 'Datos Históricos'.",
        opciones: { A: "Verdadero (los 'parámetros' ($500) se 'derivan' de datos históricos).", B: "Falso (es 'adivinar').", C: "Falso (es 'Bottom-up').", D: "Falso (es 'Juicio de Expertos')." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 254, subtema: "3.5.1 Uso de datos históricos", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "En 'Ágil' (Scrum), ¿qué 'dato histórico' se usa para 'estimar' (pronosticar) futuros Sprints?",
        opciones: { A: "La 'Velocidad' (Velocity) (el 'promedio' de 'Story Points' de Sprints pasados).", B: "El 'Costo' (Cost) de Sprints pasados.", C: "El 'WBS' (EDT).", D: "El 'Gantt'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es irrelevante (para estimar). (C) y (D) son de Cascada.",
        unidad: 3, orden: 255, subtema: "3.5.1 Uso de datos históricos", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.5.2 Técnicas de estimación basadas en consenso
    {
        pregunta: "¿Qué es una 'Técnica Basada en Consenso'?",
        opciones: { A: "Es cuando 'una sola' persona (el PM) 'decide' la estimación.", B: "Es cuando 'múltiples' personas (el equipo, expertos) 'debaten' y 'acuerdan' una estimación.", C: "Es cuando se 'calcula' (Paramétrica).", D: "Es cuando se 'compara' (Análoga)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Autocrático'. (C) es 'Paramétrica'. (D) es 'Análoga'.",
        unidad: 3, orden: 256, subtema: "3.5.2 Técnicas basadas en consenso", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'ventaja' de una 'Técnica de Consenso' (ej. Planning Poker)?",
        opciones: { A: "Es 'muy rápida' (más que la Análoga).", B: "Es '100% precisa'.", C: "Genera 'Compromiso' (Buy-in) del equipo y 'combina' 'múltiples perspectivas'.", D: "Es 'muy barata' (no gasta tiempo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (es lenta). (B) es falso. (D) es falso (gasta tiempo del equipo).",
        unidad: 3, orden: 257, subtema: "3.5.2 Técnicas basadas en consenso", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Método Delphi' (Delphi Technique)?",
        opciones: { A: "Es 'reunir' a los expertos 'cara a cara' (Planning Poker).", B: "Es un 'proceso anónimo' e 'iterativo' (con un 'facilitador') para 'evitar' el 'Groupthink'.", C: "Es 'usar' 'datos históricos' (Análoga).", D: "Es 'calcular' (Paramétrica)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Planning Poker' (cara a cara). (C) es 'Análoga'. (D) es 'Paramétrica'.",
        unidad: 3, orden: 258, subtema: "3.5.2 Técnicas basadas en consenso", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Planning Poker' (Póker de Planeación)?",
        opciones: { A: "Es una 'técnica Ágil' (Scrum) de 'consenso' para 'estimar' 'Story Points' (Esfuerzo).", B: "Es una 'técnica de Cascada' (Tradicional).", C: "Es un 'juego de azar' (apostar).", D: "Es una 'técnica' para 'calendarizar' (Tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 259, subtema: "3.5.2 Técnicas basadas en consenso", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "En 'Planning Poker', si dos estimaciones son 'muy diferentes' (ej. 3 y 20), ¿qué se hace?",
        opciones: { A: "Se 'promedian' (ej. (3+20)/2 = 11.5).", B: "Se 'ignora' la estimación 'alta' (20).", C: "Se 'ignora' la estimación 'baja' (3).", D: "Se 'discute' (el de 3 y el de 20 'explican' por qué) y se 'vuelve a votar'." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son malas prácticas.",
        unidad: 3, orden: 260, subtema: "3.5.2 Técnicas basadas en consenso", tituloUnidad: "La estimación de un proyecto de software"
    },

    // 3.5.1 Herramientas software para estimación (El duplicado del usuario)
    {
        pregunta: "¿Cuál es la 'herramienta de software' *más común* para 'planear' y 'estimar' proyectos 'Tradicionales' (Cascada)?",
        opciones: { A: "Microsoft Project (para Gantt, WBS, Costos).", B: "Jira (para Backlogs, Sprints).", C: "Excel (para Presupuestos).", D: "Figma (para Prototipos)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Ágil'. (C) es genérico. (D) es Diseño.",
        unidad: 3, orden: 261, subtema: "3.5.1 Herramientas software para estimación", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'herramienta de software' *más común* para 'planear' y 'estimar' proyectos 'Ágiles' (Scrum)?",
        opciones: { A: "Microsoft Project (Gantt).", B: "Jira (o Trello, Azure DevOps) (para Backlogs, Story Points).", C: "Microsoft Word (SRS).", D: "COCOMO." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tradicional'. (C) es documentación. (D) es un 'modelo' (no una 'herramienta' de gestión).",
        unidad: 3, orden: 262, subtema: "3.5.1 Herramientas software para estimación", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿'Microsoft Excel' (Hojas de Cálculo) es una 'herramienta' de estimación?",
        opciones: { A: "No, solo es para finanzas.", B: "Sí, es muy usada para 'listas de WBS', 'estimaciones Bottom-up' y 'presupuestos' (Costos).", C: "No, solo es para 'Gantt'.", D: "No, solo es para 'Riesgos'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 3, orden: 263, subtema: "3.5.1 Herramientas software para estimación", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué es una 'Herramienta de Simulación' (ej. Monte Carlo)?",
        opciones: { A: "Es una 'herramienta' que 'corre' el 'Plan' (ej. PERT) 'miles de veces' para 'predecir' 'probabilidades' (ej. '80% de probabilidad de terminar en 5 meses').", B: "Es 'MS Project'.", C: "Es 'Jira'.", D: "Es 'Excel'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son herramientas, pero (A) es la definición de 'Simulación'.",
        unidad: 3, orden: 264, subtema: "3.5.1 Herramientas software para estimación", tituloUnidad: "La estimación de un proyecto de software"
    },
    {
        pregunta: "¿Qué *ventaja* ofrecen las 'herramientas software' (Project, Jira) sobre 'hacerlo a mano'?",
        opciones: { A: "Son 'más baratas' (el software es gratis).", B: "'Automatizan' los 'cálculos' (ej. Ruta Crítica), 'facilitan' la 'visualización' (Gantt) y 'permiten' el 'seguimiento' (tracking).", C: "'Garantizan' (100%) que la estimación es 'correcta'.", D: "Son 'más lentas' que hacerlo a mano." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (son caras). (C) es falso (Basura entra -> Basura sale). (D) es falso.",
        unidad: 3, orden: 265, subtema: "3.5.1 Herramientas software para estimación", tituloUnidad: "La estimación de un proyecto de software"
    },
    // --- UNIDAD 4: Ejecución de un proyecto de software ---

    // 4.1 Gestión de requisitos
    {
        pregunta: "¿Qué es la 'Gestión de Requisitos' (Requirements Management)?",
        opciones: { A: "Es el 'proceso' de 'obtener' los requerimientos (Elicitación).", B: "Es el 'proceso' de 'documentar' los requerimientos (Especificación).", C: "Es el 'proceso' de 'gestionar los cambios' (volatilidad) y 'mantener la trazabilidad' de los requerimientos.", D: "Es el 'proceso' de 'probar' los requerimientos (Validación)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son 'fases' de la *Ingeniería* de Requerimientos; (C) es la *Administración* (gestión continua).",
        unidad: 4, orden: 266, subtema: "4.1 Gestión de requisitos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Gestión de Requisitos' se realiza *principalmente* durante la fase de...",
        opciones: { A: "Inicio.", B: "Planificación.", C: "Ejecución y Monitoreo/Control.", D: "Cierre." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Aunque la 'definición' es en Planificación (B), la 'gestión' (manejo de cambios) ocurre *durante* la Ejecución. (A) y (D) son incorrectos.",
        unidad: 4, orden: 267, subtema: "4.1 Gestión de requisitos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el 'artefacto' (documento) *clave* para la 'Gestión de Requisitos'?",
        opciones: { A: "La 'Línea Base del Alcance' (Scope Baseline) (ej. el SRS o Product Backlog).", B: "El 'Cronograma' (Gantt).", C: "El 'Presupuesto'.", D: "El 'Plan de Riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otras líneas base.",
        unidad: 4, orden: 268, subtema: "4.1 Gestión de requisitos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Gestión de Requisitos' se enfoca en manejar la 'Volatilidad' (cambios).",
        opciones: { A: "Verdadero.", B: "Falso, se enfoca en el 'Costo'.", C: "Falso, se enfoca en el 'Tiempo'.", D: "Falso, se enfoca en el 'Equipo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 269, subtema: "4.1 Gestión de requisitos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Trazabilidad de Requerimientos' (Traceability) es una *herramienta clave* de la 'Gestión de Requisitos'.",
        opciones: { A: "Verdadero.", B: "Falso, es una herramienta de 'Implementación'.", C: "Falso, es una herramienta de 'Pruebas'.", D: "Falso, es una herramienta de 'Costo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 270, subtema: "4.1 Gestión de requisitos", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.1.1 Administración del “producto backlog”
    {
        pregunta: "El 'Product Backlog' (Pila del Producto) es la 'herramienta' de 'Gestión de Requisitos' en...",
        opciones: { A: "'Scrum' (Ágil).", B: "'Cascada' (Tradicional).", C: "'Modelo en V'.", D: "Ningún modelo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) usan un 'SRS' (estático). (D) es falso.",
        unidad: 4, orden: 271, subtema: "4.1.1 Administración del producto backlog", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Quién 'administra' (posee y prioriza) el 'Product Backlog'?",
        opciones: { A: "El 'Scrum Master' (SM).", B: "El 'Equipo de Desarrollo' (Team).", C: "El 'Dueño del Producto' (Product Owner - PO).", D: "El 'Administrador de Proyecto' (PM)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) administra el 'proceso'. (B) administra el 'Sprint Backlog'. (D) es un rol tradicional.",
        unidad: 4, orden: 272, subtema: "4.1.1 Administración del producto backlog", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Product Backlog Grooming' (Refinamiento)?",
        opciones: { A: "Es 'eliminar' (borrar) el Backlog.", B: "Es 'añadir' *nuevos* items (sin analizarlos).", C: "Es la 'actividad' (reunión) de 'revisar', 'detallar' y 're-priorizar' los items.", D: "Es el 'Sprint Planning'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso. (B) es incompleto. (D) es *otra* reunión (que *usa* el Backlog refinado).",
        unidad: 4, orden: 273, subtema: "4.1.1 Administración del producto backlog", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'Product Backlog' es un 'artefacto vivo' (dinámico).",
        opciones: { A: "Verdadero, 'evoluciona' (cambia) constantemente.", B: "Falso, es 'estático' (fijo) como un 'SRS'.", C: "Falso, solo se define *una vez* (al inicio).", D: "Verdadero, pero solo lo cambia el 'Scrum Master'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) es 'Cascada'. (D) es falso (lo cambia el 'PO').",
        unidad: 4, orden: 274, subtema: "4.1.1 Administración del producto backlog", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Los items en el 'Product Backlog' están 'ordenados' por:",
        opciones: { A: "Prioridad (Valor de Negocio).", B: "Dificultad (Esfuerzo).", C: "Fecha (Antigüedad).", D: "Alfabeto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es un 'factor' para (A), pero no el 'orden'. (C) y (D) son falsos.",
        unidad: 4, orden: 275, subtema: "4.1.1 Administración del producto backlog", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.1.2 Manejo de prioridades, dependencias
    {
        pregunta: "¿Qué es la 'Priorización' de requerimientos (ej. en el Backlog)?",
        opciones: { A: "Es 'decidir' el 'orden' (secuencia) en que se 'implementarán' los 'requerimientos'.", B: "Es 'eliminar' los requerimientos.", C: "Es 'aprobar' el presupuesto.", D: "Es 'asignar' tareas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 276, subtema: "4.1.2 Manejo de prioridades, dependencias", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el 'criterio' *principal* para 'priorizar' en Ágil (Scrum)?",
        opciones: { A: "El 'Costo' (lo más barato primero).", B: "El 'Esfuerzo' (lo más fácil primero).", C: "El 'Valor de Negocio' (Business Value) (lo que da 'más valor' al cliente primero).", D: "El 'Riesgo' (lo más riesgoso primero)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son falsos. (D) es un *factor* (a veces se prioriza el riesgo), pero (C) es el *principal*.",
        unidad: 4, orden: 277, subtema: "4.1.2 Manejo de prioridades, dependencias", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La técnica 'MoSCoW' (Must, Should, Could, Won't) es una técnica de:",
        opciones: { A: "Priorización.", B: "Estimación.", C: "Calendarización.", D: "Riesgos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 278, subtema: "4.1.2 Manejo de prioridades, dependencias", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es una 'Dependencia' (Dependency) entre requerimientos (o tareas)?",
        opciones: { A: "Es cuando un requerimiento (A) *no puede* 'iniciarse' (o 'terminarse') hasta que otro (B) 'termine'.", B: "Es cuando dos requerimientos son 'iguales'.", C: "Es cuando dos requerimientos son 'opuestos' (Conflicto).", D: "Es cuando un requerimiento es 'opcional'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Ej. A ('Enviar Email') depende de B ('Crear Cuenta')). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 279, subtema: "4.1.2 Manejo de prioridades, dependencias", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cómo afectan las 'Dependencias' a las 'Prioridades'?",
        opciones: { A: "No afectan.", B: "Las 'dependencias técnicas' (ej. A depende de B) *fuerzan* la 'prioridad' (B *debe* ir antes que A).", C: "Las 'prioridades' (valor) *fuerzan* las 'dependencias'.", D: "Hacen el proyecto más 'barato'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso.",
        unidad: 4, orden: 280, subtema: "4.1.2 Manejo de prioridades, dependencias", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.1.3 Control de cambios
    {
        pregunta: "¿Qué es el 'Control de Cambios' (Change Control)?",
        opciones: { A: "Es el 'proceso formal' para 'gestionar' (analizar, aprobar, rechazar) las 'solicitudes de cambio' (CRs) a la 'Línea Base'.", B: "Es 'aceptar' *todos* los cambios (Scope Creep).", C: "Es 'rechazar' *todos* los cambios (Rígido).", D: "Es 'programar' los cambios." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Scope Creep'. (C) es 'Cascada' (rígido). (D) es 'Implementación'.",
        unidad: 4, orden: 281, subtema: "4.1.3 Control de cambios", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es una 'Línea Base' (Baseline)?",
        opciones: { A: "Es el 'borrador' inicial.", B: "Es la 'versión aprobada' (firmada) del 'Alcance', 'Tiempo' y 'Costo', contra la cual se 'mide' el 'progreso'.", C: "Es el 'equipo' de trabajo.", D: "Es el 'riesgo'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son incorrectos.",
        unidad: 4, orden: 282, subtema: "4.1.3 Control de cambios", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es una 'Solicitud de Cambio' (Change Request - CR)?",
        opciones: { A: "Es el 'documento formal' para 'proponer' un cambio a la 'Línea Base'.", B: "Es el 'cambio' ya 'implementado' (código).", C: "Es el 'bug' (defecto).", D: "Es el 'costo' del cambio." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Implementación. (C) es un 'defecto'. (D) es parte del 'análisis' del CR.",
        unidad: 4, orden: 283, subtema: "4.1.3 Control de cambios", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Comité de Control de Cambios' (Change Control Board - CCB)?",
        opciones: { A: "Es el 'equipo' que 'programa' los cambios.", B: "Es el 'grupo' (stakeholders) que 'revisa' y 'aprueba/rechaza' los 'CRs'.", C: "Es el 'cliente' (solamente).", D: "Es el 'PM' (solamente)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es el 'Equipo'. (C) es *parte* del CCB. (D) es *parte* del CCB.",
        unidad: 4, orden: 284, subtema: "4.1.3 Control de cambios", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'Control de Cambios' *NO* busca 'prevenir' los cambios, sino...",
        opciones: { A: "'Gestionarlos' (asegurar que sean 'documentados', 'evaluados' y 'aprobados').", B: "'Prevenirlos' (evitarlos a toda costa).", C: "'Ignorarlos'.", D: "'Aceptarlos' todos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Cascada' (rígido). (C) es mala gestión. (D) es 'Scope Creep'.",
        unidad: 4, orden: 285, subtema: "4.1.3 Control de cambios", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.2. Supervisión de los equipos de trabajo
    {
        pregunta: "¿Qué es la 'Supervisión' (Monitoring) de equipos de trabajo?",
        opciones: { A: "Es 'vigilar' (micromanage) cada 'minuto' del trabajo del programador.", B: "Es 'medir' el 'progreso' (vs. el plan), 'facilitar' el trabajo y 'remover impedimentos'.", C: "Es 'programar' (rol técnico).", D: "Es 'aprobar' el presupuesto (rol sponsor)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Micromanagement' (mala práctica). (C) es 'Técnico'. (D) es 'Sponsor'.",
        unidad: 4, orden: 286, subtema: "4.2. Supervisión de equipos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En 'Scrum', ¿cuál es la 'ceremonia' (reunión) *diaria* para la 'supervisión' (auto-gestión)?",
        opciones: { A: "El 'Sprint Planning' (Planificación).", B: "El 'Sprint Review' (Revisión).", C: "La 'Retrospectiva' (Retrospective).", D: "El 'Daily Scrum' (Scrum Diario)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es al 'inicio' del Sprint. (B) y (C) son al 'final' del Sprint.",
        unidad: 4, orden: 287, subtema: "4.2. Supervisión de equipos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'Scrum Master' (SM) 'supervisa' al equipo...",
        opciones: { A: "'Asignando' tareas (como un PM tradicional).", B: "'Facilitando' (Líder Servicial) y 'asegurando' que el equipo *se supervise a sí mismo* (Autogestión).", C: "'Midiendo' el 'costo'.", D: "'Midiendo' el 'alcance'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'PM Tradicional'. (C) y (D) son tareas del 'Product Owner' (PO).",
        unidad: 4, orden: 288, subtema: "4.2. Supervisión de equipos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'PM Tradicional' (Cascada) 'supervisa' al equipo...",
        opciones: { A: "'Midiendo' el 'progreso' (Gantt) y 'asignando' tareas (Comando y Control).", B: "'Facilitando' (Líder Servicial).", C: "No lo supervisa, el equipo es 'autogestionado'.", D: "Solo 'gestionando' el Backlog." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'Ágil'. (D) es 'Product Owner'.",
        unidad: 4, orden: 289, subtema: "4.2. Supervisión de equipos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'supervisión' moderna (Ágil) se enfoca en 'Empoderar' (Empowerment) al equipo.",
        opciones: { A: "Verdadero.", B: "Falso, se enfoca en 'Controlar' (Micromanage).", C: "Falso, se enfoca en 'Culpar' (Blaming).", D: "Falso, se enfoca en 'Ignorar'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son malas prácticas.",
        unidad: 4, orden: 290, subtema: "4.2. Supervisión de equipos", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.2.1 Autogestión del equipo
    {
        pregunta: "¿Qué es un 'Equipo Autogestionado' (Self-Managed Team)?",
        opciones: { A: "Un equipo al que el 'PM' (Jefe) le 'asigna' *cada* tarea.", B: "Un equipo que 'decide' *internamente* 'quién' hace 'qué' y 'cómo' hacerlo.", C: "Un equipo que 'no tiene' líder (Caos).", D: "Un equipo que 'no trabaja'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tradicional' (Comando y Control). (C) es falso (tienen un SM/Líder). (D) es falso.",
        unidad: 4, orden: 291, subtema: "4.2.1 Autogestión del equipo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En 'Scrum', ¿quién 'asigna la carga de trabajo' (tareas) dentro de un 'Sprint'?",
        opciones: { A: "El 'Scrum Master' (SM).", B: "El 'Product Owner' (PO).", C: "El 'PM' (Project Manager).", D: "El 'Equipo de Desarrollo' (Team) (se 'auto-asignan' o 'jalan' tareas)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) gestiona el proceso. (B) gestiona el Backlog. (C) es rol tradicional.",
        unidad: 4, orden: 292, subtema: "4.2.1 Autogestión del equipo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cómo 'sigue el progreso' un equipo autogestionado?",
        opciones: { A: "Con un 'Reporte de Estatus' (Status Report) 'semanal' para el 'PM'.", B: "Con un 'Tablero' (Kanban/Scrum Board) 'visual' y 'público', y 'reuniones diarias' (Daily Scrum).", C: "El 'PM' sigue el 'Gantt'.", D: "No sigue el progreso." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (C) son 'Tradicionales'. (D) es falso.",
        unidad: 4, orden: 293, subtema: "4.2.1 Autogestión del equipo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Autogestión' (Self-Management) es un 'principio' clave de:",
        opciones: { A: "Las metodologías 'Ágiles' (Agile).", B: "Las metodologías 'Tradicionales' (Cascada).", C: "El 'Modelo en V'.", D: "El 'PMBOK'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'Top-Down' (Comando y Control).",
        unidad: 4, orden: 294, subtema: "4.2.1 Autogestión del equipo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Autogestión' *no* significa 'sin responsabilidad', significa 'responsabilidad ...'",
        opciones: { A: "Individual'.", B: "Compartida' (Colectiva) (el 'Equipo' es responsable del éxito/fracaso).", C: "Nula' (Sin responsabilidad).", D: "Del PM'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es tradicional. (C) es caos. (D) es tradicional.",
        unidad: 4, orden: 295, subtema: "4.2.1 Autogestión del equipo", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.2.2 Respuesta a problemas emergentes
    {
        pregunta: "¿Qué es un 'Problema Emergente' (Issue)?",
        opciones: { A: "Es un 'Riesgo' (algo 'potencial' que *podría* pasar).", B: "Es un 'Riesgo' que *ya ocurrió* (un 'problema' real que *está* pasando 'ahora').", C: "Es un 'Requerimiento'.", D: "Es una 'Tarea'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Riesgo'. (C) es 'Alcance'. (D) es 'Trabajo'.",
        unidad: 4, orden: 296, subtema: "4.2.2 Respuesta a problemas emergentes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'respuesta' (gestión) a un 'Problema Emergente' (Issue)?",
        opciones: { A: "Es 'Planificación de Contingencia' (para un Riesgo).", B: "Es 'Gestión de Crisis' o 'Resolución de Problemas' (Issue Management).", C: "Es 'Control de Cambios' (para un Requerimiento).", D: "Es 'Ejecución' (para una Tarea)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es para 'Riesgos'. (C) es para 'Cambios'. (D) es 'Ejecución'.",
        unidad: 4, orden: 297, subtema: "4.2.2 Respuesta a problemas emergentes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un 'Impedimento' (Impediment) en Scrum es:",
        opciones: { A: "Un 'Problema Emergente' (un 'bloqueador') que 'impide' al equipo 'avanzar'.", B: "Un 'Requerimiento'.", C: "Una 'Tarea'.", D: "Un 'Riesgo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Backlog'. (C) es 'Sprint Backlog'. (D) es 'potencial'.",
        unidad: 4, orden: 298, subtema: "4.2.2 Respuesta a problemas emergentes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En Scrum, ¿quién es el 'responsable' de 'remover' (responder) los 'Impedimentos'?",
        opciones: { A: "El 'Scrum Master' (SM).", B: "El 'Product Owner' (PO).", C: "El 'Equipo' (Team).", D: "El 'Cliente'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es la *principal* tarea del SM. (B) gestiona el 'qué'. (C) gestiona el 'cómo'. (D) es un stakeholder.",
        unidad: 4, orden: 299, subtema: "4.2.2 Respuesta a problemas emergentes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un 'Bug Crítico' (defecto) encontrado en 'Producción' es un...",
        opciones: { A: "Problema Emergente (Issue) de alta prioridad.", B: "Riesgo (Risk).", C: "Requerimiento (Feature).", D: "Plan de Contingencia." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (el riesgo *ya* ocurrió). (C) es falso. (D) es la 'respuesta' (fallida) al riesgo.",
        unidad: 4, orden: 300, subtema: "4.2.2 Respuesta a problemas emergentes", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.2.3 Dinámica y psicología de grupos
    {
        pregunta: "¿Qué es la 'Dinámica de Grupos' (Group Dynamics)?",
        opciones: { A: "Es el 'estudio' de 'cómo' las 'personas' 'interactúan' y 'se comportan' dentro de un 'grupo' (equipo).", B: "Es el 'estudio' del 'código' (Técnico).", C: "Es el 'estudio' del 'presupuesto' (Financiero).", D: "Es el 'estudio' del 'cronograma' (Tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'habilidades duras'.",
        unidad: 4, orden: 301, subtema: "4.2.3 Dinámica y psicología de grupos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuáles son las '5 etapas' (clásicas) de 'desarrollo de grupos' de 'Tuckman'?",
        opciones: { A: "Forming (Formación), Storming (Conflicto), Norming (Normalización), Performing (Desempeño), Adjourning (Disolución).", B: "Inicio, Planificación, Ejecución, Control, Cierre.", C: "Análisis, Diseño, Código, Pruebas, Mantenimiento.", D: "Alta, Media, Baja, Nula, Negativa." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) son 'Fases de PMBOK'. (C) son 'Fases de SDLC'. (D) es incorrecto.",
        unidad: 4, orden: 302, subtema: "4.2.3 Dinámica y psicología de grupos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La etapa de 'Storming' (Conflicto) en un equipo es:",
        opciones: { A: "Una 'señal' de que el equipo 'ha fallado'.", B: "Una 'etapa normal' (y necesaria) donde 'surgen' 'conflictos' y 'diferencias' de opinión.", C: "La 'etapa final' (Disolución).", D: "La 'etapa inicial' (Formación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'Adjourning'. (D) es 'Forming'.",
        unidad: 4, orden: 303, subtema: "4.2.3 Dinámica y psicología de grupos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Groupthink' (Pensamiento Grupal)?",
        opciones: { A: "Es un 'fenómeno psicológico' (negativo) donde el 'deseo de armonía' (consenso) en el grupo 'supera' al 'análisis realista' (crítica).", B: "Es una 'sesión' de 'Lluvia de Ideas' (Brainstorming) (positivo).", C: "Es la 'meta' de un equipo (Alta Cohesión).", D: "Es 'tener' un 'líder' (Liderazgo)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es lo opuesto (Brainstorming *busca* ideas). (C) es falso (es 'Baja Cohesión' *de pensamiento*). (D) es falso.",
        unidad: 4, orden: 304, subtema: "4.2.3 Dinámica y psicología de grupos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Inteligencia Emocional' (Emotional Intelligence) del PM es 'clave' para manejar la 'Dinámica de Grupos'.",
        opciones: { A: "Verdadero.", B: "Falso, solo se necesita 'habilidad técnica'.", C: "Falso, solo se necesita 'planificación'.", D: "Falso, solo se necesita 'dinero'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'habilidades duras', insuficientes para (A).",
        unidad: 4, orden: 305, subtema: "4.2.3 Dinámica y psicología de grupos", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.2.4 Métricas de desempeño del equipo de trabajo
    {
        pregunta: "¿Qué es una 'Métrica de Desempeño' (Performance Metric) del equipo?",
        opciones: { A: "Es una 'medida' (KPI) para 'evaluar' la 'efectividad' y 'eficiencia' del equipo.", B: "Es una 'opinión' (subjetiva) del PM.", C: "Es el 'salario' del equipo.", D: "Es el 'tamaño' (número de personas) del equipo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'subjetivo'. (C) es 'costo'. (D) es 'recurso'.",
        unidad: 4, orden: 306, subtema: "4.2.4 Métricas de desempeño (Equipo)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué métrica mide el 'promedio' de 'Story Points' (esfuerzo) que un equipo Ágil 'completa' por 'Sprint'?",
        opciones: { A: "Velocidad (Velocity).", B: "Gráfico de Quemado (Burndown Chart).", C: "Valor Ganado (Earned Value).", D: "Satisfacción del Cliente (CSAT)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es un 'gráfico' (no una métrica). (C) es 'Tradicional' (Costo/Tiempo). (D) es de 'producto', no de 'equipo'.",
        unidad: 4, orden: 307, subtema: "4.2.4 Métricas de desempeño (Equipo)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Tiempo de Ciclo' (Cycle Time)?",
        opciones: { A: "Es el 'tiempo total' del 'proyecto'.", B: "Es el 'tiempo' que tarda una 'tarea' desde que 'empieza' (In Progress) hasta que 'termina' (Done).", C: "Es el 'tiempo' que tarda una 'tarea' desde que se 'crea' (Backlog) hasta que 'termina' (Done).", D: "Es la 'velocidad' (Velocity)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Duración'. (C) es 'Tiempo de Entrega' (Lead Time). (D) es 'Velocity'.",
        unidad: 4, orden: 308, subtema: "4.2.4 Métricas de desempeño (Equipo)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Tiempo de Entrega' (Lead Time)?",
        opciones: { A: "Es el 'tiempo total' del 'proyecto'.", B: "Es el 'tiempo' que tarda una 'tarea' desde que 'empieza' (In Progress) hasta que 'termina' (Done).", C: "Es el 'tiempo' que tarda una 'tarea' desde que se 'pide' (Backlog) hasta que se 'entrega' (Done).", D: "Es la 'velocidad' (Velocity)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Duración'. (B) es 'Tiempo de Ciclo' (Cycle Time). (D) es 'Velocity'.",
        unidad: 4, orden: 309, subtema: "4.2.4 Métricas de desempeño (Equipo)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Es la 'Velocidad' (Velocity) una 'métrica' para 'comparar' equipos?",
        opciones: { A: "Sí, el equipo A (50 puntos) es 'mejor' que el equipo B (30 puntos).", B: "No, la Velocidad es 'relativa' (los puntos son 'subjetivos') y solo sirve para la 'planificación interna' de *ese* equipo.", C: "Sí, es para medir 'bonos'.", D: "No, es para medir 'costos'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es un 'anti-patrón' (mala práctica). (C) y (D) son falsos.",
        unidad: 4, orden: 310, subtema: "4.2.4 Métricas de desempeño (Equipo)", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.3. Monitoreo de progreso del proyecto
    {
        pregunta: "¿Qué es el 'Monitoreo de Progreso' del proyecto?",
        opciones: { A: "Es 'ignorar' el plan.", B: "Es 'medir' (monitorear) el 'progreso real' y 'compararlo' contra la 'Línea Base' (el plan).", C: "Es 'crear' el plan.", D: "Es 'cerrar' el proyecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es mala gestión. (C) es 'Planificación'. (D) es 'Cierre'.",
        unidad: 4, orden: 311, subtema: "4.3. Monitoreo de progreso", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'Monitoreo de Progreso' es la fase de '...' del PMBOK.",
        opciones: { A: "Inicio.", B: "Planificación.", C: "Ejecución.", D: "Monitoreo y Control." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son otras fases.",
        unidad: 4, orden: 312, subtema: "4.3. Monitoreo de progreso", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En 'Cascada', ¿qué se 'monitorea'?",
        opciones: { A: "El 'avance' (porcentaje) del 'Gantt' (Tiempo) y el 'gasto' (Costo) vs. la 'Línea Base'.", B: "El 'Product Backlog'.", C: "El 'Sprint Backlog'.", D: "La 'Velocidad' (Velocity)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'Ágiles'.",
        unidad: 4, orden: 313, subtema: "4.3. Monitoreo de progreso", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En 'Ágil' (Scrum), ¿qué se 'monitorea'?",
        opciones: { A: "El 'Diagrama de Gantt'.", B: "El 'progreso' del 'Sprint' (ej. 'Burndown Chart') y la 'entrega' de 'features'.", C: "El 'WBS'.", D: "El 'Plan de Riesgos' (detallado)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son 'Cascada'.",
        unidad: 4, orden: 314, subtema: "4.3. Monitoreo de progreso", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Si el 'Monitoreo' detecta una 'desviación' (ej. vamos 'atrasados'), ¿qué debe hacer el PM?",
        opciones: { A: "Ignorarla (esperar que se arregle sola).", B: "Ocultarla (mentir en el reporte).", C: "Aplicar 'acciones correctivas' (Control).", D: "Cancelar el proyecto." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son malas prácticas. (D) es el último recurso.",
        unidad: 4, orden: 315, subtema: "4.3. Monitoreo de progreso", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.3.1 Valor ganado, velocidad, gráficos de quemado
    {
        pregunta: "¿Qué es la 'Gestión del Valor Ganado' (Earned Value Management - EVM)?",
        opciones: { A: "Es una 'métrica' Ágil (Velocidad).", B: "Es una 'técnica' (Tradicional) que 'integra' 'Alcance', 'Tiempo' y 'Costo' para 'medir el desempeño'.", C: "Es un 'gráfico' Ágil (Burndown).", D: "Es un 'tipo' de 'deuda técnica'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Velocity. (C) es Burndown. (D) es Deuda Técnica.",
        unidad: 4, orden: 316, subtema: "4.3.1 EVM, Velocidad, Burndown", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Velocidad' (Velocity)?",
        opciones: { A: "Es una 'métrica' (Tradicional) (EVM).", B: "Es una 'métrica' (Ágil) que 'mide' el 'esfuerzo' (Story Points) 'completado' por 'Sprint'.", C: "Es un 'gráfico' (Burndown).", D: "Es 'cuánto' 'costó' el Sprint." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es EVM. (C) es Burndown. (D) es Costo.",
        unidad: 4, orden: 317, subtema: "4.3.1 EVM, Velocidad, Burndown", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Gráfico de Quemado' (Burndown Chart)?",
        opciones: { A: "Es una 'métrica' (Tradicional) (EVM).", B: "Es una 'métrica' (Ágil) (Velocity).", C: "Es un 'gráfico' (Ágil) que 'muestra' el 'trabajo restante' (eje Y) contra el 'tiempo' (eje X).", D: "Es un 'gráfico' (Ágil) que 'muestra' el 'trabajo completado' (eje Y) contra el 'tiempo' (eje X)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es EVM. (B) es Velocity. (D) es un 'Burn-up Chart'.",
        unidad: 4, orden: 318, subtema: "4.3.1 EVM, Velocidad, Burndown", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'Valor Ganado' (EVM) es para 'Cascada'; la 'Velocidad' (Velocity) es para 'Scrum'.",
        opciones: { A: "Verdadero.", B: "Falso, EVM es Ágil.", C: "Falso, Velocity es Cascada.", D: "Falso, ambos son Cascada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 319, subtema: "4.3.1 EVM, Velocidad, Burndown", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'Sprint Burndown Chart' (Gráfico de Quemado del Sprint) es 'monitoreado' por:",
        opciones: { A: "El 'Equipo' (Team).", B: "El 'Product Owner' (PO).", C: "El 'Cliente'.", D: "El 'Gerente' (PM)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) monitorea el 'Release Burndown'. (C) y (D) son externos.",
        unidad: 4, orden: 320, subtema: "4.3.1 EVM, Velocidad, Burndown", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.3.2 Seguimiento de defectos
    {
        pregunta: "¿Qué es un 'Defecto' (Defect) o 'Bug'?",
        opciones: { A: "Un 'requerimiento' (feature).", B: "Un 'riesgo' (risk).", C: "Un 'problema' (issue).", D: "Una 'falla' (el software no hace lo que dice el 'requerimiento')." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es alcance. (B) es 'potencial'. (C) es un 'impedimento'.",
        unidad: 4, orden: 321, subtema: "4.3.2 Seguimiento de defectos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Seguimiento de Defectos' (Defect Tracking)?",
        opciones: { A: "Es 'ignorar' los defectos.", B: "Es 'documentar' (registrar), 'priorizar' y 'gestionar' el 'ciclo de vida' (life cycle) de los defectos.", C: "Es 'prevenir' los defectos.", D: "Es 'escribir' los defectos (código)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es mala práctica. (C) es 'Calidad'. (D) es 'programar'.",
        unidad: 4, orden: 322, subtema: "4.3.2 Seguimiento de defectos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'prioridad' (priority) de un defecto?",
        opciones: { A: "Es el 'impacto' (daño) 'técnico' del bug (Severidad).", B: "Es la 'importancia' (urgencia) para el 'negocio' (Prioridad).", C: "Es 'quién' lo encontró.", D: "Es 'cuándo' se encontró." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Severidad'. (C) y (D) son irrelevantes.",
        unidad: 4, orden: 323, subtema: "4.3.2 Seguimiento de defectos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'severidad' (severity) de un defecto?",
        opciones: { A: "Es el 'impacto' (daño) 'técnico' del bug.", B: "Es la 'importancia' (urgencia) para el 'negocio' (Prioridad).", C: "Es 'quién' lo encontró.", D: "Es 'cuándo' se encontró." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Prioridad'. (C) y (D) son irrelevantes.",
        unidad: 4, orden: 324, subtema: "4.3.2 Seguimiento de defectos", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un bug 'Severo' (ej. 'la BBDD se borra') puede tener 'Baja Prioridad' (ej. 'si ocurre 1 vez al año').",
        opciones: { A: "Verdadero.", B: "Falso, Severidad y Prioridad son lo mismo.", C: "Falso, si es Severo, es Prioritario.", D: "Falso, si es Prioritario, es Severo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso. (C) es falso (generalmente, pero no siempre). (D) es falso (un 'error ortográfico' (Baja Severidad) en el 'Logo' (Alta Prioridad)).",
        unidad: 4, orden: 325, subtema: "4.3.2 Seguimiento de defectos", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.3.3 Gestión de la deuda técnica
    {
        pregunta: "¿Qué es la 'Deuda Técnica' (Technical Debt)?",
        opciones: { A: "Es el 'costo' (dinero) del proyecto.", B: "Es el 'costo' (re-trabajo) 'implícito' de 'tomar atajos' (código 'sucio') ahora, que 'deberá pagarse' (con 'intereses') en el futuro.", C: "Es un 'bug' (defecto).", D: "Es un 'riesgo' (risk)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Costo'. (C) es un 'bug' (que puede ser *causado* por (B)). (D) es un 'riesgo'.",
        unidad: 4, orden: 326, subtema: "4.3.3 Gestión de la deuda técnica", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Tomar 'Deuda Técnica' es *siempre* 'malo'?",
        opciones: { A: "Sí, siempre se debe hacer código 'perfecto'.", B: "No, a veces es una 'decisión de negocio' (trade-off) 'deliberada' (ej. 'lanzar rápido' (MVP) y 'refactorizar después').", C: "Sí, porque es 'ilegal'.", D: "No, porque es 'más rápido' a largo plazo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Perfeccionismo'. (C) es falso. (D) es falso (es *más lento* a largo plazo).",
        unidad: 4, orden: 327, subtema: "4.3.3 Gestión de la deuda técnica", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Deuda Técnica No Intencional' (Inadvertent)?",
        opciones: { A: "Es 'tomar un atajo' a 'propósito' (Intencional).", B: "Es 'crear deuda' (código malo) 'sin saberlo' (ej. por 'incompetencia' o 'mal diseño').", C: "Es 'pagar' la deuda (Refactorización).", D: "Es 'ignorar' la deuda." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Intencional'. (C) es 'Refactorización'. (D) es 'mala gestión'.",
        unidad: 4, orden: 328, subtema: "4.3.3 Gestión de la deuda técnica", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Refactorización' (Refactoring)?",
        opciones: { A: "Es 'añadir' *nuevas* 'features' (funcionalidad).", B: "Es 'corregir' *bugs* (Defect Tracking).", C: "Es 'mejorar' la 'estructura interna' (calidad) del código *sin* cambiar su 'comportamiento externo'.", D: "Es 'ignorar' la Deuda Técnica." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Es la forma de 'pagar' la Deuda Técnica). (A) es 'Añadir'. (B) es 'Corregir'. (D) es lo opuesto.",
        unidad: 4, orden: 329, subtema: "4.3.3 Gestión de la deuda técnica", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Gestión de la Deuda Técnica' (en Ágil) implica:",
        opciones: { A: "Nunca 'refactorizar' (solo añadir features).", B: "'Incluir' 'tareas de refactorización' (pagar la deuda) en el 'Product Backlog' (como si fueran 'features').", C: "'Ocultar' la deuda al Product Owner.", D: "'Culpar' al equipo anterior." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es una mala práctica. (C) es mala práctica. (D) es mal liderazgo.",
        unidad: 4, orden: 330, subtema: "4.3.3 Gestión de la deuda técnica", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.3.4 Métricas de rendimiento del proyecto
    {
        pregunta: "¿Qué es una 'Métrica de Rendimiento' (Performance Metric) del 'Proyecto'?",
        opciones: { A: "Es una 'medida' (KPI) para 'evaluar' el 'desempeño' del 'equipo' (ej. Velocity).", B: "Es una 'medida' (KPI) para 'evaluar' el 'desempeño' (salud) del 'proyecto' (ej. vs. la 'Línea Base').", C: "Es una 'medida' (KPI) para 'evaluar' el 'rendimiento' del 'software' (ej. 'segundos' de carga).", D: "Es una 'medida' del 'defecto'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Métrica de Equipo'. (C) es 'Métrica de Producto' (RNF). (D) es 'Métrica de Calidad'.",
        unidad: 4, orden: 331, subtema: "4.3.4 Métricas de rendimiento (Proyecto)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'CPI' (Cost Performance Index) en 'Valor Ganado' (EVM)?",
        opciones: { A: "Es 'EV / PV' (Índice de Cronograma).", B: "Es 'EV / AC' (Índice de Costo).", C: "Es 'AC - EV' (Variación de Costo).", D: "Es 'EV - PV' (Variación de Cronograma)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'SPI'. (C) es 'CV'. (D) es 'SV'.",
        unidad: 4, orden: 332, subtema: "4.3.4 Métricas de rendimiento (Proyecto)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En EVM, un 'CPI' (Índice de Costo) *menor* que 1 (ej. 0.8) significa...",
        opciones: { A: "Que el proyecto está 'por debajo' del presupuesto (ahorrando).", B: "Que el proyecto está 'por encima' del presupuesto (gastando de más).", C: "Que el proyecto va 'adelantado' (tiempo).", D: "Que el proyecto va 'atrasado' (tiempo)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'CPI > 1'. (C) es 'SPI > 1'. (D) es 'SPI < 1'.",
        unidad: 4, orden: 333, subtema: "4.3.4 Métricas de rendimiento (Proyecto)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'SPI' (Schedule Performance Index) en 'Valor Ganado' (EVM)?",
        opciones: { A: "Es 'EV / PV' (Índice de Cronograma).", B: "Es 'EV / AC' (Índice de Costo).", C: "Es 'AC - EV' (Variación de Costo).", D: "Es 'EV - PV' (Variación de Cronograma)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'CPI'. (C) es 'CV'. (D) es 'SV'.",
        unidad: 4, orden: 334, subtema: "4.3.4 Métricas de rendimiento (Proyecto)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En EVM, un 'SPI' (Índice de Cronograma) *menor* que 1 (ej. 0.8) significa...",
        opciones: { A: "Que el proyecto está 'por debajo' del presupuesto (ahorrando).", B: "Que el proyecto está 'por encima' del presupuesto (gastando de más).", C: "Que el proyecto va 'adelantado' (tiempo).", D: "Que el proyecto va 'atrasado' (tiempo)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). (A) es 'CPI > 1'. (B) es 'CPI < 1'. (C) es 'SPI > 1'.",
        unidad: 4, orden: 335, subtema: "4.3.4 Métricas de rendimiento (Proyecto)", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.4 Administración del tiempo
    {
        pregunta: "¿Qué es la 'Administración del Tiempo' (Time Management) del proyecto?",
        opciones: { A: "Es 'definir' el 'alcance'.", B: "Es 'definir' el 'costo'.", C: "Es 'definir' las 'actividades', 'secuenciarlas', 'estimar' la 'duración' y 'controlar' el 'cronograma'.", D: "Es 'definir' la 'calidad'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Alcance'. (B) es 'Costo'. (D) es 'Calidad'.",
        unidad: 4, orden: 336, subtema: "4.4 Administración del tiempo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Ruta Crítica' (Critical Path) es la 'herramienta' *clave* de la 'Administración del Tiempo'.",
        opciones: { A: "Verdadero.", B: "Falso, es la 'WBS'.", C: "Falso, es el 'Presupuesto'.", D: "Falso, es la 'Matriz RACI'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Alcance'. (C) es 'Costo'. (D) es 'Recursos'.",
        unidad: 4, orden: 337, subtema: "4.4 Administración del tiempo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Crashing' (Intensificación) en la administración del tiempo?",
        opciones: { A: "Es 'reducir' el 'alcance' (Descoping).", B: "Es 'añadir más recursos' (ej. más gente) a la 'ruta crítica' (aumenta el 'costo').", C: "Es 'reordenar' las tareas (Fast Tracking).", D: "Es 'aceptar' el retraso." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Descoping'. (C) es 'Fast Tracking'. (D) es 'Aceptar'.",
        unidad: 4, orden: 338, subtema: "4.4 Administración del tiempo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Fast Tracking' (Ejecución Rápida) en la administración del tiempo?",
        opciones: { A: "Es 'reducir' el 'alcance' (Descoping).", B: "Es 'añadir más recursos' (Crashing).", C: "Es 'cambiar' tareas (que eran 'secuenciales') para hacerlas 'en paralelo' (aumenta el 'riesgo').", D: "Es 'aceptar' el retraso." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Descoping'. (B) es 'Crashing'. (D) es 'Aceptar'.",
        unidad: 4, orden: 339, subtema: "4.4 Administración del tiempo", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "La 'Administración del Tiempo' en 'Ágil' (Scrum) se gestiona con...",
        opciones: { A: "Diagramas de Gantt (Tradicional).", B: "'Timeboxing' (Sprints) y 'Velocidad' (Velocity).", C: "COCOMO.", D: "WBS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (D) son 'Tradicional'. (C) es 'Estimación'.",
        unidad: 4, orden: 340, subtema: "4.4 Administración del tiempo", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.4.1 índice de cumplimiento del cronograma
    {
        pregunta: "¿Qué es el 'Índice de Cumplimiento del Cronograma' (Schedule Performance Index - SPI)?",
        opciones: { A: "Es una 'métrica' de 'Valor Ganado' (EVM) que 'mide' la 'eficiencia' del 'tiempo'.", B: "Es una 'métrica' de 'Costo' (CPI).", C: "Es una 'métrica' de 'Calidad' (Bugs).", D: "Es una 'métrica' de 'Equipo' (Velocity)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es CPI. (C) es Defectos. (D) es Velocity.",
        unidad: 4, orden: 341, subtema: "4.4.1 Índice de cumplimiento (SPI)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'fórmula' del 'SPI' (Índice de Cumplimiento del Cronograma)?",
        opciones: { A: "EV / AC (CPI).", B: "EV / PV (Earned Value / Planned Value).", C: "AC / EV.", D: "PV / EV." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es CPI. (C) y (D) son incorrectos.",
        unidad: 4, orden: 342, subtema: "4.4.1 Índice de cumplimiento (SPI)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un 'SPI' = 1.0 significa:",
        opciones: { A: "Que el proyecto va 'atrasado'.", B: "Que el proyecto va 'adelantado'.", C: "Que el proyecto va 'exactamente a tiempo' (On Schedule).", D: "Que el proyecto está 'por debajo' del costo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'SPI < 1.0'. (B) es 'SPI > 1.0'. (D) es 'CPI'.",
        unidad: 4, orden: 343, subtema: "4.4.1 Índice de cumplimiento (SPI)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un 'SPI' = 0.8 significa:",
        opciones: { A: "Que el proyecto va 'atrasado' (solo se ha 'ganado' el 80% del valor 'planeado').", B: "Que el proyecto va 'adelantado' (20%).", C: "Que el proyecto está 'ahorrando' (20%).", D: "Que el proyecto está 'gastando de más' (20%)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'SPI = 1.2'. (C) es 'CPI = 1.2'. (D) es 'CPI = 0.8'.",
        unidad: 4, orden: 344, subtema: "4.4.1 Índice de cumplimiento (SPI)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "El 'SPI' (Índice de Cumplimiento del Cronograma) es una métrica *clave* en:",
        opciones: { A: "La 'Gestión del Valor Ganado' (EVM) (Tradicional).", B: "La 'Gestión Ágil' (Scrum).", C: "La 'Gestión de Calidad'.", D: "La 'Gestión de Riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Velocity/Burndown. (C) y (D) son otras áreas.",
        unidad: 4, orden: 345, subtema: "4.4.1 Índice de cumplimiento (SPI)", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.4.2 Administración de ajustes al cronograma del proyecto
    {
        pregunta: "¿Qué es un 'Ajuste al Cronograma'?",
        opciones: { A: "Es 'ignorar' el cronograma.", B: "Es una 'acción' (ej. Crashing, Fast Tracking) para 'responder' a una 'desviación' (ej. SPI < 1.0).", C: "Es 'crear' el cronograma (Planificación).", D: "Es 'aceptar' el cronograma." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es mala gestión. (C) es Planificación. (D) es incorrecto.",
        unidad: 4, orden: 346, subtema: "4.4.2 Administración de ajustes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Si el 'SPI' = 0.8 (atrasado), ¿qué 'ajuste' (acción) de 'Crashing' (Intensificación) se puede tomar?",
        opciones: { A: "'Añadir más gente' (recursos) a la 'Ruta Crítica' (aumenta el 'Costo').", B: "'Quitar gente' (recursos).", C: "'Reordenar' tareas (Fast Tracking).", D: "'Reducir' el 'Alcance'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) empeora el problema. (C) es 'Fast Tracking'. (D) es 'Descoping'.",
        unidad: 4, orden: 347, subtema: "4.4.2 Administración de ajustes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Si el 'SPI' = 0.8 (atrasado), ¿qué 'ajuste' (acción) de 'Fast Tracking' se puede tomar?",
        opciones: { A: "'Añadir más gente' (Crashing).", B: "'Quitar gente'.", C: "'Hacer tareas (que eran secuenciales) en paralelo' (aumenta el 'Riesgo').", D: "'Reducir' el 'Alcance'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Crashing'. (B) empeora. (D) es 'Descoping'.",
        unidad: 4, orden: 348, subtema: "4.4.2 Administración de ajustes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Si el 'SPI' = 0.8 (atrasado), ¿qué 'ajuste' (acción) de 'Descoping' (Reducción de Alcance) se puede tomar?",
        opciones: { A: "'Añadir más gente' (Crashing).", B: "'Añadir más tareas'.", C: "'Eliminar' (o posponer) 'features' de 'baja prioridad' (negociando con el cliente).", D: "'Hacer' tareas en 'paralelo' (Fast Tracking)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Crashing'. (B) empeora. (D) es 'Fast Tracking'.",
        unidad: 4, orden: 349, subtema: "4.4.2 Administración de ajustes", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Cualquier 'ajuste' al 'cronograma' (Tiempo) *debe* ser 'analizado' por su 'impacto' en:",
        opciones: { A: "El 'Costo', 'Alcance' y 'Calidad' (la Triple Restricción).", B: "Solo el 'Costo'.", C: "Solo el 'Alcance'.", D: "Solo la 'Calidad'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incompletos.",
        unidad: 4, orden: 350, subtema: "4.4.2 Administración de ajustes", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.5 Creación de reportes de “status” del proyecto
    {
        pregunta: "¿Qué es un 'Reporte de Estatus' (Status Report)?",
        opciones: { A: "Es el 'Plan de Proyecto' (Gantt).", B: "Es el 'documento' de 'comunicación' (ej. semanal) que 'resume' el 'progreso' (vs. la Línea Base) y los 'problemas' (Issues).", C: "Es el 'SRS' (Requerimientos).", D: "Es el 'código fuente'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es la 'Línea Base'. (C) es el 'Alcance'. (D) es 'Implementación'.",
        unidad: 4, orden: 351, subtema: "4.5 Reportes de status", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la 'audiencia' *principal* de un 'Reporte de Estatus'?",
        opciones: { A: "El 'Equipo de Desarrollo' (que ya sabe el estatus).", B: "Los 'Stakeholders' (ej. Cliente, Gerencia) (que *no* saben el estatus).", C: "La 'Competencia'.", D: "El 'Público General'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son irrelevantes.",
        unidad: 4, orden: 352, subtema: "4.5 Reportes de status", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un buen 'Reporte de Estatus' (Tradicional) debe incluir:",
        opciones: { A: "El 'estado' (Verde/Amarillo/Rojo) de 'Alcance', 'Tiempo' y 'Costo'.", B: "El 'progreso' (vs. la Línea Base, ej. SPI/CPI).", C: "Los 'Riesgos' e 'Issues' (Problemas) principales.", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son componentes clave.",
        unidad: 4, orden: 353, subtema: "4.5 Reportes de status", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "En 'Scrum' (Ágil), ¿cuál es el 'Reporte de Estatus' *principal*?",
        opciones: { A: "El 'Sprint Review' (la 'Demo' del 'software funcionando').", B: "El 'Reporte de Estatus' (documento Word semanal) del PM.", C: "El 'Diagrama de Gantt'.", D: "El 'Presupuesto'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (El Manifiesto Ágil valora 'Software funcionando' sobre 'documentación extensiva'). (B) y (C) son 'Tradicionales'. (D) es 'Costo'.",
        unidad: 4, orden: 354, subtema: "4.5 Reportes de status", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un 'Reporte de Estatus' (Status Report) es una 'herramienta' de la 'Gestión de...'",
        opciones: { A: "Comunicaciones'.", B: "Riesgos'.", C: "Costos'.", D: "Calidad'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'insumos' (inputs) para (A).",
        unidad: 4, orden: 355, subtema: "4.5 Reportes de status", tituloUnidad: "Ejecución de un proyecto de software"
    },

    // 4.6 Herramientas software para la administración de la ejecución de proyectos
    {
        pregunta: "¿Qué 'herramienta' se usa para 'administrar la ejecución' de proyectos 'Ágiles'?",
        opciones: { A: "Jira, Trello, Azure DevOps (Tableros Kanban/Scrum).", B: "Microsoft Project (Gantt).", C: "COCOMO (Modelo de Estimación).", D: "Figma (Diseño)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Tradicional'. (C) es 'Estimación'. (D) es 'Diseño'.",
        unidad: 4, orden: 356, subtema: "4.6 Herramientas software (Ejecución)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "¿Qué 'herramienta' se usa para 'administrar la ejecución' de proyectos 'Tradicionales'?",
        opciones: { A: "Jira (Backlogs).", B: "Microsoft Project (para 'monitorear' el 'progreso' vs. el 'Gantt').", C: "Trello (Kanban).", D: "Figma (Diseño)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) son 'Ágiles'. (D) es 'Diseño'.",
        unidad: 4, orden: 357, subtema: "4.6 Herramientas software (Ejecución)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Herramientas como 'Jira' o 'Trello' facilitan la 'autogestión' (4.2.1) del equipo porque:",
        opciones: { A: "Son 'herramientas visuales' (Tableros) que 'hacen visible' el 'trabajo' (To Do, In Progress, Done).", B: "Son 'hojas de cálculo' (Excel).", C: "Son 'procesadores de texto' (Word).", D: "Son 'herramientas de Gantt'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son incorrectos. (D) es 'Tradicional'.",
        unidad: 4, orden: 358, subtema: "4.6 Herramientas software (Ejecución)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Un 'Gráfico de Quemado' (Burndown Chart) (4.3.1) es una 'herramienta' (gráfico) 'integrada' en...",
        opciones: { A: "Jira (Ágil).", B: "Microsoft Word (Documento).", C: "Figma (Diseño).", D: "Visual Studio Code (Editor)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 4, orden: 359, subtema: "4.6 Herramientas software (Ejecución)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    {
        pregunta: "Herramientas como 'Jira' o 'Bugzilla' son 'fundamentales' para la 'gestión' de...",
        opciones: { A: "Seguimiento de Defectos (4.3.2) e Issues (4.2.2).", B: "Diseño de UI (4.5).", C: "Estimación de Costos (3.3).", D: "Programación (Código)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Figma. (C) es Excel/Project. (D) es VS Code/IntelliJ.",
        unidad: 4, orden: 360, subtema: "4.6 Herramientas software (Ejecución)", tituloUnidad: "Ejecución de un proyecto de software"
    },
    // --- UNIDAD 5: Monitoreo y control de un proyecto de software ---

    // 5.1 Plan de liberación de proyecto
    {
        pregunta: "¿Qué es un 'Plan de Liberación' (Release Plan)?",
        opciones: { A: "Es el 'plan' (cronograma de alto nivel) que define 'cuándo' (fechas) y 'qué' (features) se 'entregará' al 'cliente'.", B: "Es el 'plan' para 'gestionar riesgos'.", C: "Es el 'plan' para 'gestionar costos' (Presupuesto).", D: "Es el 'plan' de 'pruebas' (Test Plan)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Plan de Riesgos'. (C) es 'Presupuesto'. (D) es 'Plan de Pruebas'.",
        unidad: 5, orden: 361, subtema: "5.1 Plan de liberación de proyecto", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En 'Modelos Tradicionales' (Cascada), ¿cuántos 'releases' (liberaciones) hay usualmente?",
        opciones: { A: "Muchos (uno por semana).", B: "Uno solo (el 'Big Bang') al *final* del proyecto.", C: "Depende del 'costo'.", D: "No hay 'releases'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Ágil' (Iterativo). (C) y (D) son falsos.",
        unidad: 5, orden: 362, subtema: "5.1 Plan de liberación de proyecto", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En 'Modelos Ágiles' (Scrum), ¿qué es el 'Plan de Liberación' (Release Plan)?",
        opciones: { A: "Es un 'Gantt' (cronograma) 'fijo' y 'detallado'.", B: "Es un 'roadmap' (mapa de ruta) de 'alto nivel' que 'pronostica' (estima) 'qué features' (del Backlog) irán en 'qué Sprints' (o Releases).", C: "Es el 'Sprint Backlog'.", D: "Es el 'Daily Scrum'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Cascada'. (C) es el 'plan del Sprint', no del 'Release'. (D) es la 'reunión diaria'.",
        unidad: 5, orden: 363, subtema: "5.1 Plan de liberación de proyecto", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "El 'Plan de Liberación' (Release Plan) es 'propiedad' (administrado) por el:",
        opciones: { A: "Product Owner (PO) (en Ágil) o Project Manager (PM) (en Cascada).", B: "Equipo de Desarrollo (Team).", C: "Cliente (Customer).", D: "Tester (QA)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) 'ejecuta' el plan. (C) 'aprueba' el plan. (D) 'prueba' el plan.",
        unidad: 5, orden: 364, subtema: "5.1 Plan de liberación de proyecto", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Release Candidate' (RC)?",
        opciones: { A: "Es una 'versión' (build) 'potencialmente final' que se 'libera' (a QA o Beta) para 'pruebas finales' antes del 'release' oficial.", B: "Es una 'idea' (feature) que 'quizás' entre en el release.", C: "Es el 'Plan de Release'.", D: "Es el 'PM'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es un 'Requerimiento'. (C) es el 'Plan'. (D) es el 'Rol'.",
        unidad: 5, orden: 365, subtema: "5.1 Plan de liberación de proyecto", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.2 Administración de la configuración del software
    {
        pregunta: "¿Qué es la 'Administración de la Configuración del Software' (SCM)?",
        opciones: { A: "Es 'gestionar' (controlar) *todos* los 'artefactos' (código, documentos, builds) y sus 'cambios' a lo largo del ciclo de vida.", B: "Es 'gestionar' solo el 'presupuesto' (Costo).", C: "Es 'gestionar' solo el 'cronograma' (Tiempo).", D: "Es 'gestionar' solo al 'equipo' (Recursos)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otras áreas.",
        unidad: 5, orden: 366, subtema: "5.2 Administración de la configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el *propósito* principal de la 'SCM'?",
        opciones: { A: "Hacer el desarrollo 'más lento'.", B: "'Evitar' el 'caos', 'asegurar' la 'integridad' del producto y 'controlar' los 'cambios'.", C: "Hacer el desarrollo 'más caro'.", D: "'Reemplazar' al PM." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 5, orden: 367, subtema: "5.2 Administración de la configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Elemento de Configuración' (Configuration Item - CI)?",
        opciones: { A: "Es 'cualquier' 'artefacto' del proyecto que 'necesita ser controlado' (ej. Código, SRS, Plan de Pruebas).", B: "Es 'solo' el 'código fuente'.", C: "Es 'solo' el 'documento SRS'.", D: "Es un 'bug'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es incompleto. (C) es incompleto. (D) es un 'defecto'.",
        unidad: 5, orden: 368, subtema: "5.2 Administración de la configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es una 'Línea Base' (Baseline) en SCM?",
        opciones: { A: "Es el 'borrador' (Draft) inicial.", B: "Es una 'versión' (snapshot) 'aprobada' y 'estable' de uno o más 'CIs' (ej. 'Release 1.0').", C: "Es un 'cambio' (Change Request).", D: "Es un 'bug'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'borrador'. (C) es un 'CR'. (D) es un 'bug'.",
        unidad: 5, orden: 369, subtema: "5.2 Administración de la configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "La 'SCM' incluye 'Control de Versiones', 'Control de Cambios', 'Gestión de Builds' y 'Gestión de Releases'.",
        opciones: { A: "Verdadero.", B: "Falso, SCM es solo 'Control de Versiones'.", C: "Falso, SCM es solo 'Control de Cambios'.", D: "Falso, SCM es solo 'Gestión de Builds'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incompletos'.",
        unidad: 5, orden: 370, subtema: "5.2 Administración de la configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.2.1 Técnicas de configuración de software
    {
        pregunta: "¿Qué es 'Branching' (Ramificación)?",
        opciones: { A: "Es 'eliminar' código.", B: "Es una 'técnica' de 'Control de Versiones' (VC) que 'crea' una 'línea de desarrollo separada' (rama).", C: "Es 'unir' (merge) dos ramas.", D: "Es 'etiquetar' (tag) una versión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'delete'. (C) es 'Merging'. (D) es 'Tagging'.",
        unidad: 5, orden: 371, subtema: "5.2.1 Técnicas de configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Merging' (Fusión)?",
        opciones: { A: "Es 'crear' una 'rama' (Branching).", B: "Es la 'técnica' de 'integrar' (combinar) los 'cambios' de *dos ramas* (ej. 'feature' y 'main').", C: "Es 'eliminar' código.", D: "Es 'etiquetar' (tag) una versión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Branching'. (C) es 'delete'. (D) es 'Tagging'.",
        unidad: 5, orden: 372, subtema: "5.2.1 Técnicas de configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Integración Continua' (Continuous Integration - CI)?",
        opciones: { A: "Es la 'técnica' (práctica) de 'integrar' (merge) el código 'frecuentemente' (ej. varias veces al día) a una 'rama principal', 'automatizando' el 'build' y las 'pruebas'.", B: "Es 'integrar' (merge) *solo al final* del proyecto (Big Bang).", C: "Es 'solo' programar (Implementación).", D: "Es 'solo' probar (Testing)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es lo opuesto (Big Bang). (C) y (D) son fases, no técnicas de SCM.",
        unidad: 5, orden: 373, subtema: "5.2.1 Técnicas de configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es el 'Versionado Semántico' (Semantic Versioning - SemVer)?",
        opciones: { A: "Es 'versionar' usando 'fechas' (ej. 2025.11.17).", B: "Es una 'técnica' (convención) de 'etiquetado' (Tagging) que usa 3 números (MAJOR.MINOR.PATCH).", C: "Es 'versionar' usando 'nombres' (ej. 'Windows Vista').", D: "Es 'Control de Versiones' (Git)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Versionado por Fecha'. (C) es 'Nombres Clave'. (D) es la 'herramienta'.",
        unidad: 5, orden: 374, subtema: "5.2.1 Técnicas de configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En 'Versionado Semántico' (MAJOR.MINOR.PATCH), ¿cuándo se 'incrementa' 'MAJOR'?",
        opciones: { A: "Cuando se 'corrige' un 'bug' (PATCH).", B: "Cuando se 'añade' un 'feature' (compatible) (MINOR).", C: "Cuando se 'rompe' la 'compatibilidad' (Breaking Change) (MAJOR).", D: "Nunca." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es PATCH. (B) es MINOR. (D) es falso.",
        unidad: 5, orden: 375, subtema: "5.2.1 Técnicas de configuración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.2.2 Control de versiones
    {
        pregunta: "¿Qué es el 'Control de Versiones' (Version Control - VC)?",
        opciones: { A: "Es un 'software' (herramienta) que 'rastrea' (graba) los 'cambios' (historial) en los 'archivos' a lo largo del tiempo.", B: "Es el 'Proceso de Control de Cambios' (CCB) (Administrativo).", C: "Es la 'Gestión de Configuración' (SCM) (el proceso 'completo').", D: "Es 'Integración Continua' (CI)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Change Control'. (C) SCM es el 'proceso', VC es la 'herramienta'. (D) es 'CI'.",
        unidad: 5, orden: 376, subtema: "5.2.2 Control de versiones", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es la *ventaja* principal del 'Control de Versiones'?",
        opciones: { A: "Hacer el código 'más rápido' (Performance).", B: "Permitir 'revertir' (revert) errores, 'ver' el 'historial' (log) y 'trabajar en paralelo' (branching).", C: "Hacer el código 'más seguro' (Security).", D: "Hacer el código 'más barato' (Cost)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 5, orden: 377, subtema: "5.2.2 Control de versiones", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Sistema de Control de Versiones Centralizado' (CVCS)?",
        opciones: { A: "Un 'servidor' (único) contiene *todo* el 'historial' (ej. SVN, CVS).", B: "Cada 'cliente' tiene una 'copia completa' del 'historial' (ej. Git).", C: "No hay 'servidor'.", D: "Es un 'backup' (copia de seguridad)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Distribuido' (DVCS). (C) es falso. (D) es 'backup'.",
        unidad: 5, orden: 378, subtema: "5.2.2 Control de versiones", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Sistema de Control de Versiones Distribuido' (DVCS)?",
        opciones: { A: "Un 'servidor' (único) contiene *todo* el 'historial' (ej. SVN).", B: "*Cada* 'cliente' (desarrollador) tiene una 'copia completa' (clon) del 'historial' (ej. Git, Mercurial).", C: "No hay 'historial'.", D: "Es un 'backup'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Centralizado' (CVCS). (C) es falso. (D) es 'backup'.",
        unidad: 5, orden: 379, subtema: "5.2.2 Control de versiones", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Commit' (Confirmación) en el control de versiones?",
        opciones: { A: "Es 'descargar' (pull) los cambios.", B: "Es 'guardar' (check-in) un 'snapshot' (foto) de los 'cambios' en el 'historial' (repositorio).", C: "Es 'crear' una 'rama' (branch).", D: "Es 'unir' (merge) dos ramas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'pull'. (C) es 'branch'. (D) es 'merge'.",
        unidad: 5, orden: 380, subtema: "5.2.2 Control de versiones", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.2.3 Herramientas de administración de la configuración
    {
        pregunta: "¿Cuál es la 'herramienta' de 'Control de Versiones' (VC) *más popular* hoy en día?",
        opciones: { A: "Git (Distribuido).", B: "Subversion (SVN) (Centralizado).", C: "CVS (Centralizado).", D: "Jenkins (CI)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son 'legacy' (antiguos). (D) es una herramienta de 'CI', no de 'VC'.",
        unidad: 5, orden: 381, subtema: "5.2.3 Herramientas de SCM", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'GitHub' o 'GitLab'?",
        opciones: { A: "Son 'herramientas' (plataformas web) de 'alojamiento' (hosting) para 'repositorios Git'.", B: "Son 'herramientas' de 'Control de Versiones' (son 'Git').", C: "Son 'herramientas' de 'Build' (Jenkins).", D: "Son 'herramientas' de 'Pruebas' (Selenium)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (Git es la 'herramienta', GitHub es el 'servicio'). (C) es 'CI'. (D) es 'Pruebas'.",
        unidad: 5, orden: 382, subtema: "5.2.3 Herramientas de SCM", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Jenkins' o 'GitLab CI'?",
        opciones: { A: "Son 'herramientas' de 'Control de Versiones' (Git).", B: "Son 'herramientas' de 'Integración Continua' (CI) y 'Entrega Continua' (CD) (Automatización de Builds/Pruebas).", C: "Son 'herramientas' de 'Gestión de Proyectos' (Jira).", D: "Son 'herramientas' de 'Bases de Datos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Git'. (C) es 'Jira'. (D) es 'MySQL'.",
        unidad: 5, orden: 383, subtema: "5.2.3 Herramientas de SCM", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Artifactory' o 'Nexus'?",
        opciones: { A: "Un 'Repositorio de Artefactos' (herramienta para 'almacenar' 'binarios', 'builds', 'librerías' (.jar, .dll)).", B: "Un 'Repositorio de Código' (Git).", C: "Un 'Servidor de CI' (Jenkins).", D: "Un 'Servidor de Pruebas'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'GitHub'. (C) es 'Jenkins'. (D) es incorrecto.",
        unidad: 5, orden: 384, subtema: "5.2.3 Herramientas de SCM", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es 'Ansible', 'Puppet' o 'Chef'?",
        opciones: { A: "Son 'herramientas' de 'Control de Versiones' (Git).", B: "Son 'herramientas' de 'Gestión de Configuración de Infraestructura' (IaC - Infra as Code).", C: "Son 'herramientas' de 'Gestión de Proyectos' (Jira).", D: "Son 'herramientas' de 'Bases de Datos'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Git'. (C) es 'Jira'. (D) es 'MySQL'.",
        unidad: 5, orden: 385, subtema: "5.2.3 Herramientas de SCM", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.3 Monitoreo y Control
    {
        pregunta: "¿Qué es el 'Monitoreo y Control'?",
        opciones: { A: "Es 'planear' el proyecto (Planificación).", B: "Es 'ejecutar' el proyecto (Ejecución).", C: "Es 'medir' (Monitoreo) el 'progreso real' (vs. el Plan) y 'tomar acciones' (Control) si hay 'desviaciones'.", D: "Es 'cerrar' el proyecto (Cierre)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Planificación'. (B) es 'Ejecución'. (D) es 'Cierre'.",
        unidad: 5, orden: 386, subtema: "5.3 Monitoreo y Control", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "El 'Monitoreo' es 'ver' (medir); el 'Control' es 'actuar' (corregir).",
        opciones: { A: "Verdadero.", B: "Falso, es al revés.", C: "Falso, son lo mismo.", D: "Falso, Monitoreo (corregir); Control (medir)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 5, orden: 387, subtema: "5.3 Monitoreo y Control", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué 'artefacto' se usa como 'base' para 'Monitorear y Controlar'?",
        opciones: { A: "El 'Plan del Proyecto' (Project Plan) (la 'Línea Base' de Alcance, Tiempo y Costo).", B: "La 'idea' del proyecto.", C: "El 'contrato' del PM.", D: "El 'código' final." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 5, orden: 388, subtema: "5.3 Monitoreo y Control", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Cuál es el 'resultado' (output) *clave* del 'Monitoreo y Control'?",
        opciones: { A: "El 'Plan del Proyecto' (Planificación).", B: "Las 'Solicitudes de Cambio' (Change Requests) (para 'acciones correctivas').", C: "El 'Producto Final' (Ejecución).", D: "Las 'Lecciones Aprendidas' (Cierre)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es el 'input'. (C) es 'Ejecución'. (D) es 'Cierre'.",
        unidad: 5, orden: 389, subtema: "5.3 Monitoreo y Control", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En 'Scrum', el 'Monitoreo y Control' se realiza *diariamente* en:",
        opciones: { A: "El 'Daily Scrum' (Scrum Diario).", B: "El 'Sprint Planning'.", C: "El 'Sprint Review'.", D: "La 'Retrospectiva'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Planificación'. (C) es 'Monitoreo' (del 'Producto'). (D) es 'Monitoreo' (del 'Proceso').",
        unidad: 5, orden: 390, subtema: "5.3 Monitoreo y Control", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.3.1 Monitoreo y control de riesgos
    {
        pregunta: "¿Qué es el 'Monitoreo y Control de Riesgos'?",
        opciones: { A: "Es 'ignorar' los riesgos.", B: "Es 'rastrear' (track) los 'riesgos identificados', 'monitorear' los 'disparadores' (triggers) y 'ejecutar' los 'planes de respuesta'.", C: "Es 'crear' el 'Plan de Riesgos' (Planificación).", D: "Es 'cerrar' los riesgos (Cierre)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es mala gestión. (C) es 'Planificación'. (D) es 'Cierre'.",
        unidad: 5, orden: 391, subtema: "5.3.1 Monitoreo y control (Riesgos)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "El 'Monitoreo y Control de Riesgos' también incluye 'identificar' *nuevos* riesgos.",
        opciones: { A: "Verdadero.", B: "Falso, la identificación solo se hace al 'inicio'.", C: "Falso, los riesgos 'nuevos' son 'problemas' (issues).", D: "Falso, los riesgos 'nuevos' son 'cambios' (CRs)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Cascada' (rígido). (C) es falso (un 'riesgo' es 'potencial', un 'problema' es 'actual'). (D) es falso.",
        unidad: 5, orden: 392, subtema: "5.3.1 Monitoreo y control (Riesgos)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es una 'Revisión de Riesgos' (Risk Review)?",
        opciones: { A: "Es una 'reunión periódica' (ej. semanal) para 'monitorear' el 'Registro de Riesgos' (Risk Register).", B: "Es el 'Daily Scrum' (Ágil).", C: "Es el 'Sprint Review' (Ágil).", D: "Es el 'Sprint Planning' (Ágil)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son ceremonias Ágiles (aunque (D) puede 'identificar' riesgos).",
        unidad: 5, orden: 393, subtema: "5.3.1 Monitoreo y control (Riesgos)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "Si un 'riesgo' (amenaza) 'ocurre' (se vuelve 'problema'), el 'Monitoreo' debe 'activar'...",
        opciones: { A: "El 'Plan de Contingencia' (Plan B).", B: "El 'Plan de Mitigación' (Plan A).", C: "El 'Presupuesto'.", D: "El 'Cronograma'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'preventivo' (ya falló). (C) y (D) son incorrectos.",
        unidad: 5, orden: 394, subtema: "5.3.1 Monitoreo y control (Riesgos)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Análisis de Varianza y Tendencia' (Variance and Trend Analysis) de riesgos?",
        opciones: { A: "Es 'comparar' el 'progreso planeado' (Línea Base) vs. el 'progreso real'.", B: "Es 'revisar' si la 'exposición' (Probabilidad * Impacto) del 'riesgo' ha 'aumentado' o 'disminuido'.", C: "Es 'ignorar' los riesgos.", D: "Es 'aceptar' los riesgos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Análisis de Valor Ganado' (EVM). (C) y (D) son 'respuestas', no 'análisis'.",
        unidad: 5, orden: 395, subtema: "5.3.1 Monitoreo y control (Riesgos)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.3.2 Monitoreo y control de costo
    {
        pregunta: "¿Qué es el 'Monitoreo y Control de Costo'?",
        opciones: { A: "Es 'medir' (monitorear) el 'gasto real' (AC) y 'compararlo' contra el 'presupuesto' (Línea Base de Costo).", B: "Es 'medir' el 'tiempo' (Cronograma).", C: "Es 'medir' el 'alcance' (WBS).", D: "Es 'medir' los 'riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Control de Tiempo'. (C) es 'Control de Alcance'. (D) es 'Control de Riesgos'.",
        unidad: 5, orden: 396, subtema: "5.3.2 Monitoreo y control (Costo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué 'técnica' (Tradicional) se usa para 'monitorear' el 'Costo' y el 'Tiempo' *juntos*?",
        opciones: { A: "Gestión del Valor Ganado (Earned Value Management - EVM).", B: "Gráfico de Quemado (Burndown Chart).", C: "Velocidad (Velocity).", D: "Diagrama de Gantt." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'Ágiles' (Esfuerzo vs Tiempo). (D) es 'Tiempo' (pero no 'Costo' integrado).",
        unidad: 5, orden: 397, subtema: "5.3.2 Monitoreo y control (Costo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En EVM, ¿qué es la 'Variación de Costo' (Cost Variance - CV)?",
        opciones: { A: "Es 'EV / AC' (CPI).", B: "Es 'EV - PV' (SV).", C: "Es 'EV - AC' (Earned Value - Actual Cost).", D: "Es 'AC - EV'." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es 'Índice'. (B) es 'Variación de Cronograma'. (D) es incorrecto.",
        unidad: 5, orden: 398, subtema: "5.3.2 Monitoreo y control (Costo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En EVM, un 'CV' (Variación de Costo) *negativo* (ej. -1000) significa:",
        opciones: { A: "Que el proyecto está 'por debajo' del presupuesto (ahorrando).", B: "Que el proyecto está 'por encima' del presupuesto (gastando de más).", C: "Que el proyecto va 'adelantado' (tiempo).", D: "Que el proyecto va 'atrasado' (tiempo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'CV Positivo'. (C) es 'SV Positivo'. (D) es 'SV Negativo'.",
        unidad: 5, orden: 399, subtema: "5.3.2 Monitoreo y control (Costo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En EVM, un 'CPI' (Índice de Costo) *mayor* que 1 (ej. 1.2) significa:",
        opciones: { A: "Que el proyecto está 'por debajo' del presupuesto (eficiente/ahorrando).", B: "Que el proyecto está 'por encima' del presupuesto (gastando de más).", C: "Que el proyecto va 'adelantado' (tiempo).", D: "Que el proyecto va 'atrasado' (tiempo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'CPI < 1'. (C) es 'SPI > 1'. (D) es 'SPI < 1'.",
        unidad: 5, orden: 400, subtema: "5.3.2 Monitoreo y control (Costo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.3.3 Monitoreo y control de esfuerzo
    {
        pregunta: "¿Qué es el 'Monitoreo y Control de Esfuerzo'?",
        opciones: { A: "Es 'medir' el 'costo real' ($) vs el 'costo planeado' ($).", B: "Es 'medir' el 'esfuerzo real' (horas-hombre) vs el 'esfuerzo planeado' (horas-hombre).", C: "Es 'medir' la 'duración real' (semanas) vs la 'duración planeada' (semanas).", D: "Es 'medir' los 'riesgos'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Costo'. (C) es 'Tiempo'. (D) es 'Riesgo'.",
        unidad: 5, orden: 401, subtema: "5.3.3 Monitoreo y control (Esfuerzo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En 'Ágil' (Scrum), ¿qué 'métrica' se usa para 'monitorear' el 'esfuerzo'?",
        opciones: { A: "El 'Valor Ganado' (EVM).", B: "La 'Velocidad' (Velocity) (Story Points por Sprint).", C: "El 'Diagrama de Gantt'.", D: "El 'Presupuesto'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) son 'Tradicional'. (D) es 'Costo'.",
        unidad: 5, orden: 402, subtema: "5.3.3 Monitoreo y control (Esfuerzo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "En 'Ágil' (Scrum), ¿qué 'gráfico' se usa para 'monitorear' el 'esfuerzo restante' *dentro* de un 'Sprint'?",
        opciones: { A: "El 'Sprint Burndown Chart' (Gráfico de Quemado).", B: "El 'Diagrama de Gantt'.", C: "El 'WBS'.", D: "La 'Matriz RACI'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'Tradicional'.",
        unidad: 5, orden: 403, subtema: "5.3.3 Monitoreo y control (Esfuerzo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "Si el 'Sprint Burndown Chart' (Gráfico de Quemado) *no baja* (se mantiene 'plano'), ¿qué 'control' (acción) debe tomar el equipo?",
        opciones: { A: "Ignorarlo, es normal.", B: "Discutirlo en el 'Daily Scrum' (identificar el 'impedimento').", C: "Cancelar el 'Sprint'.", D: "Pedir 'más dinero' (Costo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es mala gestión. (C) es el último recurso. (D) es irrelevante.",
        unidad: 5, orden: 404, subtema: "5.3.3 Monitoreo y control (Esfuerzo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "La 'Velocidad' (Velocity) se usa para 'monitorear' (hacia atrás) y 'pronosticar' (hacia adelante) el 'esfuerzo'.",
        opciones: { A: "Verdadero.", B: "Falso, solo es para 'monitorear'.", C: "Falso, solo es para 'pronosticar'.", D: "Falso, es para 'costo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son incompletos. (D) es falso.",
        unidad: 5, orden: 405, subtema: "5.3.3 Monitoreo y control (Esfuerzo)", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.4 Administración y seguimiento de pruebas
    {
        pregunta: "¿Qué es la 'Administración de Pruebas' (Test Management)?",
        opciones: { A: "Es 'ejecutar' las pruebas (Testing).", B: "Es 'programar' el software (Implementación).", C: "Es 'planear', 'diseñar', 'ejecutar', 'monitorear' y 'controlar' las actividades de 'calidad' (QA).", D: "Es 'gestionar' el 'presupuesto' (Costo)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es *parte* de (C). (B) es Implementación. (D) es Costo.",
        unidad: 5, orden: 406, subtema: "5.4 Administración y seguimiento de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Plan de Pruebas' (Test Plan)?",
        opciones: { A: "Es el 'documento' (artefacto) que 'define' la 'estrategia' (qué, cómo, cuándo, quién) de las 'pruebas'.", B: "Es el 'script' (código) de la 'prueba automatizada'.", C: "Es el 'reporte' (log) de 'defectos' (bugs).", D: "Es el 'Caso de Prueba' (Test Case)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Test Script'. (C) es 'Defect Log'. (D) es 'Test Case'.",
        unidad: 5, orden: 407, subtema: "5.4 Administración y seguimiento de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Caso de Prueba' (Test Case)?",
        opciones: { A: "Es la 'estrategia' (Plan de Pruebas).", B: "Son los 'pasos' (Steps), 'datos de entrada' (Input) y 'resultado esperado' (Expected Result) para 'validar' un 'requerimiento'.", C: "Es el 'bug' (Defecto).", D: "Es el 'programador'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Test Plan'. (C) es 'Defect'. (D) es 'Developer'.",
        unidad: 5, orden: 408, subtema: "5.4 Administración y seguimiento de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "El 'Seguimiento de Pruebas' (Test Tracking) es 'monitorear'...",
        opciones: { A: "Cuántos 'Casos de Prueba' han 'Pasado' (Pass), 'Fallado' (Fail) o 'No se han ejecutado' (Not Run).", B: "Cuánto 'dinero' se ha 'gastado' (Costo).", C: "Cuánto 'tiempo' ha 'pasado' (Cronograma).", D: "Cuántos 'riesgos' hay." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Control de Costo'. (C) es 'Control de Tiempo'. (D) es 'Control de Riesgos'.",
        unidad: 5, orden: 409, subtema: "5.4 Administración y seguimiento de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "El 'Seguimiento de Defectos' (Defect Tracking) es parte de la 'Administración de Pruebas'.",
        opciones: { A: "Verdadero.", B: "Falso, es parte del 'Costo'.", C: "Falso, es parte del 'Tiempo'.", D: "Falso, es parte del 'Alcance'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 5, orden: 410, subtema: "5.4 Administración y seguimiento de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.4.1 Tipos de pruebas
    {
        pregunta: "¿Qué son las 'Pruebas Unitarias' (Unit Testing)?",
        opciones: { A: "Probar el sistema 'completo'.", B: "Probar la 'unidad' más pequeña de código (una 'función' o 'método') de forma 'aislada'.", C: "Probar la 'interacción' (Integración).", D: "Probar la 'aceptación' (UAT)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Pruebas de Sistema'. (C) es 'Pruebas de Integración'. (D) es 'Pruebas de Aceptación'.",
        unidad: 5, orden: 411, subtema: "5.4.1 Tipos de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué son las 'Pruebas de Integración' (Integration Testing)?",
        opciones: { A: "Probar una 'función' (Unitaria).", B: "Probar la 'interacción' (interfaces) *entre* 'dos o más' módulos/componentes.", C: "Probar el sistema 'completo' (Sistema).", D: "Probar la 'aceptación' (UAT)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Unitaria'. (C) es 'Sistema'. (D) es 'Aceptación'.",
        unidad: 5, orden: 412, subtema: "5.4.1 Tipos de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué son las 'Pruebas de Sistema' (System Testing)?",
        opciones: { A: "Probar una 'función' (Unitaria).", B: "Probar la 'interacción' (Integración).", C: "Probar el sistema 'completo' e 'integrado' contra los 'requerimientos' (SRS).", D: "Probar la 'aceptación' (UAT)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Unitaria'. (B) es 'Integración'. (D) es 'Aceptación'.",
        unidad: 5, orden: 413, subtema: "5.4.1 Tipos de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué son las 'Pruebas de Aceptación' (Acceptance Testing - UAT)?",
        opciones: { A: "Probar una 'función' (Unitaria).", B: "Probar la 'interacción' (Integración).", C: "Probar el sistema 'completo' (Sistema).", D: "Probar el sistema (por el 'cliente'/'usuario') para 'validar' si 'acepta' el producto." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es 'Unitaria'. (B) es 'Integración'. (C) es 'Sistema'.",
        unidad: 5, orden: 414, subtema: "5.4.1 Tipos de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué son las 'Pruebas de Regresión' (Regression Testing)?",
        opciones: { A: "Probar las 'nuevas' features.", B: "Probar que los 'cambios' (nuevas features o bugs) *no rompieron* las 'features antiguas'.", C: "Probar el 'rendimiento' (Performance).", D: "Probar la 'seguridad' (Security)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Funcional'. (C) es 'Performance'. (D) es 'Security'.",
        unidad: 5, orden: 415, subtema: "5.4.1 Tipos de pruebas", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },

    // 5.4.2 Pruebas de integración
    {
        pregunta: "¿Cuál es el 'propósito' de las 'Pruebas de Integración'?",
        opciones: { A: "Probar la 'lógica' *interna* de un 'módulo' (Unitaria).", B: "Probar las 'interfaces' (conexiones) y la 'comunicación' *entre* módulos.", C: "Probar el 'rendimiento' (Performance).", D: "Probar la 'usabilidad' (Usability)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Unitaria'. (C) es 'Performance'. (D) es 'Usabilidad'.",
        unidad: 5, orden: 416, subtema: "5.4.2 Pruebas de integración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Integración Big Bang'?",
        opciones: { A: "Es 'integrar' (juntar) *todos* los módulos *al final* y 'probarlos' de golpe.", B: "Es 'integrar' 'uno por uno' (Incremental).", C: "Es 'probar' solo 'dos' módulos.", D: "Es 'probar' solo 'un' módulo (Unitaria)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Es una 'mala práctica' porque es 'difícil' encontrar el 'origen' del error). (B) es 'Incremental'. (D) es 'Unitaria'.",
        unidad: 5, orden: 417, subtema: "5.4.2 Pruebas de integración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Integración Ascendente' (Bottom-Up Integration)?",
        opciones: { A: "Empezar probando la 'UI' (Top) y 'bajar' (usando 'Stubs').", B: "Empezar probando la 'Base de Datos' (Bottom) y 'subir' (usando 'Drivers').", C: "Probar 'todo' al 'mismo tiempo' (Big Bang).", D: "Probar 'solo' la 'UI'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Top-Down'. (C) es 'Big Bang'. (D) es 'Prueba de UI'.",
        unidad: 5, orden: 418, subtema: "5.4.2 Pruebas de integración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es la 'Integración Descendente' (Top-Down Integration)?",
        opciones: { A: "Empezar probando la 'UI' (Top) y 'bajar' (usando 'Stubs').", B: "Empezar probando la 'Base de Datos' (Bottom) y 'subir' (usando 'Drivers').", C: "Probar 'todo' al 'mismo tiempo' (Big Bang).", D: "Probar 'solo' la 'BBDD'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Bottom-Up'. (C) es 'Big Bang'. (D) es 'Prueba de BBDD'.",
        unidad: 5, orden: 419, subtema: "5.4.2 Pruebas de integración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    },
    {
        pregunta: "¿Qué es un 'Stub' (Simulador) (en Pruebas Top-Down)?",
        opciones: { A: "Es un 'simulador' (dummy) que 'reemplaza' a un 'módulo de bajo nivel' (Bottom) (ej. BBDD) que 'todavía no existe'.", B: "Es un 'simulador' (dummy) que 'reemplaza' a un 'módulo de alto nivel' (Top) (ej. UI).", C: "Es un 'bug'.", D: "Es un 'Caso de Prueba'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es un 'Driver'. (C) es 'Bug'. (D) es 'Test Case'.",
        unidad: 5, orden: 420, subtema: "5.4.2 Pruebas de integración", tituloUnidad: "Monitoreo y control de un proyecto de software"
    }
];