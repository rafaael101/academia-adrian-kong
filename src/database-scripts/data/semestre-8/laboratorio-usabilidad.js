// ID del curso
export const ID_LABORATORIO_USABILIDAD = "laboratorio-usabilidad";

// Array de preguntas (Comenzando desde la pregunta 1)
export const preguntasLaboratorioUsabilidad = [
    // --- UNIDAD 1: Interacción Humano Computadora ---

    // 1.1 Conceptos básicos de Interacción Humano Computadora (Tema independiente)
    {
        pregunta: "¿Qué significa el acrónimo IHC (HCI en inglés)?",
        opciones: { A: "Instrucción de Hardware Complejo.", B: "Interacción Humano Computadora (Human-Computer Interaction).", C: "Interfaz de Herramientas de Cómputo.", D: "Información Histórica Centralizada." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La IHC es la disciplina que estudia cómo interactúan las personas (usuarios) con los sistemas informáticos.",
        unidad: 1, orden: 1, subtema: "1.1 Conceptos básicos de Interacción Humano Computadora", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de la Interacción Humano Computadora (IHC)?",
        opciones: { A: "Aumentar la complejidad de uso.", B: "Mejorar la interacción entre usuarios y computadoras diseñando sistemas útiles, eficientes y satisfactorios.", C: "Eliminar al usuario de la ecuación.", D: "Maximizar los costos de desarrollo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La IHC se enfoca en la experiencia del usuario para lograr efectividad y bienestar.",
        unidad: 1, orden: 2, subtema: "1.1 Conceptos básicos de Interacción Humano Computadora", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Qué característica (o atributo) principal se mide en el ámbito de la IHC?",
        opciones: { A: "La velocidad de Internet.", B: "La Usabilidad (Ease of Use) y Experiencia de Usuario (UX).", C: "La cantidad de líneas de código.", D: "El color de la pantalla." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Usabilidad mide la efectividad, eficiencia y satisfacción con que los usuarios logran sus objetivos con el sistema.",
        unidad: 1, orden: 3, subtema: "1.1 Conceptos básicos de Interacción Humano Computadora", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La IHC es una disciplina interdisciplinaria que incluye conocimientos de:",
        opciones: { A: "Solo Programación.", B: "Ciencias de la Computación, Psicología (Cognitiva), Diseño Gráfico y Ergonomía.", C: "Solo Física nuclear.", D: "Solo Finanzas y Contabilidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se requiere entender tanto la tecnología (Computación) como el comportamiento humano (Psicología) para diseñar interfaces efectivas.",
        unidad: 1, orden: 4, subtema: "1.1 Conceptos básicos de Interacción Humano Computadora", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El Estudio de Modelos de Procesamiento Cognitivo Humano (ej. memoria, atención) es relevante para la IHC porque ayuda a diseñar interfaces que...",
        opciones: { A: "Ignoren las limitaciones humanas.", B: "Se adapten y no sobrecarguen la capacidad mental del usuario.", C: "Solo muestren texto.", D: "Solo requieran fuerza física." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Entender cómo piensa el usuario es la base para crear diseños intuitivos y tolerantes a errores.",
        unidad: 1, orden: 5, subtema: "1.1 Conceptos básicos de Interacción Humano Computadora", tituloUnidad: "Interacción Humano Computadora"
    },

    // 1.1.1 Sistema interactivo (Tema independiente)
    {
        pregunta: "¿Qué define un Sistema Interactivo?",
        opciones: { A: "Es un sistema rígido que no acepta entrada.", B: "Es un sistema informático que permite un intercambio bidireccional de información y control entre el usuario y la computadora.", C: "Es solo un servidor aislado.", D: "Es solo un manual escrito." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El intercambio (input y output) y la capacidad de respuesta en tiempo real son esenciales para ser interactivo.",
        unidad: 1, orden: 6, subtema: "1.1.1 Sistema interactivo", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "Los tres componentes fundamentales de todo Sistema Interactivo son:",
        opciones: { A: "Física, Química y Biología.", B: "Hardware, Software y Datos.", C: "Usuario, Interfaz y Funcionalidad (o Núcleo del Sistema).", D: "Ventas, Marketing y Finanzas." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Estos tres elementos interactúan para ejecutar las tareas (Funcionalidad) a través de un medio (Interfaz) para alguien (Usuario).",
        unidad: 1, orden: 7, subtema: "1.1.1 Sistema interactivo", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Qué componente actúa como el puente (bridge) de comunicación entre el Usuario y la Funcionalidad (Sistema Interno)?",
        opciones: { A: "El Servidor físico.", B: "La Interfaz (Gráfica, de Voz, Táctil, etc.).", C: "La base de datos.", D: "El Lenguaje de programación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Interfaz traduce las acciones del usuario a instrucciones de sistema y viceversa.",
        unidad: 1, orden: 8, subtema: "1.1.1 Sistema interactivo", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La capacidad de un Sistema Interactivo de adaptarse (personalizarse) al contexto y preferencias del usuario es un atributo de...",
        opciones: { A: "Rigidez.", B: "Flexibilidad y Usabilidad Avanzada.", C: "Inutilidad.", D: "Estandarización total." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los sistemas avanzados permiten personalización (ej. temas, accesos rápidos, idioma) mejorando la satisfacción y eficiencia.",
        unidad: 1, orden: 9, subtema: "1.1.1 Sistema interactivo", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Cuál rol juega la latencia (tiempo de respuesta) en la experiencia de un Sistema Interactivo?",
        opciones: { A: "Una latencia alta (lenta) mejora la satisfacción.", B: "Una latencia baja (rápida) es crítica para la eficiencia y satisfacción del usuario.", C: "La latencia es irrelevante.", D: "Una latencia alta previene errores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los usuarios esperan respuestas inmediatas (o cercanas a inmediatas); un retraso significativo afecta negativamente la Usabilidad.",
        unidad: 1, orden: 10, subtema: "1.1.1 Sistema interactivo", tituloUnidad: "Interacción Humano Computadora"
    },

    // 1.1.1.1 Usuario (Tema independiente)
    {
        pregunta: "En el contexto de IHC, el Usuario se define como:",
        opciones: { A: "La máquina que ejecuta el código.", B: "La persona que interactúa (activa o pasivamente) con el sistema para lograr una meta específica.", C: "El programador que creó el sistema.", D: "El cliente que pagó por el sistema (solamente)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Usuario es el agente humano cuyas necesidades y capacidades deben guiar el diseño.",
        unidad: 1, orden: 11, subtema: "1.1.1.1 Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Por qué es crítico conocer las características (ej. edad, experiencia, cultura) del Usuario antes de diseñar un sistema?",
        opciones: { A: "Para hacer el diseño universal (igual para todos).", B: "Para adaptar la interfaz y la funcionalidad a sus necesidades y limitaciones (Diseño Centrado en el Usuario).", C: "Para ignorar sus necesidades.", D: "Para aumentar el costo de desarrollo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Un diseño no adaptado a la audiencia meta resultará en baja Usabilidad y abandono.",
        unidad: 1, orden: 12, subtema: "1.1.1.1 Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Cuál es el papel de las diferencias individuales (ej. discapacidades, preferencias) en el diseño para el Usuario?",
        opciones: { A: "Deben ser ignoradas (Diseño rígido).", B: "Deben ser consideradas (Accesibilidad) para garantizar que el sistema pueda ser usado por la mayor cantidad de personas.", C: "Solo importan en hardware.", D: "Solo importan en juegos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Accesibilidad es una dimensión fundamental de la Usabilidad y Usosidad (Utility).",
        unidad: 1, orden: 13, subtema: "1.1.1.1 Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La carga cognitiva (Cognitive Load) se refiere a...",
        opciones: { A: "El peso físico de la computadora.", B: "El esfuerzo mental que el usuario debe realizar para entender y operar el sistema.", C: "La cantidad de datos transferidos.", D: "La velocidad de procesamiento del CPU." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un buen diseño minimiza la carga cognitiva (ej. interfaz simple, nombres claros), mejorando la eficiencia.",
        unidad: 1, orden: 14, subtema: "1.1.1.1 Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El modelo mental (Mental Model) del Usuario es...",
        opciones: { A: "El código fuente del sistema.", B: "La imagen interna (creencia) que tiene el usuario sobre cómo funciona el sistema (que guía su interacción).", C: "La documentación oficial del sistema.", D: "La funcionalidad interna del servidor." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). El diseño debe alinearse (ser consistente) con el modelo mental esperado del usuario para ser intuitivo.",
        unidad: 1, orden: 15, subtema: "1.1.1.1 Usuario", tituloUnidad: "Interacción Humano Computadora"
    },

    // 1.1.1.2 Interfaz Gráfica (Tema independiente)
    {
        pregunta: "¿Qué es una Interfaz Gráfica de Usuario (GUI)?",
        opciones: { A: "Es solo la línea de comandos (CLI).", B: "Es el componente visual (gráficos, iconos, ventanas, botones) que permite al usuario interactuar con el sistema (en lugar de texto).", C: "Es el código binario.", D: "Es el servidor físico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La GUI popularizó la computación personal al hacerla más intuitiva y accesible que la CLI.",
        unidad: 1, orden: 16, subtema: "1.1.1.2 Interfaz Gráfica", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El diseño de la Interfaz Gráfica debe seguir principios de...",
        opciones: { A: "Inconsistencia y aleatoriedad.", B: "Consistencia (misma apariencia/función en elementos similares), Retroalimentación (feedback) y Navegación Clara.", C: "Sobrecarga visual (muchos colores).", D: "Complejidad intencional." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La consistencia reduce la curva de aprendizaje y los errores. La retroalimentación asegura que el usuario sepa lo que está pasando.",
        unidad: 1, orden: 17, subtema: "1.1.1.2 Interfaz Gráfica", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Qué elemento proporciona Retroalimentación (Feedback) al Usuario después de una acción?",
        opciones: { A: "Una base de datos oculta.", B: "Mensajes de éxito/error, cambios de color de botones o indicadores de progreso.", C: "El código fuente.", D: "Un documento externo de ayuda." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La retroalimentación inmediata es vital para mantener la confianza y guiar la interacción.",
        unidad: 1, orden: 18, subtema: "1.1.1.2 Interfaz Gráfica", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El uso efectivo de Metáforas (ej. Carpeta, Escritorio, Papelera de Reciclaje) en la GUI ayuda a...",
        opciones: { A: "Confundir al usuario.", B: "Alinear el modelo mental del usuario con el sistema (haciéndolo intuitivo).", C: "Aumentar la carga cognitiva.", D: "Hacer el sistema más lento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las metáforas toman objetos familiares del mundo real y los aplican al mundo digital, reduciendo la necesidad de aprendizaje.",
        unidad: 1, orden: 19, subtema: "1.1.1.2 Interfaz Gráfica", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El diseño Responsivo (Responsive Design) de una Interfaz es aquel que:",
        opciones: { A: "Solo funciona en escritorio.", B: "Adapta su apariencia y disposición (layout) fluidamente a diferentes tamaños de pantalla (móvil, tablet, escritorio).", C: "Muestra solo texto.", D: "Requiere hardware específico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). En la era de dispositivos móviles, la capacidad de adaptación es vital para la Usabilidad multidispositivo.",
        unidad: 1, orden: 20, subtema: "1.1.1.2 Interfaz Gráfica", tituloUnidad: "Interacción Humano Computadora"
    },

    // 1.1.1.3 Funcionalidad (Tema independiente)
    {
        pregunta: "¿Qué define la Funcionalidad de un Sistema Interactivo?",
        opciones: { A: "Es cómo se ve (Interfaz Gráfica).", B: "Es lo que el sistema hace (las tareas, operaciones y servicios que provee al usuario).", C: "Es quién lo usa (Usuario).", D: "Es dónde está alojado (Servidor)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Funcionalidad responde a la pregunta de la Utilidad (Utility): ¿Resuelve el sistema el problema del usuario?",
        unidad: 1, orden: 21, subtema: "1.1.1.3 Funcionalidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La Funcionalidad de un sistema debe estar alineada con...",
        opciones: { A: "Los gustos del programador.", B: "Los Objetivos y Necesidades reales de la audiencia meta (Usuario).", C: "La moda actual de diseño.", D: "Un lenguaje de programación obsoleto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Si el sistema no hace lo que el usuario necesita, no es útil, independientemente de su Usabilidad.",
        unidad: 1, orden: 22, subtema: "1.1.1.3 Funcionalidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Cuál es la relación entre Funcionalidad y Usabilidad?",
        opciones: { A: "Son lo mismo.", B: "Funcionalidad (Utilidad) es el QUÉ hace el sistema; Usabilidad es el CÓMO de fácil es hacerlo. Ambos son necesarios.", C: "Usabilidad es más importante (siempre).", D: "Funcionalidad es irrelevante." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un sistema funcional pero inusable será rechazado; un sistema usable pero inútil tampoco servirá.",
        unidad: 1, orden: 23, subtema: "1.1.1.3 Funcionalidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El Análisis de Tareas (Task Analysis) es un método de IHC que ayuda a definir la Funcionalidad...",
        opciones: { A: "Final y rígida.", B: "Necesaria al detallar paso por paso cómo el usuario logra una meta (y qué soporte necesita).", C: "Excesiva e inútil.", D: "Solo la Interfaz Gráfica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Análisis de Tareas asegura que la Funcionalidad diseñada se corresponda con el flujo de trabajo real del usuario.",
        unidad: 1, orden: 24, subtema: "1.1.1.3 Funcionalidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "Una buena práctica en el diseño de Funcionalidad es...",
        opciones: { A: "Sobrecargar con muchas funciones ocultas.", B: "Priorizar y enfocarse en la Funcionalidad Núcleo (Core) (lo esencial para el usuario) y eliminar características innecesarias.", C: "Ignorar los errores.", D: "Hacer el sistema inflexible." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Funcionalidad simple y enfocada reduce la complejidad y mejora la Usabilidad.",
        unidad: 1, orden: 25, subtema: "1.1.1.3 Funcionalidad", tituloUnidad: "Interacción Humano Computadora"
    },

    // 1.1.1.4 Usabilidad (Tema independiente)
    {
        pregunta: "¿Cómo define la Norma ISO 9241-11 la Usabilidad?",
        opciones: { A: "La capacidad del sistema de ejecutar código.", B: "El grado en que un producto puede ser usado por usuarios específicos para alcanzar metas con Efectividad, Eficiencia y Satisfacción en un contexto de uso específico.", C: "El color de la interfaz.", D: "El precio del software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Usabilidad no es absoluta; depende del usuario y del contexto.",
        unidad: 1, orden: 26, subtema: "1.1.1.4 Usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La Eficiencia (una métrica de Usabilidad) se refiere a...",
        opciones: { A: "Si el sistema hace lo que debe hacer (Efectividad).", B: "El recurso (tiempo, esfuerzo mental) gastado por el usuario para completar la tarea.", C: "La percepción subjetiva del usuario (Satisfacción).", D: "La velocidad de Internet." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se mide típicamente como tiempo en tarea o pasos requeridos.",
        unidad: 1, orden: 27, subtema: "1.1.1.4 Usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La Efectividad (una métrica de Usabilidad) se refiere a...",
        opciones: { A: "El esfuerzo mental (Eficiencia).", B: "La precisión y completitud con la que los usuarios logran sus metas (ej. tasa de éxito de tareas).", C: "La percepción subjetiva del usuario (Satisfacción).", D: "El costo de hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si el usuario puede o no completar la tarea es la medida fundamental de Efectividad.",
        unidad: 1, orden: 28, subtema: "1.1.1.4 Usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La Satisfacción (una métrica de Usabilidad) se refiere a...",
        opciones: { A: "La velocidad (Eficiencia).", B: "La actitud subjetiva (placer, confort) del usuario hacia el uso del sistema (Experiencia de Usuario).", C: "La tasa de éxito (Efectividad).", D: "La cantidad de errores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Satisfacción es capturada a través de encuestas y observación, influyendo en la adopción del sistema.",
        unidad: 1, orden: 29, subtema: "1.1.1.4 Usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Qué Heurística de Usabilidad (Jakob Nielsen) describe que el sistema siempre debe mantener al usuario informado sobre lo que está sucediendo?",
        opciones: { A: "Flexibilidad y Eficiencia de Uso.", B: "Visibilidad del Estado del Sistema (Visibility of System Status).", C: "Reconocimiento sobre Recuerdo.", D: "Ayuda y Documentación." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Visibilidad implica retroalimentación apropiada en tiempo razonable (ej. barra de progreso, mensaje de carga).",
        unidad: 1, orden: 30, subtema: "1.1.1.4 Usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },

    // 1.1.2 Diseño Centrado en el Usuario (Tema independiente)
    {
        pregunta: "¿Qué significa el concepto de Diseño Centrado en el Usuario (DCU / UCD)?",
        opciones: { A: "Diseñar solo pensando en la tecnología (Capacidades).", B: "Es una filosofía de diseño que coloca al usuario (sus necesidades, limitaciones y contexto) en el centro de todo el proceso de desarrollo.", C: "Diseñar solo pensando en Finanzas.", D: "Ignorar los test de usabilidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El DCU asegura que el producto final sea útil y usable desde la perspectiva del usuario.",
        unidad: 1, orden: 31, subtema: "1.1.2 Diseño Centrado en el Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El proceso de DCU es...",
        opciones: { A: "Lineal (Se hace una sola vez).", B: "Iterativo y cíclico (Se evalúa, diseña y vuelve a evaluar constantemente).", C: "Solo evaluación.", D: "Solo programación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La iteración permite identificar y corregir problemas de Usabilidad tempranamente (más barato).",
        unidad: 1, orden: 32, subtema: "1.1.2 Diseño Centrado en el Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Cuál es la primera fase o actividad clave en el Diseño Centrado en el Usuario?",
        opciones: { A: "Programar el código final.", B: "Entender y Especificar el Contexto de Uso y Requisitos del Usuario.", C: "Diseñar los botones finales.", D: "Vender el producto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Saber quién es el usuario, qué necesita y en qué condiciones trabaja es la base de todo diseño.",
        unidad: 1, orden: 33, subtema: "1.1.2 Diseño Centrado en el Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La Creación de Personas (Personas) (arquetipos de usuario meta) es una herramienta utilizada en el DCU para...",
        opciones: { A: "Ignorar al usuario.", B: "Representar y enfocar al equipo de diseño en las necesidades de usuarios reales.", C: "Definir solo el código.", D: "Evaluar el servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las Personas mantienen la empatía y evitan el diseño personal (diseñar para uno mismo).",
        unidad: 1, orden: 34, subtema: "1.1.2 Diseño Centrado en el Usuario", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "El DCU es relevante porque...",
        opciones: { A: "Aumenta la probabilidad de fracaso.", B: "Aumenta la satisfacción y adopción del usuario, reduciendo los costos de soporte y re-trabajo post-lanzamiento.", C: "Ralentiza el desarrollo.", D: "Requiere menos tiempo de planeación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Invertir en DCU reduce los riesgos comerciales y operativos.",
        unidad: 1, orden: 35, subtema: "1.1.2 Diseño Centrado en el Usuario", tituloUnidad: "Interacción Humano Computadora"
    },

    // 1.1.3 Pruebas de usabilidad (Tema independiente)
    {
        pregunta: "¿Qué es una Prueba de Usabilidad?",
        opciones: { A: "Es solo probar el código (Unit Test).", B: "Es la evaluación sistemática y empírica de un producto interactivo por usuarios reales (o representativos) que ejecutan tareas típicas.", C: "Es solo evaluación experta (Heurística).", D: "Es solo contar los errores de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La prueba revela problemas de Usabilidad que el diseñador no pudo anticipar.",
        unidad: 1, orden: 36, subtema: "1.1.3 Pruebas de usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de una Prueba de Usabilidad?",
        opciones: { A: "Asegurar que el código no tenga bugs (Testing Funcional).", B: "Identificar (descubrir) problemas críticos de Usabilidad para corregirlos en el diseño.", C: "Demostrar que el sistema es perfecto.", D: "Medir la velocidad de Internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El objetivo es mejorar (iterar), no simplemente validar.",
        unidad: 1, orden: 37, subtema: "1.1.3 Pruebas de usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La Evaluación Heurística (Heuristic Evaluation) es un tipo de prueba de Usabilidad que implica a...",
        opciones: { A: "Cientos de usuarios reales.", B: "Expertos en Usabilidad que inspeccionan la interfaz basándose en principios establecidos (Heurísticas).", C: "Solo pruebas automatizadas.", D: "Programadores revisando código." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Evaluación Heurística es rápida y barata, útil para encontrar problemas obvios tempranamente.",
        unidad: 1, orden: 38, subtema: "1.1.3 Pruebas de usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "La regla de oro (Jacob Nielsen) para Pruebas de Usabilidad (formales) sugiere probar con...",
        opciones: { A: "Cientos de usuarios (Para estadística).", B: "Cinco usuarios (Para encontrar alrededor del 85% de los problemas críticos).", C: "Solo un usuario (El diseñador).", D: "Ningún usuario (Solo heurística)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La ley de rendimientos decrecientes sugiere que cinco pruebas son el punto óptimo de costo/beneficio.",
        unidad: 1, orden: 39, subtema: "1.1.3 Pruebas de usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    {
        pregunta: "Los datos cuantitativos típicos que se recopilan durante una Prueba de Usabilidad incluyen...",
        opciones: { A: "Las opiniones subjetivas (Cualitativo).", B: "Tiempo en tarea, Tasa de Éxito de Tarea y Número de Errores.", C: "La altura del usuario.", D: "La cantidad de código escrito." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos datos objetivos permiten medir la Eficiencia y la Efectividad.",
        unidad: 1, orden: 40, subtema: "1.1.3 Pruebas de usabilidad", tituloUnidad: "Interacción Humano Computadora"
    },
    // --- UNIDAD 2: Métodos de evaluación de usabilidad ---

    // 2.1 Método de indagación o sondeo (Tema independiente)
    {
        pregunta: "¿Qué característica define a los Métodos de Indagación (o Sondeo) en la evaluación de Usabilidad?",
        opciones: { A: "Se basan en mediciones objetivas (Tiempo en tarea).", B: "Se basan en obtener datos subjetivos (Cualitativos) directamente del usuario (opiniones, percepciones, actitudes).", C: "Son realizados solo por expertos (Inspección).", D: "Son totalmente automatizados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La indagación busca entender la experiencia subjetiva y las razones detrás de los comportamientos (el Porqué).",
        unidad: 2, orden: 41, subtema: "2.1 Método de indagación o sondeo", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "¿Qué técnica de Indagación permite la recopilación estructurada de opiniones y datos de Satisfacción de grandes grupos de usuarios?",
        opciones: { A: "El Test A/B (Testing).", B: "El Uso de Encuestas o Cuestionarios (ej. SUS - System Usability Scale).", C: "La Evaluación Heurística (Inspección).", D: "El Análisis de Tareas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las encuestas son eficientes para obtener datos cuantitativos (aunque subjetivos) de satisfacción y actitud.",
        unidad: 2, orden: 42, subtema: "2.1 Método de indagación o sondeo", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "¿Qué técnica de Indagación permite una conversación detallada y profunda con un solo usuario (o pequeños grupos) para entender el contexto y sentimientos?",
        opciones: { A: "El Monitoreo Automatizado (Testing).", B: "Las Entrevistas (Individuales o Focus Groups).", C: "La Inspección Experta.", D: "El Análisis Estadístico de Errores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las entrevistas son ricas en datos cualitativos y permiten explorar áreas inesperadas.",
        unidad: 2, orden: 43, subtema: "2.1 Método de indagación o sondeo", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "El Sondeo (Survey) es útil para medir la...",
        opciones: { A: "Usabilidad real (in-situ) del sistema (Testing).", B: "Satisfacción (Subjetiva) y Actitud percibida hacia el producto.", C: "Complejidad de código (Inspección).", D: "Velocidad de CPU." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los sondeos capturan cómo se siente el usuario y qué piensa de la Experiencia general.",
        unidad: 2, orden: 44, subtema: "2.1 Método de indagación o sondeo", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "Una desventaja clave de los Métodos de Indagación es...",
        opciones: { A: "Son muy objetivos (Ventaja).", B: "Son subjetivos (Dependen de lo que el usuario dice, no de lo que hace) y pueden estar sesgados.", C: "Son muy caros y lentos (Depende).", D: "Son poco útiles para UX." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La diferencia entre lo que se dice y lo que se hace (sesgo) es un riesgo frecuente que requiere combinar con métodos objetivos.",
        unidad: 2, orden: 45, subtema: "2.1 Método de indagación o sondeo", tituloUnidad: "Métodos de evaluación de usabilidad"
    },

    // 2.2 Método de inspección (Tema independiente)
    {
        pregunta: "¿Qué característica define a los Métodos de Inspección en la evaluación de Usabilidad?",
        opciones: { A: "Se basan en pruebas con usuarios reales (Testing).", B: "Se basan en la evaluación sistemática de la interfaz por Expertos (o Inspectores), basada en principios o heurísticas.", C: "Se basan en entrevistas (Indagación).", D: "Se basan en análisis estadístico de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los métodos de inspección son rápidos y económicos para encontrar problemas obvios sin involucrar usuarios.",
        unidad: 2, orden: 46, subtema: "2.2 Método de inspección", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "¿Cuál es el método de Inspección más conocido y utilizado?",
        opciones: { A: "El Test A/B (Testing).", B: "La Evaluación Heurística (Heuristic Evaluation).", C: "El Focus Group (Indagación).", D: "El Análisis de Carga Cognitiva." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Evaluación Heurística utiliza reglas (ej. Visibilidad del Estado, Consistencia) para identificar violaciones de Usabilidad.",
        unidad: 2, orden: 47, subtema: "2.2 Método de inspección", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "Una Ventaja clave de los Métodos de Inspección (vs. Testing) es:",
        opciones: { A: "Provee datos objetivos de tiempo en tarea.", B: "Son rápidos, económicos y pueden ser aplicados en fases tempranas del diseño (Wireframes, Prototipos).", C: "Garantiza que el código no tenga bugs.", D: "Mide la satisfacción subjetiva." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La inspección permite encontrar problemas críticos antes de invertir tiempo en desarrollo o testing costoso.",
        unidad: 2, orden: 48, subtema: "2.2 Método de inspección", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "¿Qué implica el Recorrido Cognitivo (Cognitive Walkthrough) (otro método de Inspección)?",
        opciones: { A: "Observar al usuario real caminando por la oficina.", B: "El experto simula el proceso mental de un usuario nuevo paso a paso para identificar problemas de descubribilidad.", C: "Revisar solo el código fuente.", D: "Hacer entrevistas profundas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). El Recorrido Cognitivo se enfoca en evaluar la facilidad de aprendizaje (Learnability) y si el diseño guía correctamente al usuario sin entrenamiento.",
        unidad: 2, orden: 49, subtema: "2.2 Método de inspección", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "Una desventaja clave de los Métodos de Inspección es que...",
        opciones: { A: "Son muy lentos y caros (Falso).", B: "No involucran usuarios reales y pueden pasar por alto problemas específicos del contexto de uso.", C: "Miden la satisfacción objetivamente (Falso).", D: "Solo detectan bugs de código." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La inspección depende de la experiencia del experto y no reemplaza la observación del comportamiento real (Testing).",
        unidad: 2, orden: 50, subtema: "2.2 Método de inspección", tituloUnidad: "Métodos de evaluación de usabilidad"
    },

    // 2.3 Método de testing (Tema independiente)
    {
        pregunta: "¿Qué característica define a los Métodos de Testing (Pruebas con Usuarios) en la evaluación de Usabilidad?",
        opciones: { A: "Se basan en opiniones subjetivas (Indagación).", B: "Se basan en la observación directa de usuarios reales ejecutando tareas (datos objetivos y cualitativos).", C: "Se basan en juicios expertos (Inspección).", D: "Se realizan solo al inicio del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Testing es el método más fiable para entender cómo los usuarios interactúan realmente con el sistema.",
        unidad: 2, orden: 51, subtema: "2.3 Método de testing", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "¿Qué dato objetivo *cuantitativo* es el más importante recopilar durante un Test de Usabilidad formal?",
        opciones: { A: "El color favorito del usuario (Cualitativo).", B: "La Tasa de Éxito de Tarea (Task Completion Rate).", C: "La cantidad de código escrito.", D: "La opinión personal (Cualitativo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Tasa de Éxito mide la Efectividad: ¿Puede el usuario completar la tarea sin ayuda?",
        unidad: 2, orden: 52, subtema: "2.3 Método de testing", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "¿Qué técnica *cualitativa* utilizada en el Testing pide al usuario verbalizar sus pensamientos mientras ejecuta las tareas?",
        opciones: { A: "El Recorrido Cognitivo (Inspección).", B: "El Protocolo de Pensar en Voz (Think-Aloud Protocol).", C: "El Sondeo SUS.", D: "El Test A/B." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Think-Aloud permite al observador acceder al modelo mental del usuario para entender porqué toma ciertas decisiones o comete errores.",
        unidad: 2, orden: 53, subtema: "2.3 Método de testing", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "El Testing Remoto (Remote Testing) es útil porque...",
        opciones: { A: "Solo funciona con expertos.", B: "Permite evaluar a usuarios en su entorno natural y recolectar datos de forma más rápida/económica sin estar presente.", C: "Solo recoge datos subjetivos.", D: "No es fiable en Usabilidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Testing Remoto aumenta el alcance y la validez ecológica (entorno real) de las pruebas.",
        unidad: 2, orden: 54, subtema: "2.3 Método de testing", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    {
        pregunta: "La principal diferencia entre Métodos de Inspección y Métodos de Testing es que Testing...",
        opciones: { A: "Es más rápido y barato (Inspección).", B: "Proporciona evidencia empírica (demostrada) de cómo los usuarios reales se comportan con el sistema.", C: "Se enfoca solo en principios generales (Inspección).", D: "No puede ser iterativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Testing es la piedra angular de la validación de Usabilidad debido a su base empírica con usuarios objetivo.",
        unidad: 2, orden: 55, subtema: "2.3 Método de testing", tituloUnidad: "Métodos de evaluación de usabilidad"
    },
    // --- UNIDAD 3: Evaluación de la usabilidad ---

    // 3.1 Tipos de pruebas (Tema independiente)
    {
        pregunta: "¿Cuál es la principal clasificación de las pruebas de usabilidad según su propósito?",
        opciones: { A: "De Hardware y de Software.", B: "De Blanco y Negro.", C: "Formativas (Formativa) y Sumativas (Summative).", D: "De Velocidad y de Color." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Las pruebas se clasifican según si buscan identificar problemas (Formativa) o medir niveles (Sumativa).",
        unidad: 3, orden: 56, subtema: "3.1 Tipos de pruebas", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "Las pruebas de usabilidad deben ser parte del ciclo de desarrollo del software...",
        opciones: { A: "Solo al final (Justo antes del lanzamiento).", B: "Desde fases tempranas (prototipos) y de forma iterativa.", C: "Solo en fase de código.", D: "Solo cuando el presupuesto lo permita." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Probar temprano es más barato y eficiente para corregir problemas fundamentales de diseño.",
        unidad: 3, orden: 57, subtema: "3.1 Tipos de pruebas", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "¿Qué tipo de prueba ayuda a elegir entre dos diseños alternativos (ej. Test A/B)?",
        opciones: { A: "Prueba de Inspección (Experto).", B: "Prueba Sumativa (Comparativa).", C: "Prueba Formativa (Descubrimiento).", D: "Prueba de Carga (Rendimiento)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Sumativa permite comparar dos versiones midiendo cuál tiene mejores métricas objetivas.",
        unidad: 3, orden: 58, subtema: "3.1 Tipos de pruebas", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "La evaluación heurística (Inspección) se considera más cercana a qué tipo de prueba de usabilidad?",
        opciones: { A: "Sumativa (Medición).", B: "Formativa (Descubrimiento temprano de problemas).", C: "De Rendimiento (Velocidad).", D: "De Seguridad (Vulnerabilidades)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Evaluación Heurística busca identificar la mayor cantidad de problemas posibles para guiar la corrección (Propósito Formativo).",
        unidad: 3, orden: 59, subtema: "3.1 Tipos de pruebas", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "La elección del tipo de prueba (Formativa o Sumativa) depende principalmente de...",
        opciones: { A: "La cantidad de dinero disponible (solo Finanzas).", B: "El Objetivo (Qué queremos lograr: corregir o medir) y la Fase del Producto.", C: "La cantidad de código escrito.", D: "La velocidad del servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El objetivo define la metodología: si necesitas mejorar, usa Formativa; si necesitas comparar o validar, usa Sumativa.",
        unidad: 3, orden: 60, subtema: "3.1 Tipos de pruebas", tituloUnidad: "Evaluación de la usabilidad"
    },

    // 3.1.1 Usabilidad formativa (Tema independiente)
    {
        pregunta: "¿Cuál es el objetivo de la Usabilidad Formativa?",
        opciones: { A: "Medir un nivel estadístico (Benchmark).", B: "Descubrir tantos problemas de Usabilidad como sea posible para informar y mejorar (formar) el diseño en curso.", C: "Comparar dos versiones finales.", D: "Ignorar los errores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un proceso cualitativo (descubrimiento) centrado en la identificación de fallos.",
        unidad: 3, orden: 61, subtema: "3.1.1 Usabilidad formativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "La Usabilidad Formativa se realiza típicamente en fases...",
        opciones: { A: "De lanzamiento final.", B: "Tempranas e intermedias (Wireframes, Prototipos, Versiones Beta iniciales).", C: "Posteriores a la venta.", D: "Solo con usuarios expertos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Al ser cualitativa, es ideal para prototipos de baja fidelidad donde los cambios son económicos.",
        unidad: 3, orden: 62, subtema: "3.1.1 Usabilidad formativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "¿Qué tipo de datos se recopila principalmente en una prueba Formativa?",
        opciones: { A: "Tiempo en tarea (Sumativa).", B: "Datos Cualitativos (ej. qué problemas encontraron, pensamientos en voz alta, frustraciones observadas).", C: "Tasa de Éxito (Sumativa).", D: "Puntuación SUS final (Sumativa)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Formativa se enfoca en el descubrimiento rico (el Porqué del fallo), no en la medición precisa.",
        unidad: 3, orden: 63, subtema: "3.1.1 Usabilidad formativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "La regla de oro (Nielsen) de cinco usuarios se aplica mejor a qué tipo de prueba?",
        opciones: { A: "Sumativa (Requiere más usuarios para significancia estadística).", B: "Formativa (El objetivo es encontrar problemas, no estadística).", C: "De Rendimiento (Carga).", D: "De Seguridad." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Cinco usuarios son suficientes para descubrir la mayoría de los problemas comunes en una ronda Formativa.",
        unidad: 3, orden: 64, subtema: "3.1.1 Usabilidad formativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "El resultado principal de una prueba Formativa es...",
        opciones: { A: "Un reporte con promedios de tiempo.", B: "Una lista priorizada de problemas de Usabilidad y recomendaciones de diseño.", C: "El código fuente final.", D: "Una calificación aprobatoria o reprobatoria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El reporte sirve como guía para la siguiente iteración de diseño.",
        unidad: 3, orden: 65, subtema: "3.1.1 Usabilidad formativa", tituloUnidad: "Tipos de pruebas"
    },

    // 3.1.2 Usabilidad sumativa (Tema independiente)
    {
        pregunta: "¿Cuál es el objetivo de la Usabilidad Sumativa?",
        opciones: { A: "Descubrir errores nuevos (Formativa).", B: "Medir (sumarizar) el nivel actual de Usabilidad del sistema respecto a metas o competidores (Benchmark).", C: "Diseñar la interfaz desde cero.", D: "Ignorar la opinión del usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un proceso cuantitativo (medición) centrado en la validación y comparación.",
        unidad: 3, orden: 66, subtema: "3.1.2 Usabilidad sumativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "La Usabilidad Sumativa se realiza típicamente en fases...",
        opciones: { A: "Solo de Wireframes.", B: "Avanzadas (Versión Beta estable o producto lanzado) cuando el sistema está funcional.", C: "De concepto inicial.", D: "Solo con expertos en código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La medición requiere que el sistema sea suficientemente estable y completo para tareas reales.",
        unidad: 3, orden: 67, subtema: "3.1.2 Usabilidad sumativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "¿Qué tipo de datos se recopila principalmente en una prueba Sumativa?",
        opciones: { A: "Datos Cualitativos (Pensar en Voz Alta) (Formativa).", B: "Datos Cuantitativos (ej. Tasa de Éxito, Tiempo en Tarea, Puntuación SUS).", C: "Errores de código.", D: "Opiniones sobre colores (Cualitativo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Sumativa busca establecer estadísticas y promedios para comparar el rendimiento (Eficiencia/Efectividad).",
        unidad: 3, orden: 68, subtema: "3.1.2 Usabilidad sumativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "Para que una prueba Sumativa sea válida estadísticamente, generalmente se requiere trabajar con...",
        opciones: { A: "Menos de 5 usuarios.", B: "Un número mayor de usuarios (15 a 20 o más) para reducir el margen de error.", C: "Solo expertos.", D: "Usuarios sin experiencia alguna." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Los tests Sumativos son más rígidos y exigen muestras más grandes para extraer conclusiones generalizables.",
        unidad: 3, orden: 69, subtema: "3.1.2 Usabilidad sumativa", tituloUnidad: "Tipos de pruebas"
    },
    {
        pregunta: "El resultado principal de una prueba Sumativa es...",
        opciones: { A: "Una lista de errores (Formativa).", B: "Un número índice de Usabilidad (Puntuación SUS, Tasa de Éxito promedio, Tiempo de Tarea promedio).", C: "El despido del equipo de diseño.", D: "Una recomendación cualitativa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Sumativa produce métricas cuantitativas para validar o comparar el estado actual.",
        unidad: 3, orden: 70, subtema: "3.1.2 Usabilidad sumativa", tituloUnidad: "Tipos de pruebas"
    },

    // 3.2 Redacción de protocolos de pruebas de usabilidad (Tema independiente)
    {
        pregunta: "¿Qué es un Protocolo de Pruebas de Usabilidad?",
        opciones: { A: "Es solo la lista de usuarios (Sujetos).", B: "Es el documento guía y metodológico que define la planeación (objetivos, tareas, métricas, sujetos, procedimientos) para garantizar la validez y consistencia de la prueba.", C: "Es solo el software de captura de datos.", D: "Es solo una entrevista informal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Protocolo asegura que la prueba se realice de forma estandarizada y reproducible.",
        unidad: 3, orden: 71, subtema: "3.2 Redacción de protocolos de pruebas de usabilidad", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "¿Cuál es el primer paso crítico en la redacción de un protocolo?",
        opciones: { A: "Comprar el equipo de grabación.", B: "Definir claramente los Objetivos de la Prueba (Qué problemas o métricas queremos evaluar).", C: "Reclutar sujetos aleatoriamente.", D: "Diseñar la interfaz gráfica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los objetivos guían la selección de tareas, métricas y sujetos.",
        unidad: 3, orden: 72, subtema: "3.2 Redacción de protocolos de pruebas de usabilidad", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "Un protocolo bien redactado debe incluir...",
        opciones: { A: "Solo opiniones subjetivas.", B: "Criterios de Éxito y Fracaso claros para cada tarea.", C: "El código fuente completo.", D: "Instrucciones confusas para el usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La objetividad en la medición depende de definiciones operacionales precisas.",
        unidad: 3, orden: 73, subtema: "3.2 Redacción de protocolos de pruebas de usabilidad", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "El protocolo debe establecer la...",
        opciones: { A: "Máxima carga cognitiva permitida.", B: "Secuencia exacta de tareas, instrucciones y guion (script) para el facilitador.", C: "Velocidad de Internet requerida.", D: "La eliminación de toda retroalimentación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La estandarización de la intervención del facilitador minimiza los sesgos.",
        unidad: 3, orden: 74, subtema: "3.2 Redacción de protocolos de pruebas de usabilidad", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "¿Qué instrumento se utiliza para capturar el consentimiento del sujeto de prueba en el protocolo?",
        opciones: { A: "El código fuente.", B: "Un Formulario de Consentimiento Informado (Informed Consent Form).", C: "Una máquina de vapor.", D: "La lista de errores de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El consentimiento es un requisito ético y legal para probar con personas.",
        unidad: 3, orden: 75, subtema: "3.2 Redacción de protocolos de pruebas de usabilidad", tituloUnidad: "Evaluación de la usabilidad"
    },

    // 3.2.1 Usuarios potenciales/ Sujetos de prueba (Tema independiente)
    {
        pregunta: "¿Quiénes son los Sujetos de Prueba ideales para un test de usabilidad?",
        opciones: { A: "Cualquier persona aleatoria.", B: "Representantes reales de la audiencia meta (Usuarios Potenciales) con niveles de experiencia y características relevantes.", C: "Solo expertos en IHC.", D: "Solo familiares y amigos del diseñador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La validez de la prueba depende de que los sujetos reflejen la población real.",
        unidad: 3, orden: 76, subtema: "3.2.1 Usuarios potenciales/ Sujetos de prueba", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "El proceso de reclutamiento debe utilizar criterios de...",
        opciones: { A: "Aleatoriedad total.", B: "Filtro (Screening) para asegurar que los candidatos cumplan con el perfil (Persona) deseado.", C: "Exclusión de todos los usuarios expertos.", D: "Inclusión solo de diseñadores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Screening evita sesgos reclutando a quien realmente usará el sistema.",
        unidad: 3, orden: 77, subtema: "3.2.1 Usuarios potenciales/ Sujetos de prueba", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "¿Por qué es importante incluir sujetos con diferentes niveles de experiencia (Principiante, Intermedio, Experto)?",
        opciones: { A: "Para complicar la prueba.", B: "Para identificar problemas de aprendizaje (Principiantes) y de eficiencia (Expertos).", C: "Para reducir el costo de reclutamiento.", D: "Para probar solo la funcionalidad básica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los errores y necesidades cambian según la experiencia del usuario.",
        unidad: 3, orden: 78, subtema: "3.2.1 Usuarios potenciales/ Sujetos de prueba", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "Una Persona (Persona) es útil en el reclutamiento de sujetos porque...",
        opciones: { A: "Sustituye a los sujetos reales.", B: "Sirve como plantilla (guía) para establecer los criterios de filtro (Screening) de reclutamiento.", C: "Solo sirve para el diseño visual.", D: "Define las métricas cuantitativas (Métricas)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Persona recuerda al reclutador quién es el usuario ideal para el test.",
        unidad: 3, orden: 79, subtema: "3.2.1 Usuarios potenciales/ Sujetos de prueba", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "¿Qué aspecto ético debe ser garantizado al reclutar sujetos de prueba?",
        opciones: { A: "La velocidad de respuesta.", B: "La Confidencialidad y el Anonimato de sus datos personales.", C: "Su capacidad para codificar.", D: "Su familiaridad con el facilitador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La privacidad y el manejo ético de la información son fundamentales.",
        unidad: 3, orden: 80, subtema: "3.2.1 Usuarios potenciales/ Sujetos de prueba", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },

    // 3.2.2 Métricas de usabilidad (Tema independiente)
    {
        pregunta: "¿Qué es una Métrica de Usabilidad?",
        opciones: { A: "Una opinión subjetiva sin medición.", B: "Una medición cuantitativa o cualitativa estandarizada que permite evaluar el rendimiento (performance) y satisfacción del usuario.", C: "Un tipo de prueba de código.", D: "Una regla de diseño heurística." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las métricas convierten la observación en datos analizables.",
        unidad: 3, orden: 81, subtema: "3.2.2 Métricas de usabilidad", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "Las métricas de Usabilidad se dividen típicamente en tres categorías principales:",
        opciones: { A: "Alto, Medio y Bajo (Dificultad).", B: "Comportamiento (Performance), Subjetivas (Actitud) y Fisiológicas (Biométricas).", C: "Hardware, Software y Redes.", D: "Rápidas, Lentas y Constantes (Velocidad)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Comportamiento (Tiempo, Éxito) es objetivo, la Subjetiva (Satisfacción) es actitud y la Fisiológica (Estrés) es biológica.",
        unidad: 3, orden: 82, subtema: "3.2.2 Métricas de usabilidad", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "La Tasa de Éxito de Tarea (Task Success Rate) es una métrica de...",
        opciones: { A: "Satisfacción (Subjetiva).", B: "Efectividad (Comportamiento), que mide la capacidad del usuario para completar la tarea correctamente.", C: "Eficiencia (Tiempo).", D: "Carga Cognitiva." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la métrica más fundamental de si el sistema funciona para el objetivo deseado.",
        unidad: 3, orden: 83, subtema: "3.2.2 Métricas de usabilidad", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "El Tiempo en Tarea (Time on Task) es una métrica de...",
        opciones: { A: "Satisfacción (Subjetiva).", B: "Efectividad (Comportamiento).", C: "Eficiencia (Comportamiento), que mide el tiempo que tarda el usuario en completar la tarea.", D: "Confort Físico." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Menos tiempo implica más eficiencia y menos costo operativo para el usuario.",
        unidad: 3, orden: 84, subtema: "3.2.2 Métricas de usabilidad", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "¿Qué métrica se considera una métrica subjetiva de carga cognitiva (esfuerzo percibido)?",
        opciones: { A: "Número de clics (Objetivo).", B: "El Cuestionario NASA-TLX (Task Load Index).", C: "El Tiempo en Tarea (Objetivo).", D: "La Tasa de Éxito (Objetivo)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). NASA-TLX pide al usuario calificar el esfuerzo mental, físico, temporal, frustración, rendimiento y esfuerzo real de la tarea.",
        unidad: 3, orden: 85, subtema: "3.2.2 Métricas de usabilidad", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },

    // 3.2.3 Escala de Usabilidad de un Sistema (SUS) (Tema independiente)
    {
        pregunta: "¿Qué es la Escala de Usabilidad de un Sistema (SUS)?",
        opciones: { A: "Un test objetivo de velocidad (Comportamiento).", B: "Un cuestionario subjetivo estandarizado (10 ítems) para medir la Usabilidad percibida y satisfacción.", C: "Una métrica de errores.", D: "Un algoritmo de diseño de interfaces." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). SUS es rápida, barata y fiable para obtener una puntuación general de Usabilidad percibida.",
        unidad: 3, orden: 86, subtema: "3.2.3 Escala de Usabilidad de un Sistema (SUS)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "¿Cuántos ítems (preguntas) contiene la escala SUS?",
        opciones: { A: "5 ítems (Muy corta).", B: "10 ítems (Preguntas pares e impares).", C: "20 ítems (Larga).", D: "1 ítem (Demasiado simple)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los ítems pares son negativos (difícil, torpe) y los impares son positivos (fácil, confianza).",
        unidad: 3, orden: 87, subtema: "3.2.3 Escala de Usabilidad de un Sistema (SUS)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "La puntuación final SUS (escalada de 0 a 100) se interpreta como...",
        opciones: { A: "Porcentaje de éxito (Falso).", B: "Un índice de Usabilidad general (Un promedio de 68 es la media aceptable).", C: "El número de errores encontrados.", D: "La velocidad de cómputo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). SUS proporciona un valor único escalado que permite comparar sistemas diferentes.",
        unidad: 3, orden: 88, subtema: "3.2.3 Escala de Usabilidad de un Sistema (SUS)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "El formato de respuesta en la escala SUS es...",
        opciones: { A: "Abierto (Texto libre).", B: "Escala Likert (5 puntos: Totalmente en Desacuerdo a Totalmente de Acuerdo).", C: "Binario (Sí/ No).", D: "Numérico (Solo números)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Escala Likert permite capturar la intensidad de la actitud del usuario.",
        unidad: 3, orden: 89, subtema: "3.2.3 Escala de Usabilidad de un Sistema (SUS)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "Una ventaja clave de utilizar SUS es que...",
        opciones: { A: "Reemplaza la necesidad de probar con usuarios (Falso).", B: "Es extremadamente flexible, fácil de administrar y aplicable a una amplia gama de sistemas (Web, Móvil, Software).", C: "Mide datos fisiológicos.", D: "Requiere cientos de usuarios (Falso)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Su simplicidad y robustez la hacen la herramienta subjetiva estándar de la industria.",
        unidad: 3, orden: 90, subtema: "3.2.3 Escala de Usabilidad de un Sistema (SUS)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },

    // 3.2.4 Tareas a realizar (Tema independiente)
    {
        pregunta: "¿Qué son las Tareas a Realizar en un protocolo de pruebas de usabilidad?",
        opciones: { A: "El código fuente a revisar.", B: "Escenarios de uso específicos que el sujeto debe ejecutar en el sistema para lograr una meta.", C: "Reglas generales de diseño heurístico.", D: "Las métricas cuantitativas a medir." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las tareas simulan el uso real del sistema para medir la Usabilidad funcional.",
        unidad: 3, orden: 91, subtema: "3.2.4 Tareas a realizar", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "Las tareas deben ser redactadas de forma...",
        opciones: { A: "Ambigua (Para confundir al usuario).", B: "Realista, específica y clara, describiendo el OBJETIVO sin dar pistas de navegación.", C: "Técnica (Con jerga de programación).", D: "Solo verbal (Sin texto)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si das pistas (Haz clic en el botón rojo), anulas la capacidad de descubribilidad (Learnability) del diseño.",
        unidad: 3, orden: 92, subtema: "3.2.4 Tareas a realizar", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "¿Cuál es la fuente principal para identificar las Tareas más críticas a probar?",
        opciones: { A: "La imaginación del diseñador.", B: "El Análisis de Tareas (Task Analysis), los Casos de Uso y los Objetivos de Negocio.", C: "La lista de bugs.", D: "La experiencia personal del facilitador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Debes probar las funciones más usadas o más críticas para el negocio y el usuario.",
        unidad: 3, orden: 93, subtema: "3.2.4 Tareas a realizar", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "Las tareas deben ser lo suficientemente...",
        opciones: { A: "Largas (Para aburrir al usuario).", B: "Cortas (Para mantener la atención) y enfocadas en una sola meta observable.", C: "Ambiguas (Para generar confusión).", D: "Simples (Solo clics básicos)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Una tarea larga debe dividirse en subtareas para medir la Usabilidad de forma precisa.",
        unidad: 3, orden: 94, subtema: "3.2.4 Tareas a realizar", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "¿Cuál es el propósito de establecer un escenario antes de presentar la tarea?",
        opciones: { A: "Asegurar que el usuario sepa qué botón clicar (Pista).", B: "Proporcionar al usuario el contexto de uso y la motivación (rol) para realizar la tarea.", C: "Medir solo el tiempo.", D: "Ignorar el modelo mental." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El escenario crea realismo y permite al usuario entender la relevancia de la acción.",
        unidad: 3, orden: 95, subtema: "3.2.4 Tareas a realizar", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },

    // 3.2.5 Configuración del espacio de prueba (setting) (Tema independiente)
    {
        pregunta: "¿Qué es el Espacio de Prueba (Setting)?",
        opciones: { A: "Es solo el software de grabación.", B: "El entorno físico y técnico (laboratorio, equipo, software, disposición) donde se lleva a cabo el test.", C: "La interfaz gráfica final.", D: "La lista de errores de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La configuración debe ser lo más cercana posible al entorno de uso real para garantizar la validez ecológica.",
        unidad: 3, orden: 96, subtema: "3.2.5 Configuración del espacio de prueba (setting)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "Para garantizar la validez de la prueba, el Setting debe minimizar...",
        opciones: { A: "El confort del usuario.", B: "Distracciones y ruidos externos que afecten la concentración del sujeto.", C: "La capacidad de grabación.", D: "La observación del facilitador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Un ambiente controlado asegura que las variables externas no sesguen los resultados.",
        unidad: 3, orden: 97, subtema: "3.2.5 Configuración del espacio de prueba (setting)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "¿Qué disposición física es ideal en un laboratorio de usabilidad formal?",
        opciones: { A: "El facilitador se sienta al lado del usuario (Crea presión).", B: "Un espacio separado (sala de observación) que permita al facilitador y equipo observar sin interferir (espejo unidireccional).", C: "Observar desde la calle.", D: "El usuario está solo (Sin observador)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La observación no intrusiva reduce el efecto Hawthorne (cambio de comportamiento al saberse observado).",
        unidad: 3, orden: 98, subtema: "3.2.5 Configuración del espacio de prueba (setting)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "La configuración del equipo (hardware) debe ser...",
        opciones: { A: "Mejor que el del usuario real.", B: "Idéntica o similar al equipo típico que el usuario objetivo utilizará (mismo OS, navegador, resolución).", C: "Un modelo antiguo de hace 10 años.", D: "Un dispositivo sin conexión a Internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La disparidad en el equipo puede sesgar los resultados (ej. fallos debidos a software obsoleto, no al diseño).",
        unidad: 3, orden: 99, subtema: "3.2.5 Configuración del espacio de prueba (setting)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },
    {
        pregunta: "En el Setting de pruebas remotas (Remote Testing), el control se realiza principalmente a través de...",
        opciones: { A: "Observación física (Falso).", B: "Software de compartición de pantalla y grabación webcam (Herramientas online).", C: "La máquina de vapor.", D: "Cuestionarios en papel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Testing Remoto depende de TICs para capturar el comportamiento y la voz del usuario.",
        unidad: 3, orden: 100, subtema: "3.2.5 Configuración del espacio de prueba (setting)", tituloUnidad: "Redacción de protocolos de pruebas de usabilidad"
    },

    // 3.3 Adquisición de datos de prueba (Tema independiente)
    {
        pregunta: "¿Qué es la Adquisición de Datos de Prueba?",
        opciones: { A: "El proceso de diseñar las tareas.", B: "La recopilación sistemática y el registro de toda la información (observaciones, métricas, actitudes) generada durante la ejecución del protocolo.", C: "La interpretación final de los resultados.", D: "El reclutamiento de sujetos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La calidad de la adquisición determina la validez del análisis posterior.",
        unidad: 3, orden: 101, subtema: "3.3 Adquisición de datos de prueba", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "La Adquisición de Datos debe ser...",
        opciones: { A: "Lenta e informal.", B: "Completa, precisa y consistente entre todos los sujetos de prueba.", C: "Solo cualitativa (Falso).", D: "Solo cuantitativa (Falso)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La consistencia en la toma de datos es crucial para la comparabilidad.",
        unidad: 3, orden: 102, subtema: "3.3 Adquisición de datos de prueba", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "¿Qué técnica se utiliza para capturar datos cualitativos ricos de las sesiones?",
        opciones: { A: "Solo medir el tiempo.", B: "Grabación de video/audio de la interacción y notas detalladas (Log de eventos).", C: "Solo el cuestionario final.", D: "El código fuente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El video y el audio son instrumentos esenciales para el análisis posterior (revisitar el momento del fallo).",
        unidad: 3, orden: 103, subtema: "3.3 Adquisición de datos de prueba", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "La captura de datos cuantitativos (ej. Tiempo en Tarea) se realiza idealmente a través de...",
        opciones: { A: "Estimaciones personales del facilitador.", B: "Herramientas automatizadas (Software de testing/Analytics) para garantizar precisión.", C: "Conteo manual de clics sin registro.", D: "Entrevistas profundas (Cualitativo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La automatización reduce el error humano y permite medir variables imprecisas (ej. micro-tiempos).",
        unidad: 3, orden: 104, subtema: "3.3 Adquisición de datos de prueba", tituloUnidad: "Evaluación de la usabilidad"
    },
    {
        pregunta: "Una buena práctica en la Adquisición es la Triangulación de Datos, que implica...",
        opciones: { A: "Usar solo una métrica (Falso).", B: "Combinar diferentes fuentes (Comportamiento, Subjetivo, Fisiológico) para validar las conclusiones.", C: "Ignorar las grabaciones.", D: "Solo recoger datos del servidor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si el usuario dice que es fácil (Subjetivo) pero tarda mucho (Comportamiento), la triangulación revela el verdadero problema.",
        unidad: 3, orden: 105, subtema: "3.3 Adquisición de datos de prueba", tituloUnidad: "Evaluación de la usabilidad"
    },

    // 3.3.1 Protocolo de actividades (Tema independiente)
    {
        pregunta: "¿Qué es el Protocolo de Actividades en la Adquisición de Datos?",
        opciones: { A: "El guion de código del sistema.", B: "La guía paso a paso que el facilitador sigue durante la sesión (Introducción, Tareas, Cuestionario, Cierre).", C: "La lista de errores de código.", D: "La configuración del hardware (Setting)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Asegura que la intervención del facilitador sea la misma para todos los sujetos (consistencia del test).",
        unidad: 3, orden: 106, subtema: "3.3.1 Protocolo de actividades", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "Una parte esencial del Protocolo de Actividades es la...",
        opciones: { A: "Revisión de los errores de código.", B: "Lectura del guion de Introducción (Script) para establecer expectativas y reducir la ansiedad (No se está probando al usuario).", C: "Venta del producto.", D: "Eliminación de preguntas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es vital tranquilizar al usuario para que se comporte de manera natural.",
        unidad: 3, orden: 107, subtema: "3.3.1 Protocolo de actividades", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "Durante la ejecución de las tareas, el Protocolo debe guiar al facilitador para...",
        opciones: { A: "Ayudar al usuario a resolver el fallo inmediatamente (Sesgo).", B: "Solo observar y tomar notas, interviniendo sólo para la técnica Think-Aloud o bloqueo total.", C: "Ignorar los errores del usuario.", D: "Pedir al usuario que codifique." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La observación no dirigida es clave para capturar la Usabilidad real.",
        unidad: 3, orden: 108, subtema: "3.3.1 Protocolo de actividades", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "El debriefing (cierre de la sesión) al final del Protocolo sirve para...",
        opciones: { A: "Vender el producto (Falso).", B: "Aclarar dudas, obtener retroalimentación subjetiva adicional y agradecer al sujeto.", C: "Eliminar los datos cuantitativos.", D: "Pedir al usuario que codifique la interfaz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el momento de conectar los datos cuantitativos con las percepciones cualitativas.",
        unidad: 3, orden: 109, subtema: "3.3.1 Protocolo de actividades", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "El Protocolo de Actividades debe incluir instrucciones para manejar...",
        opciones: { A: "Solo los éxitos.", B: "Problemas imprevistos (el sistema falla, el usuario se bloquea) sin sesgar el test.", C: "Solo el código fuente.", D: "La velocidad del CPU." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El plan de contingencia es crucial para mantener la consistencia del test frente a problemas.",
        unidad: 3, orden: 110, subtema: "3.3.1 Protocolo de actividades", tituloUnidad: "Adquisición de datos de prueba"
    },

    // 3.3.2 Instrumentos de captura de información (Tema independiente)
    {
        pregunta: "¿Qué instrumento se utiliza para registrar la navegación y las acciones (clics, movimiento del ratón) del usuario?",
        opciones: { A: "El cuestionario SUS.", B: "Software de grabación de pantalla (Screen Recording) y Herramientas de Análisis de Logs.", C: "El código fuente.", D: "La entrevista post-test." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos instrumentos permiten reproducir la sesión exacta y medir la Eficiencia (clics, tiempo).",
        unidad: 3, orden: 111, subtema: "3.3.2 Instrumentos de captura de información", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "Las notas del facilitador (observaciones) son un instrumento de captura que debe centrarse en...",
        opciones: { A: "La evaluación personal del diseñador.", B: "Registrar las acciones, emociones y frustraciones del usuario en puntos clave (timestamps).", C: "Copiar el código del sistema.", D: "Calificar al usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El registro de emociones es crucial para el análisis cualitativo (Porqué ocurrió el fallo).",
        unidad: 3, orden: 112, subtema: "3.3.2 Instrumentos de captura de información", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "¿Qué instrumento se utiliza para capturar datos subjetivos (satisfacción, percepción) al final de la prueba?",
        opciones: { A: "El medidor de clics.", B: "Cuestionarios estandarizados (SUS, SEQ, UMUX-Lite) y entrevistas de debriefing.", C: "El código fuente.", D: "La máquina de vapor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos instrumentos cuantifican la Satisfacción y proporcionan datos cualitativos adicionales.",
        unidad: 3, orden: 113, subtema: "3.3.2 Instrumentos de captura de información", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "Un instrumento de captura de datos fisiológicos sería...",
        opciones: { A: "El cuestionario SUS.", B: "Un Eye-Tracker (Seguimiento Ocular) o Sensores biométricos (Ritmo cardíaco, GSR).", C: "El Recorrido Cognitivo.", D: "La entrevista post-test." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Estos instrumentos miden el estrés o la atención sin depender del reporte verbal del usuario (Objetividad).",
        unidad: 3, orden: 114, subtema: "3.3.2 Instrumentos de captura de información", tituloUnidad: "Adquisición de datos de prueba"
    },
    {
        pregunta: "El objetivo de utilizar múltiples instrumentos es...",
        opciones: { A: "Aumentar el costo del test.", B: "Triangular la información (observación, medición, sentimiento) para obtener una visión completa y sólida.", C: "Solo medir la velocidad.", D: "Ignorar las emociones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Una evidencia sólida combina múltiples perspectivas de datos.",
        unidad: 3, orden: 115, subtema: "3.3.2 Instrumentos de captura de información", tituloUnidad: "Adquisición de datos de prueba"
    },
    // --- UNIDAD 4: Formulación de resultados ---

    // 4.1 Interpretación de resultados (Tema independiente)
    {
        pregunta: "¿Qué implica la Interpretación de Resultados en un Test de Usabilidad?",
        opciones: { A: "Recopilar datos sin analizar.", B: "Analizar los datos cuantitativos y cualitativos para identificar la causa raíz de los problemas y su impacto en la UX.", C: "Entregar los datos en bruto.", D: "Reclutar más usuarios." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La interpretación transforma los datos en conocimiento accionable (insights) para mejorar el diseño.",
        unidad: 4, orden: 116, subtema: "4.1 Interpretación de resultados", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "La Interpretación debe establecer una conexión entre los datos...",
        opciones: { A: "Solo el tiempo y la satisfacción.", B: "Cuantitativos (qué falló: baja tasa de éxito) y Cualitativos (por qué falló: pensamiento en voz alta).", C: "Solo el código y el hardware.", D: "Solo las opiniones positivas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Combinar ambos tipos de datos (Triangulación) es esencial para obtener conclusiones sólidas.",
        unidad: 4, orden: 117, subtema: "4.1 Interpretación de resultados", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "¿Cuál es el paso posterior a la identificación de problemas en la interpretación?",
        opciones: { A: "Ignorar el fallo encontrado.", B: "La Priorización de los problemas (gravedad e impacto) para enfocar los recursos de corrección.", C: "Reclutar más usuarios sin motivo.", D: "Redactar el código final." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los problemas críticos (bloqueo total) deben ser abordados antes que los problemas menores (estéticos).",
        unidad: 4, orden: 118, subtema: "4.1 Interpretación de resultados", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "En la Interpretación, un hallazgo (finding) debe incluir...",
        opciones: { A: "Solo la solución propuesta.", B: "Una descripción clara del problema, la evidencia (datos) que lo soporta y una recomendación de diseño.", C: "Una lista de participantes.", D: "El costo total del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Para que el hallazgo sea útil, debe ser verificable (evidencia) y accionable (recomendación).",
        unidad: 4, orden: 119, subtema: "4.1 Interpretación de resultados", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "¿Por qué se calcula el Error de la Tasa de Éxito (Success Rate) en la Interpretación?",
        opciones: { A: "Para inflar los resultados (Falso).", B: "Para determinar si el resultado observado es estadísticamente significativo (confiable) o si se debe al azar.", C: "Para eliminar datos cualitativos.", D: "Para medir la velocidad de Internet." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La significancia estadística es clave en pruebas Sumativas para validar las conclusiones.",
        unidad: 4, orden: 120, subtema: "4.1 Interpretación de resultados", tituloUnidad: "Formulación de resultados"
    },

    // 4.2 Redacción de informe técnico (Tema independiente)
    {
        pregunta: "¿Qué es un Informe Técnico de Usabilidad?",
        opciones: { A: "El código fuente final.", B: "Un documento formal que presenta los Objetivos, Metodología, Resultados y Recomendaciones derivadas de la prueba.", C: "Una entrevista informal con el diseñador.", D: "Un cuestionario rellenado por el usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Sirve como registro oficial de la evaluación y guía para el equipo de desarrollo.",
        unidad: 4, orden: 121, subtema: "4.2 Redacción de informe técnico", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "La sección de Metodología en el informe debe incluir...",
        opciones: { A: "Solo las opiniones del facilitador.", B: "Una descripción del Protocolo, los Sujetos (Perfil/Criterios de Filtro), el Setting y las Métricas utilizadas.", C: "El historial laboral del programador.", D: "La lista de errores de código del sistema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Permite a otros evaluadores entender la validez y replicar la prueba.",
        unidad: 4, orden: 122, subtema: "4.2 Redacción de informe técnico", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "La sección de Resultados debe presentar...",
        opciones: { A: "Solo las mejores opiniones (Sesgo).", B: "Datos Cuantitativos agregados (Promedios, Tasas, SUS) y un resumen cualitativo de las observaciones clave.", C: "El costo total del proyecto.", D: "La historia de la empresa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Debe proporcionar tanto la magnitud (números) como el contexto (observaciones).",
        unidad: 4, orden: 123, subtema: "4.2 Redacción de informe técnico", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "¿Qué sección es la más importante para el equipo de diseño/desarrollo?",
        opciones: { A: "La Introducción (Contexto).", B: "La sección de Hallazgos y Recomendaciones (Lista priorizada de acciones a tomar).", C: "La Metodología (Proceso).", D: "El Apéndice (Datos en bruto)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El equipo necesita saber qué debe cambiar y por qué (prioridad).",
        unidad: 4, orden: 124, subtema: "4.2 Redacción de informe técnico", tituloUnidad: "Formulación de resultados"
    },
    {
        pregunta: "Un buen informe debe ser...",
        opciones: { A: "Largo y lleno de jerga técnica.", B: "Conciso, claro, objetivo y enfocado en la acción (Actionable).", C: "Solo escrito para expertos.", D: "Una novela sobre la experiencia del usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La utilidad del informe radica en su capacidad para ser leído rápidamente y convertido en mejoras de diseño.",
        unidad: 4, orden: 125, subtema: "4.2 Redacción de informe técnico", tituloUnidad: "Formulación de resultados"
    }
];