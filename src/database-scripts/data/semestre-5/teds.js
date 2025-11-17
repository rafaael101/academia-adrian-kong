// --- I. IDS Y NOMBRES DE CURSOS (Ajusta estos IDs si es necesario) ---
export const ID_TEDS = "teds";

// --- 🚀 PREGUNTAS DE TECNOLOGÍAS EMERGENTES ---
export const preguntasTEDS = [
    // --- UNIDAD I: Principios de diseño de tecnologías emergentes ---
    // 1.1. Investigación de usuarios (5 preguntas)
    {
        pregunta: "¿Cuál es el objetivo principal de la 'Investigación de usuarios' (User Research) en el diseño de productos?",
        opciones: { A: "Vender el producto al mayor número de usuarios posible.", B: "Entender las necesidades, comportamientos y motivaciones de los usuarios para tomar decisiones de diseño informadas.", C: "Probar el código para asegurar que no tenga errores.", D: "Definir la paleta de colores y la tipografía del producto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La investigación de usuarios (B) es fundamental para basar el diseño en la realidad del usuario (diseño centrado en el usuario), en lugar de en suposiciones del diseñador.",
        unidad: 1, orden: 1, subtema: "1.1. Investigación de usuarios", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre la investigación 'cuantitativa' y 'cualitativa'?",
        opciones: { A: "Cuantitativa usa números; Cualitativa usa palabras.", B: "Cuantitativa mide 'cuánto' o 'cuántos' (datos estadísticos); Cualitativa explora 'por qué' (motivaciones, opiniones).", C: "Cuantitativa se hace al final; Cualitativa se hace al principio.", D: "Cuantitativa es barata; Cualitativa es cara." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) es la distinción fundamental. Cuantitativa (ej. encuestas a 1000 personas) da validez estadística. Cualitativa (ej. entrevistas a 5 personas) da profundidad y contexto.",
        unidad: 1, orden: 2, subtema: "1.1. Investigación de usuarios", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'User Persona' es:",
        opciones: { A: "Un usuario real que prueba el producto.", B: "El diseñador principal del proyecto.", C: "Un arquetipo ficticio que representa a un grupo de usuarios clave, basado en datos de investigación.", D: "El código de identificación de un usuario en la base de datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un 'Persona' (C) es una herramienta que sintetiza la investigación. No es una persona real, sino un personaje (con nombre, foto, metas, frustraciones) que ayuda al equipo a empatizar y diseñar para un usuario específico.",
        unidad: 1, orden: 3, subtema: "1.1. Investigación de usuarios", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué técnica de investigación cualitativa implica 'observar' a los usuarios en su entorno natural (ej. su oficina o casa) para entender su contexto?",
        opciones: { A: "Encuesta (Survey)", B: "Prueba A/B (A/B Testing)", C: "Estudio de campo / Etnográfico (Contextual Inquiry)", D: "Focus Group" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El estudio de campo o indagación contextual (C) es clave para descubrir necesidades no articuladas, observando lo que los usuarios *hacen* en lugar de solo lo que *dicen*.",
        unidad: 1, orden: 4, subtema: "1.1. Investigación de usuarios", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'Mapa de Empatía' (Empathy Map) es una herramienta colaborativa que ayuda al equipo a entender qué...",
        opciones: { A: "Código debe escribirse primero.", B: "Colores prefiere el usuario.", C: "Dice, piensa, siente y hace el usuario.", D: "Precio está dispuesto a pagar el usuario." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El Mapa de Empatía (C) es una herramienta de síntesis que profundiza la comprensión del 'Persona', dividiendo su experiencia en cuatro cuadrantes (dice, piensa, siente, hace) para revelar contradicciones y percepciones.",
        unidad: 1, orden: 5, subtema: "1.1. Investigación de usuarios", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    // 1.2. Arquitectura de la información (5 preguntas)
    {
        pregunta: "¿Qué es la 'Arquitectura de la Información' (AI) en el contexto del diseño digital?",
        opciones: { A: "La infraestructura física del servidor (hardware).", B: "La estructura y organización del contenido (organización, etiquetado y navegación).", C: "El diseño visual de la interfaz (colores y fuentes).", D: "El lenguaje de programación utilizado (ej. Java, Python)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La AI (B) es el 'plano' del contenido. Se enfoca en cómo se organiza, etiqueta y estructura la información para que los usuarios puedan encontrar lo que buscan y completar tareas eficientemente.",
        unidad: 1, orden: 6, subtema: "1.2. Arquitectura de la información", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué técnica de investigación de AI implica pedir a los usuarios que agrupen tarjetas (con nombres de contenido) en categorías que tengan sentido para ellos?",
        opciones: { A: "Card Sorting (Clasificación de Tarjetas)", B: "Wireframing", C: "Prototipado", D: "Prueba de Usabilidad" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'Card Sorting' (A) es una técnica fundamental para diseñar una AI. Ayuda a entender el modelo mental del usuario sobre cómo debe agruparse el contenido, lo que informa el diseño del menú de navegación.",
        unidad: 1, orden: 7, subtema: "1.2. Arquitectura de la información", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'Mapa del Sitio' (Sitemap) en AI es...",
        opciones: { A: "Un prototipo interactivo de la aplicación.", B: "Un diagrama jerárquico que muestra la estructura de todas las páginas/pantallas y cómo se conectan.", C: "El diseño visual de la página de inicio.", D: "Una lista de las tecnologías usadas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El 'Sitemap' (B) es un entregable clave de la AI. Es una vista de 'alto nivel' (a vista de pájaro) de la estructura completa del sitio o app, mostrando la jerarquía y las relaciones.",
        unidad: 1, orden: 8, subtema: "1.2. Arquitectura de la información", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Los tres componentes principales de la Arquitectura de la Información (según el 'modelo de los 3 círculos') son: Usuarios, Contenido y...",
        opciones: { A: "Contexto", B: "Dinero", C: "Diseño", D: "Código" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La AI efectiva se encuentra en la intersección de las 'necesidades del usuario', el 'contenido' (lo que se ofrece) y el 'contexto' (B) (los objetivos del negocio, las limitaciones técnicas, el entorno de uso).",
        unidad: 1, orden: 9, subtema: "1.2. Arquitectura de la información", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Los 'Flujos de Usuario' (User Flows) son diagramas que muestran...",
        opciones: { A: "El diseño visual de cada pantalla.", B: "La estructura de la base de datos.", C: "Los pasos y decisiones que un usuario toma para completar una tarea específica (ej. 'comprar un producto').", D: "El código de la aplicación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los 'User Flows' (C) se centran en la experiencia *secuencial*. Mapean el 'camino feliz' (y los caminos alternativos) que un usuario sigue, pantalla por pantalla, para lograr un objetivo.",
        unidad: 1, orden: 10, subtema: "1.2. Arquitectura de la información", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    // 1.3. Diseño de Interfaz de Usuario (UI) (5 preguntas)
    {
        pregunta: "¿Qué es el 'Diseño de Interfaz de Usuario' (UI Design)?",
        opciones: { A: "Se enfoca en la estructura ósea y la organización del contenido (AI).", B: "Se enfoca en la apariencia visual y la sensación interactiva (look and feel) de la interfaz.", C: "Se enfoca en la investigación para entender las necesidades del usuario (UX Research).", D: "Se enfoca en el código del 'frontend'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Diseño UI (B) es la parte 'visual' del proceso. Incluye la tipografía, los colores, los botones, los íconos, el espaciado (layout) y las animaciones; es el 'qué' ve el usuario.",
        unidad: 1, orden: 11, subtema: "1.3. Diseño de Interfaz de Usuario (UI)", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "La diferencia principal entre 'Diseño UX' (Experiencia de Usuario) y 'Diseño UI' (Interfaz de Usuario) es:",
        opciones: { A: "No hay diferencia, son lo mismo.", B: "UX es el proceso general de cómo *funciona* y *se siente* el producto; UI es la parte visual *específica* de la interfaz.", C: "UX es el código 'backend'; UI es el código 'frontend'.", D: "UX es el texto (copy); UI son las imágenes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) es la mejor definición. UX es el 'por qué' y el 'cómo' (la investigación, la AI, la estrategia, la usabilidad). UI es el 'qué' (la parte gráfica, el 'look and feel'). No puedes tener buen UX sin buen UI, y viceversa.",
        unidad: 1, orden: 12, subtema: "1.3. Diseño de Interfaz de Usuario (UI)", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es un 'Sistema de Diseño' (Design System)?",
        opciones: { A: "El archivo final del prototipo en Figma o Sketch.", B: "El código fuente completo de la aplicación.", C: "Una colección de componentes de UI reutilizables, guiada por estándares claros (principios, guías de estilo, patrones).", D: "Un documento legal que protege el diseño." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un Sistema de Diseño (C) es la 'fuente de verdad'. Permite a los equipos construir productos de manera consistente y eficiente, ya que define cómo se ven y comportan los botones, formularios, etc., y proporciona el código para ellos.",
        unidad: 1, orden: 13, subtema: "1.3. Diseño de Interfaz de Usuario (UI)", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "En UI, ¿qué es la 'Jerarquía Visual'?",
        opciones: { A: "El orden del código HTML.", B: "El principio de diseño que utiliza el tamaño, color, contraste y posición para guiar el ojo del usuario a la información más importante primero.", C: "La lista de diseñadores en el equipo (Junior, Senior, Lead).", D: "El 'sitemap' de la aplicación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La Jerarquía Visual (B) es fundamental. Asegura que el usuario vea el 'Título' (más grande), luego el 'Subtítulo' (mediano) y al final el 'Botón de Acción Principal' (alto contraste), guiando su atención.",
        unidad: 1, orden: 14, subtema: "1.3. Diseño de Interfaz de Usuario (UI)", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es el 'Espacio Negativo' (Negative Space) o 'Espacio en Blanco' (White Space) en UI?",
        opciones: { A: "Un error en el diseño donde falta contenido.", B: "Un área de la pantalla que solo puede ser blanca.", C: "El espacio vacío (márgenes, padding, interlineado) alrededor y entre los elementos de diseño.", D: "Un botón que no hace nada." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El Espacio Negativo (C) (que no tiene que ser blanco) es un elemento de diseño activo. Se usa para reducir el 'ruido' visual, agrupar elementos relacionados y mejorar la legibilidad y el enfoque.",
        unidad: 1, orden: 15, subtema: "1.3. Diseño de Interfaz de Usuario (UI)", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    // 1.4. Wireframing (5 preguntas)
    {
        pregunta: "¿Qué es un 'Wireframe'?",
        opciones: { A: "Un prototipo interactivo de alta fidelidad con colores y fuentes finales.", B: "El código HTML de la página.", C: "Un esquema básico (un 'plano') de una pantalla, que muestra la estructura y el layout, pero *sin* diseño visual (colores, estilos).", D: "El 'sitemap' de la aplicación." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un wireframe (C) (o 'esquema de alambres') es un boceto de 'baja fidelidad'. Se enfoca en '¿qué va aquí?' y '¿qué tan grande es?', pero no en '¿de qué color es?'.",
        unidad: 1, orden: 16, subtema: "1.4. Wireframing", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es el propósito principal de crear 'wireframes'?",
        opciones: { A: "Impresionar al cliente con el diseño visual.", B: "Definir la estructura, la jerarquía de la información y el layout de una pantalla antes de invertir tiempo en el diseño visual (UI).", C: "Probar la velocidad del 'backend'.", D: "Escribir el texto final (copy) de la aplicación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los wireframes (B) son rápidos de crear y modificar. Permiten al equipo (y al cliente) validar la estructura y la funcionalidad sin distraerse con discusiones sobre colores o tipografías.",
        unidad: 1, orden: 17, subtema: "1.4. Wireframing", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "La 'fidelidad' (fidelity) en un wireframe se refiere a:",
        opciones: { A: "Qué tan rápido carga.", B: "Qué tan bueno es el código.", C: "El nivel de detalle y similitud con el producto final (Baja fidelidad = cajas grises; Alta fidelidad = casi real).", D: "Qué tan bien se alinea con la competencia." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. (C) Un wireframe de 'baja fidelidad' (lo-fi) es un boceto rápido. Un wireframe de 'alta fidelidad' (hi-fi) (a veces llamado 'mockup') ya incluye el diseño UI (colores, estilos, imágenes).",
        unidad: 1, orden: 18, subtema: "1.4. Wireframing", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es 'Lorem Ipsum' en el contexto de los wireframes?",
        opciones: { A: "El nombre de un software de diseño.", B: "Un texto de relleno (placeholder) que se usa para simular el contenido de texto antes de tener el texto real.", C: "Un tipo de wireframe interactivo.", D: "Un principio de diseño de UI." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Lorem Ipsum' (B) es un texto en latín simulado que se usa como marcador de posición (placeholder) para que el diseñador pueda enfocarse en el layout sin distraerse por el contenido, y para ver cómo fluye el texto.",
        unidad: 1, orden: 19, subtema: "1.4. Wireframing", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál NO es un beneficio del 'wireframing'?",
        opciones: { A: "Es rápido y barato de iterar.", B: "Permite probar la usabilidad del producto final con datos reales.", C: "Ayuda a definir la jerarquía de la información.", D: "Facilita la comunicación de la estructura con el equipo y el cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los wireframes (B) son de baja fidelidad y no son el producto final. Si bien se pueden hacer 'pruebas de wireframes', no reemplazan la prueba de usabilidad del prototipo de alta fidelidad o del producto real.",
        unidad: 1, orden: 20, subtema: "1.4. Wireframing", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    // 1.5. Prototipado (5 preguntas)
    {
        pregunta: "¿Qué es un 'prototipo' en el diseño de tecnologías emergentes?",
        opciones: { A: "El código fuente final y optimizado.", B: "El plan de marketing del producto.", C: "Una simulación o modelo (de baja o alta fidelidad) de un producto, creado para probar un concepto o idea.", D: "La base de datos del sistema." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un prototipo (C) es una 'versión de prueba' que permite a los diseñadores y usuarios interactuar con la idea (aunque sea en papel) antes de construirla.",
        unidad: 1, orden: 21, subtema: "1.5. Prototipado", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "La principal diferencia entre un 'wireframe' y un 'prototipo' es:",
        opciones: { A: "El wireframe es estático (estructura); el prototipo es (generalmente) interactivo (flujo).", B: "El wireframe usa colores; el prototipo es en blanco y negro.", C: "El wireframe es código; el prototipo es diseño.", D: "No hay diferencia, son lo mismo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. (A) Un wireframe es un 'plano' de una pantalla. Un prototipo conecta esos planos. Un 'prototipo de baja fidelidad' puede ser simplemente wireframes en papel que simulas pasar. Un 'prototipo de alta fidelidad' (en Figma, Sketch) simula la navegación real.",
        unidad: 1, orden: 22, subtema: "1.5. Prototipado", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es un prototipo de 'alta fidelidad' (Hi-Fi Prototype)?",
        opciones: { A: "Un boceto en una servilleta.", B: "Un wireframe con cajas grises.", C: "Un prototipo que se ve y funciona muy parecido al producto final (con UI, interacciones, microanimaciones).", D: "Un documento de texto describiendo la idea." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los prototipos de alta fidelidad (C) (hechos en herramientas como Figma, Sketch, Axure) son cruciales para las pruebas de usabilidad finales y para entregar a los desarrolladores, ya que simulan la experiencia real.",
        unidad: 1, orden: 23, subtema: "1.5. Prototipado", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es el propósito principal de crear un prototipo?",
        opciones: { A: "Tener el código listo para producción.", B: "Validar ideas, probar la usabilidad y obtener retroalimentación de usuarios (y stakeholders) de forma rápida y barata.", C: "Definir el costo del proyecto.", D: "Escribir la documentación del usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El prototipado (B) es la esencia del 'fallar rápido' (fail fast). Es mejor descubrir que un flujo de pago es confuso en un prototipo de Figma (que toma 2 horas arreglar) que cuando ya está programado (que toma 2 semanas arreglar).",
        unidad: 1, orden: 24, subtema: "1.5. Prototipado", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'prototipo de papel' (paper prototype) es un ejemplo de:",
        opciones: { A: "Prototipo de alta fidelidad.", B: "Prototipo de baja fidelidad.", C: "Producto Mínimo Viable (MVP).", D: "Sistema de Diseño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El prototipo de papel (B) es la forma más rápida y barata de prototipar. Permite probar ideas en minutos, simplemente dibujando las pantallas en papel y pidiendo al usuario que 'toque' los botones.",
        unidad: 1, orden: 25, subtema: "1.5. Prototipado", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    // 1.6. Prueba de usuario (5 preguntas)
    {
        pregunta: "¿Qué es una 'Prueba de Usuario' (o Prueba de Usabilidad)?",
        opciones: { A: "Una encuesta para medir la satisfacción del usuario.", B: "Una técnica de evaluación donde se observa a un usuario real interactuando con el producto (o prototipo) para completar tareas específicas.", C: "Una prueba de código (unit test) que simula a un usuario.", D: "Una presentación de ventas del producto al usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) es la definición. La clave es 'observar' (no guiar) al usuario mientras intenta realizar 'tareas' (ej. 'encuentra un zapato rojo y añádelo al carrito') para identificar dónde se confunde o frustra.",
        unidad: 1, orden: 26, subtema: "1.6. Prueba de usuario", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "En una prueba de usabilidad 'moderada', ¿cuál es el rol del 'moderador'?",
        opciones: { A: "Ayudar al usuario a completar la tarea si se atora.", B: "Explicarle al usuario cómo funciona el diseño (darle un tutorial).", C: "Observar, hacer preguntas neutrales (ej. '¿qué esperabas que pasara?') y animar al usuario a 'pensar en voz alta'.", D: "Defender el diseño si el usuario lo critica." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El moderador (C) es un observador neutral. Su trabajo es hacer que el usuario 'piense en voz alta' (Think Aloud Protocol) para entender su modelo mental, sin contaminar la prueba ayudándolo (B) o defendiendo (D).",
        unidad: 1, orden: 27, subtema: "1.6. Prueba de usuario", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es la principal diferencia entre una 'Prueba de Usabilidad' y un 'Focus Group'?",
        opciones: { A: "La prueba de usabilidad es grupal, el focus group es individual.", B: "La prueba de usabilidad evalúa lo que la gente *hace* (comportamiento); el focus group evalúa lo que la gente *dice* (opiniones).", C: "La prueba de usabilidad mide el código; el focus group mide el diseño.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) es la clave. Un Focus Group (discusión grupal) sirve para entender opiniones y actitudes ('¿les gusta la idea de esta marca?'). Una Prueba de Usabilidad (individual) sirve para ver si pueden *usar* la interfaz ('¿encontraron el botón de pago?').",
        unidad: 1, orden: 28, subtema: "1.6. Prueba de usuario", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuántos usuarios se recomienda probar en una ronda de pruebas de usabilidad cualitativas (según Jakob Nielsen)?",
        opciones: { A: "500 usuarios, para tener validez estadística.", B: "100 usuarios.", C: "Solo 1 usuario (el 'user persona').", D: "5 usuarios." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. La investigación de Nielsen y Norman Group demostró que probar con 5 usuarios (D) es suficiente para descubrir alrededor del 85% de los problemas de usabilidad. Es mejor hacer *múltiples rondas* de 5 usuarios (diseñar-probar-arreglar-probar) que una sola ronda con 50.",
        unidad: 1, orden: 29, subtema: "1.6. Prueba de usuario", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Una 'Prueba A/B' (A/B Testing) es un tipo de prueba de usuario...",
        opciones: { A: "Cualitativa, donde se entrevista a 2 usuarios (A y B).", B: "Cuantitativa, donde se muestra aleatoriamente dos versiones (A y B) de un diseño a miles de usuarios para ver cuál funciona mejor (ej. más clics).", C: "Donde se prueba el prototipo A y luego el prototipo B.", D: "Que solo prueba la Arquitectura de la Información." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La Prueba A/B (B) es una prueba cuantitativa (estadística) en vivo. Se usa para optimizar un elemento específico (ej. '¿funciona mejor el botón rojo (A) o el verde (B)?') midiendo la conversión real.",
        unidad: 1, orden: 30, subtema: "1.6. Prueba de usuario", tituloUnidad: "UNIDAD I. Principios de diseño de tecnologías emergentes"
    },

    // --- UNIDAD II: Procesos en el diseño de tecnologías emergentes ---
    // 2.1 Diseño de Apps (5 preguntas)
    {
        pregunta: "¿Cuál es una consideración de diseño *crítica* y *única* para 'Diseño de Apps' (móviles) comparada con el diseño web de escritorio?",
        opciones: { A: "Necesidad de un 'backend'.", B: "El 'contexto' de uso (móvil, con una mano, en movimiento) y las limitaciones de la pantalla (pequeña).", C: "Uso de colores y tipografía.", D: "La necesidad de un nombre y un logo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El diseño móvil (B) debe priorizar la simplicidad, las 'zonas táctiles' (thumb-friendly design) y la intermitencia del uso (el usuario abre la app 1 minuto mientras espera el autobús).",
        unidad: 2, orden: 31, subtema: "2.1 Diseño de Apps", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "Las 'Guías de Interfaz Humana' (Human Interface Guidelines) de Apple y 'Material Design' de Google son...",
        opciones: { A: "Lenguajes de programación.", B: "Sistemas de Diseño (y filosofías) específicos de la plataforma (iOS y Android) que guían cómo deben verse y comportarse las apps.", C: "Requisitos legales para publicar una app.", D: "Tipos de hardware de servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Son los 'Sistemas de Diseño' nativos. Seguir 'Material Design' (Android) o 'HIG' (iOS) asegura que tu app se sienta 'nativa' y familiar para el usuario en esa plataforma.",
        unidad: 2, orden: 32, subtema: "2.1 Diseño de Apps", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué significa el enfoque 'Mobile First' (Móvil Primero) en el diseño?",
        opciones: { A: "Diseñar solo para teléfonos móviles y no para escritorio.", B: "Diseñar primero la versión móvil (la más simple y restringida) y luego 'mejorar progresivamente' para pantallas más grandes (tablet, escritorio).", C: "Programar primero la app de Android y luego la de iOS.", D: "Usar la tecnología móvil más cara." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. 'Mobile First' (B) es una estrategia de 'mejora progresiva'. Fuerza al diseñador a enfocarse en el contenido y la funcionalidad *esencial* primero (debido a la pantalla pequeña), y luego añadir 'extras' en pantallas más grandes.",
        unidad: 2, orden: 33, subtema: "2.1 Diseño de Apps", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'Patrón de Navegación' común en el diseño de apps (popularizado por Material Design) que consiste en un menú que se desliza desde la izquierda es:",
        opciones: { A: "Navegación por Pestañas (Tab Bar)", B: "Navegación Jerárquica (Hierarchy)", C: "Menú de Hamburguesa (Navigation Drawer)", D: "Navegación por Tarjetas (Cards)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'Menú de Hamburguesa' (C) (llamado así por el ícono ☰) es un 'Navigation Drawer' que oculta la navegación principal fuera de la pantalla, ahorrando espacio.",
        unidad: 2, orden: 34, subtema: "2.1 Diseño de Apps", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "Las 'Notificaciones Push' (Push Notifications) son una característica de las apps móviles que debe diseñarse con cuidado para:",
        opciones: { A: "Enviar tantos anuncios como sea posible.", B: "Asegurar que la app esté siempre abierta y consumiendo batería.", C: "Proveer valor al usuario (ser oportunas, relevantes y accionables) sin ser molestas o 'spammy'.", D: "Reemplazar la necesidad de un correo electrónico." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El diseño de notificaciones (C) es parte del UX. Mal diseñadas (demasiado frecuentes, irrelevantes) son la razón principal por la que los usuarios desinstalan apps.",
        unidad: 2, orden: 35, subtema: "2.1 Diseño de Apps", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    // 2.2 Diseño de sistemas (5 preguntas)
    {
        pregunta: "El 'Diseño de Sistemas' (Systems Design) en software se diferencia del 'Diseño de Apps' en que...",
        opciones: { A: "Se enfoca más en la arquitectura de 'alto nivel' (backend, bases de datos, APIs, escalabilidad) que en la UI.", B: "Se enfoca solo en la UI y no en la funcionalidad.", C: "Es más fácil y rápido que el diseño de apps.", D: "Solo se aplica a hardware, no a software." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El Diseño de Sistemas (A) (ej. '¿cómo diseñarías Twitter?') se enfoca en la arquitectura técnica: cómo fluyen los datos, cómo se comunican los microservicios, cómo escalar para millones de usuarios, etc.",
        unidad: 2, orden: 36, subtema: "2.2 Diseño de sistemas", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "En Diseño de Sistemas, ¿qué significa 'Escalabilidad'?",
        opciones: { A: "Qué tan bonito se ve el sistema.", B: "La capacidad del sistema para manejar una carga creciente (más usuarios, más datos) de manera eficiente.", C: "Qué tan seguro es el sistema contra hackers.", D: "Qué tan rápido se puede diseñar el sistema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La escalabilidad (B) es clave. 'Escalabilidad vertical' (más poder a un servidor) y 'Escalabilidad horizontal' (más servidores) son estrategias para manejar el crecimiento.",
        unidad: 2, orden: 37, subtema: "2.2 Diseño de sistemas", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es una 'API' (Application Programming Interface) en el diseño de sistemas?",
        opciones: { A: "La interfaz de usuario visual.", B: "Un 'contrato' que permite que dos sistemas de software se comuniquen (ej. la App móvil se comunica con el 'backend' a través de una API).", C: "La base de datos.", D: "Un tipo de servidor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una API (B) es el 'mesero' del sistema. El 'cliente' (la app) le pide al 'mesero' (la API) 'tráeme los datos del usuario 123', y el 'mesero' va a la 'cocina' (backend/base de datos) y se los trae.",
        unidad: 2, orden: 38, subtema: "2.2 Diseño de sistemas", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'Balanceador de Carga' (Load Balancer) es un componente de diseño de sistemas que...",
        opciones: { A: "Decide qué colores usar en la UI.", B: "Distribuye el tráfico de red entrante (peticiones de usuarios) entre múltiples servidores.", C: "Almacena los datos del usuario.", D: "Asegura que el diseño esté balanceado (espacio negativo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Balanceador de Carga (B) es crucial para la escalabilidad y la 'alta disponibilidad'. Evita que un solo servidor se sature, repartiendo el trabajo entre un 'pool' de servidores.",
        unidad: 2, orden: 39, subtema: "2.2 Diseño de sistemas", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "La 'Latencia' (Latency) en un sistema es...",
        opciones: { A: "El número de usuarios que puede manejar.", B: "El tiempo (el 'retraso') que tarda una petición en ir y volver (ej. desde que haces clic hasta que ves el resultado).", C: "La seguridad del sistema.", D: "La cantidad de datos almacenados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La latencia (B) es el 'retraso' o 'ping'. Un objetivo clave del diseño de sistemas es reducir la latencia (hacer que el sistema se sienta rápido) incluso cuando la carga (usuarios) aumenta.",
        unidad: 2, orden: 40, subtema: "2.2 Diseño de sistemas", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    // 2.3 Tecnología emergente (5 preguntas)
    {
        pregunta: "¿Qué define a una 'Tecnología Emergente'?",
        opciones: { A: "Es una tecnología que ya es obsoleta.", B: "Es una tecnología que solo existe en la ciencia ficción.", C: "Es una tecnología (o innovación) en desarrollo que tiene el potencial de crear un impacto significativo (o disruptivo) en el futuro cercano.", D: "Es una tecnología que solo usan las grandes empresas (emergentes)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. (C) Son tecnologías en fase de desarrollo o adopción temprana (ej. IA Generativa, Quantum Computing, Web3) cuyo impacto total aún se está explorando.",
        unidad: 2, orden: 41, subtema: "2.3 Tecnología emergente", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál de las siguientes se considera actualmente una 'Tecnología Emergente' con un gran potencial disruptivo?",
        opciones: { A: "El correo electrónico (Email).", B: "La televisión a color.", C: "La Inteligencia Artificial Generativa (ej. ChatGPT, DALL-E).", D: "Las hojas de cálculo (Spreadsheets)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La IA Generativa (C) es emergente porque está cambiando radicalmente la creación de contenido, la programación y la búsqueda. (A), (B) y (D) son tecnologías 'maduras'.",
        unidad: 2, orden: 42, subtema: "2.3 Tecnología emergente", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "El 'Hype Cycle' (Ciclo de Sobreexpectación) de Gartner es un modelo que describe las fases de una tecnología emergente. ¿Cuál es la primera fase?",
        opciones: { A: "Meseta de productividad (Plateau of Productivity).", B: "Pico de expectativas infladas (Peak of Inflated Expectations).", C: "Lanzamiento de la tecnología (Technology Trigger).", D: "Abismo de la desilusión (Trough of Disillusionment)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. El ciclo comienza con el 'Lanzamiento' (C) (la invención). Luego sube al 'Pico de expectativas' (B) (todos hablan de ella). Luego cae al 'Abismo de la desilusión' (D) (no cumple las expectativas). Y finalmente sube a la 'Meseta de productividad' (A) (uso real).",
        unidad: 2, orden: 43, subtema: "2.3 Tecnología emergente", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué desafío ético es *crucial* en el diseño de tecnologías emergentes como la IA y el 'Machine Learning'?",
        opciones: { A: "Asegurar que el diseño visual use los colores de moda.", B: "El 'sesgo' (bias) en los datos y los algoritmos, que puede perpetuar o amplificar la discriminación.", C: "Asegurar que la tecnología sea lo más cara posible.", D: "Que la tecnología reemplace tareas manuales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El 'sesgo algorítmico' (B) es un riesgo enorme. Si una IA se entrena con datos históricos sesgados (ej. decisiones de contratación pasadas), la IA 'aprenderá' ese sesgo y lo aplicará a escala.",
        unidad: 2, orden: 44, subtema: "2.3 Tecnología emergente", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "El concepto de 'Web3' (basado en 'Blockchain', 'NFTs' y 'DeFi') es una tecnología emergente que propone...",
        opciones: { A: "Una web más rápida (Web 2.5).", B: "Una web controlada por grandes corporaciones (como Web 2.0).", C: "Una web 'descentralizada', donde los usuarios (en teoría) son dueños de sus datos e identidad.", D: "Una web que solo funciona en dispositivos móviles." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Web3 (C) es la visión (aún emergente y debatida) de una internet construida sobre la descentralización del 'blockchain', en contraste con la Web 2.0 (Facebook, Google) que está centralizada en plataformas.",
        unidad: 2, orden: 45, subtema: "2.3 Tecnología emergente", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    // 2.4 Interacción Humano-Computadora (5 preguntas)
    {
        pregunta: "¿Qué estudia la 'Interacción Humano-Computadora' (HCI - Human-Computer Interaction)?",
        opciones: { A: "Solo el hardware (teclados, ratones).", B: "El diseño, evaluación e implementación de sistemas informáticos interactivos para uso humano, y el estudio de los fenómenos que los rodean.", C: "Cómo las computadoras interactúan entre sí (redes).", D: "La historia de la computación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. HCI (B) es el campo académico multidisciplinario (informática, psicología, sociología) que estudia cómo los humanos usan la tecnología. El 'Diseño UX' es, en gran medida, la aplicación práctica de HCI.",
        unidad: 2, orden: 46, subtema: "2.4 Interacción Humano-Computadora", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es la 'Usabilidad' (Usability) según la definición de Jakob Nielsen?",
        opciones: { A: "Qué tan 'bonito' es un sistema.", B: "Qué tan rápido es el 'backend' del sistema.", C: "Un atributo de calidad que mide qué tan fácil es de usar la interfaz (Aprender, Eficiencia, Recordar, Errores, Satisfacción).", D: "El costo total del sistema." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La usabilidad (C) es el núcleo de HCI. Nielsen la desglosa en 5 componentes: Facilidad de aprendizaje (Learnability), Eficiencia, Facilidad de recordar (Memorability), Errores (Error handling), y Satisfacción.",
        unidad: 2, orden: 47, subtema: "2.4 Interacción Humano-Computadora", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "La 'Ley de Fitts' (Fitts's Law) en HCI es un modelo que predice que...",
        opciones: { A: "El tiempo para apuntar a un objetivo es una función del (la distancia al objetivo) / (el tamaño del objetivo).", B: "Un usuario solo puede recordar 7 (± 2) elementos a la vez.", C: "El usuario promedio lee el 20% del texto.", D: "El sistema siempre fallará en el peor momento." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La Ley de Fitts (A) es un principio fundamental. Explica por qué los botones grandes y cercanos (como el botón 'Cerrar') son más fáciles/rápidos de presionar que los botones pequeños y lejanos. (B) es la Ley de Miller.",
        unidad: 2, orden: 48, subtema: "2.4 Interacción Humano-Computadora", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'Affordance' (o 'percepción de uso') en HCI es:",
        opciones: { A: "El costo de la licencia del software.", B: "Una propiedad (real o percibida) de un objeto que sugiere cómo debe usarse. (Ej. un botón 'parece' presionable).", C: "Un error en el sistema.", D: "El manual de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un 'affordance' (B) es una pista visual. Un picaporte *sugiere* (affords) jalar. Un botón 3D con sombra *sugiere* (affords) presionar. Un texto azul subrayado *sugiere* (affords) hacer clic (un 'affordance' aprendido).",
        unidad: 2, orden: 49, subtema: "2.4 Interacción Humano-Computadora", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "Las 'Heurísticas de Usabilidad' de Nielsen (ej. 'Visibilidad del estado del sistema', 'Prevención de errores') son:",
        opciones: { A: "Leyes estrictas que el código debe seguir.", B: "Principios generales (reglas 'de oro' o 'de sentido común') para evaluar la usabilidad de un diseño.", C: "Algoritmos de 'Machine Learning'.", D: "Tipos de pruebas de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las 10 heurísticas (B) son una 'lista de verificación' (checklist) de usabilidad. Una 'Evaluación Heurística' implica que expertos revisen una interfaz usando esta lista para encontrar problemas.",
        unidad: 2, orden: 50, subtema: "2.4 Interacción Humano-Computadora", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    // 2.5 Diseño Web (5 preguntas)
    {
        pregunta: "¿Qué es el 'Diseño Web Responsivo' (Responsive Web Design - RWD)?",
        opciones: { A: "Un diseño que 'responde' a las emociones del usuario.", B: "Un diseño que carga en menos de 1 segundo.", C: "Un enfoque de diseño (usando 'media queries' de CSS) que permite que el layout se adapte (fluya) a diferentes tamaños de pantalla (móvil, tablet, escritorio).", D: "Un diseño que solo funciona en la web, no en apps." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. RWD (C) es la práctica estándar actual. En lugar de construir un sitio 'móvil' separado, se construye *un solo* sitio cuyo 'layout' (ej. de 1 columna en móvil a 3 columnas en escritorio) se adapta fluidamente.",
        unidad: 2, orden: 51, subtema: "2.5 Diseño Web", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuáles son las tres tecnologías (lenguajes) *fundamentales* del 'frontend' en el Diseño Web?",
        opciones: { A: "Java, Python y SQL", B: "HTML, CSS y JavaScript", C: "Figma, Sketch y Adobe XD", D: "React, Angular y Vue" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) es el trío fundamental. HTML (estructura/contenido). CSS (estilo/apariencia visual). JavaScript (interactividad/comportamiento). (D) son 'frameworks' de JavaScript que se construyen sobre (B).",
        unidad: 2, orden: 52, subtema: "2.5 Diseño Web", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "En Diseño Web, la 'Accesibilidad' (a11y) se refiere a:",
        opciones: { A: "Qué tan rápido carga la página.", B: "Qué tan cara es la página.", C: "El diseño y la práctica de asegurar que el sitio web pueda ser utilizado por personas con discapacidades (visuales, auditivas, motoras, cognitivas).", D: "Qué tan bien se posiciona en Google (SEO)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La accesibilidad (C) (a-once-letras-y) es un requisito ético y (a menudo) legal. Incluye prácticas como usar 'texto alternativo' (alt text) en imágenes, asegurar contraste de color y permitir la navegación por teclado.",
        unidad: 2, orden: 53, subtema: "2.5 Diseño Web", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué mide la métrica de 'Core Web Vitals' (LCP, FID, CLS) de Google?",
        opciones: { A: "El número de visitantes.", B: "El costo del servidor.", C: "La 'experiencia de usuario' de la página (rendimiento de carga, interactividad y estabilidad visual).", D: "El número de errores de código." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. (C) Son métricas de rendimiento centradas en el usuario. LCP (Largest Contentful Paint) mide la carga. FID (First Input Delay) mide la interactividad. CLS (Cumulative Layout Shift) mide la estabilidad visual (elementos que 'saltan').",
        unidad: 2, orden: 54, subtema: "2.5 Diseño Web", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Diseño Web Adaptativo' (Adaptive) y 'Diseño Web Responsivo' (Responsive)?",
        opciones: { A: "Son exactamente lo mismo.", B: "Responsivo es 'fluido' (un layout se adapta); Adaptativo es 'basado en puntos de corte' (se cargan layouts distintos para móvil, tablet, etc.).", C: "Responsivo usa CSS; Adaptativo usa JavaScript.", D: "Adaptativo es más moderno que Responsivo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. (B) es la distinción técnica. Responsivo (RWD) es 'fluido' y el estándar hoy. Adaptativo (AWD) detecta el dispositivo en el servidor (o al inicio) y entrega un 'layout' específico (menos común hoy en día).",
        unidad: 2, orden: 55, subtema: "2.5 Diseño Web", tituloUnidad: "UNIDAD II. Procesos en el diseño de tecnologías emergentes"
    },

    // --- UNIDAD III: Perspectivas de diseño de tecnologías emergentes ---
    // 3.1 Entrevistas (5 preguntas)
    {
        pregunta: "En el contexto de la investigación de usuarios (UX), ¿cuál es el objetivo de una 'entrevista'?",
        opciones: { A: "Vender el producto al usuario.", B: "Obtener datos estadísticos sobre cuántos usuarios quieren una función.", C: "Obtener una comprensión profunda y cualitativa de las experiencias, motivaciones y frustraciones del usuario.", D: "Validar que el código funciona." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Las entrevistas (C) son una técnica cualitativa. El objetivo es escuchar las 'historias' del usuario para descubrir el 'por qué' detrás de sus acciones.",
        unidad: 3, orden: 56, subtema: "3.1 Entrevistas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una entrevista 'estructurada' y una 'semiestructurada'?",
        opciones: { A: "La estructurada es cara; la semiestructurada es barata.", B: "La estructurada sigue un guion rígido (como una encuesta); la semiestructurada tiene un guion guía, pero permite flexibilidad para explorar temas inesperados.", C: "La estructurada es para usuarios; la semiestructurada es para 'stakeholders'.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) En UX, la 'semiestructurada' es la más común. Permite consistencia (se preguntan los mismos temas clave a todos) pero también flexibilidad (se pueden hacer preguntas de seguimiento '¿por qué dijiste eso?').",
        unidad: 3, orden: 57, subtema: "3.1 Entrevistas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Por qué es una *mala* práctica preguntar en una entrevista de usuario: '¿Te gustaría una función que haga X?' (una pregunta hipotética)?",
        opciones: { A: "Es una buena pregunta, siempre hay que hacerla.", B: "Porque el usuario siempre dirá 'sí' (es gratis pedir), pero esto no predice su comportamiento real.", C: "Porque el usuario no entenderá la pregunta.", D: "Porque es demasiado específica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Los usuarios son malos predictores de su propio futuro. Es mejor preguntar sobre el pasado ('Cuéntame la última vez que intentaste hacer X') que sobre el futuro ('¿Comprarías...?').",
        unidad: 3, orden: 58, subtema: "3.1 Entrevistas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "En una entrevista de usuario, ¿qué es una 'pregunta abierta' (open-ended)?",
        opciones: { A: "Una pregunta que se responde con 'Sí' o 'No'. (Ej. '¿Te gustó?')", B: "Una pregunta que invita a una historia. (Ej. 'Cuéntame sobre tu experiencia con...')", C: "Una pregunta de opción múltiple.", D: "Una pregunta sobre el futuro." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Las preguntas abiertas (Qué, Cómo, Por qué, Cuéntame sobre...) son la base de la entrevista cualitativa, ya que evitan las respuestas cortas (A) y generan datos ricos.",
        unidad: 3, orden: 59, subtema: "3.1 Entrevistas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Una entrevista con un 'Stakeholder' (interesado, ej. el gerente de producto, el CEO) se diferencia de una entrevista con un 'Usuario' en que...",
        opciones: { A: "Es exactamente igual, se les pregunta lo mismo.", B: "Al 'Stakeholder' se le pregunta sobre los 'objetivos del negocio', 'limitaciones técnicas' y 'criterios de éxito'; al 'Usuario' sobre sus 'necesidades y tareas'.", C: "Al 'Usuario' se le paga; al 'Stakeholder' no.", D: "Las entrevistas a 'Stakeholders' no son necesarias." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Las entrevistas a 'Stakeholders' son cruciales al inicio (Kick-off) para entender el 'Contexto' (los objetivos de negocio) y las restricciones del proyecto.",
        unidad: 3, orden: 60, subtema: "3.1 Entrevistas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    // 3.2 Perspectivas de liderazgo (5 preguntas)
    {
        pregunta: "En el contexto del diseño, el 'liderazgo' (Design Leadership) se refiere a:",
        opciones: { A: "Ser el único diseñador que toma todas las decisiones (liderazgo autoritario).", B: "La capacidad de articular el valor del diseño para el negocio, gestionar equipos de diseño, y crear una cultura de diseño en la organización.", C: "Solo a los 'Jefes' (Managers) y no a los diseñadores individuales.", D: "La habilidad de usar el software de diseño más rápido que los demás." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El liderazgo en diseño (B) va más allá de la 'artesanía' (hacer buenos diseños). Se trata de estrategia, influencia, evangelización del diseño centrado en el usuario y gestión de personas.",
        unidad: 3, orden: 61, subtema: "3.2 Perspectivas de liderazgo", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "La 'madurez del diseño' (Design Maturity) en una organización se refiere a:",
        opciones: { A: "Qué tan antiguos son los diseñadores.", B: "Qué tan 'bonitos' son los diseños.", C: "El nivel en que una organización integra el diseño en su estrategia (Nivel 1: Diseño como estética; Nivel 5: Diseño como estrategia central).", D: "Cuánto gasta la empresa en software de diseño." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Es un modelo para medir qué tan en serio se toma el diseño. En organizaciones de baja madurez, el diseño es solo 'hacer que se vea bonito' al final. En alta madurez (ej. Apple, Google), el diseño *define* la estrategia.",
        unidad: 3, orden: 62, subtema: "3.2 Perspectivas de liderazgo", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Un 'Design Sprint' (popularizado por Google Ventures) es:",
        opciones: { A: "Un proceso de 5 días para validar ideas y resolver grandes desafíos, comprimiendo meses de trabajo (diseño, prototipado, prueba) en una semana.", B: "Una carrera que hacen los diseñadores.", C: "La fase final de programación antes del lanzamiento.", D: "Una reunión de 1 hora para revisar el diseño." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es una metodología de 'Design Thinking' intensiva (A). Lunes (Entender), Martes (Idear), Miércoles (Decidir), Jueves (Prototipar), Viernes (Probar con 5 usuarios). Es una herramienta de liderazgo para alinear equipos y validar rápido.",
        unidad: 3, orden: 63, subtema: "3.2 Perspectivas de liderazgo", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "En el liderazgo de diseño, ¿qué es 'evangelizar el diseño'?",
        opciones: { A: "Obligar a todos a usar el mismo software.", B: "Probar que el diseño es la única disciplina importante.", C: "Comunicar y demostrar activamente el valor del diseño centrado en el usuario a otras áreas de la compañía (ingeniería, marketing, producto).", D: "Contratar solo a los mejores diseñadores." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Es el trabajo del líder de diseño de 'vender' el proceso. Significa mostrar (con datos) cómo la investigación de usuarios y un buen UX impactan positivamente los objetivos del negocio (ej. mayor conversión, menor 'churn').",
        unidad: 3, orden: 64, subtema: "3.2 Perspectivas de liderazgo", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es un 'IC' (Individual Contributor) en un equipo de diseño?",
        opciones: { A: "Un 'manager' o jefe de equipo.", B: "Un diseñador 'senior' o 'staff' que ejerce liderazgo a través de la 'artesanía' (craft) y la mentoría, sin gestionar personas (no es manager).", C: "Un 'junior' o 'trainee'.", D: "Un 'freelancer' o externo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. (B) Las organizaciones de diseño maduras ofrecen dos 'caminos' (tracks) de liderazgo: el 'Manager' (gestión de personas) y el 'IC' (gestión de la calidad del diseño, estrategia y mentoría técnica).",
        unidad: 3, orden: 65, subtema: "3.2 Perspectivas de liderazgo", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    // 3.3 Impacto social (5 preguntas)
    {
        pregunta: "El 'Diseño Ético' (Ethical Design) se enfoca en:",
        opciones: { A: "Diseñar productos que sean lo más adictivos posible para maximizar el 'engagement'.", B: "El impacto moral del diseño, priorizando el bienestar del usuario y la sociedad sobre las métricas de negocio a corto plazo.", C: "Asegurar que el diseño sea estéticamente placentero.", D: "Usar solo software 'open source'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Diseño Ético (B) cuestiona el 'Diseño Persuasivo'. (A) (maximizar 'engagement' a toda costa) es lo que el diseño ético busca *evitar* (ej. 'scroll infinito', 'streaks' de Snapchat).",
        unidad: 1, orden: 66, subtema: "3.3 Impacto social", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es un 'Dark Pattern' (Patrón Oscuro) en el diseño?",
        opciones: { A: "Un diseño que usa 'modo oscuro' (dark mode).", B: "Una interfaz de usuario diseñada intencionalmente para 'engañar' al usuario para que realice una acción que no pretendía (ej. suscribirse, comprar seguro).", C: "Un diseño que aún no se ha lanzado.", D: "Un diseño con mal contraste de color." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Los 'Dark Patterns' son el opuesto al diseño ético. Ejemplos incluyen el 'Roach Motel' (fácil de entrar, difícil de salir, ej. cancelar suscripción) o 'Confirmshaming' (ej. 'No, gracias, prefiero pagar el precio completo').",
        unidad: 3, orden: 67, subtema: "3.3 Impacto social", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "El concepto de 'Diseño Inclusivo' (Inclusive Design) se refiere a:",
        opciones: { A: "Diseñar un producto 'promedio' para la mayoría.", B: "Diseñar productos que sean utilizables por la mayor cantidad de personas posible, independientemente de su edad, género, habilidad, contexto o situación.", C: "Diseñar solo para grupos minoritarios.", D: "Diseñar productos de lujo (exclusivos)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Diseño Inclusivo (B) va más allá de la 'accesibilidad' (discapacidad). Se trata de *incluir* en el proceso de diseño a personas con diversas perspectivas (ej. diferentes antecedentes culturales, situaciones temporales - como un brazo roto).",
        unidad: 3, orden: 68, subtema: "3.3 Impacto social", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es el 'impacto social' negativo más discutido de las tecnologías emergentes como las redes sociales?",
        opciones: { A: "El aumento de la productividad.", B: "La facilidad de conexión con familiares lejanos.", C: "La polarización, la desinformación (fake news) y el impacto en la salud mental (ansiedad, depresión) debido a la 'economía de la atención'.", D: "El alto costo de los teléfonos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. (C) Si bien (A) y (B) son impactos positivos, el impacto social negativo (la 'externalidad') se centra en cómo los algoritmos optimizados para 'engagement' (atención) terminan promoviendo contenido extremo y afectando el bienestar.",
        unidad: 3, orden: 69, subtema: "3.3 Impacto social", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "El 'Diseño Sostenible' (Sustainable Design) en tecnología se preocupa por:",
        opciones: { A: "El impacto ambiental de la tecnología (ej. consumo de energía de los centros de datos, ciclo de vida del hardware, 'e-waste').", B: "Qué tan 'sostenible' es el modelo de negocio (si da ganancias).", C: "Qué tan 'verde' es el color de la interfaz de usuario.", D: "Diseñar algo que dure para siempre sin actualizaciones." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. (A) El impacto social también incluye el impacto ambiental. El 'Diseño Sostenible' (o 'Green Tech') considera la huella de carbono de la infraestructura digital (ej. el entrenamiento de modelos de IA consume muchísima energía).",
        unidad: 3, orden: 70, subtema: "3.3 Impacto social", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    // 3.4 Las organizaciones digitales disruptivas (5 preguntas)
    {
        pregunta: "¿Qué caracteriza a una 'organización digital disruptiva' (ej. Uber, Airbnb, Netflix)?",
        opciones: { A: "Siguen el modelo de negocio tradicional de su industria.", B: "Usan la tecnología (plataformas, datos) para crear un nuevo modelo de negocio que 'perturba' (disrupt) y desplaza a los líderes establecidos (ej. taxis, hoteles, Blockbuster).", C: "Son empresas con mal servicio al cliente.", D: "Son empresas que solo existen en Silicon Valley." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) La 'disrupción' (según Clayton Christensen) no es solo 'ser nuevo'. Es usar la tecnología para ofrecer una solución más simple, barata o accesible que ataca un mercado que los líderes establecidos ignoran, hasta que es demasiado tarde.",
        unidad: 3, orden: 71, subtema: "3.4 Las organizaciones digitales disruptivas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es un 'Efecto de Red' (Network Effect), clave para muchas organizaciones disruptivas (ej. Facebook, WhatsApp)?",
        opciones: { A: "El costo de la red de internet.", B: "Un producto o servicio cuyo valor *aumenta* para cada usuario a medida que *más* usuarios se unen a la red.", C: "Un error de red (caída del sistema).", D: "Una estrategia de marketing viral." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Es el 'poder' de las plataformas. WhatsApp no valía nada cuando solo lo tenían 10 personas. Vale muchísimo cuando *todos* tus amigos lo tienen. Esto crea barreras de entrada ('fosos') muy altas para la competencia.",
        unidad: 3, orden: 72, subtema: "3.4 Las organizaciones digitales disruptivas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "Las metodologías 'Agile' (Ágil) y 'Lean' (Esbelto) son cruciales para las organizaciones disruptivas porque...",
        opciones: { A: "Permiten planificar el producto completo con 5 años de anticipación (como 'Waterfall').", B: "Se centran en la burocracia y la documentación extensa.", C: "Permiten a los equipos construir, medir y aprender (ciclo 'Build-Measure-Learn') en ciclos rápidos (sprints), adaptándose al mercado.", D: "Son más baratas porque no requieren diseñadores." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Las organizaciones disruptivas no pueden saber la respuesta de antemano. 'Agile/Lean' es un proceso para 'descubrir' el producto (en lugar de 'ejecutar' un plan fijo), adaptándose a la retroalimentación del usuario.",
        unidad: 3, orden: 73, subtema: "3.4 Las organizaciones digitales disruptivas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "¿Qué es un 'Producto Mínimo Viable' (MVP - Minimum Viable Product)?",
        opciones: { A: "El producto con *todas* las funciones que se planearon.", B: "Un prototipo de papel.", C: "La versión más pequeña y simple del producto que permite 'lanzar' y 'aprender' del mercado real con el mínimo esfuerzo.", D: "Un producto que es 'mínimo' (malo) y por lo tanto no es 'viable'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El MVP (C) (concepto de 'Lean Startup') es la antítesis de 'construirlo todo y rezar'. Es el experimento central: '¿La gente *realmente* necesita esto?'. Ej. El primer Airbnb era solo un sitio simple con fotos de su propio apartamento.",
        unidad: 3, orden: 74, subtema: "3.4 Las organizaciones digitales disruptivas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    },
    {
        pregunta: "La 'Transformación Digital' en las organizaciones tradicionales es...",
        opciones: { A: "Simplemente comprar computadoras nuevas para todos.", B: "Solo tener una página web o una app móvil.", C: "Un cambio cultural y operativo profundo para adoptar la agilidad, la toma de decisiones basada en datos y el enfoque en el usuario que define a las organizaciones digitales disruptivas.", D: "Despedir a todos los empleados antiguos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Es la 'reacción' de las empresas establecidas (Bancos, Retail) a la disrupción. Es difícil porque implica cambiar la *cultura* (dejar de pensar en 'silos' y burocracia) para poder competir con las 'startups' ágiles.",
        unidad: 3, orden: 75, subtema: "3.4 Las organizaciones digitales disruptivas", tituloUnidad: "UNIDAD III. Perspectivas de diseño de tecnologías emergentes"
    }
];
