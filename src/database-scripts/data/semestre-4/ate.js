// ID del curso
export const ID_ATE = "ate";

// 6. 🧠 ANÁLISIS DE TECNOLOGÍAS EMERGENTES (ATE) (10 Preguntas Secuenciales - Primeros 10 Subtemas)
export const preguntasATE = [
    {
        pregunta: "¿Qué abarca la 'Conceptualización y contextualización de tecnologías emergentes'?",
        opciones: { A: "La venta de dispositivos móviles avanzados.", B: "El estudio de herramientas con potencial disruptivo que aún no han alcanzado su madurez en la sociedad o industria.", C: "La programación de software obsoleto.", D: "Únicamente la infraestructura de cómputo en la nube." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las tecnologías emergentes (B) se refieren a las herramientas nuevas que tienen un alto potencial de impacto disruptivo, enfocándose en su estudio en el contexto social e industrial. (A), (C) y (D) son incorrectos.",
        unidad: 1, orden: 1, subtema: "1.1. Conceptualización y contextualización de tecnologías emergentes", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿A qué se refiere la sección de 'Componentes base de tecnologías emergentes'?",
        opciones: { A: "Los pilares esenciales (Sensores, Datos, Redes, Dispositivos) que permiten el funcionamiento de las tecnologías avanzadas.", B: "Solo los programas de cómputo y las IDEs.", C: "La mano de obra necesaria para el desarrollo.", D: "Las bases de datos relacionales antiguas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Componentes base (A) son los bloques de construcción necesarios para que las tecnologías emergentes operen e interactúen, como los sensores para captar información y las redes para transmitirla.",
        unidad: 1, orden: 2, subtema: "1.2. Componentes base de tecnologías emergentes", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es el rol principal de los 'Sensores' en los 'Componentes base de tecnologías emergentes'?",
        opciones: { A: "Procesar información.", B: "Almacenar grandes volúmenes de datos.", C: "Actuar como interfaz entre el mundo físico y el sistema de cómputo, capturando datos.", D: "Realizar el enrutamiento de paquetes." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los sensores (C) son dispositivos de entrada que detectan y miden eventos o cambios en el mundo físico (temperatura, movimiento, etc.) y los convierten en señales que un sistema de cómputo puede procesar.",
        unidad: 1, orden: 3, subtema: "1.2.1. Sensores", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "En el contexto de ATE, ¿cuál es el componente 'Datos'?",
        opciones: { A: "La energía eléctrica que alimenta los dispositivos.", B: "La información capturada y transmitida por los sensores, que es la materia prima para el análisis y la toma de decisiones.", C: "El código fuente de los algoritmos de IA.", D: "Las especificaciones de los requerimientos de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Datos (B) son la información vital que se recopila, se almacena y se analiza. En las tecnologías emergentes, los datos suelen ser masivos y provienen de diversas fuentes (sensores, redes).",
        unidad: 1, orden: 4, subtema: "1.2.2. Datos", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es el propósito de las 'Redes y protocolos de comunicación' en este contexto?",
        opciones: { A: "Traducir los datos del mundo físico a señales digitales.", B: "Asegurar el transporte seguro y confiable de los 'Datos' entre los sensores/dispositivos y la nube/servidores.", C: "Proveer la energía a los dispositivos.", D: "Solo se utilizan para la conexión a redes WiFi tradicionales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las Redes y protocolos (B) definen las reglas (protocolos) y la infraestructura (redes) que permiten que los dispositivos de cómputo se interconecten y envíen los datos recolectados al centro de procesamiento (la nube).",
        unidad: 1, orden: 5, subtema: "1.2.3. Redes y protocolos de comunicación", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Qué son los 'Dispositivos de cómputo y embebidos para sistemas inteligentes'?",
        opciones: { A: "Computadoras de escritorio de alto rendimiento.", B: "Sistemas de cómputo compactos diseñados para realizar tareas específicas dentro de sistemas más grandes (ej. Raspberry Pi, microcontroladores).", C: "Servidores en la nube.", D: "Dispositivos que no se conectan a internet." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los sistemas embebidos (B) son pequeños ordenadores o microcontroladores diseñados para una función específica. Son esenciales como puertas de enlace o para la toma de decisiones en el borde (Edge Computing) de los sistemas inteligentes.",
        unidad: 1, orden: 6, subtema: "1.2.4. Dispositivos de cómputo y embebidos para sistemas inteligentes", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Qué disciplina de la IA permite a las máquinas 'aprender' patrones y hacer predicciones sin ser programadas explícitamente para cada tarea?",
        opciones: { A: "Redes y protocolos de comunicación.", B: "Aprendizaje automático (Machine Learning).", C: "Realidad Aumentada.", D: "Internet de las Cosas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Aprendizaje Automático (B) es la disciplina clave dentro de la IA que se enfoca en el desarrollo de algoritmos que mejoran su rendimiento con la exposición a datos, sin necesidad de reglas explícitas.",
        unidad: 2, orden: 7, subtema: "2.1. Aprendizaje automático", tituloUnidad: "Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué concepto se refiere al manejo y análisis de conjuntos de 'Datos' tan grandes y complejos que los métodos tradicionales de procesamiento no son suficientes?",
        opciones: { A: "Cómputo móvil.", B: "Datos masivos (Big Data).", C: "Visión computacional.", D: "Cómputo embebido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Datos Masivos o Big Data (B) se definen por el gran Volumen, Velocidad y Variedad de la información, y requieren nuevas herramientas y técnicas para su análisis.",
        unidad: 2, orden: 8, subtema: "2.2. Datos masivos", tituloUnidad: "Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de los 'Ambientes inteligentes'?",
        opciones: { A: "Programar videojuegos de alta complejidad.", B: "Crear entornos físicos o virtuales que reaccionan de manera proactiva a las personas o eventos para mejorar su experiencia.", C: "Solo gestionar bases de datos relacionales.", D: "Diseñar algoritmos de compresión de imágenes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Ambientes inteligentes (B) (ej. casas inteligentes, ciudades inteligentes) utilizan sensores y computación para adaptar dinámicamente sus recursos (luces, clima, seguridad) a las necesidades del usuario en tiempo real.",
        unidad: 2, orden: 9, subtema: "2.3. Ambientes inteligentes", tituloUnidad: "Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué tecnología es fundamental en el desarrollo de dispositivos como relojes inteligentes y monitores de salud portátiles?",
        opciones: { A: "Realidad Virtual.", B: "Patrones de diseño.", C: "Cómputo móvil y vestible (Wearable Computing).", D: "Computación cuántica." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El Cómputo móvil y vestible (C) se refiere a la tecnología que se lleva puesta (wearables) y es la base para el seguimiento continuo de la salud (monitores cardíacos, smartwatches, etc.) y la interacción móvil avanzada.",
        unidad: 2, orden: 10, subtema: "2.4. Cómputo móvil y vestible", tituloUnidad: "Tecnologías Emergentes"
    }
];