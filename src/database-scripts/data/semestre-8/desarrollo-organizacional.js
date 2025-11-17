// ID del curso
export const ID_DESARROLLO_ORGANIZACIONAL = "desarrollo-organizacional";

// Array de preguntas
export const preguntasDesarrolloOrganizacional = [
    // --- UNIDAD 1: Planeación estratégica ---

    // 1.1. Modelos de planeación estratégica
    {
        pregunta: "¿Qué es la Planeación Estratégica?",
        opciones: { A: "Es el proceso de definir la visión (largo plazo) y misión (propósito) de una organización, y asignar recursos para lograrlos.", B: "Es la gestión (administración) diaria (operativa) de la empresa.", C: "Es reaccionar (reactivo) a los problemas (crisis) diarios.", D: "Es solo definir el presupuesto (finanzas)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Operación. (C) es Reactivo (lo opuesto a Estratégico). (D) es Presupuestación (parte de (A)).",
        unidad: 1, orden: 1, subtema: "1.1 Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "La Planeación Estratégica se enfoca en el...",
        opciones: { A: "Corto Plazo (Operativo).", B: "Largo Plazo (Visión).", C: "Mediano Plazo (Táctico).", D: "Pasado (Histórico)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Operativo. (C) es Táctico. (D) es Análisis.",
        unidad: 1, orden: 2, subtema: "1.1 Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué modelo de planeación estratégica traduce la estrategia en 4 perspectivas (Financiera, Cliente, Procesos Internos, Aprendizaje/Crecimiento)?",
        opciones: { A: "Análisis FODA (SWOT).", B: "Cuadro de Mando Integral (Balanced Scorecard - BSC).", C: "Análisis PESTEL.", D: "Cadena de Valor (Value Chain)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Análisis. (C) es Análisis Externo. (D) es Análisis Interno.",
        unidad: 1, orden: 3, subtema: "1.1 Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué modelo se enfoca en identificar factores externos (Políticos, Económicos, Sociales, Tecnológicos, Ecológicos, Legales)?",
        opciones: { A: "Análisis PESTEL (o PEST).", B: "Análisis FODA (SWOT).", C: "Cuadro de Mando Integral (BSC).", D: "Cadena de Valor (Value Chain)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) usa (A) (para Oportunidades y Amenazas). (C) es Implementación. (D) es Análisis Interno.",
        unidad: 1, orden: 4, subtema: "1.1 Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "El proceso de Planeación Estratégica es lineal (se hace una vez y no se cambia).",
        opciones: { A: "Verdadero (es rígido).", B: "Falso (es cíclico e iterativo; la estrategia debe revisarse y adaptarse).", C: "Verdadero (solo importa al inicio).", D: "Falso (es aleatorio)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es mala práctica. (C) es falso. (D) es falso.",
        unidad: 1, orden: 5, subtema: "1.1 Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },

    // 1.2. Análisis FODA
    {
        pregunta: "¿Qué significa el acrónimo FODA (o SWOT)?",
        opciones: { A: "Fortalezas, Oportunidades, Debilidades, Amenazas.", B: "Finanzas, Operaciones, Desarrollo, Administración.", C: "Fácil, Oportuno, Débil, Arriesgado.", D: "Fuerte, Óptimo, Decidido, Astuto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 1, orden: 6, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "En el Análisis FODA, ¿cuáles son los factores Internos (controlables)?",
        opciones: { A: "Fortalezas (F) y Oportunidades (O).", B: "Debilidades (D) y Amenazas (A).", C: "Fortalezas (F) y Debilidades (D).", D: "Oportunidades (O) y Amenazas (A)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Mixto. (B) es Mixto. (D) son Externos.",
        unidad: 1, orden: 7, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "En el Análisis FODA, ¿cuáles son los factores Externos (no controlables)?",
        opciones: { A: "Fortalezas (F) y Oportunidades (O).", B: "Debilidades (D) y Amenazas (A).", C: "Fortalezas (F) y Debilidades (D).", D: "Oportunidades (O) y Amenazas (A)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es Mixto. (B) es Mixto. (C) son Internos.",
        unidad: 1, orden: 8, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "El objetivo del Análisis FODA es crear estrategias (ej. FO, DO, FA, DA). ¿Qué es una Estrategia FO (Maxi-Maxi)?",
        opciones: { A: "Usar Fortalezas para mitigar Amenazas.", B: "Usar Fortalezas para aprovechar Oportunidades.", C: "Corregir Debilidades para aprovechar Oportunidades.", D: "Corregir Debilidades para mitigar Amenazas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es FA. (C) es DO. (D) es DA.",
        unidad: 1, orden: 9, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "(FODA) Tener un equipo (capital humano) altamente capacitado es una:",
        opciones: { A: "Fortaleza (Interna, Positiva).", B: "Debilidad (Interna, Negativa).", C: "Oportunidad (Externa, Positiva).", D: "Amenaza (Externa, Negativa)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) sería Nuevas tecnologías. (D) sería Nuevos competidores.",
        unidad: 1, orden: 10, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },

    // 1.3 Declaración de Misión, Visión
    {
        pregunta: "¿Qué es la Misión (Mission) de una organización?",
        opciones: { A: "Define qué (propósito), quién (clientes) y cómo (valores) hace la empresa *hoy* (Presente).", B: "Define qué quiere llegar a ser la empresa (el sueño) *a futuro* (Visión).", C: "Define qué está mal (Debilidades).", D: "Define qué está bien (Fortalezas)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Visión. (C) es FODA. (D) es FODA.",
        unidad: 1, orden: 11, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es la Visión (Vision) de una organización?",
        opciones: { A: "Define qué hace la empresa *hoy* (Misión).", B: "Define qué quiere llegar a ser la empresa (la meta/aspiración) *a largo plazo*.", C: "Define qué está mal (Debilidades).", D: "Define qué está bien (Fortalezas)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Misión. (C) es FODA. (D) es FODA.",
        unidad: 1, orden: 12, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué son los Valores (Values) de una organización?",
        opciones: { A: "Son los principios (creencias) éticos y culturales que guían el comportamiento (el cómo).", B: "Son la meta (Visión).", C: "Son el propósito (Misión).", D: "Son los costos (Finanzas)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Visión. (C) es Misión. (D) es Costos.",
        unidad: 1, orden: 13, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "La Misión es el porqué (propósito); la Visión es el qué (futuro); los Valores son el cómo (conducta).",
        opciones: { A: "Verdadero.", B: "Falso, Misión (cómo); Visión (porqué); Valores (qué).", C: "Falso, Misión (qué); Visión (cómo); Valores (porqué).", D: "Falso, Misión (porqué); Visión (cómo); Valores (qué)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A).",
        unidad: 1, orden: 14, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "La Declaración de Misión, Visión y Valores es la base de la Planeación Estratégica.",
        opciones: { A: "Verdadero.", B: "Falso, es el resultado.", C: "Falso, es irrelevante.", D: "Falso, es solo para Marketing." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (es el inicio). (C) es falso. (D) es falso.",
        unidad: 1, orden: 15, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },

    // 1.4 Estructura organizacional
    {
        pregunta: "¿Qué es la Estructura Organizacional?",
        opciones: { A: "Es la Misión y Visión.", B: "Es el Análisis FODA.", C: "Es el sistema formal (jerarquía) que define cómo se dividen, agrupan y coordinan las tareas (roles) y quién reporta a quién.", D: "Es el edificio (físico)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Estrategia. (B) es Análisis. (D) es Físico.",
        unidad: 1, orden: 16, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué herramienta (gráfica) visualiza la Estructura Organizacional?",
        opciones: { A: "El Diagrama de Gantt (Tiempo).", B: "El Organigrama (Org Chart).", C: "El Diagrama de Flujo (Proceso).", D: "El Business Model Canvas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Tiempo. (C) es Proceso. (D) es Modelo de Negocio.",
        unidad: 1, orden: 17, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "Una Estructura Funcional (la tradicional) agrupa los puestos por...",
        opciones: { A: "Proyectos (Matricial).", B: "Productos (Divisional).", C: "Especialidad (ej. Departamento de Marketing, Departamento de Finanzas).", D: "Cliente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Matricial. (B) es Divisional. (D) es Divisional.",
        unidad: 1, orden: 18, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "Una Estructura Matricial (Matrix) agrupa los puestos por...",
        opciones: { A: "Solo por Función (Funcional).", B: "Solo por Proyecto (Proyectos).", C: "Por dos (o más) líneas de mando (ej. Funcional y de Proyecto).", D: "Solo por Cliente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Funcional. (B) es Proyectos. (D) es Divisional.",
        unidad: 1, orden: 19, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "La Estructura Organizacional define la Cadena de Mando (Chain of Command).",
        opciones: { A: "Verdadero.", B: "Falso, define la Misión.", C: "Falso, define la Visión.", D: "Falso, define los Costos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Misión. (C) es Visión. (D) es Costos.",
        unidad: 1, orden: 20, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación de negocios TI"
    },

    // 1.4.1 Análisis de puestos
    {
        pregunta: "¿Qué es el Análisis de Puestos (Job Analysis)?",
        opciones: { A: "Es evaluar el desempeño de la persona (Evaluación).", B: "Es el proceso (estudio) detallado de un puesto (rol) para entender sus tareas, responsabilidades y requisitos.", C: "Es contratar a la persona (Reclutamiento).", D: "Es crear el organigrama (Estructura)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Evaluación. (C) es Reclutamiento. (D) es Estructura.",
        unidad: 1, orden: 21, subtema: "1.4.1 Análisis de puestos", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál es el resultado (output) *principal* del Análisis de Puestos?",
        opciones: { A: "La Descripción del Puesto (Job Description).", B: "La Evaluación del Desempeño.", C: "El Organigrama.", D: "La Misión y Visión." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Evaluación. (C) es Estructura. (D) es Estrategia.",
        unidad: 1, orden: 22, subtema: "1.4.1 Análisis de puestos", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué define la Descripción del Puesto (Job Description)?",
        opciones: { A: "Define el perfil de la persona (Especificación).", B: "Define las tareas, responsabilidades y deberes del puesto (el qué).", C: "Define el salario (Compensación).", D: "Define la cultura (Valores)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Especificación. (C) es Compensación. (D) es Valores.",
        unidad: 1, orden: 23, subtema: "1.4.1 Análisis de puestos", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué define la Especificación del Puesto (Job Specification)?",
        opciones: { A: "Define el perfil (habilidades, conocimiento, experiencia) de la persona ideal (el quién).", B: "Define las tareas (el qué) (Descripción).", C: "Define el salario (Compensación).", D: "Define la cultura (Valores)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Descripción. (C) es Compensación. (D) es Valores.",
        unidad: 1, orden: 24, subtema: "1.4.1 Análisis de puestos", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "El Análisis de Puestos es la base para la Integración (Reclutamiento, Selección) y la Evaluación del Desempeño.",
        opciones: { A: "Verdadero.", B: "Falso, es la base para la Misión.", C: "Falso, es la base para la Visión.", D: "Falso, es la base para el FODA." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 25, subtema: "1.4.1 Análisis de puestos", tituloUnidad: "Planeación estratégica"
    },

    // 1.4.2. Integración de recursos y capital humano
    {
        pregunta: "¿Qué es la Integración de Capital Humano?",
        opciones: { A: "Es despedir (Downsizing) personal.", B: "Es el proceso de atraer (Reclutamiento), elegir (Selección) e incorporar (Onboarding) a las personas (capital humano) correctas.", C: "Es evaluar (Evaluación) al personal.", D: "Es capacitar (Capacitación) al personal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Desvinculación. (C) es Evaluación. (D) es Capacitación.",
        unidad: 1, orden: 26, subtema: "1.4.2 Integración (Capital Humano)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es el Reclutamiento (Recruitment)?",
        opciones: { A: "Es el proceso de generar un grupo (pool) de candidatos calificados (atraer).", B: "Es el proceso de elegir (filtrar) al mejor candidato (Selección).", C: "Es el proceso de bienvenida (Onboarding).", D: "Es el proceso de despido (Downsizing)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Selección. (C) es Onboarding. (D) es Despido.",
        unidad: 1, orden: 27, subtema: "1.4.2 Integración (Capital Humano)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es la Selección (Selection)?",
        opciones: { A: "Es el proceso de atraer (Reclutamiento).", B: "Es el proceso de filtrar (ej. entrevistas, pruebas) y elegir al mejor candidato.", C: "Es el proceso de bienvenida (Onboarding).", D: "Es el proceso de despido (Downsizing)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Reclutamiento. (C) es Onboarding. (D) es Despido.",
        unidad: 1, orden: 28, subtema: "1.4.2 Integración (Capital Humano)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es la Inducción (Onboarding)?",
        opciones: { A: "Es atraer (Reclutamiento).", B: "Es elegir (Selección).", C: "Es el proceso de acoger (bienvenida) y adaptar al nuevo empleado a la empresa (cultura, puesto).", D: "Es evaluar (Evaluación)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Reclutamiento. (B) es Selección. (D) es Evaluación.",
        unidad: 1, orden: 29, subtema: "1.4.2 Integración (Capital Humano)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "La Integración de Recursos (no solo humanos) también incluye recursos...",
        opciones: { A: "Financieros (Capital), Físicos (Infraestructura) y Tecnológicos (Software/Hardware).", B: "Solo Humanos.", C: "Solo Financieros.", D: "Solo Tecnológicos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son incompletos.",
        unidad: 1, orden: 30, subtema: "1.4.2 Integración (Capital Humano)", tituloUnidad: "Planeación estratégica"
    },

    // 1.5 Herramientas tecnológicas para la mejora continua
    {
        pregunta: "¿Qué es la Mejora Continua (Continuous Improvement)?",
        opciones: { A: "Es ignorar los procesos.", B: "Es cambiar los procesos una sola vez.", C: "Es un esfuerzo constante (iterativo) para mejorar (optimizar) procesos, productos y servicios.", D: "Es mantener los procesos (estáticos)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es mala práctica. (B) es Reingeniería (BPR). (D) es estático.",
        unidad: 1, orden: 31, subtema: "1.5 Herramientas tech (Mejora continua)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué ciclo (filosofía) es la base de la Mejora Continua?",
        opciones: { A: "Ciclo PDCA (Plan-Do-Check-Act) (Deming).", B: "Ciclo SDLC (Software Development Life Cycle).", C: "Ciclo PMBOK (Project Management).", D: "Ciclo OSI (Redes)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Software. (C) es PM. (D) es Redes.",
        unidad: 1, orden: 32, subtema: "1.5 Herramientas tech (Mejora continua)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué herramienta tecnológica (software) ayuda a modelar, ejecutar y monitorear procesos (para mejora continua)?",
        opciones: { A: "Un BPM (Business Process Management) (Software).", B: "Un IDE (ej. VS Code).", C: "Un Sistema Operativo (Windows).", D: "Un Antivirus." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es código. (C) es OS. (D) es seguridad.",
        unidad: 1, orden: 33, subtema: "1.5 Herramientas tech (Mejora continua)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué herramienta tecnológica (software) ayuda a recopilar y analizar datos (métricas) para identificar oportunidades de mejora?",
        opciones: { A: "Inteligencia de Negocios (Business Intelligence - BI) (ej. Power BI, Tableau).", B: "Procesador de Texto (Word).", C: "Hoja de Cálculo (Excel) (básico).", D: "A y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es avanzado. (C) es básico. (B) es texto.",
        unidad: 1, orden: 34, subtema: "1.5 Herramientas tech (Mejora continua)", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "Lean y Six Sigma son metodologías de Mejora Continua (que usan herramientas tecnológicas).",
        opciones: { A: "Verdadero.", B: "Falso, son modelos de negocio.", C: "Falso, son lenguajes de programación.", D: "Falso, son sistemas operativos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 35, subtema: "1.5 Herramientas tech (Mejora continua)", tituloUnidad: "Planeación estratégica"
    },

    // 1.6 Cadena de Valor
    {
        pregunta: "¿Qué es la Cadena de Valor (Value Chain) (popularizada por Michael Porter)?",
        opciones: { A: "Es un modelo que describe el conjunto de actividades (procesos) que una empresa realiza para crear valor (producto/servicio).", B: "Es un modelo (Canvas) de negocio.", C: "Es un modelo (Gantt) de tiempo.", D: "Es un modelo (FODA) de análisis." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Canvas. (C) es Gantt. (D) es FODA.",
        unidad: 1, orden: 36, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "La Cadena de Valor se divide en dos tipos de actividades:",
        opciones: { A: "Internas y Externas.", B: "Positivas y Negativas.", C: "Fáciles y Difíciles.", D: "Primarias (Primary) y de Soporte (Support)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es FODA. (B) es FODA. (C) es falso.",
        unidad: 1, orden: 37, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál de las siguientes es una Actividad Primaria (Primary Activity)?",
        opciones: { A: "Operaciones (Operations) (ej. Programar).", B: "Recursos Humanos (HR) (Soporte).", C: "Infraestructura (Infrastructure) (Soporte).", D: "Abastecimiento (Procurement) (Soporte)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son Actividades de Soporte.",
        unidad: 1, orden: 38, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál de las siguientes es una Actividad de Soporte (Support Activity)?",
        opciones: { A: "Logística de Entrada (Inbound).", B: "Logística de Salida (Outbound).", C: "Marketing y Ventas (Marketing & Sales).", D: "Gestión de Recursos Humanos (HR Management)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son Actividades Primarias.",
        unidad: 1, orden: 39, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "El propósito de analizar la Cadena de Valor es:",
        opciones: { A: "Encontrar ineficiencias (costos) y oportunidades (ventaja competitiva) en cada actividad.", B: "Ignorar las actividades.", C: "Reemplazar las actividades.", D: "Duplicar las actividades." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 40, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
// --- UNIDAD 2: Gestión del talento humano ---

    // 2.1. Relaciones laborales
    {
        pregunta: "¿Qué son las Relaciones Laborales?",
        opciones: { A: "Es la relación (vínculo) entre la empresa (patrón) y sus trabajadores (empleados).", B: "Es la relación entre la empresa y sus clientes (Marketing).", C: "Es la relación entre la empresa y sus proveedores (Compras).", D: "Es la relación entre la empresa y el gobierno (Legal)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Marketing. (C) es Abastecimiento. (D) es Legal/Fiscal.",
        unidad: 2, orden: 41, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué documento (en México) regula (legalmente) las Relaciones Laborales?",
        opciones: { A: "El Código de Comercio.", B: "La Ley Federal del Trabajo (LFT).", C: "La Constitución Política (art. 123).", D: "B y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (C) La Constitución (art. 123) establece los derechos (base). (B) La LFT reglamenta (detalla) esos derechos. (A) es Mercantil.",
        unidad: 2, orden: 42, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es un Contrato Colectivo de Trabajo (CCT)?",
        opciones: { A: "Es un contrato individual (una persona).", B: "Es un contrato (convenio) celebrado entre *uno o varios* sindicatos de trabajadores y *uno o varios* patrones.", C: "Es un contrato solo entre sindicatos.", D: "Es un contrato solo entre patrones." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Contrato Individual. (C) y (D) son falsos.",
        unidad: 2, orden: 43, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es un Sindicato (Labor Union)?",
        opciones: { A: "Es la empresa (Patrón).", B: "Es una asociación de trabajadores constituida para el estudio, mejoramiento y defensa de sus intereses.", C: "Es el gobierno (Estado).", D: "Es un cliente (Customer)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Patrón. (C) es Gobierno. (D) es Cliente.",
        unidad: 2, orden: 44, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "El derecho a la huelga (strike) es un mecanismo de las Relaciones Laborales.",
        opciones: { A: "Verdadero (es un derecho (constitucional) para lograr el equilibrio entre trabajadores y patrón).", B: "Falso (es ilegal).", C: "Falso (es solo del patrón).", D: "Falso (es solo del gobierno)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (es legal (regulado)). (C) es falso (es paro). (D) es falso.",
        unidad: 2, orden: 45, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },

    // 2.2. Administración del capital humano
    {
        pregunta: "¿Qué es la Administración del Capital Humano (Human Capital Management - HCM)?",
        opciones: { A: "Es solo pagar la nómina (Payroll).", B: "Es solo administrar contratos (Relaciones Laborales).", C: "Es un enfoque estratégico que ve a los empleados como activos (Capital) cuyo valor se puede aumentar (con inversión).", D: "Es solo contratar (Reclutamiento)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son actividades (tácticas) de RRHH, pero (C) es la definición estratégica (HCM).",
        unidad: 2, orden: 46, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es la diferencia entre Recursos Humanos (RRHH) (Tradicional) y Capital Humano (HCM) (Moderno)?",
        opciones: { A: "RRHH (ve al empleado como costo); HCM (ve al empleado como activo estratégico).", B: "RRHH (ve al empleado como activo); HCM (ve al empleado como costo).", C: "Son lo mismo.", D: "RRHH (es estratégico); HCM (es administrativo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es al revés.",
        unidad: 2, orden: 47, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es el objetivo de la Administración del Capital Humano?",
        opciones: { A: "Minimizar el costo (pagar menos).", B: "Maximizar el Retorno de Inversión (ROI) del talento (aumentando productividad y retención).", C: "Cumplir la ley (LFT) (Legal).", D: "Correr a la gente (Downsizing)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es visión de costo. (C) es Legal (necesario, pero no el objetivo). (D) es Desvinculación.",
        unidad: 2, orden: 48, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "El ciclo de vida del Capital Humano (HCM) incluye:",
        opciones: { A: "Atraer (Reclutar), Desarrollar (Capacitar), Retener (Motivar).", B: "Planear, Hacer, Verificar, Actuar (PDCA).", C: "Inicio, Plan, Ejecución, Cierre (PM).", D: "Análisis, Diseño, Código, Pruebas (SDLC)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Calidad. (C) es Proyectos. (D) es Software.",
        unidad: 2, orden: 49, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es un Activo Intangible (Intangible Asset)?",
        opciones: { A: "Es algo (ej. edificio, máquina) (Activo Tangible).", B: "Es algo (ej. marca, patente, capital humano) que genera valor pero no se puede tocar.", C: "Es algo que no genera valor.", D: "Es algo que cuesta (Gasto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Tangible. (C) es falso. (D) es Gasto.",
        unidad: 2, orden: 50, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },

    // 2.3. Matriz de responsabilidades
    {
        pregunta: "¿Qué es una Matriz de Responsabilidades?",
        opciones: { A: "Es el Organigrama (Jerarquía).", B: "Es una herramienta (tabla) que asigna (mapea) Tareas (ej. WBS) con Roles (Personas).", C: "Es la Descripción de Puesto (Job Description).", D: "Es la Evaluación de Desempeño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Jerarquía. (C) es Puesto. (D) es Evaluación.",
        unidad: 2, orden: 51, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es el propósito *principal* de una Matriz de Responsabilidades?",
        opciones: { A: "Asegurar que cada tarea tenga un responsable claro (evitar confusión y duplicidad).", B: "Evaluar el desempeño.", C: "Definir la Misión.", D: "Definir el Costo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Evaluación. (C) es Estrategia. (D) es Costo.",
        unidad: 2, orden: 52, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué acrónimo define la Matriz de Responsabilidades *más popular*?",
        opciones: { A: "FODA (SWOT).", B: "RACI (Responsible, Accountable, Consulted, Informed).", C: "PDCA (Plan-Do-Check-Act).", D: "SMART (Specific, Measurable...)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Análisis. (C) es Calidad. (D) es Objetivos.",
        unidad: 2, orden: 53, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "En RACI, ¿qué significa R (Responsible - Responsable)?",
        opciones: { A: "Es el dueño (propietario) último (el que aprueba) (Accountable).", B: "Es el que hace (ejecuta) el trabajo (Responsible).", C: "Es el que opina (Consulted).", D: "Es el que recibe el reporte (Informed)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es A. (C) es C. (D) es I.",
        unidad: 2, orden: 54, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "En RACI, ¿qué significa A (Accountable - Aprobador)?",
        opciones: { A: "Es el dueño (propietario) último (el que aprueba) (solo *uno* por tarea).", B: "Es el que hace el trabajo (Responsible).", C: "Es el que opina (Consulted).", D: "Es el que recibe el reporte (Informed)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es R. (C) es C. (D) es I.",
        unidad: 2, orden: 55, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },

    // 2.4. Evaluación del desempeño
    {
        pregunta: "¿Qué es la Evaluación del Desempeño (Performance Appraisal)?",
        opciones: { A: "Es medir (evaluar) el rendimiento (desempeño) pasado de un empleado (vs. objetivos).", B: "Es planear el futuro (Capacitación).", C: "Es reclutar (Contratación).", D: "Es pagar (Nómina)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Capacitación. (C) es Reclutamiento. (D) es Nómina.",
        unidad: 2, orden: 56, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es el propósito *principal* de la Evaluación del Desempeño?",
        opciones: { A: "Justificar (correr) despidos.", B: "Dar retroalimentación (Feedback) al empleado, identificar necesidades de capacitación y tomar decisiones (ej. aumentos, promociones).", C: "Humillar al empleado.", D: "Cumplir con la ley." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es consecuencia (negativa). (C) es mala cultura. (D) es Legal.",
        unidad: 2, orden: 57, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la Evaluación 360 Grados (360-Degree Feedback)?",
        opciones: { A: "Es solo la evaluación del Jefe (Top-Down).", B: "Es la evaluación que recibe (feedback) de todas direcciones (Jefe, Pares, Subordinados, Clientes y Auto-evaluación).", C: "Es solo la Auto-evaluación.", D: "Es solo la evaluación de Pares (Peer-review)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Tradicional. (C) es Auto-evaluación. (D) es Peer-review.",
        unidad: 2, orden: 58, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Efecto Halo (Halo Effect) (un sesgo (bias) de evaluación)?",
        opciones: { A: "Es evaluar mal (Horns).", B: "Es permitir que *una sola* característica positiva (ej. es amigable) influya (positivamente) en *todas* las demás (ej. es puntual).", C: "Es permitir que *una sola* característica negativa (ej. llega tarde) influya (negativamente) en *todas* las demás (ej. es mal programador).", D: "Es evaluar objetivamente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es Efecto Cuernos (Horns Effect). (D) es lo opuesto.",
        unidad: 2, orden: 59, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "La Evaluación del Desempeño debe basarse en Datos Objetivos (Métricas, KPIs) y no solo en Opiniones Subjetivas.",
        opciones: { A: "Verdadero.", B: "Falso, solo Opiniones Subjetivas.", C: "Falso, solo Métricas.", D: "Falso, no debe basarse en nada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 60, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },

    // 2.5. Trabajo en equipos
    {
        pregunta: "¿Cuál es la diferencia *clave* entre un Grupo y un Equipo?",
        opciones: { A: "No hay diferencia.", B: "Grupo (trabajo individual, suma de partes); Equipo (meta colectiva, sinergia, 1+1=3).", C: "Grupo (meta colectiva); Equipo (trabajo individual).", D: "Grupo (formal); Equipo (informal)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es al revés.",
        unidad: 2, orden: 61, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la Sinergia (Synergy) en un Equipo?",
        opciones: { A: "Es 1 + 1 = 2 (Grupo).", B: "Es 1 + 1 = 3 (el resultado del equipo es mayor que la suma de sus partes).", C: "Es 1 + 1 = 1 (Conflicto).", D: "Es 1 + 1 = 0 (Fracaso)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Grupo. (C) es Conflicto. (D) es Fracaso.",
        unidad: 2, orden: 62, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es la primera etapa (Forming) del Modelo de Tuckman?",
        opciones: { A: "Es la etapa de conflicto (Storming).", B: "Es la etapa de orientación (incertidumbre, formación).", C: "Es la etapa de desempeño (Performing).", D: "Es la etapa de normalización (Norming)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Storming (Etapa 2). (C) es Performing (Etapa 4). (D) es Norming (Etapa 3).",
        unidad: 2, orden: 63, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es la segunda etapa (Storming) del Modelo de Tuckman?",
        opciones: { A: "Es la etapa de conflicto (lucha por poder y roles).", B: "Es la etapa de formación (Forming).", C: "Es la etapa de desempeño (Performing).", D: "Es la etapa de normalización (Norming)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Forming (Etapa 1). (C) es Performing (Etapa 4). (D) es Norming (Etapa 3).",
        unidad: 2, orden: 64, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es un Equipo Autogestionado (Self-Managed Team)?",
        opciones: { A: "Es un equipo dirigido (asignado) por un Gerente (Tradicional).", B: "Es un equipo (Ágil) que toma sus propias decisiones (internas) sobre quién, cómo y cuándo (Autogestión).", C: "Es un equipo sin líder.", D: "Es un equipo sin reglas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Tradicional. (C) es falso (tienen facilitador). (D) es falso.",
        unidad: 2, orden: 65, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },

    // 2.6. Capacitación y desarrollo del personal
    {
        pregunta: "¿Qué es la Capacitación (Training)?",
        opciones: { A: "Es enseñar habilidades (skills) específicas para el puesto *actual*.", B: "Es preparar al empleado para retos *futuros* (Desarrollo).", C: "Es contratar (Reclutamiento).", D: "Es evaluar (Evaluación)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Desarrollo. (C) es Reclutamiento. (D) es Evaluación.",
        unidad: 2, orden: 66, subtema: "2.6. Capacitación y desarrollo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Desarrollo (Development)?",
        opciones: { A: "Es enseñar habilidades específicas para el puesto *actual* (Capacitación).", B: "Es preparar al empleado (crecimiento) para responsabilidades *futuras* (Plan de Carrera).", C: "Es contratar (Reclutamiento).", D: "Es evaluar (Evaluación)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Capacitación. (C) es Reclutamiento. (D) es Evaluación.",
        unidad: 2, orden: 67, subtema: "2.6. Capacitación y desarrollo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es el primer paso (y *más crítico*) del proceso de capacitación?",
        opciones: { A: "El Diseño del curso.", B: "La Impartición (ejecución) del curso.", C: "La Evaluación (medición) del curso.", D: "La Detección de Necesidades de Capacitación (DNC)." },
        respuesta_respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son pasos posteriores.",
        unidad: 2, orden: 68, subtema: "2.6. Capacitación y desarrollo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "La Capacitación (Training) es reactiva (cubre gaps actuales), mientras que el Desarrollo (Development) es proactivo (prepara para el futuro).",
        opciones: { A: "Verdadero.", B: "Falso, es al revés.", C: "Falso, ambos son reactivos.", D: "Falso, ambos son proactivos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 69, subtema: "2.6. Capacitación y desarrollo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Coaching y Mentoring?",
        opciones: { A: "Son sinónimos.", B: "Son técnicas de Desarrollo (personalizado).", C: "Son técnicas de Reclutamiento.", D: "Son técnicas de Evaluación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es Reclutamiento. (D) es Evaluación.",
        unidad: 2, orden: 70, subtema: "2.6. Capacitación y desarrollo", tituloUnidad: "Gestión del talento humano"
    },

    // 2.7. Ambiente de trabajo
    {
        pregunta: "¿Qué es el Ambiente de Trabajo (Clima Laboral)?",
        opciones: { A: "Es la percepción (subjetiva) colectiva que tienen los empleados sobre su lugar de trabajo.", B: "Es el edificio (físico) solamente.", C: "Es el salario (compensación) solamente.", D: "Es el jefe (liderazgo) solamente." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son *factores* que influyen en (A), pero no son (A).",
        unidad: 2, orden: 71, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "Un buen Ambiente de Trabajo (Clima Laboral) impacta (positivamente) en:",
        opciones: { A: "La Rotación (la aumenta).", B: "La Productividad (la baja).", C: "La Productividad (la aumenta) y la Retención (aumenta).", D: "El Ausentismo (lo aumenta)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es falso (la baja). (B) es falso (la aumenta). (D) es falso (lo baja).",
        unidad: 2, orden: 72, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué factor (en México) regula los Riesgos Psicosociales en el Ambiente de Trabajo?",
        opciones: { A: "La NOM-035 (Norma Oficial Mexicana).", B: "La LFT (Ley Federal del Trabajo).", C: "La ISO 9001 (Calidad).", D: "La ISO 27001 (Seguridad)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es general. (C) es Calidad. (D) es Seguridad.",
        unidad: 2, orden: 73, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "La Cultura Organizacional (Valores, Creencias) define el Ambiente de Trabajo (Clima).",
        opciones: { A: "Verdadero (Cultura es la raíz; Clima es la sensación).", B: "Falso (Clima define Cultura).", C: "Falso (son lo mismo).", D: "Falso (no se relacionan)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 2, orden: 74, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es Ergonomía (Ergonomics)?",
        opciones: { A: "Es adaptar el lugar de trabajo (ej. silla, monitor) al trabajador (para prevenir lesiones).", B: "Es adaptar al trabajador al lugar de trabajo (forzarlo).", C: "Es ignorar el lugar de trabajo.", D: "Es medir el clima laboral." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es lo opuesto. (C) es mala práctica. (D) es Medición.",
        unidad: 2, orden: 75, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },

    // 2.8. Técnicas de motivación
    {
        pregunta: "¿Qué es la Motivación (Motivation)?",
        opciones: { A: "Es la fuerza (interna o externa) que impulsa (energiza) y dirige el comportamiento (conducta).", B: "Es la habilidad (skill) para hacer el trabajo.", C: "Es el conocimiento (knowledge) para hacer el trabajo.", D: "Es el salario (dinero)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Habilidad. (C) es Conocimiento. (D) es un *tipo* de (A).",
        unidad: 2, orden: 76, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la Motivación Extrínseca (Externa)?",
        opciones: { A: "Es interna (ej. satisfacción, propósito).", B: "Es externa (ej. salario, bono, castigo).", C: "Es neutral.", D: "Es negativa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Intrínseca. (C) y (D) son falsos.",
        unidad: 2, orden: 77, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la Motivación Intrínseca (Interna)?",
        opciones: { A: "Es interna (ej. autonomía, maestría, propósito).", B: "Es externa (ej. salario, bono).", C: "Es neutral.", D: "Es negativa." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Extrínseca. (C) y (D) son falsos.",
        unidad: 2, orden: 78, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "La Jerarquía de Necesidades de Maslow (Maslow) sugiere que...",
        opciones: { A: "El dinero (Fisiológicas/Seguridad) es la única motivación.", B: "La Autorrealización (Autogestión) es la base (lo primero).", C: "Las necesidades inferiores (ej. Fisiológicas) deben satisfacerse *antes* que las superiores (ej. Autorrealización).", D: "No hay jerarquía." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso. (B) es al revés. (D) es falso.",
        unidad: 2, orden: 79, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "La Teoría de Dos Factores de Herzberg (Herzberg) sugiere que...",
        opciones: { A: "El salario (Factor Higiénico) motiva (causa satisfacción).", B: "El salario (Factor Higiénico) *no* motiva, pero su ausencia *sí* desmotiva (causa insatisfacción).", C: "El reconocimiento (Factor Motivador) causa insatisfacción.", D: "No hay dos factores." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (el reconocimiento motiva). (D) es falso.",
        unidad: 2, orden: 80, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },

    // 2.9. Técnicas de liderazgo
    {
        pregunta: "¿Qué es el Liderazgo (Leadership)?",
        opciones: { A: "Es administrar (gestionar) tareas y recursos (Administración).", B: "Es influenciar, inspirar y guiar a las personas hacia una visión (meta).", C: "Es forzar (mandar) a las personas (Jefe/Autocrático).", D: "Es ignorar a las personas (Laissez-Faire)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Administración. (C) es Autocrático. (D) es Laissez-Faire.",
        unidad: 2, orden: 81, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Liderazgo Autocrático (o Autoritario)?",
        opciones: { A: "El líder toma *todas* las decisiones *sin* consultar (Top-Down).", B: "El líder incluye al equipo en las decisiones (Democrático).", C: "El líder deja que el equipo decida *todo* (Laissez-Faire).", D: "El líder inspira (Transformacional)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Democrático. (C) es Laissez-Faire. (D) es Transformacional.",
        unidad: 2, orden: 82, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Liderazgo Democrático (o Participativo)?",
        opciones: { A: "El líder toma *todas* las decisiones (Autocrático).", B: "El líder incluye (consulta) al equipo en la toma de decisiones.", C: "El líder deja que el equipo decida *todo* (Laissez-Faire).", D: "El líder inspira (Transformacional)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Autocrático. (C) es Laissez-Faire. (D) es Transformacional.",
        unidad: 2, orden: 83, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Liderazgo Laissez-Faire (Dejar Hacer)?",
        opciones: { A: "El líder toma *todas* las decisiones (Autocrático).", B: "El líder incluye al equipo (Democrático).", C: "El líder abdica (delega) *toda* la responsabilidad y toma de decisiones al equipo.", D: "El líder inspira (Transformacional)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Autocrático. (B) es Democrático. (D) es Transformacional.",
        unidad: 2, orden: 84, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Liderazgo Transformacional?",
        opciones: { A: "El líder toma *todas* las decisiones (Autocrático).", B: "El líder usa premios y castigos (Transaccional).", C: "El líder inspira (visión), motiva (intrínsecamente) y desarrolla (coaching) al equipo.", D: "El líder deja hacer (Laissez-Faire)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Autocrático. (B) es Transaccional. (D) es Laissez-Faire.",
        unidad: 2, orden: 85, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },

    // 2.10. Auditoría del capital humano
    {
        pregunta: "¿Qué es una Auditoría de Capital Humano (o de RRHH)?",
        opciones: { A: "Es una evaluación (sistemática) de qué tan efectivos son los procesos de Recursos Humanos (ej. contratación, capacitación, evaluación).", B: "Es una evaluación del desempeño de *un solo* empleado (Evaluación de Desempeño).", C: "Es una evaluación de las finanzas (Auditoría Financiera).", D: "Es una evaluación de la seguridad (Auditoría de Seguridad)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Evaluación. (C) es Financiera. (D) es Seguridad.",
        unidad: 2, orden: 86, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es el propósito *principal* de una Auditoría de Capital Humano?",
        opciones: { A: "Mejorar (identificar ineficiencias) el proceso de Gestión de Talento.", B: "Asegurar el cumplimiento legal (ej. LFT, Contratos).", C: "Ambas (A y B) son correctas.", D: "Despedir gente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Mejora. (B) es Cumplimiento. (D) es mala práctica.",
        unidad: 2, orden: 87, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "El Índice de Rotación (Turnover Rate) (qué tan rápido se va la gente) es un indicador (KPI) usado en la Auditoría de Capital Humano.",
        opciones: { A: "Verdadero.", B: "Falso, es un indicador Financiero (ROI).", C: "Falso, es un indicador de Marketing (CAC).", D: "Falso, es un indicador de Ventas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ROI. (C) es CAC. (D) es Ventas.",
        unidad: 2, orden: 88, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "La Auditoría de Capital Humano audita la Descripción de Puestos (Job Description) vs la realidad del puesto.",
        opciones: { A: "Verdadero.", B: "Falso, no audita puestos.", C: "Falso, solo audita nómina.", D: "Falso, solo audita contratos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos (incompletos).",
        unidad: 2, orden: 89, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "La Auditoría de Capital Humano es una herramienta de mejora continua (PDCA) para Recursos Humanos.",
        opciones: { A: "Verdadero.", B: "Falso, es una herramienta estática (se hace una vez).", C: "Falso, es una herramienta Financiera.", D: "Falso, es una herramienta Legal." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (debe ser periódica). (C) y (D) son falsos (aunque los toca).",
        unidad: 2, orden: 90, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    // --- UNIDAD 3: Aprendizaje organizacional ---

    // 3.1. Tipos de conocimiento en la organización
    {
        pregunta: "¿Qué es el Conocimiento Organizacional (Organizational Knowledge)?",
        opciones: { A: "Es el conocimiento (know-how) que posee la organización (no solo individuos) para resolver problemas y crear valor.", B: "Es el conocimiento que posee *solo* el Director General (CEO).", C: "Es el conocimiento que está en los libros (Biblioteca).", D: "Es el conocimiento que no se usa." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (es colectivo). (C) es explícito (parcial). (D) es falso.",
        unidad: 3, orden: 41, subtema: "3.1 Tipos de conocimiento", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuáles son los dos tipos *principales* de Conocimiento (según Nonaka y Takeuchi)?",
        opciones: { A: "Tácito (Tacit) y Explícito (Explicit).", B: "Correcto (Correct) e Incorrecto (Incorrect).", C: "Fácil (Easy) y Difícil (Hard).", D: "Interno (Internal) y Externo (External)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es validez. (C) es dificultad. (D) es origen.",
        unidad: 3, orden: 42, subtema: "3.1 Tipos de conocimiento", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es la Gestión del Conocimiento (Knowledge Management - KM)?",
        opciones: { A: "Es el proceso de capturar, distribuir, usar y mantener el conocimiento de la organización.", B: "Es el proceso de ocultar el conocimiento (Silos).", C: "Es el proceso de comprar libros (Biblioteca).", D: "Es el proceso de evaluar personas (Evaluación)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala práctica. (C) es parcial. (D) es Evaluación.",
        unidad: 3, orden: 43, subtema: "3.1 Tipos de conocimiento", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El objetivo de la Gestión del Conocimiento (KM) es convertir...",
        opciones: { A: "El Conocimiento Explícito en Tácito.", B: "El Conocimiento Tácito (individual) en Conocimiento Explícito (organizacional).", C: "El Conocimiento en Dinero.", D: "El Conocimiento en Poder." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Internalización (parte del ciclo). (C) es resultado. (D) es falso.",
        unidad: 3, orden: 44, subtema: "3.1 Tipos de conocimiento", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Conocimiento es el activo intangible *más importante* de una organización moderna.",
        opciones: { A: "Verdadero.", B: "Falso, el dinero (tangible) es más importante.", C: "Falso, los edificios (tangible) son más importantes.", D: "Falso, el software (tangible) es más importante." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son tangibles. (D) es falso (el software es intangible o activo, pero (A) es más importante).",
        unidad: 3, orden: 45, subtema: "3.1 Tipos de conocimiento", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.1.1. Conocimiento tácito
    {
        pregunta: "¿Qué es el Conocimiento Tácito (Tacit Knowledge)?",
        opciones: { A: "Es el conocimiento fácil de articular, codificar y almacenar (Explícito).", B: "Es el conocimiento personal (know-how), difícil de articular (ej. experiencia, intuición, habilidad).", C: "Es el conocimiento inútil.", D: "Es el conocimiento escrito (Explícito)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Explícito. (C) es falso. (D) es Explícito.",
        unidad: 3, orden: 46, subtema: "3.1.1 Conocimiento tácito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es un ejemplo de Conocimiento Tácito?",
        opciones: { A: "La receta (escrita) de un pastel (Explícito).", B: "La habilidad (intuición) de un chef para saber cuándo está listo el pastel (Tácito).", C: "El manual (escrito) de ensamblaje (Explícito).", D: "La ley (escrita) fiscal (Explícito)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son Explícitos.",
        unidad: 3, orden: 47, subtema: "3.1.1 Conocimiento tácito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Conocimiento Tácito (Tacit) es subjetivo, experimental y difícil de transferir.",
        opciones: { A: "Verdadero.", B: "Falso, es objetivo y fácil de transferir (Explícito).", C: "Falso, es objetivo y difícil de transferir.", D: "Falso, es subjetivo y fácil de transferir." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Explícito. (C) y (D) son contradictorios.",
        unidad: 3, orden: 48, subtema: "3.1.1 Conocimiento tácito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué fase del Modelo SECI (Nonaka) transfiere Conocimiento Tácito a Tácito (ej. aprendiz observando al maestro)?",
        opciones: { A: "Socialización (Socialization).", B: "Externalización (Externalization).", C: "Combinación (Combination).", D: "Internalización (Internalization)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Tácito -> Explícito. (C) es Explícito -> Explícito. (D) es Explícito -> Tácito.",
        unidad: 3, orden: 49, subtema: "3.1.1 Conocimiento tácito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El desafío de la Gestión del Conocimiento (KM) es cómo capturar el Conocimiento Tácito (valioso) de los expertos.",
        opciones: { A: "Verdadero.", B: "Falso, el Tácito no es valioso.", C: "Falso, el Tácito es fácil de capturar (Explícito).", D: "Falso, el desafío es capturar el Explícito." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es Explícito. (D) es falso.",
        unidad: 3, orden: 50, subtema: "3.1.1 Conocimiento tácito", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.1.2. Conocimiento explícito
    {
        pregunta: "¿Qué es el Conocimiento Explícito (Explicit Knowledge)?",
        opciones: { A: "Es el conocimiento fácil de articular, codificar, almacenar y transferir (ej. manuales, bases de datos).", B: "Es el conocimiento personal (know-how), difícil de articular (Tácito).", C: "Es el conocimiento inútil.", D: "Es el conocimiento intuitivo (Tácito)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Tácito. (C) es falso. (D) es Tácito.",
        unidad: 3, orden: 51, subtema: "3.1.2 Conocimiento explícito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es un ejemplo de Conocimiento Explícito?",
        opciones: { A: "La intuición de un líder (Tácito).", B: "La habilidad de andar en bicicleta (Tácito).", C: "Un documento (escrito) SRS (Especificación de Requerimientos).", D: "La experiencia (know-how) de un programador senior (Tácito)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son Tácitos.",
        unidad: 3, orden: 52, subtema: "3.1.2 Conocimiento explícito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Conocimiento Explícito (Explicit) es objetivo, formal y fácil de transferir.",
        opciones: { A: "Verdadero.", B: "Falso, es subjetivo y difícil (Tácito).", C: "Falso, es objetivo y difícil (Tácito).", D: "Falso, es subjetivo y fácil." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Tácito. (C) es Tácito. (D) es contradictorio.",
        unidad: 3, orden: 53, subtema: "3.1.2 Conocimiento explícito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué fase del Modelo SECI (Nonaka) transforma Conocimiento Tácito en Explícito (ej. escribir la experiencia en un manual)?",
        opciones: { A: "Socialización (Socialization).", B: "Externalización (Externalization).", C: "Combinación (Combination).", D: "Internalización (Internalization)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es Tácito -> Tácito. (C) es Explícito -> Explícito. (D) es Explícito -> Tácito.",
        unidad: 3, orden: 54, subtema: "3.1.2 Conocimiento explícito", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué fase del Modelo SECI (Nonaka) transforma Conocimiento Explícito en Explícito (ej. combinar dos reportes en uno nuevo)?",
        opciones: { A: "Socialización (Socialization).", B: "Externalización (Externalization).", C: "Combinación (Combination).", D: "Internalización (Internalization)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es Tácito -> Tácito. (B) es Tácito -> Explícito. (D) es Explícito -> Tácito.",
        unidad: 3, orden: 55, subtema: "3.1.2 Conocimiento explícito", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.1.3. Conocimiento corporativo
    {
        pregunta: "¿Qué es el Conocimiento Corporativo (Corporate Knowledge)?",
        opciones: { A: "Es todo el conocimiento (Tácito + Explícito) que posee la organización (empresa).", B: "Es solo el Conocimiento Tácito.", C: "Es solo el Conocimiento Explícito.", D: "Es el conocimiento fuera de la empresa." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es incompleto. (C) es incompleto. (D) es falso.",
        unidad: 3, orden: 56, subtema: "3.1.3 Conocimiento corporativo", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Conocimiento Corporativo (o Memoria Organizacional) incluye...",
        opciones: { A: "Bases de datos (Explícito).", B: "Documentos y Manuales (Explícito).", C: "Experiencia y Cultura (Tácito).", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son componentes de (D).",
        unidad: 3, orden: 57, subtema: "3.1.3 Conocimiento corporativo", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué riesgo (costo) enfrenta una empresa si pierde Conocimiento Corporativo (ej. renuncia un experto)?",
        opciones: { A: "Ninguno, el conocimiento es fácil de reemplazar.", B: "Un alto costo (pérdida de know-how, eficiencia y ventaja competitiva).", C: "Un costo solo de liquidación (Finanzas).", D: "Un riesgo solo legal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (el tácito es difícil). (C) es Finanzas. (D) es Legal.",
        unidad: 3, orden: 58, subtema: "3.1.3 Conocimiento corporativo", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Gestión del Conocimiento (KM) busca capturar el Conocimiento Corporativo (especialmente el tácito) para evitar que se pierda.",
        opciones: { A: "Verdadero.", B: "Falso, no se puede capturar.", C: "Falso, no importa si se pierde.", D: "Falso, solo captura el explícito." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (es difícil, no imposible). (C) es falso. (D) es incompleto.",
        unidad: 3, orden: 59, subtema: "3.1.3 Conocimiento corporativo", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Las Bases de Conocimiento (Knowledge Bases) y Wikis (ej. Confluence) son herramientas para gestionar...",
        opciones: { A: "El Conocimiento Explícito (Corporativo).", B: "El Conocimiento Tácito (Corporativo).", C: "El Conocimiento Inútil.", D: "El Conocimiento Externo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es difícil de gestionar (requiere Socialización o Externalización). (C) es falso. (D) es externo.",
        unidad: 3, orden: 60, subtema: "3.1.3 Conocimiento corporativo", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.2. Teorías del aprendizaje organizacional
    {
        pregunta: "¿Qué es el Aprendizaje Organizacional (Organizational Learning)?",
        opciones: { A: "Es el proceso mediante el cual una organización (como sistema) crea, retiene y transfiere conocimiento (mejora).", B: "Es el proceso de aprendizaje de *un solo* individuo (Individual).", C: "Es el proceso de aprendizaje de *un solo* grupo (Grupal).", D: "Es ignorar el aprendizaje (Estático)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Individual. (C) es Grupal. (D) es Estático.",
        unidad: 3, orden: 61, subtema: "3.2 Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Aprendizaje Organizacional es más que la suma de los Aprendizajes Individuales.",
        opciones: { A: "Verdadero (el conocimiento debe institucionalizarse (en procesos o cultura)).", B: "Falso (es exactamente la suma).", C: "Falso (es menos que la suma).", D: "Falso (es solo aprendizaje grupal)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es incompleto.",
        unidad: 3, orden: 62, subtema: "3.2 Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es el Modelo SECI (Nonaka y Takeuchi)?",
        opciones: { A: "Es un modelo de Planeación Estratégica.", B: "Es un modelo de FODA.", C: "Es un modelo (espiral) que explica cómo el conocimiento (Tácito/Explícito) se crea y transfiere (Aprendizaje Org.).", D: "Es un modelo de Liderazgo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es BSC. (B) es FODA. (D) es Autocrático.",
        unidad: 3, orden: 63, subtema: "3.2 Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es el Aprendizaje de Bucle Único (Single-Loop Learning)?",
        opciones: { A: "Es corregir errores cambiando las estrategias (el cómo) *sin* cuestionar los objetivos (el qué).", B: "Es corregir errores cuestionando los objetivos (el qué) (Doble-Bucle).", C: "Es aprender a aprender (Triple-Bucle).", D: "Es no aprender (Sin Bucle)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Doble-Bucle. (C) es Triple-Bucle. (D) es falso.",
        unidad: 3, orden: 64, subtema: "3.2 Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es el Aprendizaje de Bucle Doble (Double-Loop Learning)?",
        opciones: { A: "Es corregir errores cambiando solo las estrategias (Bucle Único).", B: "Es corregir errores cuestionando (y cambiando) las normas y objetivos subyacentes.", C: "Es aprender a aprender (Triple-Bucle).", D: "Es no aprender (Sin Bucle)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es Bucle Único. (C) es Triple-Bucle. (D) es falso.",
        unidad: 3, orden: 65, subtema: "3.2 Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.2.1. Aprendizaje individual
    {
        pregunta: "¿Qué es el Aprendizaje Individual?",
        opciones: { A: "Es el cambio en el conocimiento (habilidades, actitudes) de *un solo* individuo.", B: "Es el cambio en el conocimiento del grupo (Grupal).", C: "Es el cambio en el conocimiento de la organización (Organizacional).", D: "Es no aprender." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Grupal. (C) es Organizacional. (D) es falso.",
        unidad: 3, orden: 66, subtema: "3.2.1 Aprendizaje individual", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Aprendizaje Individual es necesario pero no suficiente para el Aprendizaje Organizacional.",
        opciones: { A: "Verdadero (el individuo debe compartir (Externalizar) su aprendizaje).", B: "Falso (es suficiente).", C: "Falso (es innecesario).", D: "Falso (es lo mismo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 67, subtema: "3.2.1 Aprendizaje individual", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Condicionamiento Clásico (Pavlov) y Operante (Skinner) son teorías de Aprendizaje Individual (Conductismo).",
        opciones: { A: "Verdadero.", B: "Falso, son Aprendizaje Organizacional.", C: "Falso, son Aprendizaje Grupal.", D: "Falso, son Aprendizaje Cognitivo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son falsos. (D) es falso (Cognitivo es Piaget, (A) es Conductismo).",
        unidad: 3, orden: 68, subtema: "3.2.1 Aprendizaje individual", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Teoría del Aprendizaje Social (Bandura) (aprender observando a otros) es Aprendizaje Individual.",
        opciones: { A: "Verdadero.", B: "Falso, es Organizacional.", C: "Falso, es Grupal.", D: "Falso, es Conductismo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son falsos. (D) es falso (es Cognitivo-Social).",
        unidad: 3, orden: 69, subtema: "3.2.1 Aprendizaje individual", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Capacitación (Training) (2.6) es la herramienta organizacional para fomentar el Aprendizaje Individual.",
        opciones: { A: "Verdadero.", B: "Falso, es para Aprendizaje Grupal.", C: "Falso, es para Aprendizaje Organizacional.", D: "Falso, es para Motivación." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son consecuencias de (A). (D) es Motivación.",
        unidad: 3, orden: 70, subtema: "3.2.1 Aprendizaje individual", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.2.2. Aprendizaje grupal
    {
        pregunta: "¿Qué es el Aprendizaje Grupal (o de Equipo)?",
        opciones: { A: "Es solo la suma de Aprendizajes Individuales.", B: "Es el proceso por el cual un grupo (equipo) crea conocimiento y capacidad colectiva (Sinergia).", C: "Es el Aprendizaje Organizacional (Toda la empresa).", D: "Es el Aprendizaje Individual (Una persona)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (es más que la suma). (C) es Organizacional. (D) es Individual.",
        unidad: 3, orden: 71, subtema: "3.2.2 Aprendizaje grupal", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Aprendizaje Grupal es el puente (bridge) intermedio entre Aprendizaje Individual y Aprendizaje Organizacional.",
        opciones: { A: "Verdadero.", B: "Falso, es inverso.", C: "Falso, es lo mismo que Individual.", D: "Falso, es lo mismo que Organizacional." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 72, subtema: "3.2.2 Aprendizaje grupal", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Técnicas como Diálogo, Debate y Lluvia de Ideas (Brainstorming) fomentan el Aprendizaje Grupal.",
        opciones: { A: "Verdadero.", B: "Falso, fomentan el Individual.", C: "Falso, fomentan el Organizacional.", D: "Falso, no fomentan el aprendizaje." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Individual. (C) es Organizacional. (D) es falso.",
        unidad: 3, orden: 73, subtema: "3.2.2 Aprendizaje grupal", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Pensamiento Grupal (Groupthink) es un obstáculo (barrera) para el Aprendizaje Grupal (porque suprime la crítica y la innovación).",
        opciones: { A: "Verdadero.", B: "Falso, es el objetivo del Aprendizaje Grupal.", C: "Falso, es bueno para el Aprendizaje Grupal.", D: "Falso, no afecta." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 74, subtema: "3.2.2 Aprendizaje grupal", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Las Comunidades de Práctica (CoP) (grupos informales que comparten interés/pasión por un tema) fomentan el Aprendizaje Grupal.",
        opciones: { A: "Verdadero.", B: "Falso, fomentan el Individual.", C: "Falso, fomentan el Organizacional.", D: "Falso, no fomentan el aprendizaje." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Individual. (C) es Organizacional. (D) es falso.",
        unidad: 3, orden: 75, subtema: "3.2.2 Aprendizaje grupal", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.2.3. Aprendizaje organizacional
    {
        pregunta: "¿Qué es una Organización que Aprende (Learning Organization) (según Peter Senge)?",
        opciones: { A: "Es una organización que solo capacita (Training).", B: "Es una organización que ha institucionalizado (hecho cultura) la Mejora Continua y el Aprendizaje (Individual, Grupal y Organizacional).", C: "Es una organización que no aprende (Estática).", D: "Es una organización que solo sigue reglas (Burocrática)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es incompleto. (C) es lo opuesto. (D) es Burocrática.",
        unidad: 3, orden: 76, subtema: "3.2.3 Aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál *NO* es una de las Cinco Disciplinas (Peter Senge) del Aprendizaje Organizacional?",
        opciones: { A: "Dominio Personal (Personal Mastery).", B: "Modelos Mentales (Mental Models).", C: "Visión Compartida (Shared Vision).", D: "Jerarquía Estricta (Strict Hierarchy)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (Las 5 son: A, B, C, Aprendizaje en Equipo (Team Learning) y Pensamiento Sistémico (Systems Thinking)).",
        unidad: 3, orden: 77, subtema: "3.2.3 Aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es el Pensamiento Sistémico (Systems Thinking) (la quinta disciplina)?",
        opciones: { A: "Es ver (analizar) las partes (componentes) de forma aislada.", B: "Es ver (analizar) el todo (sistema) y las interconexiones (patrones) entre las partes.", C: "Es ignorar el sistema.", D: "Es ver (analizar) solo el exterior (PESTEL)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Pensamiento Lineal (Reduccionista). (C) es mala práctica. (D) es PESTEL.",
        unidad: 3, orden: 78, subtema: "3.2.3 Aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Aprendizaje Organizacional (institucionalizar el conocimiento) reduce el riesgo de perder Conocimiento Tácito (cuando renuncia un experto).",
        opciones: { A: "Verdadero.", B: "Falso, lo aumenta.", C: "Falso, no se relacionan.", D: "Falso, nadie renuncia." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 79, subtema: "3.2.3 Aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Modelo SECI (Socialización, Externalización, Combinación, Internalización) es un modelo de Aprendizaje Organizacional.",
        opciones: { A: "Verdadero.", B: "Falso, es de Aprendizaje Individual.", C: "Falso, es de Liderazgo.", D: "Falso, es de Finanzas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso (es input). (C) es Liderazgo. (D) es Finanzas.",
        unidad: 3, orden: 80, subtema: "3.2.3 Aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.3. Tecnologías de la información y comunicación (TIC) en la organización
    {
        pregunta: "¿Qué son las TIC (Tecnologías de la Información y Comunicación)?",
        opciones: { A: "Son solo el Hardware (computadoras).", B: "Son solo el Software (programas).", C: "Son solo las Redes (Internet).", D: "Son el conjunto de Hardware, Software, Redes y Telecomunicaciones usados para gestionar información." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son incompletos.",
        unidad: 3, orden: 81, subtema: "3.3 TICs en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el rol *principal* de las TIC en la organización?",
        opciones: { A: "Ser un gasto (costo).", B: "Ser un habilitador (enabler) de la estrategia, automatizar procesos y facilitar la comunicación y gestión del conocimiento.", C: "Ser un obstáculo (barrera).", D: "Ser solo para Marketing." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es visión de costo (no inversión). (C) es mala implementación. (D) es incompleto.",
        unidad: 3, orden: 82, subtema: "3.3 TICs en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Un ERP (Enterprise Resource Planning) (ej. SAP) es una TIC que integra los procesos (Finanzas, RRHH, Producción).",
        opciones: { A: "Verdadero.", B: "Falso, es un CRM.", C: "Falso, es un Hardware.", D: "Falso, es una Red." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es CRM (Clientes). (C) es Hardware. (D) es Red.",
        unidad: 3, orden: 83, subtema: "3.3 TICs en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Un CRM (Customer Relationship Management) (ej. Salesforce) es una TIC que gestiona la relación con clientes.",
        opciones: { A: "Verdadero.", B: "Falso, es un ERP.", C: "Falso, es un Hardware.", D: "Falso, es una Red." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ERP (Interno). (C) es Hardware. (D) es Red.",
        unidad: 3, orden: 84, subtema: "3.3 TICs en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Email, Chat (Slack/Teams) y Wikis (Confluence) son TICs para Comunicación y Gestión del Conocimiento.",
        opciones: { A: "Verdadero.", B: "Falso, son ERP.", C: "Falso, son CRM.", D: "Falso, son Hardware." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ERP. (C) es CRM. (D) es Hardware.",
        unidad: 3, orden: 85, subtema: "3.3 TICs en la organización", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.3.1. Conceptos básicos de TICS
    {
        pregunta: "¿Qué es Hardware?",
        opciones: { A: "Los componentes físicos (tangibles) (ej. Servidor, CPU, Disco Duro).", B: "Los programas (intangibles) (Software).", C: "Los datos (Información).", D: "La conexión (Red)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Software. (C) es Datos. (D) es Red.",
        unidad: 3, orden: 86, subtema: "3.3.1 Conceptos básicos de TICS", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es Software?",
        opciones: { A: "Los componentes físicos (Hardware).", B: "Los programas (instrucciones) (intangibles) (ej. SO, Apps).", C: "Los datos (Información).", D: "La conexión (Red)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Hardware. (C) es Datos. (D) es Red.",
        unidad: 3, orden: 87, subtema: "3.3.1 Conceptos básicos de TICS", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es Red (Network)?",
        opciones: { A: "Los componentes físicos (Hardware).", B: "Los programas (Software).", C: "Los datos (Información).", D: "La infraestructura (ej. Routers, Cables, WiFi) que conecta el Hardware.", },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es Hardware. (B) es Software. (C) es Datos.",
        unidad: 3, orden: 88, subtema: "3.3.1 Conceptos básicos de TICS", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Las TIC (IT) gestionan Datos (Data) para producir Información (Information).",
        opciones: { A: "Verdadero (Datos = crudo; Información = procesado/contexto).", B: "Falso (Información -> Datos).", C: "Falso (Datos = Información).", D: "Falso (Datos -> Conocimiento)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso (Datos -> Información -> Conocimiento).",
        unidad: 3, orden: 89, subtema: "3.3.1 Conceptos básicos de TICS", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es Cloud Computing (Cómputo en la Nube)?",
        opciones: { A: "Es comprar Hardware (On-Premise).", B: "Es rentar TICs (Hardware/Software) bajo demanda por Internet (IaaS, PaaS, SaaS).", C: "Es programar (Código).", D: "Es usar Email." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es On-Premise. (C) es Código. (D) es SaaS (un *ejemplo*).",
        unidad: 3, orden: 90, subtema: "3.3.1 Conceptos básicos de TICS", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.3.2. Impacto de las TICs en la organización
    {
        pregunta: "¿Cuál es el impacto *principal* de las TIC en la Eficiencia Operativa?",
        opciones: { A: "La Automatización (Automation) de tareas repetitivas.", B: "Hacer las tareas más lentas (Manual).", C: "Hacer las tareas más caras.", D: "Hacer las tareas más difíciles." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 91, subtema: "3.3.2 Impacto de las TICs", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el impacto *principal* de las TIC en la Toma de Decisiones?",
        opciones: { A: "Hacen más difícil tomar decisiones (sin datos).", B: "Proveen más y mejor información (Datos, BI) para decisiones basadas en evidencia.", C: "Hacen más lenta la toma de decisiones.", D: "No impactan las decisiones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 92, subtema: "3.3.2 Impacto de las TICs", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el impacto *principal* de las TIC (ej. Internet, SaaS) en el Modelo de Negocio?",
        opciones: { A: "Permiten nuevos modelos de negocio (ej. Suscripción, E-commerce) y alcance global.", B: "Limitan el alcance (solo local).", C: "Dificultan la innovación.", D: "Aumentan el costo de entrada (Startup)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso (lo reducen).",
        unidad: 3, orden: 93, subtema: "3.3.2 Impacto de las TICs", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el impacto *principal* de las TIC (ej. Slack, Email, Zoom) en la Comunicación?",
        opciones: { A: "La ralentizan (hacen más lenta).", B: "La facilitan (más rápida), rompen barreras geográficas (global) y fomentan la colaboración.", C: "La limitan (solo cara a cara).", D: "La encarecen." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso (la abaratan).",
        unidad: 3, orden: 94, subtema: "3.3.2 Impacto de las TICs", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El impacto *negativo* (riesgo) de las TIC es la Dependencia (depender 100% de ellas) y la Seguridad (nuevas amenazas).",
        opciones: { A: "Verdadero.", B: "Falso, no hay riesgos.", C: "Falso, no hay dependencia.", D: "Falso, no hay amenazas." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 95, subtema: "3.3.2 Impacto de las TICs", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.3.3. Capacidad tecnológica de la organización
    {
        pregunta: "¿Qué es la Capacidad Tecnológica (Technological Capability)?",
        opciones: { A: "Es solo cuánta tecnología (Hardware/Software) posee la empresa.", B: "Es la habilidad (competencia) de la organización para usar, adaptar, desarrollar e innovar con tecnología (Tácito + Explícito).", C: "Es solo cuántos programadores tiene.", D: "Es solo cuánto gasta en TI." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es incompleto. (C) es incompleto. (D) es incompleto.",
        unidad: 3, orden: 96, subtema: "3.3.3 Capacidad tecnológica", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Capacidad Tecnológica es un activo intangible y una fuente (potencial) de Ventaja Competitiva.",
        opciones: { A: "Verdadero.", B: "Falso, es tangible.", C: "Falso, es irrelevante (no da ventaja).", D: "Falso, es un gasto (costo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (es intangible). (C) es falso. (D) es falso (es inversión).",
        unidad: 3, orden: 97, subtema: "3.3.3 Capacidad tecnológica", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Una alta Capacidad Tecnológica (ej. Google) permite a la empresa innovar más rápido que la competencia.",
        opciones: { A: "Verdadero.", B: "Falso, la ralentiza.", C: "Falso, no afecta la innovación.", D: "Falso, no afecta a la competencia." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 98, subtema: "3.3.3 Capacidad tecnológica", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Capacidad Tecnológica depende *fuertemente* del Capital Humano (habilidades, conocimiento tácito).",
        opciones: { A: "Verdadero.", B: "Falso, solo depende del Hardware.", C: "Falso, solo depende del Software.", D: "Falso, no depende del Capital Humano." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 3, orden: 99, subtema: "3.3.3 Capacidad tecnológica", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Aprendizaje Organizacional (3.2.3) es el proceso de construir Capacidad Tecnológica (y otras).",
        opciones: { A: "Verdadero.", B: "Falso, no se relacionan.", C: "Falso, Apredizaje destruye Capacidad.", D: "Falso, Capacidad destruye Aprendizaje." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 100, subtema: "3.3.3 Capacidad tecnológica", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.3.4. Matriz de capacidades tecnológicas (Bell & Pavitt)
    {
        pregunta: "¿Qué mide (clasifica) la Matriz de Capacidades Tecnológicas (Bell & Pavitt)?",
        opciones: { A: "Mide la madurez (niveles) de la Capacidad Tecnológica de una empresa.", B: "Mide el FODA (SWOT).", C: "Mide el BSC (Cuadro de Mando).", D: "Mide la Cadena de Valor (Porter)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es FODA. (C) es BSC. (D) es Porter.",
        unidad: 3, orden: 101, subtema: "3.3.4 Matriz (Bell & Pavitt)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el nivel más bajo (Nivel 1) de Capacidad Tecnológica (Bell & Pavitt)?",
        opciones: { A: "Capacidad de Innovar (Crear) (Nivel 4).", B: "Capacidad de Adaptar (Mejorar) (Nivel 3).", C: "Capacidad de Usar (Operar) (Nivel 2).", D: "Capacidad Básica (Adquirir) (Nivel 1)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). (A) es Nivel 4. (B) es Nivel 3. (C) es Nivel 2.",
        unidad: 3, orden: 102, subtema: "3.3.4 Matriz (Bell & Pavitt)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el nivel más alto (Nivel 4) de Capacidad Tecnológica (Bell & Pavitt)?",
        opciones: { A: "Capacidad de Innovar (Crear I+D) (Nivel 4).", B: "Capacidad de Adaptar (Mejorar) (Nivel 3).", C: "Capacidad de Usar (Operar) (Nivel 2).", D: "Capacidad Básica (Adquirir) (Nivel 1)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Nivel 3. (C) es Nivel 2. (D) es Nivel 1.",
        unidad: 3, orden: 103, subtema: "3.3.4 Matriz (Bell & Pavitt)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Una empresa que solo compra y usa software (SaaS) sin modificarlo, está en Nivel...",
        opciones: { A: "1 (Adquirir) o 2 (Usar).", B: "3 (Adaptar).", C: "4 (Innovar).", D: "0 (No usa)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Adaptar. (C) es Innovar. (D) es falso.",
        unidad: 3, orden: 104, subtema: "3.3.4 Matriz (Bell & Pavitt)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Una empresa (ej. Google) que crea (I+D) nuevas tecnologías (ej. TensorFlow, IA), está en Nivel...",
        opciones: { A: "1 (Adquirir).", B: "2 (Usar).", C: "3: (Adaptar).", D: "4: (Innovar)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es Nivel 1. (B) es Nivel 2. (C) es Nivel 3.",
        unidad: 3, orden: 105, subtema: "3.3.4 Matriz (Bell & Pavitt)", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.4. Interactuar con las partes interesadas (stakeholders)
    {
        pregunta: "¿Qué es un Stakeholder (Parte Interesada)?",
        opciones: { A: "Es solo el Cliente.", B: "Es solo el Empleado.", C: "Es cualquier persona o grupo que afecta o es afectado por la organización.", D: "Es solo el Accionista (Stockholder)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Externo. (B) es Interno. (D) es Interno (o Externo).",
        unidad: 3, orden: 106, subtema: "3.4 Interactuar con stakeholders", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es la diferencia entre Stakeholder (Interesado) y Stockholder (Accionista)?",
        opciones: { A: "Son lo mismo.", B: "Stockholder (Accionista) posee (tiene acciones) la empresa; Stakeholder (Interesado) tiene interés (le afecta).", C: "Stakeholder posee; Stockholder tiene interés.", D: "Stockholder (Empleado); Stakeholder (Cliente)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso.",
        unidad: 3, orden: 107, subtema: "3.4 Interactuar con stakeholders", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Por qué es importante interactuar (gestionar) con los Stakeholders?",
        opciones: { A: "Para ignorar sus necesidades (Mala práctica).", B: "Para entender (alinear) sus expectativas y necesidades (Intereses).", C: "Para imponer nuestra voluntad.", D: "Para venderles más (Marketing)." },
        respuesta_respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es mala práctica. (C) es mala práctica. (D) es Marketing (un *tipo* de (B)).",
        unidad: 3, orden: 108, subtema: "3.4 Interactuar con stakeholders", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Matriz de Poder/Interés (Power/Interest Grid) se usa para:",
        opciones: { A: "Clasificar a los Stakeholders y definir la estrategia de comunicación.", B: "Clasificar el FODA.", C: "Clasificar el BSC.", D: "Clasificar la Cadena de Valor." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es FODA. (C) es BSC. (D) es Porter.",
        unidad: 3, orden: 109, subtema: "3.4 Interactuar con stakeholders", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "En la Matriz Poder/Interés, un stakeholder con Alto Poder y Alto Interés (ej. Sponsor) debe ser:",
        opciones: { A: "Gestionado de Cerca (Manage Closely).", B: "Mantenido Satisfecho (Keep Satisfied).", C: "Mantenido Informado (Keep Informed).", D: "Monitoreado (Monitor)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es Alto Poder / Bajo Interés. (C) es Bajo Poder / Alto Interés. (D) es Bajo Poder / Bajo Interés.",
        unidad: 3, orden: 110, subtema: "3.4 Interactuar con stakeholders", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.4.1. Stakeholders de intereses directos (internos)
    {
        pregunta: "¿Qué es un Stakeholder Interno (Interés Directo)?",
        opciones: { A: "Es alguien fuera de la organización (ej. Cliente, Proveedor, Gobierno).", B: "Es alguien dentro de la organización (ej. Empleados, Gerentes, Dueños).", C: "Es la competencia.", D: "Es la sociedad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Externo. (C) es Externo. (D) es Externo.",
        unidad: 3, orden: 111, subtema: "3.4.1 Stakeholders (Internos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Los Empleados (Employees) son Stakeholders Internos.",
        opciones: { A: "Verdadero.", B: "Falso, son Externos.", C: "Falso, son Proveedores.", D: "Falso, son Clientes." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 112, subtema: "3.4.1 Stakeholders (Internos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Los Gerentes (Managers) y Directores (Executives) son Stakeholders Internos.",
        opciones: { A: "Verdadero.", B: "Falso, son Externos.", C: "Falso, son Proveedores.", D: "Falso, son Clientes." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 113, subtema: "3.4.1 Stakeholders (Internos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Los Dueños (Owners) o Accionistas (Stockholders) son Stakeholders Internos (o Conectados).",
        opciones: { A: "Verdadero.", B: "Falso, son Externos.", C: "Falso, son Proveedores.", D: "Falso, son Clientes." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 114, subtema: "3.4.1 Stakeholders (Internos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El interés (interés directo) *principal* de los Empleados (Internos) es:",
        opciones: { A: "La Rentabilidad (Ganancia) (Dueños).", B: "La Calidad (Cliente).", C: "El Salario, Estabilidad Laboral y Desarrollo Profesional.", D: "El Cumplimiento (Gobierno)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Dueños. (B) es Cliente. (D) es Gobierno.",
        unidad: 3, orden: 115, subtema: "3.4.1 Stakeholders (Internos)", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.4.2. Stakeholders de intereses indirectos (externos)
    {
        pregunta: "¿Qué es un Stakeholder Externo (Interés Indirecto)?",
        opciones: { A: "Es alguien dentro de la organización (ej. Empleado).", B: "Es alguien fuera de la organización (ej. Cliente, Proveedor, Gobierno, Sociedad).", C: "Es el Gerente.", D: "Es el Dueño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Interno. (C) es Interno. (D) es Interno.",
        unidad: 3, orden: 116, subtema: "3.4.2 Stakeholders (Externos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Los Clientes (Customers) son Stakeholders Externos.",
        opciones: { A: "Verdadero.", B: "Falso, son Internos.", C: "Falso, son Gerentes.", D: "Falso, son Empleados." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son Internos.",
        unidad: 3, orden: 117, subtema: "3.4.2 Stakeholders (Externos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "Los Proveedores (Suppliers) son Stakeholders Externos.",
        opciones: { A: "Verdadero.", B: "Falso, son Internos.", C: "Falso, son Gerentes.", D: "Falso, son Empleados." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son Internos.",
        unidad: 3, orden: 118, subtema: "3.4.2 Stakeholders (Externos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "El Gobierno (Reguladores) y la Sociedad (Comunidad) son Stakeholders Externos.",
        opciones: { A: "Verdadero.", B: "Falso, son Internos.", C: "Falso, son Gerentes.", D: "Falso, son Empleados." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son Internos.",
        unidad: 3, orden: 119, subtema: "3.4.2 Stakeholders (Externos)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Competencia (Competitors) es un Stakeholder Externo.",
        opciones: { A: "Verdadero.", B: "Falso, es Interno.", C: "Falso, es Empleado.", D: "Falso, es Gerente." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son Internos.",
        unidad: 3, orden: 120, subtema: "3.4.2 Stakeholders (Externos)", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.5. Inteligencia cognitiva
    {
        pregunta: "¿Qué es la Inteligencia Cognitiva (en el contexto de IA)?",
        opciones: { A: "Es la Inteligencia Emocional (Sentimientos).", B: "Es la Inteligencia Física (Movimiento).", C: "Es la Inteligencia (IA) que simula los procesos de pensamiento humanos (ej. razonamiento, aprendizaje, lenguaje).", D: "Es la Inteligencia de Negocios (BI) (Reportes)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Emocional. (B) es Física. (D) es BI.",
        unidad: 3, orden: 121, subtema: "3.5 Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Inteligencia Cognitiva (IA) impacta el Aprendizaje Organizacional al...",
        opciones: { A: "Automatizar la extracción y análisis del Conocimiento Explícito (Big Data).", B: "Reemplazar la intuición (Conocimiento Tácito).", C: "Crear nuevos conocimientos (insights) (IA Generativa).", D: "A y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es Análisis. (C) es Generación. (B) es falso (la aumenta, no la reemplaza).",
        unidad: 3, orden: 122, subtema: "3.5 Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué tecnología (IA) se usa para entender (procesar) lenguaje humano (Conocimiento Explícito/Tácito)?",
        opciones: { A: "Procesamiento de Lenguaje Natural (NLP).", B: "Visión Computacional (Computer Vision - CV).", C: "Sistemas Expertos (Expert Systems).", D: "Redes Neuronales Convolucionales (CNN)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Imágenes. (C) es Reglas. (D) es Imágenes.",
        unidad: 3, orden: 123, subtema: "3.5 Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué tecnología (IA) se usa para encontrar patrones (conocimiento) en grandes bases de datos?",
        opciones: { A: "Minería de Datos (Data Mining) (Machine Learning).", B: "Visión Computacional (CV).", C: "Procesamiento de Lenguaje Natural (NLP).", D: "Bases de Datos (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Imágenes. (C) es Texto. (D) es Almacenamiento.",
        unidad: 3, orden: 124, subtema: "3.5 Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Inteligencia Cognitiva (IA) puede crear una organización más lenta (menos adaptable).",
        opciones: { A: "Verdadero.", B: "Falso (crea una organización más rápida (ágil) y más inteligente (basada en datos)).", C: "Verdadero (es muy cara).", D: "Verdadero (es muy compleja)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son desventajas, no impacto (A).",
        unidad: 3, orden: 125, subtema: "3.5 Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },

    // 3.6. Multiculturalidad en el desarrollo organizacional
    {
        pregunta: "¿Qué es la Multiculturalidad en una organización?",
        opciones: { A: "Es tener empleados de *una sola* cultura (Monocultural).", B: "Es tener (la coexistencia) empleados de *diversas* culturas (nacionalidades, etnias, valores) dentro de la misma empresa.", C: "Es ignorar la cultura.", D: "Es solo hablar diferentes idiomas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Monocultural. (C) es mala práctica. (D) es un *síntoma* de (B).",
        unidad: 3, orden: 126, subtema: "3.6 Multiculturalidad", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es la Interculturalidad (a diferencia de Multiculturalidad)?",
        opciones: { A: "Es solo la coexistencia (Multiculturalidad).", B: "Es la interacción (diálogo, intercambio) positiva y respetuosa *entre* las culturas (Interculturalidad).", C: "Es ignorar la cultura.", D: "Es asimilar (borrar) las culturas (Asimilación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Multiculturalidad. (C) es mala práctica. (D) es Asimilación.",
        unidad: 3, orden: 127, subtema: "3.6 Multiculturalidad", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es la *ventaja* de la Multiculturalidad en el Desarrollo Organizacional?",
        opciones: { A: "Genera más conflictos (Desventaja).", B: "Genera diversidad de pensamiento, innovación y creatividad (Ventaja).", C: "Genera Groupthink (Pensamiento Grupal).", D: "Genera comunicación más fácil." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Desventaja. (C) es lo opuesto. (D) es falso (es más difícil).",
        unidad: 3, orden: 128, subtema: "3.6 Multiculturalidad", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es la *desventaja* (riesgo) de la Multiculturalidad?",
        opciones: { A: "La Diversidad de Pensamiento (Ventaja).", B: "La Innovación (Ventaja).", C: "Las barreras de comunicación (idioma, estilo) y potenciales conflictos (choques) culturales.", D: "La Facilidad de comunicación." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Ventaja. (B) es Ventaja. (D) es falso.",
        unidad: 3, orden: 129, subtema: "3.6 Multiculturalidad", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "La Inteligencia Cultural (Cultural Quotient - CQ) es la habilidad de funcionar efectivamente en contextos multiculturales.",
        opciones: { A: "Verdadero.", B: "Falso, es Inteligencia Emocional (EQ).", C: "Falso, es Inteligencia Cognitiva (IQ).", D: "Falso, es Inteligencia Artificial (AI)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es EQ. (C) es IQ. (D) es AI.",
        unidad: 3, orden: 130, subtema: "3.6 Multiculturalidad", tituloUnidad: "Aprendizaje organizacional"
    },
    // --- UNIDAD 4: Normativa y responsabilidad organizacional ---

    // 4.1. Contratos de trabajo
    {
        pregunta: "¿Qué es un Contrato de Trabajo?",
        opciones: { A: "Es el acuerdo (verbal o escrito) por el cual una persona (trabajador) se obliga a prestar un servicio subordinado a otra (patrón) a cambio de un salario.", B: "Es el Plan Estratégico de la empresa.", C: "Es el Organigrama de la empresa.", D: "Es el Análisis FODA." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Estrategia. (C) es Estructura. (D) es Análisis.",
        unidad: 4, orden: 131, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "En México, ¿qué Ley (principal) regula los Contratos de Trabajo?",
        opciones: { A: "El Código de Comercio.", B: "La Ley Federal del Trabajo (LFT).", C: "El Código Penal.", D: "El Código Civil." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Mercantil. (C) es Penal. (D) es Civil.",
        unidad: 4, orden: 132, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cuáles son los elementos esenciales de un Contrato de Trabajo (relación laboral)?",
        opciones: { A: "La prestación de un trabajo personal.", B: "La subordinación (dependencia) (recibir órdenes).", C: "El pago de un salario (remuneración).", D: "Todas las anteriores (A, B y C)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son esenciales.",
        unidad: 4, orden: 133, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es un Contrato Colectivo (vs Individual)?",
        opciones: { A: "Es el celebrado entre un trabajador y un patrón.", B: "Es el celebrado entre un sindicato y un patrón (o varios).", C: "Es el celebrado entre un patrón y el gobierno.", D: "Es el celebrado entre un cliente y un proveedor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Individual. (C) y (D) son incorrectos.",
        unidad: 4, orden: 134, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es la Terminación vs Suspensión de un Contrato?",
        opciones: { A: "Terminación (fin) disuelve el vínculo; Suspensión (pausa) no lo disuelve (ej. incapacidad).", B: "Terminación (pausa); Suspensión (fin).", C: "Son lo mismo.", D: "Terminación (ilegal); Suspensión (legal)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es falso (ambas son legales (reguladas)).",
        unidad: 4, orden: 135, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // 4.2. Códigos de ética y conducta profesional
    {
        pregunta: "¿Qué es un Código de Ética?",
        opciones: { A: "Es un documento (guía) que establece los principios y valores (lo bueno/malo) que rigen el comportamiento de una organización.", B: "Es un documento legal (Ley Federal del Trabajo).", C: "Es un documento financiero (Presupuesto).", D: "Es un documento estratégico (Misión/Visión)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Ley. (C) es Finanzas. (D) es Estrategia.",
        unidad: 4, orden: 136, subtema: "4.2 Códigos de ética y conducta", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es un Código de Conducta?",
        opciones: { A: "Es lo mismo que un Código de Ética.", B: "Es un documento (más específico) que traduce la Ética (principios) en reglas y comportamientos esperados (el qué hacer y qué no hacer).", C: "Es solo para clientes.", D: "Es solo para proveedores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (Ética = principios; Conducta = reglas). (C) y (D) son falsos (es interno).",
        unidad: 4, orden: 137, subtema: "4.2 Códigos de ética y conducta", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cuál es el propósito *principal* de un Código de Ética?",
        opciones: { A: "Proveer una guía (marco) para la toma de decisiones éticas y construir confianza.", B: "Garantizar (100%) que nadie cometa errores.", C: "Reemplazar la ley (Legal).", D: "Reemplazar la Misión (Estrategia)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (no garantiza). (C) es falso (complementa). (D) es falso (complementa).",
        unidad: 4, orden: 138, subtema: "4.2 Códigos de ética y conducta", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es la Conducta Profesional?",
        opciones: { A: "Es el comportamiento (actitud, acciones, valores) esperado de un miembro de una profesión (ej. Ingeniero, Médico).", B: "Es solo saber la técnica (Conocimiento).", C: "Es solo tener el título (Licencia).", D: "Es solo ganar dinero (Finanzas)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es incompleto. (C) es Licencia. (D) es Finanzas.",
        unidad: 4, orden: 139, subtema: "4.2 Códigos de ética y conducta", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "Un Conflicto de Interés (Conflict of Interest) es un problema ético y de conducta.",
        opciones: { A: "Verdadero.", B: "Falso, es un problema financiero.", C: "Falso, es un problema técnico.", D: "Falso, es un problema social." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 140, subtema: "4.2 Códigos de ética y conducta", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // 4.3. Asuntos y consideraciones sociales, legales, históricas y profesionales
    {
        pregunta: "¿Qué es un Asunto Legal (Legal Issue) en DO?",
        opciones: { A: "Es cumplir con las leyes (ej. LFT, Protección de Datos, Contratos).", B: "Es ignorar las leyes.", C: "Es cumplir con la ética (Ética).", D: "Es cumplir con la sociedad (Social)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es ilegal. (C) es Ética. (D) es Social.",
        unidad: 4, orden: 141, subtema: "4.3 Asuntos (Soc, Leg, Hist, Prof)", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es un Asunto Social (Social Issue) en DO?",
        opciones: { A: "Es maximizar la ganancia (Financiero).", B: "Es la Responsabilidad Social Corporativa (RSC) (el impacto de la empresa en la sociedad y el medio ambiente).", C: "Es cumplir la ley (Legal).", D: "Es ignorar la sociedad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Financiero. (C) es Legal. (D) es mala práctica.",
        unidad: 4, orden: 142, subtema: "4.3 Asuntos (Soc, Leg, Hist, Prof)", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es un Asunto Profesional (Professional Issue) en DO?",
        opciones: { A: "Es cómo la organización gestiona la competencia, ética, certificación y desarrollo de sus profesionales (Capital Humano).", B: "Es cómo la organización gestiona la ley (Legal).", C: "Es cómo la organización gestiona la sociedad (Social).", D: "Es cómo la organización gestiona la historia (Histórico)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Legal. (C) es Social. (D) es Histórico.",
        unidad: 4, orden: 143, subtema: "4.3 Asuntos (Soc, Leg, Hist, Prof)", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es un Asunto Histórico (Historical Issue) en DO?",
        opciones: { A: "Es cómo la historia (pasado, cultura fundacional) de la organización impacta su presente y futuro (inercias, valores).", B: "Es ignorar la historia.", C: "Es predecir el futuro (Pronóstico).", D: "Es analizar el presente (Diagnóstico)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es mala práctica. (C) es Pronóstico. (D) es Diagnóstico.",
        unidad: 4, orden: 144, subtema: "4.3 Asuntos (Soc, Leg, Hist, Prof)", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "La Privacidad de Datos (Data Privacy) (ej. GDPR, LFPDPPP) es un Asunto Legal y Social *crítico* para empresas de TI.",
        opciones: { A: "Verdadero.", B: "Falso, es solo Histórico.", C: "Falso, es solo Profesional.", D: "Falso, es solo Financiero." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 145, subtema: "4.3 Asuntos (Soc, Leg, Hist, Prof)", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // 4.4. La naturaleza y el papel de los estándares de ingeniería de software
    {
        pregunta: "¿Cuál es la naturaleza de un Estándar de Ingeniería de Software (ej. ISO, IEEE)?",
        opciones: { A: "Es una opinión (subjetiva) individual.", B: "Es un documento (formal) basado en consenso (industria/expertos) que define buenas prácticas.", C: "Es un lenguaje (Python).", D: "Es una herramienta (Jira)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es subjetivo. (C) es lenguaje. (D) es herramienta.",
        unidad: 4, orden: 146, subtema: "4.4 Naturaleza/papel estándares SE", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cuál es el papel (propósito) *principal* de los Estándares de Ing. de Software?",
        opciones: { A: "Es aumentar la calidad, interoperabilidad y consistencia (reducir defectos).", B: "Es aumentar la velocidad (rapidez).", C: "Es reducir el costo (directamente).", D: "Es reducir la innovación (rigidez)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (a veces la ralentizan a corto plazo). (C) es falso (aumentan costo a corto plazo, lo reducen a largo). (D) es falso (es un riesgo, no el papel).",
        unidad: 4, orden: 147, subtema: "4.4 Naturaleza/papel estándares SE", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "El estándar IEEE 730 (SQAP) define el papel (rol) del proceso de SQA.",
        opciones: { A: "Verdadero.", B: "Falso, define Redes (802.11).", C: "Falso, define Gestión de Calidad (ISO 9001).", D: "Falso, define Ciclo de Vida (ISO 12207)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Redes. (C) es QMS. (D) es SDLC.",
        unidad: 4, orden: 148, subtema: "4.4 Naturaleza/papel estándares SE", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "El estándar ISO/IEC 12207 define el papel (rol) de los Procesos del Ciclo de Vida (SDLC).",
        opciones: { A: "Verdadero.", B: "Falso, define Redes (802.11).", C: "Falso, define Gestión de Calidad (ISO 9001).", D: "Falso, define Plan SQA (IEEE 730)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Redes. (C) es QMS. (D) es SQAP.",
        unidad: 4, orden: 149, subtema: "4.4 Naturaleza/papel estándares SE", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "Los Estándares (ej. ISO) son obligatorios (ley), mientras que las Convenciones (equipo) son opcionales.",
        opciones: { A: "Verdadero.", B: "Falso, los Estándares (ISO/IEEE) son voluntarios (a menos que un contrato o ley los exija).", C: "Falso, las Convenciones son obligatorias.", D: "Falso, ambos son obligatorios." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (son voluntarios). (C) es falso (son internos). (D) es falso.",
        unidad: 4, orden: 150, subtema: "4.4 Naturaleza/papel estándares SE", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // 4.5. Acreditación, certificación y licenciamiento
    {
        pregunta: "¿Qué es Acreditación (Accreditation)?",
        opciones: { A: "Es reconocer la competencia de una persona (Certificación).", B: "Es reconocer (validar) la competencia de una organización (ej. una Universidad, un organismo certificador).", C: "Es dar permiso legal (Licenciamiento).", D: "Es graduarse (Título)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Certificación. (C) es Licencia. (D) es Título.",
        unidad: 4, orden: 151, subtema: "4.5 Acreditación, certificación, licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es Certificación (Certification)?",
        opciones: { A: "Es reconocer la competencia de una organización (Acreditación).", B: "Es demostrar (mediante examen o auditoría) que una persona (ej. PMP, CSM) o proceso (ej. ISO 9001) cumple un estándar.", C: "Es dar permiso legal (Licenciamiento).", D: "Es graduarse (Título)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Acreditación. (C) es Licencia. (D) es Título.",
        unidad: 4, orden: 152, subtema: "4.5 Acreditación, certificación, licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es Licenciamiento (Licensure)?",
        opciones: { A: "Es reconocer la competencia (Certificación).", B: "Es reconocer la institución (Acreditación).", C: "Es el permiso (obligatorio) otorgado por el gobierno (Ley) para ejercer una profesión (ej. Médico, Abogado).", D: "Es graduarse (Título)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Certificación. (B) es Acreditación. (D) es Título.",
        unidad: 4, orden: 153, subtema: "4.5 Acreditación, certificación, licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "En Ingeniería de Software (actualmente), ¿qué es lo común?",
        opciones: { A: "La Licencia (obligatoria) es común.", B: "La Certificación (voluntaria) (ej. PMP, CSM, AWS Certified) es común.", C: "La Acreditación (institucional) es común.", D: "Nada es común." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (generalmente no hay licencia). (C) es para la Universidad. (D) es falso.",
        unidad: 4, orden: 154, subtema: "4.5 Acreditación, certificación, licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "Una Certificación ISO 9001 es para una persona.",
        opciones: { A: "Verdadero.", B: "Falso, es para una organización (empresa) (demuestra que su proceso cumple el estándar).", C: "Falso, es para un producto.", D: "Falso, es para una licencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (PMP, CSM son para personas). (C) es falso. (D) es falso.",
        unidad: 4, orden: 155, subtema: "4.5 Acreditación, certificación, licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // 4.6. El impacto económico del software
    {
        pregunta: "¿Cuál es el impacto económico *positivo* del software?",
        opciones: { A: "Aumenta la Productividad, Automatiza tareas, Crea nuevos mercados (ej. SaaS, Apps).", B: "Es un costo hundido (Sunk Cost).", C: "Genera desempleo (Impacto Negativo).", D: "Genera riesgos de seguridad (Impacto Negativo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) es negativo. (D) es negativo.",
        unidad: 4, orden: 156, subtema: "4.6 El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cuál es el impacto económico *negativo* (costo) del software?",
        opciones: { A: "El Costo Total de Propiedad (TCO) (Adquisición + Mantenimiento).", B: "El Costo de la Mala Calidad (Bugs, Fallos).", C: "La Obsolescencia Tecnológica.", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son costos/impactos negativos.",
        unidad: 4, orden: 157, subtema: "4.6 El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "La Industria del Software (PBTs) se caracteriza (económicamente) por:",
        opciones: { A: "Alto Costo Inicial (I+D) y Bajo Costo Marginal (Escalabilidad).", B: "Bajo Costo Inicial y Alto Costo Marginal (Manufactura).", C: "Bajo Costo Inicial y Bajo Costo Marginal.", D: "Alto Costo Inicial y Alto Costo Marginal." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es Manufactura. (C) es falso. (D) es falso.",
        unidad: 4, orden: 158, subtema: "4.6 El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es el Impacto Económico de un Bug (Defecto) en Producción (Fallo Externo)?",
        opciones: { A: "Es mínimo (casi cero).", B: "Es muy alto (Pérdida de Ventas, Reputación, Costos de Soporte y Arreglo).", C: "Es positivo (genera trabajo).", D: "Es solo técnico (no económico)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 4, orden: 159, subtema: "4.6 El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "El Software (ej. Plataformas SaaS) impacta la economía al crear nuevos modelos de negocio (ej. Economía Colaborativa - Sharing Economy).",
        opciones: { A: "Verdadero (ej. Uber, Airbnb).", B: "Falso (no crea nuevos modelos).", C: "Falso (es solo automatización).", D: "Falso (es solo costo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 160, subtema: "4.6 El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    }
];