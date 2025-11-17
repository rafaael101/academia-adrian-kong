// --- I. IDS Y NOMBRES DE CURSOS (Ajusta estos IDs si es necesario) ---
export const ID_PATRONES_SOFTWARE = "patrones-software";

// --- 🤖 PREGUNTAS DE PATRONES DE SOFTWARE (GENERADAS POR IA - 135 PREGUNTAS SECUENCIALES) ---
export const preguntasPatronesSoftware = [
    // --- UNIDAD 1: Antecedentes de los patrones de software ---
    {
        pregunta: "¿Cuál es el origen conceptual de los 'patrones de software'?",
        opciones: { A: "En la arquitectura civil, por Christopher Alexander.", B: "En la biología, por Gregor Mendel.", C: "En la ingeniería de software, por la 'Banda de los Cuatro' (GoF).", D: "En la física, por Isaac Newton." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El concepto de 'patrón' fue introducido por el arquitecto Christopher Alexander en los años 70 para describir soluciones reusables a problemas comunes en la construcción de edificios, lo cual inspiró a los ingenieros de software.",
        unidad: 1, orden: 1, subtema: "1.1. Historia de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Quiénes son conocidos como la 'Gang of Four' (GoF) y por qué son importantes?",
        opciones: { A: "Los 4 fundadores de Microsoft, por crear Windows.", B: "Los 4 autores del libro 'Design Patterns: Elements of Reusable Object-Oriented Software'.", C: "Los 4 creadores del lenguaje Java.", D: "Los 4 pioneros de la inteligencia artificial." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La 'Banda de los Cuatro' (Erich Gamma, Richard Helm, Ralph Johnson, y John Vlissides) escribió el libro seminal que popularizó el uso de patrones de diseño en el software orientado a objetos.",
        unidad: 1, orden: 2, subtema: "1.1. Historia de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿En qué década se popularizó formalmente el concepto de patrones en la ingeniería de software?",
        opciones: { A: "1970s", B: "1980s", C: "1990s", D: "2000s" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Aunque el concepto se originó antes, fue en los 90s, especialmente tras la publicación del libro del GoF en 1994, cuando los patrones de diseño se convirtieron en un pilar de la ingeniería de software.",
        unidad: 1, orden: 3, subtema: "1.1. Historia de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Cuál fue la principal motivación para adoptar patrones en el desarrollo de software?",
        opciones: { A: "Hacer el código más rápido.", B: "Reducir el costo del hardware.", C: "Mejorar la reusabilidad del diseño y la mantenibilidad del código.", D: "Eliminar la necesidad de programadores senior." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los patrones ofrecen soluciones probadas a problemas de diseño recurrentes, lo que facilita la reutilización del diseño, mejora la mantenibilidad y reduce el tiempo de desarrollo a largo plazo.",
        unidad: 1, orden: 4, subtema: "1.1. Historia de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "El libro de patrones de Christopher Alexander se titula 'A Pattern Language'. ¿Qué concepto NO estaba directamente relacionado con su trabajo original?",
        opciones: { A: "Soluciones a problemas recurrentes.", B: "Un lenguaje común para diseñadores.", C: "Optimización de algoritmos de 'Big O'.", D: "Estructuras que se repiten en diseños exitosos." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. El trabajo de Alexander se centraba en la estructura y el diseño (A, B, D). La optimización algorítmica y la notación 'Big O' (C) son conceptos de ciencias de la computación, no de arquitectura civil.",
        unidad: 1, orden: 5, subtema: "1.1. Historia de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Qué es un 'patrón de software' en su definición más simple?",
        opciones: { A: "Un fragmento de código que se puede copiar y pegar.", B: "Una solución general y reusable a un problema común en un contexto dado.", C: "Un requisito obligatorio impuesto por un lenguaje de programación.", D: "Un tipo de diagrama UML específico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un patrón es una 'receta' o 'plantilla' de diseño probada para un problema recurrente, no es código específico (A) ni una obligación (C).",
        unidad: 1, orden: 6, subtema: "1.2. Definición y estructura de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Cuáles son los tres componentes esenciales de la definición de un patrón (según el formato GoF)?",
        opciones: { A: "Nombre, Problema y Solución.", B: "Clase, Objeto e Instancia.", C: "Entrada, Proceso y Salida.", D: "Rendimiento, Seguridad y Costo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Aunque la estructura completa incluye más secciones (Contexto, Consecuencias, etc.), el núcleo de un patrón es su Nombre (para identificarlo), el Problema que resuelve y la Solución (el diseño propuesto).",
        unidad: 1, orden: 7, subtema: "1.2. Definición y estructura de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "En la estructura de un patrón, ¿qué describe la sección 'Contexto'?",
        opciones: { A: "El código de ejemplo en Java.", B: "Las consecuencias de usar el patrón.", C: "Las situaciones o precondiciones bajo las cuales el problema y la solución son relevantes.", D: "El nombre del autor del patrón." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El contexto define cuándo es apropiado aplicar el patrón, describiendo el escenario donde el problema es recurrente.",
        unidad: 1, orden: 8, subtema: "1.2. Definición y estructura de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Qué sección de la estructura de un patrón explica los 'trade-offs' o implicaciones de aplicar la solución?",
        opciones: { A: "Problema", B: "Solución", C: "Nombre", D: "Consecuencias" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. La sección de 'Consecuencias' es crucial, ya que describe tanto los beneficios (ej. flexibilidad) como los costos (ej. mayor complejidad) de implementar el patrón.",
        unidad: 1, orden: 9, subtema: "1.2. Definición y estructura de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Por qué un patrón de software NO es un algoritmo?",
        opciones: { A: "Los patrones son siempre más lentos que los algoritmos.", B: "Los algoritmos describen una solución de diseño, mientras los patrones describen pasos computacionales.", C: "Los algoritmos son pasos computacionales concretos; los patrones son plantillas de diseño estructural y de comportamiento.", D: "Los patrones solo se aplican a la interfaz de usuario." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Un algoritmo es una serie de pasos para *hacer* algo (ej. ordenar una lista). Un patrón es una plantilla para *estructurar* algo (ej. cómo deben interactuar las clases 'Observer' y 'Subject').",
        unidad: 1, orden: 10, subtema: "1.2. Definición y estructura de los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Cuál es el nivel más 'alto' o de mayor granularidad en los patrones de software?",
        opciones: { A: "Idiomas (Idioms) o Patrones de Codificación.", B: "Patrones de Diseño (Design Patterns).", C: "Patrones Arquitectónicos (Architectural Patterns).", D: "Patrones de Concurrencia." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Patrones Arquitectónicos definen la estructura fundamental de todo el sistema (ej. Cliente-Servidor, MVC), siendo el nivel más alto de abstracción.",
        unidad: 1, orden: 11, subtema: "1.3. Niveles en los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿A qué nivel pertenecen los patrones del 'Gang of Four' (GoF) como Singleton, Factory o Observer?",
        opciones: { A: "Patrones Arquitectónicos", B: "Patrones de Diseño", C: "Idiomas (Idioms)", D: "Patrones de Dominio" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los patrones del GoF son el ejemplo clásico de 'Patrones de Diseño', que resuelven problemas de interacción y estructura entre clases y objetos a un nivel medio.",
        unidad: 1, orden: 12, subtema: "1.3. Niveles en los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "¿Qué es un 'Idioma' (Idiom) en el contexto de los niveles de patrones?",
        opciones: { A: "Un patrón que solo funciona en un idioma (ej. inglés).", B: "Un patrón de bajo nivel, específico de un lenguaje de programación.", C: "Un sinónimo de Patrón Arquitectónico.", D: "Un patrón que describe cómo deben comunicarse los equipos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un 'Idioma' o 'Patrón de Codificación' es el nivel más bajo, y describe cómo implementar una solución específica usando características propias de un lenguaje (ej. usar un 'dictionary comprehension' en Python).",
        unidad: 1, orden: 13, subtema: "1.3. Niveles en los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "El patrón MVC (Modelo-Vista-Controlador) ¿a qué nivel de patrón pertenece?",
        opciones: { A: "Idioma (Idiom)", B: "Patrón de Diseño", C: "Patrón Arquitectónico", D: "Anti-Patrón" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. MVC es un Patrón Arquitectónico porque define la estructura de alto nivel de toda una aplicación (o una gran parte de ella), separando responsabilidades fundamentales.",
        unidad: 1, orden: 14, subtema: "1.3. Niveles en los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },
    {
        pregunta: "Ordenar los niveles de patrones de mayor a menor granularidad (abstracción):",
        opciones: { A: "Diseño > Arquitectónico > Idioma", B: "Idioma > Diseño > Arquitectónico", C: "Arquitectónico > Diseño > Idioma", D: "Arquitectónico > Idioma > Diseño" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los patrones Arquitectónicos (todo el sistema) son los más abstractos, seguidos de los de Diseño (interacción de clases) y finalmente los Idiomas (implementación en un lenguaje).",
        unidad: 1, orden: 15, subtema: "1.3. Niveles en los patrones de software", tituloUnidad: "Antecedentes de los patrones de software"
    },

    // --- UNIDAD 2: Patrones para la arquitectura del software ---
    {
        pregunta: "¿Cuál es la diferencia principal entre un Patrón Arquitectónico y un Patrón de Diseño?",
        opciones: { A: "Los de diseño son más antiguos.", B: "Los arquitectónicos definen la estructura global del sistema, los de diseño resuelven problemas específicos de sub-sistemas.", C: "Los de diseño solo usan UML, los arquitectónicos usan código.", D: "No hay diferencia, son sinónimos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un patrón arquitectónico (ej. Microservicios) es una decisión fundamental sobre cómo se estructura todo el sistema, mientras que un patrón de diseño (ej. Strategy) resuelve un problema de diseño más pequeño dentro de esa arquitectura.",
        unidad: 2, orden: 16, subtema: "2.1. Definición de patrón arquitectónico", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "Elegir un patrón arquitectónico (ej. Cliente-Servidor vs. Microservicios) ¿qué tipo de 'calidad' del sistema afecta principalmente?",
        opciones: { A: "El color de la interfaz de usuario.", B: "Solo la velocidad de compilación.", C: "Atributos no funcionales como escalabilidad, mantenibilidad y rendimiento.", D: "La elección del lenguaje de programación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La arquitectura define los 'cimientos' y tiene un impacto directo y masivo en los atributos de calidad no funcionales (escalabilidad, rendimiento, etc.).",
        unidad: 2, orden: 17, subtema: "2.1. Definición de patrón arquitectónico", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de un Patrón Arquitectónico?",
        opciones: { A: "Patrón Singleton", B: "Patrón de Capas (Layers)", C: "Patrón Factory", D: "Un 'for loop'" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Patrón de Capas (ej. Capa de Presentación, Lógica de Negocio, Acceso a Datos) es un patrón arquitectónico fundamental. Singleton y Factory son patrones de diseño.",
        unidad: 2, orden: 18, subtema: "2.1. Definición de patrón arquitectónico", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Es posible usar múltiples patrones arquitectónicos en un mismo sistema?",
        opciones: { A: "No, solo se puede elegir uno.", B: "Sí, pero solo si son del mismo tipo.", C: "Sí, es común que un sistema grande use un patrón principal (ej. Microservicios) y otros patrones (ej. Event-Driven) internamente.", D: "No, es considerado un anti-patrón." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los sistemas complejos a menudo hibridan arquitecturas. Por ejemplo, un sistema de Microservicios (patrón principal) puede usar una arquitectura Event-Driven (otro patrón arq.) para la comunicación entre servicios.",
        unidad: 2, orden: 19, subtema: "2.1. Definición de patrón arquitectónico", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué define un Patrón Arquitectónico?",
        opciones: { A: "La estructura fundamental, los componentes de alto nivel y sus interacciones.", B: "Las reglas de estilo de código (indentación, nombres de variables).", C: "La base de datos específica que se debe usar (ej. MySQL).", D: "El algoritmo exacto para la autenticación de usuarios." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La arquitectura se preocupa por las grandes piezas del sistema (componentes) y cómo se relacionan entre sí para cumplir con los objetivos del sistema.",
        unidad: 2, orden: 20, subtema: "2.1. Definición de patrón arquitectónico", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "El patrón 'Modelo-Vista-Controlador' (MVC) es un patrón arquitectónico estructural. ¿Cuál es su objetivo principal?",
        opciones: { A: "Garantizar que solo exista una instancia de una clase.", B: "Separar la lógica de negocio (Modelo), la interfaz de usuario (Vista) y el manejo de entradas (Controlador).", C: "Crear objetos sin especificar la clase exacta.", D: "Distribuir la carga de trabajo entre múltiples servidores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. MVC es un patrón estructural clásico cuyo fin es la 'separación de preocupaciones' entre los datos, la presentación y la lógica de control.",
        unidad: 2, orden: 21, subtema: "2.2. Patrones estructurales", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué patrón arquitectónico estructural organiza el sistema en una serie de 'capas' horizontales, donde cada capa solo puede comunicarse con la capa inmediatamente inferior?",
        opciones: { A: "Microservicios", B: "Cliente-Servidor", C: "Arquitectura de Capas (Layers)", D: "Pipes and Filters (Tuberías y Filtros)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La Arquitectura de Capas es un patrón estructural estricto que promueve la dependencia unidireccional (ej. Presentación -> Lógica -> Datos).",
        unidad: 2, orden: 22, subtema: "2.2. Patrones estructurales", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué patrón estructural es ideal para procesar flujos de datos, donde cada paso del procesamiento es un 'filtro' y los datos fluyen a través de 'tuberías'?",
        opciones: { A: "Pipes and Filters", B: "Blackboard (Pizarra)", C: "MVC", D: "Broker" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. 'Pipes and Filters' es excelente para el procesamiento secuencial de datos (ej. compiladores, procesamiento de imágenes), donde la salida de un filtro es la entrada del siguiente.",
        unidad: 2, orden: 23, subtema: "2.2. Patrones estructurales", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "El patrón 'Blackboard' (Pizarra) es un patrón estructural útil cuándo...",
        opciones: { A: "Se necesita separar un cliente de un servidor.", B: "Varios subsistemas (agentes) deben cooperar para resolver un problema complejo, compartiendo información en un repositorio central.", C: "El sistema debe ser idéntico en todas las máquinas.", D: "Se requiere una interfaz de usuario muy simple." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El patrón Blackboard (Pizarra) es usado en problemas no determinísticos (ej. IA, reconocimiento de voz), donde múltiples 'expertos' leen y escriben en un espacio de datos compartido (la pizarra) hasta que se llega a una solución.",
        unidad: 2, orden: 24, subtema: "2.2. Patrones estructurales", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Cuál de estos NO es generalmente considerado un patrón arquitectónico estructural?",
        opciones: { A: "MVC (Modelo-Vista-Controlador)", B: "Layers (Capas)", C: "Pipes and Filters (Tuberías y Filtros)", D: "Singleton (Instancia Única)" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Singleton es un patrón de diseño (creacional) del GoF, no un patrón arquitectónico que defina la estructura de alto nivel de toda la aplicación.",
        unidad: 2, orden: 25, subtema: "2.2. Patrones estructurales", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué patrón arquitectónico es la base de la mayoría de las aplicaciones web, donde un componente (servidor) espera y responde a peticiones de múltiples componentes (clientes)?",
        opciones: { A: "Peer-to-Peer (P2P)", B: "Cliente-Servidor", C: "Blackboard (Pizarra)", D: "Pipes and Filters" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón Cliente-Servidor es un patrón distribuido fundamental que separa a los 'consumidores' de servicios (clientes) de los 'proveedores' de servicios (servidores).",
        unidad: 2, orden: 26, subtema: "2.3 Patrones para sistemas distribuidos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "En un patrón 'Broker', ¿cuál es la función de este componente central?",
        opciones: { A: "Realizar todo el procesamiento de negocio.", B: "Almacenar todos los datos de la aplicación.", C: "Actuar como intermediario para coordinar la comunicación (peticiones y respuestas) entre componentes, desacoplándolos.", D: "Dibujar la interfaz de usuario." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El Broker (ej. un 'Message Broker' como RabbitMQ) actúa como un 'cartero' o 'agente', permitiendo que los componentes se comuniquen sin conocer la ubicación o existencia directa del otro.",
        unidad: 2, orden: 27, subtema: "2.3 Patrones para sistemas distribuidos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué patrón arquitectónico para sistemas distribuidos se basa en componentes autónomos y auto-contenidos que exponen servicios a través de APIs?",
        opciones: { A: "Monolito", B: "Microservicios", C: "Pipes and Filters", D: "MVC" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La arquitectura de Microservicios es un patrón distribuido donde la aplicación se construye como un conjunto de servicios pequeños, independientes y débilmente acoplados.",
        unidad: 2, orden: 28, subtema: "2.3 Patrones para sistemas distribuidos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Cuál es una ventaja clave del patrón 'Peer-to-Peer' (P2P) sobre 'Cliente-Servidor'?",
        opciones: { A: "Es más seguro por naturaleza.", B: "No tiene un punto único de falla (el servidor), ya que los 'peers' actúan como clientes y servidores.", C: "Es más fácil de implementar.", D: "Requiere menos ancho de banda." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En P2P (ej. BitTorrent), la carga y la responsabilidad se distribuyen. Si un 'peer' (par) cae, el sistema sigue funcionando, a diferencia de Cliente-Servidor donde la caída del servidor detiene todo.",
        unidad: 2, orden: 29, subtema: "2.3 Patrones para sistemas distribuidos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "El patrón 'Service-Oriented Architecture' (SOA) es un precursor de los Microservicios. ¿Cuál era su enfoque principal?",
        opciones: { A: "Construir aplicaciones en un solo archivo ejecutable (monolito).", B: "Usar un 'Enterprise Service Bus' (ESB) centralizado para integrar servicios de negocio reutilizables.", C: "Enfocarse solo en aplicaciones móviles.", D: "Eliminar las bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. SOA buscaba la reutilización de servicios a nivel empresarial, a menudo usando un 'Broker' centralizado (el ESB) para la orquestación, lo que lo diferencia de la naturaleza más descentralizada de los Microservicios.",
        unidad: 2, orden: 30, subtema: "2.3 Patrones para sistemas distribuidos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "El patrón MVC (Modelo-Vista-Controlador) es un ejemplo clásico de patrón para sistemas...",
        opciones: { A: "Distribuidos", B: "Interactivos", C: "No determinísticos", D: "De tiempo real" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. MVC fue diseñado para sistemas interactivos (aplicaciones de escritorio, y luego web) para manejar la entrada del usuario (Controlador), actualizar los datos (Modelo) y refrescar la pantalla (Vista).",
        unidad: 2, orden: 31, subtema: "2.4. Patrones para sistemas interactivos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué patrón arquitectónico, derivado de MVC, es popular en aplicaciones modernas de UI (como en Angular o React) donde la 'Vista' se enlaza directamente al 'Modelo de la Vista'?",
        opciones: { A: "MVP (Model-View-Presenter)", B: "MVVM (Model-View-ViewModel)", C: "Pipes and Filters", D: "Cliente-Servidor" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. MVVM (Modelo-Vista-ViewModel) utiliza 'data binding' para sincronizar automáticamente la Vista y el ViewModel, simplificando la lógica de la Vista que era más compleja en MVC.",
        unidad: 2, orden: 32, subtema: "2.4. Patrones para sistemas interactivos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "En el patrón 'Model-View-Presenter' (MVP), ¿quién es responsable de actualizar la 'Vista'?",
        opciones: { A: "La Vista se actualiza a sí misma.", B: "El Modelo empuja los datos a la Vista.", C: "El Presenter recibe eventos de la Vista, procesa con el Modelo y actualiza la Vista activamente.", D: "El Controlador." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. En MVP, el 'Presenter' (Presentador) es el intermediario activo que maneja la lógica de presentación. La Vista es 'tonta' y solo expone métodos que el Presenter llama (ej. `vista.mostrarError()`).",
        unidad: 2, orden: 33, subtema: "2.4. Patrones para sistemas interactivos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "El patrón 'Presentation-Abstraction-Control' (PAC) es similar a MVC pero organiza el sistema de forma...",
        opciones: { A: "Jerárquica, en agentes (Presentación, Abstracción, Control) que se comunican con otros agentes.", B: "Lineal, en una sola capa.", C: "En dos capas: cliente y servidor.", D: "Aleatoria." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. PAC (o Hierarchical MVC) estructura el sistema como un árbol de 'agentes'. Cada agente tiene su propio Modelo, Vista y Controlador, y solo se comunica con su agente 'padre' o 'hijo', siendo útil para UIs complejas.",
        unidad: 2, orden: 34, subtema: "2.4. Patrones para sistemas interactivos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de los patrones para sistemas interactivos (MVC, MVP, MVVM)?",
        opciones: { A: "Mejorar el rendimiento de la base de datos.", B: "Separar la lógica de la interfaz de usuario de la lógica de negocio.", C: "Reducir el uso de memoria RAM.", D: "Facilitar la distribución del software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Todos estos patrones buscan la 'Separación de Preocupaciones' (Separation of Concerns), facilitando las pruebas (testing) y la mantenibilidad al aislar la UI de la lógica de negocio.",
        unidad: 2, orden: 35, subtema: "2.4. Patrones para sistemas interactivos", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué patrón arquitectónico permite a un sistema modificar su propio comportamiento dinámicamente en tiempo de ejecución, basado en su estado interno o el entorno?",
        opciones: { A: "Arquitectura Reflexiva (Reflection)", B: "Monolito", C: "Cliente-Servidor", D: "MVC" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La Arquitectura Reflexiva (o 'Reflection') permite a un sistema 'introspección' (examinarse a sí mismo) y 'modificación' (cambiarse a sí mismo), lo que lo hace altamente adaptable.",
        unidad: 2, orden: 36, subtema: "2.5. Patrones para sistemas adaptables", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "En una arquitectura de 'Micro-kernel' (Núcleo Pequeño) o 'Plug-in', ¿cómo se logra la adaptabilidad y extensibilidad?",
        opciones: { A: "El sistema es una sola pieza de código (monolito).", B: "Se tiene un 'núcleo' mínimo con la funcionalidad esencial, y se añaden 'plug-ins' o 'módulos' para extenderla.", C: "Todo el código se ejecuta en el navegador del cliente.", D: "Se usan múltiples bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Este patrón (usado en Eclipse, VS Code, o navegadores web) es muy adaptable, ya que la funcionalidad se puede añadir, quitar o actualizar sin cambiar el sistema 'core' (núcleo).",
        unidad: 2, orden: 37, subtema: "2.5. Patrones para sistemas adaptables", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Qué patrón permite que la lógica de un sistema sea definida o modificada mediante 'reglas' que pueden ser cambiadas sin recompilar el código fuente?",
        opciones: { A: "Sistema Basado en Reglas (Rules-Based System)", B: "MVC", C: "Pipes and Filters", D: "Singleton" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Un 'Motor de Reglas' (Rules Engine) externaliza la lógica de negocio en forma de reglas (ej. 'SI el cliente es 'Premium' Y la compra > $1000, APLICAR 15% descuento'), permitiendo adaptabilidad.",
        unidad: 2, orden: 38, subtema: "2.5. Patrones para sistemas adaptables", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "La 'Inyección de Dependencias' (Dependency Injection) es una técnica que soporta arquitecturas adaptables. ¿Por qué?",
        opciones: { A: "Porque obliga a usar un solo lenguaje de programación.", B: "Porque permite que las dependencias de un componente (ej. qué BD usar, qué servicio de pago) sean 'inyectadas' desde fuera, en lugar de estar 'quemadas' (hard-coded).", C: "Porque hace que el programa corra más rápido.", D: "Porque reduce la seguridad del sistema." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La Inyección de Dependencias (una forma de Inversión de Control) hace al sistema adaptable, ya que se pueden 'conectar' diferentes implementaciones (ej. una BD de prueba vs. una de producción) sin cambiar el código del componente.",
        unidad: 2, orden: 39, subtema: "2.5. Patrones para sistemas adaptables", tituloUnidad: "Patrones para la arquitectura del software"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de los patrones para sistemas adaptables?",
        opciones: { A: "Hacer el sistema lo más pequeño posible.", B: "Facilitar el cambio, la extensión y la reconfiguración del sistema en respuesta a nuevos requisitos o cambios en el entorno.", C: "Garantizar que el sistema nunca falle.", D: "Usar la menor cantidad de memoria posible." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La adaptabilidad se centra en la facilidad de cambio y evolución del software a lo largo del tiempo, reduciendo el costo de mantenimiento.",
        unidad: 2, orden: 40, subtema: "2.5. Patrones para sistemas adaptables", tituloUnidad: "Patrones para la arquitectura del software"
    },

    // --- UNIDAD 3: Patrones de diseño ---
    {
        pregunta: "¿Qué es un Patrón de Diseño (Design Pattern)?",
        opciones: { A: "Un patrón que define la arquitectura completa de la aplicación.", B: "Un sinónimo de 'algoritmo'.", C: "Una solución reusable a nivel de clases y objetos para un problema de diseño recurrente dentro de un contexto.", D: "Un 'idioma' específico de un lenguaje de programación." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. A diferencia de los patrones arquitectónicos (nivel macro), los patrones de diseño (nivel micro/medio) resuelven problemas de interacción y estructura de clases/objetos (ej. cómo crear un objeto, cómo notificar a otros objetos).",
        unidad: 3, orden: 41, subtema: "3.1. Definición de patrón de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Utilizar patrones de diseño (como los del GoF) ¿qué beneficio principal aporta al desarrollo?",
        opciones: { A: "Aumenta la velocidad de ejecución del programa.", B: "Provee un vocabulario común entre desarrolladores, mejorando la comunicación y la mantenibilidad.", C: "Elimina la necesidad de escribir pruebas (testing).", D: "Hace que el código sea más corto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Más allá de la solución técnica, un gran beneficio es poder decir 'Estoy usando un Observer aquí', y que todo el equipo entienda inmediatamente la intención y la estructura del diseño.",
        unidad: 3, orden: 42, subtema: "3.1. Definición de patrón de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Los patrones de diseño son código listo para usarse?",
        opciones: { A: "Sí, son bibliotecas que se instalan.", B: "No, son plantillas o conceptos que deben ser adaptados e implementados en el contexto específico del problema.", C: "Sí, son fragmentos de código que se copian y pegan.", D: "No, son solo diagramas UML que no se pueden implementar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un patrón es una 'idea' o 'receta' de diseño, no una clase o biblioteca lista para usar. El desarrollador debe implementar el patrón usando las clases y nombres de su propia aplicación.",
        unidad: 3, orden: 43, subtema: "3.1. Definición de patrón de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál de los siguientes es un Patrón de Diseño del GoF?",
        opciones: { A: "MVC (Modelo-Vista-Controlador)", B: "Microservicios", C: "Strategy (Estrategia)", D: "Inyección de Dependencias" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El patrón Strategy (para definir una familia de algoritmos e intercambiarlos) es uno de los 23 patrones clásicos del GoF. MVC y Microservicios son arquitectónicos; Inyección de Dependencias es un principio/técnica.",
        unidad: 3, orden: 44, subtema: "3.1. Definición de patrón de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "El uso excesivo o incorrecto de patrones de diseño (ej. forzar un patrón donde no se necesita) se conoce como...",
        opciones: { A: "Optimización prematura", B: "Refactorización", C: "Sobre-ingeniería (Over-engineering) o 'Pattern-happy'", D: "Programación ágil" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los patrones de diseño añaden complejidad (ej. más clases) para ganar flexibilidad. Usarlos cuando esa flexibilidad no es necesaria es un ejemplo de sobre-ingeniería.",
        unidad: 3, orden: 45, subtema: "3.1. Definición de patrón de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Los 23 patrones del libro 'Gang of Four' (GoF) se organizan en tres categorías. ¿Cuáles son?",
        opciones: { A: "Fáciles, Medios y Difíciles.", B: "Creacionales, Estructurales y de Comportamiento.", C: "De Arquitectura, de Diseño y de Codificación.", D: "De Cliente, de Servidor y de Base de Datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Esta es la clasificación fundamental del GoF: Creacionales (cómo se crean objetos), Estructurales (cómo se componen clases/objetos) y de Comportamiento (cómo interactúan y se comunican).",
        unidad: 3, orden: 46, subtema: "3.2 Organización de los patrones de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿A qué categoría pertenece el patrón 'Factory Method' (Método de Fábrica)?",
        opciones: { A: "Creacional", B: "Estructural", C: "De Comportamiento", D: "Arquitectónico" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los patrones 'Factory' (Fábrica) se centran en la *creación* de objetos, por lo que pertenecen a la categoría Creacional.",
        unidad: 3, orden: 47, subtema: "3.2 Organización de los patrones de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿A qué categoría pertenece el patrón 'Adapter' (Adaptador)?",
        opciones: { A: "Creacional", B: "Estructural", C: "De Comportamiento", D: "De Codificación" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El patrón Adapter se usa para hacer que dos interfaces incompatibles trabajen juntas, afectando la *estructura* y composición de las clases, por lo que es Estructural.",
        unidad: 3, orden: 48, subtema: "3.2 Organización de los patrones de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿A qué categoría pertenece el patrón 'Observer' (Observador)?",
        opciones: { A: "Creacional", B: "Estructural", C: "De Comportamiento", D: "Arquitectónico" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El patrón Observer define cómo los objetos se comunican y se actualizan (un 'Sujeto' notifica a sus 'Observadores'), describiendo su *comportamiento* e interacción.",
        unidad: 3, orden: 49, subtema: "3.2 Organización de los patrones de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito de los patrones Creacionales?",
        opciones: { A: "Definir cómo las clases se heredan unas de otras.", B: "Encapsular la lógica de creación de objetos, ocultando cómo se crean e instancian.", C: "Manejar la comunicación entre objetos.", D: "Simplificar la estructura de la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los patrones creacionales (Singleton, Factory, Builder, etc.) dan flexibilidad al sistema decidiendo qué, cómo y cuándo crear los objetos.",
        unidad: 3, orden: 50, subtema: "3.2 Organización de los patrones de diseño", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito principal del patrón 'Observer' (Observador)?",
        opciones: { A: "Asegurar que una clase tenga una sola instancia.", B: "Permitir que un objeto (Sujeto) notifique a una lista de objetos dependientes (Observadores) sobre cambios en su estado.", C: "Envolver un objeto para añadirle nuevas funcionalidades.", D: "Crear objetos de un tipo específico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón Observer (o 'Publish-Subscribe') define una relación uno-a-muchos, desacoplando al 'Sujeto' (el que cambia) de los 'Observadores' (los que reaccionan al cambio).",
        unidad: 3, orden: 51, subtema: "3.3 Patrón observador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "En el patrón Observer, ¿quién es responsable de mantener la lista de 'observadores'?",
        opciones: { A: "El Observador", B: "El Sujeto (Subject) o Observable", C: "Una Fábrica (Factory)", D: "El Cliente" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'Sujeto' (el objeto que está siendo observado) debe tener métodos para 'adjuntar' (attach) y 'desadjuntar' (detach) observadores, y un método para 'notificarles' (notify).",
        unidad: 3, orden: 52, subtema: "3.3 Patrón observador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si una aplicación de 'Clima' (Sujeto) notifica a una 'App Móvil' y un 'Widget Web' (Observadores) cuando la temperatura cambia, ¿qué patrón está usando?",
        opciones: { A: "Singleton", B: "Adapter", C: "Observer", D: "Decorator" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Este es el ejemplo clásico. La estación meteorológica (Sujeto) no necesita saber quiénes son los observadores, solo los notifica del cambio de estado.",
        unidad: 3, orden: 53, subtema: "3.3 Patrón observador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de usar el patrón Observer?",
        opciones: { A: "Alto acoplamiento entre Sujeto y Observadores.", B: "Bajo acoplamiento (desacoplamiento) entre Sujeto y Observadores.", C: "Garantiza que el código corra más rápido.", D: "Reduce el uso de memoria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Sujeto no sabe nada sobre las clases concretas de los Observadores, solo sabe que implementan la interfaz 'Observer'. Esto permite añadir nuevos observadores sin cambiar el Sujeto.",
        unidad: 3, orden: 54, subtema: "3.3 Patrón observador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "En el patrón Observer, el 'Sujeto' (Subject)...",
        opciones: { A: "Conoce a las clases concretas de sus observadores.", B: "Es notificado por los observadores.", C: "Mantiene una referencia a los observadores a través de una interfaz o clase abstracta.", D: "No puede tener más de un observador." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. El Sujeto mantiene una lista de objetos que implementan la *interfaz* `Observer`. No conoce (ni debe conocer) las clases *concretas* (ej. `WidgetWeb`, `AppMovil`), logrando así el desacoplamiento.",
        unidad: 3, orden: 55, subtema: "3.3 Patrón observador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Decorator' (Decorador)?",
        opciones: { A: "Añadir responsabilidades (funcionalidad) a un objeto dinámicamente, sin modificar su clase.", B: "Asegurar que una clase tenga una sola instancia.", C: "Definir una interfaz para crear un objeto.", D: "Permitir que un Sujeto notifique a Observadores." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El Decorador (o 'Wrapper') 'envuelve' a un objeto con uno o más 'decoradores' que comparten la misma interfaz, añadiendo funcionalidad (ej. añadir 'leche' y 'azúcar' a un 'café').",
        unidad: 3, orden: 56, subtema: "3.4 Patrón decorador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿A qué categoría de patrones GoF pertenece el Decorator?",
        opciones: { A: "Creacional", B: "Estructural", C: "De Comportamiento", D: "Arquitectónico" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El patrón Decorator es estructural porque cambia la *estructura* de un objeto 'envolviéndolo' en otro objeto que añade funcionalidad.",
        unidad: 3, orden: 57, subtema: "3.4 Patrón decorador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si tienes una clase `Ventana` y quieres añadirle `Scrollbar` y `Borde` dinámicamente, ¿qué patrón es el más adecuado?",
        opciones: { A: "Observer", B: "Factory", C: "Singleton", D: "Decorator" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Podrías 'decorar' la Ventana: `new Scrollbar(new Borde(new Ventana()))`. Tanto `Scrollbar` como `Borde` son decoradores que implementan la misma interfaz que `Ventana`.",
        unidad: 3, orden: 58, subtema: "3.4 Patrón decorador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "El patrón Decorator es una alternativa flexible a...",
        opciones: { A: "El uso de bucles 'for'.", B: "La herencia de clases (subclassing) para añadir funcionalidad.", C: "La conexión a bases de datos.", D: "El patrón Observer." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En lugar de crear muchas subclases (ej. `VentanaConScroll`, `VentanaConBorde`, `VentanaConScrollYBorde`), el Decorator permite añadir estas funcionalidades en tiempo de ejecución combinando objetos.",
        unidad: 3, orden: 59, subtema: "3.4 Patrón decorador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es una desventaja del patrón Decorator?",
        opciones: { A: "No se pueden añadir múltiples decoradores a un objeto.", B: "Crea muchos objetos pequeños que pueden ser difíciles de gestionar y depurar.", C: "Modifica la clase original del objeto.", D: "Es muy lento en ejecución." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un objeto 'decorado' muchas veces (ej. 4 o 5 capas de decoradores) puede volverse complejo de instanciar y de depurar (rastrear una llamada a través de todas las capas).",
        unidad: 3, orden: 60, subtema: "3.4 Patrón decorador", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito de los patrones 'Fábrica' (Factory)?",
        opciones: { A: "Asegurar que una clase tenga una sola instancia.", B: "Encapsular la lógica de creación de objetos, permitiendo que el cliente cree objetos sin conocer la clase concreta que se está instanciando.", C: "Añadir funcionalidad a un objeto dinámicamente.", D: "Notificar a otros objetos sobre un cambio de estado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los patrones Factory (Factory Method, Abstract Factory) centralizan la creación de objetos, permitiendo al sistema ser más flexible a la hora de decidir qué clase específica instanciar.",
        unidad: 3, orden: 61, subtema: "3.5 Patrones fábrica", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Factory Method' y 'Abstract Factory'?",
        opciones: { A: "Factory Method crea un objeto; Abstract Factory crea familias de objetos relacionados.", B: "Abstract Factory es más simple que Factory Method.", C: "Factory Method es estructural, Abstract Factory es creacional.", D: "No hay diferencia, son el mismo patrón." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Factory Method (Método de Fábrica) define un método para crear *un* objeto. Abstract Factory (Fábrica Abstracta) define una interfaz para crear *familias* de objetos (ej. una Fábrica de UI de Windows crea `BotonWindows` y `VentanaWindows`).",
        unidad: 3, orden: 62, subtema: "3.5 Patrones fábrica", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si tu sistema necesita crear diferentes tipos de 'Documentos' (ej. `DocTexto`, `DocCalculo`) y quieres que las subclases decidan qué tipo de documento crear, ¿qué patrón usarías?",
        opciones: { A: "Singleton", B: "Observer", C: "Factory Method", D: "Decorator" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Factory Method permite que una superclase ('Aplicacion') defina el método `crearDocumento()`, pero deja que las subclases (`AppTexto`, `AppCalculo`) sobrescriban ese método para devolver el objeto concreto.",
        unidad: 3, orden: 63, subtema: "3.5 Patrones fábrica", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si tu aplicación debe ser compatible con múltiples 'temas' (ej. 'Modo Oscuro', 'Modo Claro') y cada tema requiere un conjunto de widgets (ej. `Boton`, `Checkbox`), ¿qué patrón usarías para gestionar la creación de estos widgets?",
        opciones: { A: "Abstract Factory", B: "Singleton", C: "Adapter", D: "Observer" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Abstract Factory es ideal. Tendrías una `IFactoryUI` con métodos `crearBoton()` y `crearCheckbox()`. Luego, `FactoryModoOscuro` y `FactoryModoClaro` implementarían esa interfaz para crear familias de objetos consistentes.",
        unidad: 3, orden: 64, subtema: "3.5 Patrones fábrica", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Los patrones Fábrica promueven el principio de diseño...",
        opciones: { A: "Programar contra implementaciones, no interfaces.", B: "Programar contra interfaces, no implementaciones.", C: "Evitar la herencia por completo.", D: "Mantener todo el código en una sola clase." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El cliente depende de la *interfaz* de la Fábrica y de la *interfaz* del producto, no de las clases *concretas*, lo que desacopla el código.",
        unidad: 3, orden: 65, subtema: "3.5 Patrones fábrica", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Singleton'?",
        opciones: { A: "Crear múltiples instancias de una clase.", B: "Asegurar que una clase tenga solo una instancia y proveer un punto de acceso global a ella.", C: "Envolver un objeto para añadirle funcionalidad.", D: "Permitir que las subclases decidan qué objeto crear." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Singleton es un patrón creacional que restringe la instanciación de una clase a un único objeto (ej. un gestor de configuración, un pool de conexiones).",
        unidad: 3, orden: 66, subtema: "3.6 Patrón singleton", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cómo se implementa generalmente el patrón Singleton?",
        opciones: { A: "Haciendo el constructor público y creando instancias libremente.", B: "Usando una interfaz y múltiples implementaciones.", C: "Haciendo el constructor privado y proveyendo un método estático (ej. `getInstance()`) que gestione la única instancia.", D: "Usando el patrón Decorator." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La clave del Singleton es el control de la instanciación. Un constructor privado evita que otros creen instancias, y el método estático se encarga de crearla la primera vez y retornarla en llamadas subsecuentes.",
        unidad: 3, orden: 67, subtema: "3.6 Patrón singleton", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es una crítica común o desventaja del patrón Singleton?",
        opciones: { A: "Es demasiado flexible.", B: "Es difícil de implementar.", C: "Puede ser difícil de probar (testing) y puede ocultar dependencias (actúa como una variable global).", D: "Crea demasiados objetos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Debido a su estado global, los Singletons pueden crear dependencias ocultas entre componentes y hacer que las pruebas unitarias sean difíciles, ya que el estado persiste entre pruebas.",
        unidad: 3, orden: 68, subtema: "3.6 Patrón singleton", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuándo es apropiado usar un Singleton?",
        opciones: { A: "Para cualquier clase en la aplicación.", B: "Cuando se necesita que múltiples partes del sistema compartan *exactamente* la misma instancia de un recurso (ej. un servicio de logging, un pool de conexiones).", C: "Cuando se quiere añadir funcionalidad a un objeto.", D: "Cuando se necesita crear una familia de objetos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Singleton solo debe usarse cuando es *conceptualmente* incorrecto tener más de una instancia de algo (como el gestor de configuración de una app).",
        unidad: 3, orden: 69, subtema: "3.6 Patrón singleton", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "En el contexto de 'multithreading' (múltiples hilos), ¿qué problema debe manejar una implementación robusta de Singleton?",
        opciones: { A: "La 'condición de carrera' (race condition) durante la primera creación de la instancia.", B: "Que el constructor sea público.", C: "Que el objeto sea demasiado grande.", D: "Que el objeto sea decorado." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Si dos hilos llaman a `getInstance()` al *mismo tiempo* y la instancia aún no existe, ambos podrían intentar crearla. Esto debe manejarse con 'locking' (bloqueo) o 'double-checked locking' para asegurar que solo se cree una.",
        unidad: 3, orden: 70, subtema: "3.6 Patrón singleton", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Command' (Comando)?",
        opciones: { A: "Asegurar que solo exista una instancia de una clase.", B: "Encapsular una solicitud (request) como un objeto, permitiendo parametrizar clientes con diferentes solicitudes, encolarlas o registrarlas.", C: "Añadir funcionalidad a un objeto existente.", D: "Crear familias de objetos relacionados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón Command (de Comportamiento) convierte una acción (ej. 'Guardar Documento') en un objeto (`ComandoGuardar`). Esto permite hacer 'undo/redo', encolar comandos o enviarlos por la red.",
        unidad: 3, orden: 71, subtema: "3.7 Patrón comando", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si estás implementando la funcionalidad de 'Deshacer' (Undo) en un editor de texto, ¿qué patrón de diseño es el más adecuado?",
        opciones: { A: "Singleton", B: "Decorator", C: "Factory", D: "Command" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Cada acción (Escribir, Borrar) se encapsula en un objeto 'Comando' que tiene un método `execute()`. Para el 'Undo', el comando también implementa un método `unexecute()`.",
        unidad: 3, orden: 72, subtema: "3.7 Patrón comando", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "En el patrón Command, ¿quién es el 'Invoker' (Invocador)?",
        opciones: { A: "El objeto que sabe cómo realizar la operación (ej. el Editor).", B: "El objeto que encapsula la acción (ej. `ComandoGuardar`).", C: "El objeto que inicia la solicitud (ej. un Botón de Menú) y que almacena el comando.", D: "El objeto que recibe el comando y lo ejecuta." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El 'Invoker' (ej. un Botón, un Menú) se configura con un objeto 'Comando' y lo 'invoca' (llama a `execute()`) cuando ocurre un evento, sin saber qué hace el comando.",
        unidad: 3, orden: 73, subtema: "3.7 Patrón comando", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Quién es el 'Receiver' (Receptor) en el patrón Command?",
        opciones: { A: "El objeto que sabe cómo realizar el trabajo real (ej. el `Documento` que sabe cómo guardarse).", B: "El objeto que encapsula la acción.", C: "El botón de la UI.", D: "La fábrica de comandos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El 'Receiver' (Receptor) es el objeto de negocio que contiene la lógica. El 'Comando' actúa como un adaptador delgado que invoca al 'Receptor' (ej. `ComandoGuardar.execute()` llama a `Documento.guardar()`).",
        unidad: 3, orden: 74, subtema: "3.7 Patrón comando", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Una ventaja clave del patrón Command es que...",
        opciones: { A: "Reduce el número de clases.", B: "Desacopla al 'Invocador' (quien pide la acción) del 'Receptor' (quien realiza la acción).", C: "Es el patrón más rápido de ejecutar.", D: "Solo funciona para 'Undo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El 'Invoker' (Botón) no sabe nada del 'Receptor' (Documento). El 'Invoker' solo conoce la interfaz del 'Comando'. Esto permite reutilizar el 'Invoker' con diferentes comandos.",
        unidad: 3, orden: 75, subtema: "3.7 Patrón comando", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Adapter' (Adaptador)?",
        opciones: { A: "Convertir la interfaz de una clase en otra interfaz que el cliente espera.", B: "Añadir nueva funcionalidad a un objeto.", C: "Asegurar que solo haya una instancia de una clase.", D: "Crear objetos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón Adapter (Estructural) actúa como un 'enchufe' o 'traductor' que permite que dos clases con interfaces incompatibles puedan colaborar.",
        unidad: 3, orden: 76, subtema: "3.8 Patrón adaptador y fachada", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si tienes una biblioteca antigua que usa una interfaz `AntiguaAPI` y tu sistema nuevo espera una `NuevaAPI`, ¿qué patrón usarías para integrarlas?",
        opciones: { A: "Factory", B: "Observer", C: "Adapter", D: "Singleton" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Crearías una clase `AdaptadorAntiguaAPI` que implemente `NuevaAPI` y que, internamente, 'traduzca' las llamadas y las delegue a la `AntiguaAPI`.",
        unidad: 3, orden: 77, subtema: "3.8 Patrón adaptador y fachada", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Facade' (Fachada)?",
        opciones: { A: "Proveer una interfaz unificada y simplificada a un subsistema complejo (un conjunto de clases).", B: "Convertir una interfaz en otra.", C: "Añadir funcionalidad a un objeto.", D: "Notificar cambios de estado." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón Facade (Estructural) esconde la complejidad de un subsistema (ej. 'Biblioteca de Video') detrás de una sola clase (`FachadaVideo`) con métodos simples (ej. `reproducirVideo(path)`).",
        unidad: 3, orden: 78, subtema: "3.8 Patrón adaptador y fachada", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre Adapter y Facade?",
        opciones: { A: "Adapter simplifica un subsistema, Facade cambia una interfaz.", B: "Adapter cambia una interfaz (la adapta), Facade simplifica la interfaz de un subsistema.", C: "Adapter es creacional, Facade es de comportamiento.", D: "Son el mismo patrón." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La *intención* es diferente. Adapter busca 'compatibilidad' (hacer que una interfaz encaje en otra). Facade busca 'simplificación' (ocultar la complejidad de muchas clases detrás de una sola).",
        unidad: 3, orden: 79, subtema: "3.8 Patrón adaptador y fachada", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Usar un patrón Facade para acceder a un subsistema...",
        opciones: { A: "Impide que se pueda acceder a las clases del subsistema directamente.", B: "Generalmente no impide el acceso directo (si se necesita), pero ofrece una 'vía fácil' y desacoplada.", C: "Es obligatorio usar siempre la Facade.", D: "Hace que el sistema sea más lento." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Una Facade es un 'punto de entrada conveniente'. No suele (ni debe) prohibir que un cliente 'experto' acceda a las clases del subsistema si necesita la funcionalidad avanzada, aunque sí lo desacopla.",
        unidad: 3, orden: 80, subtema: "3.8 Patrón adaptador y fachada", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Template Method' (Método Plantilla)?",
        opciones: { A: "Definir el esqueleto (estructura) de un algoritmo en una superclase, permitiendo que las subclases redefinan pasos específicos sin cambiar la estructura general.", B: "Crear familias de objetos.", C: "Añadir funcionalidad a un objeto dinámicamente.", D: "Asegurar una única instancia." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un patrón de Comportamiento basado en herencia. La superclase define el 'método plantilla' (el algoritmo) y llama a métodos 'primitivos' (abstractos o 'hooks') que las subclases deben implementar.",
        unidad: 3, orden: 81, subtema: "3.9 Patrón método plantilla", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "En Template Method, el 'esqueleto' del algoritmo en la superclase usualmente es un método...",
        opciones: { A: "Privado (private)", B: "Estático (static)", C: "Final (o no virtual), para evitar que las subclases lo sobrescriban.", D: "Abstracto (abstract)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El 'método plantilla' (ej. `procesarOrden()`) que define la secuencia de pasos (ej. `validar()`, `cobrar()`, `enviar()`) se declara 'final' (en Java/C#) para asegurar que las subclases no puedan alterar el *orden* de los pasos.",
        unidad: 3, orden: 82, subtema: "3.9 Patrón método plantilla", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "En Template Method, los pasos que las subclases *deben* implementar se definen como métodos...",
        opciones: { A: "Abstractos (abstract)", B: "Finales (final)", C: "Estáticos (static)", D: "Privados (private)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los pasos que varían (ej. `validarPago()`) se declaran 'abstractos' en la superclase, forzando a las subclases a proveer una implementación concreta.",
        unidad: 3, orden: 83, subtema: "3.9 Patrón método plantilla", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Un 'hook' (gancho) en el patrón Template Method es...",
        opciones: { A: "Un método abstracto obligatorio.", B: "Un método en la superclase que no hace nada (o tiene comportamiento por defecto) y que las subclases *pueden* (opcionalmente) sobrescribir.", C: "Un error en el algoritmo.", D: "La interfaz del patrón." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un 'hook' (ej. `aplicarDescuento()`) es un punto de extensión opcional, permitiendo a las subclases 'engancharse' al algoritmo si lo necesitan, sin estar obligadas a hacerlo.",
        unidad: 3, orden: 84, subtema: "3.9 Patrón método plantilla", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Template Method utiliza _______ para lograr su objetivo, mientras que el patrón Strategy utiliza ______.",
        opciones: { A: "Herencia / Composición", B: "Composición / Herencia", C: "Interfaces / Clases Abstractas", D: "Singletons / Factories" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Template Method se basa en la *herencia* (las subclases implementan los pasos). Strategy se basa en la *composición* (el objeto 'Contexto' *contiene* una referencia a un objeto 'Estrategia').",
        unidad: 3, orden: 85, subtema: "3.9 Patrón método plantilla", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Iterator' (Iterador)?",
        opciones: { A: "Proveer una forma de acceder a los elementos de una colección (agregado) secuencialmente, sin exponer su representación interna.", B: "Crear una única instancia de una clase.", C: "Construir un objeto complejo paso a paso.", D: "Convertir una interfaz en otra." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón Iterator (de Comportamiento) desacopla al cliente de la estructura interna de la colección (sea un Array, una Lista, un Árbol), proveyendo métodos estándar como `hasNext()` y `next()`.",
        unidad: 3, orden: 86, subtema: "3.10 Patrón iterador y composición", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿En qué categoría de patrón GoF se clasifica el Iterator?",
        opciones: { A: "Creacional", B: "Estructural", C: "De Comportamiento", D: "Arquitectónico" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Iterator es un patrón de Comportamiento porque define cómo se realiza el *recorrido* (un comportamiento) sobre una colección.",
        unidad: 3, orden: 87, subtema: "3.10 Patrón iterador y composición", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Composite' (Composición)?",
        opciones: { A: "Permitir que los clientes traten a los objetos individuales y a las composiciones (grupos) de objetos de manera uniforme.", B: "Asegurar que solo exista una instancia de una clase.", C: "Añadir funcionalidad a un objeto dinámicamente.", D: "Definir el esqueleto de un algoritmo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón Composite (Estructural) es clave para estructuras de árbol (ej. un sistema de archivos). Define una interfaz común para 'Hojas' (ej. Archivo) y 'Composiciones' (ej. Directorio), permitiendo tratar a ambos igual.",
        unidad: 3, orden: 88, subtema: "3.10 Patrón iterador y composición", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si estás modelando un sistema de menús gráficos (donde un `Menu` puede contener `MenuItem` y otros `Menu`), ¿qué patrón es el más adecuado?",
        opciones: { A: "Composite", B: "Iterator", C: "Singleton", D: "Adapter" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Este es un ejemplo clásico de Composite. `Menu` es el 'Composite' (compositor) y `MenuItem` es la 'Leaf' (hoja). Ambos implementarían una interfaz `ComponenteMenu`.",
        unidad: 3, orden: 89, subtema: "3.10 Patrón iterador y composición", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cómo se relacionan a menudo los patrones Composite e Iterator?",
        opciones: { A: "No se relacionan, son opuestos.", B: "El Iterator se usa a menudo para recorrer (iterar) las estructuras de árbol creadas por el patrón Composite.", C: "Composite es una forma de implementar Iterator.", D: "Iterator es una forma de implementar Composite." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una vez que tienes una estructura de árbol (Composite), a menudo necesitas recorrerla. El patrón Iterator provee una forma limpia de hacer ese recorrido (ej. un iterador 'pre-orden' o 'post-orden') sin que el cliente sepa cómo está implementado el árbol.",
        unidad: 3, orden: 90, subtema: "3.10 Patrón iterador y composición", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'State' (Estado)?",
        opciones: { A: "Permitir que un objeto altere su comportamiento cuando su estado interno cambia. El objeto parecerá cambiar de clase.", B: "Asegurar que un objeto tenga una sola instancia.", C: "Simplificar la interfaz de un subsistema complejo.", D: "Añadir funcionalidad a un objeto dinámicamente." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón State (de Comportamiento) es una alternativa limpia a tener una clase con muchos 'if/switch' basados en una variable de estado. Encapsula el comportamiento de cada estado en su propia clase.",
        unidad: 3, orden: 91, subtema: "3.11 Patrón estado", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si estás modelando una 'Máquina Expendedora' que se comporta diferente si está en estado 'SinMoneda', 'ConMoneda' o 'Agotado', ¿qué patrón usarías?",
        opciones: { A: "Adapter", B: "Facade", C: "State", D: "Singleton" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Usarías el patrón State. El 'Contexto' (la Máquina) delegaría las acciones (ej. `insertarMoneda()`) a su objeto de 'Estado' actual. Si se inserta una moneda, el estado 'SinMoneda' transicionaría al estado 'ConMoneda'.",
        unidad: 3, orden: 92, subtema: "3.11 Patrón estado", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "En el patrón State, ¿quién es responsable de manejar las transiciones de estado?",
        opciones: { A: "El cliente que usa el objeto.", B: "Puede ser el 'Contexto' (el objeto principal) o los propios 'Estados' concretos.", C: "Solo el Contexto.", D: "Solo los Estados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El patrón es flexible. A veces el Contexto decide la transición basado en la lógica. Otras veces (más común), el propio Estado (ej. `EstadoSinMoneda`) al manejar la acción, retorna o asigna el nuevo estado (`EstadoConMoneda`).",
        unidad: 3, orden: 93, subtema: "3.11 Patrón estado", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "El patrón State es muy similar en estructura al patrón...",
        opciones: { A: "Strategy (Estrategia)", B: "Singleton", C: "Factory", D: "Composite" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Ambos (State y Strategy) se basan en la composición, donde un 'Contexto' delega el comportamiento a un objeto 'Estrategia' o 'Estado'. La *intención* difiere: Strategy cambia el comportamiento (el algoritmo) explícitamente, mientras State lo cambia en respuesta a un cambio de estado interno.",
        unidad: 3, orden: 94, subtema: "3.11 Patrón estado", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Una ventaja del patrón State es que...",
        opciones: { A: "Reduce el número total de clases.", B: "Localiza el comportamiento específico de un estado en una sola clase, evitando condicionales (if/switch) masivos en el Contexto.", C: "Hace el código más rápido.", D: "Es muy fácil de implementar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El patrón State limpia el código del 'Contexto' (la máquina de estados) al mover la lógica de cada estado a su propia clase, adhiriéndose al Principio de Responsabilidad Única.",
        unidad: 3, orden: 95, subtema: "3.11 Patrón estado", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es el propósito del patrón 'Proxy'?",
        opciones: { A: "Proveer un sustituto o 'placeholder' (representante) para otro objeto, controlando el acceso a él.", B: "Añadir funcionalidad a un objeto dinámicamente.", C: "Definir una familia de algoritmos intercambiables.", D: "Asegurar que solo exista una instancia de una clase." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El Proxy (Estructural) se 'interpone' entre el cliente y el objeto real. El cliente piensa que habla con el objeto real, pero está hablando con el Proxy, que tiene la misma interfaz.",
        unidad: 3, orden: 96, subtema: "3.12 Patrón proxy", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si tienes un objeto 'ImagenPesada' que tarda mucho en cargarse de disco, y quieres evitar cargarlo hasta que realmente se necesite, ¿qué tipo de Proxy usarías?",
        opciones: { A: "Proxy Remoto (Remote Proxy)", B: "Proxy de Protección (Protection Proxy)", C: "Proxy Virtual (Virtual Proxy)", D: "Proxy de Logging (Logging Proxy)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un 'Proxy Virtual' es un objeto 'ligero' que simula ser el objeto 'pesado'. Solo cuando el cliente llama a un método (ej. `dibujar()`), el Proxy Virtual carga la 'ImagenPesada' real y delega la llamada (Lazy Loading).",
        unidad: 3, orden: 97, subtema: "3.12 Patrón proxy", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Un 'Proxy de Protección' (Protection Proxy) se utiliza para...",
        opciones: { A: "Cargar objetos pesados solo cuando se necesitan.", B: "Controlar el acceso a un objeto basado en permisos o roles.", C: "Representar a un objeto que se encuentra en otra máquina (en la red).", D: "Simplificar la interfaz de un subsistema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Proxy de Protección (o de Seguridad) verifica las credenciales o permisos del cliente *antes* de delegar la llamada al objeto real. Si el cliente no tiene permiso, el proxy puede lanzar una excepción.",
        unidad: 3, orden: 98, subtema: "3.12 Patrón proxy", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Un 'Proxy Remoto' (Remote Proxy) se utiliza para...",
        opciones: { A: "Controlar permisos de acceso.", B: "Actuar como un representante local de un objeto que vive en un espacio de direcciones diferente (ej. en otro servidor en la red).", C: "Cargar objetos bajo demanda (Lazy Loading).", D: "Registrar (loggear) las llamadas a un objeto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Proxy Remoto (usado en RMI, gRPC, etc.) oculta la complejidad de la comunicación de red. El cliente llama al proxy local como si fuera un objeto normal, y el proxy se encarga de serializar la llamada y enviarla por la red al objeto real.",
        unidad: 3, orden: 99, subtema: "3.12 Patrón proxy", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Cuál es la diferencia estructural entre Proxy y Decorator?",
        opciones: { A: "Proxy añade funcionalidad, Decorator controla el acceso.", B: "Decorator añade funcionalidad, Proxy controla el acceso o gestiona el ciclo de vida.", C: "Proxy es creacional, Decorator es estructural.", D: "No hay diferencia, son el mismo patrón." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Ambos 'envuelven' a un objeto y tienen la misma interfaz, pero su *intención* es distinta. Decorator busca *añadir* comportamiento (ej. `Scrollbar`). Proxy busca *gestionar* el acceso o el ciclo de vida del objeto real (ej. `ProxyVirtual`).",
        unidad: 3, orden: 100, subtema: "3.12 Patrón proxy", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Qué significa el concepto de 'Patrones de patrones' (Patterns of Patterns)?",
        opciones: { A: "Es un anti-patrón que debe evitarse.", B: "Es el estudio de cómo los patrones de diseño individuales se combinan para resolver un problema de diseño más grande.", C: "Es un sinónimo del patrón Composite.", D: "Es un nuevo conjunto de patrones que reemplaza al GoF." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Rara vez se usa un solo patrón. Un problema complejo (ej. un Framework de UI) se resuelve combinando múltiples patrones (ej. Composite, Observer, Factory) que trabajan juntos.",
        unidad: 3, orden: 101, subtema: "3.13 Patrones de patrones", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "El patrón MVC (Modelo-Vista-Controlador) es un ejemplo clásico de 'patrón de patrones'. ¿Qué patrones de diseño GoF se usan comúnmente para implementarlo?",
        opciones: { A: "Solo Singleton.", B: "Observer (para que la Vista se actualice cuando el Modelo cambia), Strategy (para el Controlador) y Composite (para las Vistas).", C: "Solo Factory.", D: "Solo Adapter y Facade." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. MVC es un patrón arquitectónico, pero se *implementa* usando patrones de diseño: Observer (Modelo->Vista), Composite (Vistas anidadas), Strategy (intercambiar Controladores) y a menudo Factory (crear Controladores).",
        unidad: 3, orden: 102, subtema: "3.13 Patrones de patrones", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Si usas un 'Factory' para crear 'Commands' que se ejecutan sobre 'Composites', ¿qué estás aplicando?",
        opciones: { A: "Un solo patrón: Factory.", B: "Un anti-patrón.", C: "Un 'Patrón de patrones' (la combinación de Factory, Command y Composite).", D: "Solo el patrón Command." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Estás combinando tres patrones GoF para construir una solución robusta, lo cual es una práctica estándar en el diseño de software complejo.",
        unidad: 3, orden: 103, subtema: "3.13 Patrones de patrones", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "Al combinar patrones, el objetivo es...",
        opciones: { A: "Usar tantos patrones como sea posible para hacer el sistema más 'impresionante'.", B: "Resolver un problema de diseño de forma elegante y mantenible, donde cada patrón aborda una faceta del problema.", C: "Hacer el código imposible de entender para otros.", D: "Evitar la refactorización." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La combinación de patrones busca aprovechar las fortalezas de cada uno para crear un diseño cohesivo que resuelva un problema mayor, no usar patrones por el simple hecho de usarlos.",
        unidad: 3, orden: 104, subtema: "3.13 Patrones de patrones", tituloUnidad: "Patrones de diseño"
    },
    {
        pregunta: "¿Qué es un 'Lenguaje de Patrones' (Pattern Language)?",
        opciones: { A: "Un lenguaje de programación basado en patrones.", B: "Un conjunto de patrones que trabajan juntos para resolver problemas en un dominio específico (ej. un 'Lenguaje de Patrones para UI').", C: "Un sinónimo de UML.", D: "Un patrón de diseño único." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Este término (heredado de Christopher Alexander) describe un conjunto de patrones interconectados que guían al diseñador a través de la solución de un problema complejo en un dominio particular.",
        unidad: 3, orden: 105, subtema: "3.13 Patrones de patrones", tituloUnidad: "Patrones de diseño"
    },

    // --- UNIDAD 4: Refactorización ---
    {
        pregunta: "¿Qué es la 'Refactorización' (Refactoring)?",
        opciones: { A: "Añadir nueva funcionalidad al código.", B: "Corregir errores (bugs) en el código.", C: "El proceso de reescribir todo el código desde cero.", D: "Mejorar la estructura interna del código (diseño) sin cambiar su comportamiento externo." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La refactorización (según Martin Fowler) es una técnica disciplinada para reestructurar el código, haciéndolo más limpio, entendible y mantenible, sin alterar lo que *hace*.",
        unidad: 4, orden: 106, subtema: "4.1. Definición de refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Por qué es importante que la refactorización no cambie el comportamiento externo?",
        opciones: { A: "No es importante, la refactorización puede cambiar el comportamiento.", B: "Porque si el comportamiento cambia, no es refactorización, es 'añadir funcionalidad' o 'introducir un bug'.", C: "Porque el comportamiento externo no se puede medir.", D: "Porque la estructura interna es lo único que importa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La clave de la refactorización es la seguridad. Se hacen pequeños cambios estructurales y se corren pruebas (tests) para *garantizar* que el sistema sigue funcionando exactamente igual que antes.",
        unidad: 4, orden: 107, subtema: "4.1. Definición de refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Cuál es un requisito previo fundamental para refactorizar de forma segura?",
        opciones: { A: "Tener un conjunto sólido de pruebas automatizadas (tests unitarios, de integración).", B: "Usar un lenguaje de programación específico.", C: "Tener la aprobación del cliente para cambiar el diseño.", D: "Reescribir el código en un fin de semana." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Las pruebas son la 'red de seguridad'. Permiten hacer un cambio (refactor) y verificar inmediatamente si se rompió algo (cambió el comportamiento).",
        unidad: 4, orden: 108, subtema: "4.1. Definición de refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El 'Refactoring' se opone a la idea de...",
        opciones: { A: "Escribir código limpio.", B: "La 'Gran Reescritura' (Big Rewrite), donde se tira todo el código y se empieza de cero.", C: "Usar patrones de diseño.", D: "Escribir pruebas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La refactorización es un proceso incremental (paso a paso, 'baby steps') para mejorar un sistema existente, lo cual es mucho menos riesgoso que una 'Gran Reescritura'.",
        unidad: 4, orden: 109, subtema: "4.1. Definición de refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Cuándo se debe refactorizar?",
        opciones: { A: "Solo al final del proyecto, en una fase de 'limpieza'.", B: "Nunca, si el código funciona, no se toca.", C: "De forma continua: antes de añadir una nueva función (para facilitar el cambio) o después (para limpiar lo que se hizo).", D: "Solo si el cliente paga extra por ello." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La refactorización no es una fase separada, es una actividad continua e integrada en el ciclo de desarrollo (como en TDD: Rojo, Verde, Refactor).",
        unidad: 4, orden: 110, subtema: "4.1. Definición de refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Qué es un 'Olor de Código' (Code Smell)?",
        opciones: { A: "Un error (bug) que hace que el programa falle.", B: "Un síntoma en el código (una estructura) que *sugiere* un problema de diseño más profundo.", C: "Código escrito por un programador junior.", D: "Código que no tiene comentarios." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un 'olor' (ej. un 'Método Largo') no es un bug, el código puede funcionar. Pero es una señal de alerta ('huele mal') que indica que el diseño podría mejorarse (refactorizarse).",
        unidad: 4, orden: 111, subtema: "4.2. Definición de olor y su clasificación", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si tienes una clase `ClaseGrande` (God Class) que hace demasiado (maneja la BD, la UI, la lógica, etc.), ¿qué 'olor' es este?",
        opciones: { A: "Método Largo (Long Method)", B: "Clase Grande (Large Class) o Responsabilidad Excesiva", C: "Código Duplicado (Duplicated Code)", D: "Comentarios (Comments)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una 'Clase Grande' (o 'God Class') viola el Principio de Responsabilidad Única (SRP) y es un 'olor' clásico que indica la necesidad de extraer clases.",
        unidad: 4, orden: 112, subtema: "4.2. Definición de olor y su clasificación", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si encuentras el mismo bloque de código copiado y pegado en tres lugares diferentes, ¿qué 'olor' es?",
        opciones: { A: "Código Duplicado (Duplicated Code)", B: "Método Largo (Long Method)", C: "Clase Grande (Large Class)", D: "Parámetros Excesivos (Long Parameter List)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'Código Duplicado' es uno de los 'olores' más graves, ya que si necesitas corregir un bug, debes recordar corregirlo en *todos* los lugares donde se copió.",
        unidad: 4, orden: 113, subtema: "4.2. Definición de olor y su clasificación", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Un método `procesarDatos(dato, tipo, modo, esValido, tienePermiso, usuario)` ¿qué 'olor' podría presentar?",
        opciones: { A: "Método Corto", B: "Lista Larga de Parámetros (Long Parameter List)", C: "Código Duplicado", D: "Clase Grande" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un método con demasiados parámetros es difícil de usar y a menudo indica que esos parámetros podrían (o deberían) agruparse en un objeto (ej. `OpcionesProcesamiento`).",
        unidad: 4, orden: 114, subtema: "4.2. Definición de olor y su clasificación", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "La clasificación de 'olores' (ej. Olores dentro de clases, Olores entre clases) ¿para qué sirve?",
        opciones: { A: "Para asignar culpas al programador.", B: "Para ayudar a identificar (diagnosticar) el problema y sugerir la refactorización (remedio) adecuada.", C: "Para determinar el costo del software.", D: "Para cumplir con un estándar legal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La taxonomía de 'olores' (creada por Kent Beck y Martin Fowler) es un catálogo de diagnósticos. Si identificas el 'olor' (ej. 'Envidia de Características'), sabes qué 'refactor' aplicar (ej. 'Mover Método').",
        unidad: 4, orden: 115, subtema: "4.2. Definición de olor y su clasificación", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Cuál es el 'ciclo de vida' o ritmo de trabajo en la refactorización?",
        opciones: { A: "Refactorizar todo el código durante un mes, y luego probarlo.", B: "Identificar un 'olor', aplicar un pequeño 'refactor' (ej. 'Renombrar Método'), correr las pruebas, y repetir.", C: "Escribir el código, entregarlo y nunca volver a verlo.", D: "Solo refactorizar el código nuevo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La refactorización es un ciclo rápido y seguro de 'micro-cambios': (Identificar -> Cambiar -> Probar). Esto asegura que el código siempre esté en un estado funcional.",
        unidad: 4, orden: 116, subtema: "4.3. El ciclo de vida de la refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El ciclo TDD (Test-Driven Development) es 'Rojo - Verde - Refactor'. ¿Qué significa la fase 'Refactor'?",
        opciones: { A: "Hacer que la prueba falle (Rojo).", B: "Hacer que la prueba pase (Verde) escribiendo el código más rápido posible.", C: "Limpiar el código que se acaba de escribir (que funciona pero puede ser 'feo') sin romper la prueba.", D: "Escribir la documentación." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. En TDD, primero haces que funcione (Verde). Luego, en la fase de Refactor, mejoras el diseño de *ese* código (ej. eliminas duplicación, renombras variables) asegurándote de que la prueba siga pasando (siga Verde).",
        unidad: 4, orden: 117, subtema: "4.3. El ciclo de vida de la refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Qué es la 'Refactorización Oportunista'?",
        opciones: { A: "Refactorizar solo cuando el jefe no mira.", B: "La práctica de 'dejar el campamento más limpio de como lo encontraste': al trabajar en una pieza de código (para un bug o feature), haces pequeñas refactorizaciones en esa área.", C: "Reescribir todo el sistema.", D: "Usar herramientas automatizadas para refactorizar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la refactorización del 'Boy Scout'. No haces una tarea de 'Refactorizar Módulo X', sino que, mientras trabajas en el Módulo X, limpias los 'olores' que encuentras a tu paso.",
        unidad: 4, orden: 118, subtema: "4.3. El ciclo de vida de la refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Por qué el ciclo de refactorización debe hacerse en 'pequeños pasos' (baby steps)?",
        opciones: { A: "Porque es más lento.", B: "Para minimizar el riesgo. Si haces un cambio pequeño y la prueba falla, sabes exactamente qué causó el error y puedes revertirlo fácilmente.", C: "Porque los programadores no pueden manejar cambios grandes.", D: "Para que el 'commit' de git sea más pequeño." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los cambios grandes (ej. refactorizar 5 clases a la vez) son riesgosos porque si algo falla, es difícil depurar qué cambio específico lo rompió. Los 'baby steps' (con pruebas) son la clave de la seguridad.",
        unidad: 4, orden: 119, subtema: "4.3. El ciclo de vida de la refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El 'Refactoring' como un evento planeado (ej. 'Sprint de Refactorización')...",
        opciones: { A: "Es la única forma correcta de refactorizar.", B: "A veces es necesario para 'deuda técnica' grande, pero es menos ideal que la refactorización continua.", C: "Nunca debe hacerse.", D: "Es lo mismo que TDD." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Aunque la refactorización 'oportunista' (continua) es la ideal, a veces la 'deuda técnica' es tan grande que se necesita un esfuerzo dedicado (planeado) para abordar un 'olor' arquitectónico mayor.",
        unidad: 4, orden: 120, subtema: "4.3. El ciclo de vida de la refactorización", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Un método `public void procesarUsuario(...)` que tiene 300 líneas de código. ¿Qué 'olor' es y cuál es el 'refactor' principal?",
        opciones: { 
            A: "Olor: 'Clase Grande'. Refactor: 'Renombrar Clase'.", 
            B: "Olor: 'Método Largo' (Long Method). Refactor: 'Extraer Método' (Extract Method).", 
            C: "Olor: 'Código Duplicado'. Refactor: 'Mover Método'.", 
            D: "Olor: 'Parámetros Largos'. Refactor: 'Añadir Parámetro'." 
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'olor' es un 'Método Largo'. El 'remedio' (refactor) principal es 'Extraer Método': identificar bloques de lógica dentro del método largo (ej. 'validación', 'cálculo') y extraerlos a sus propios métodos privados.",
        unidad: 4, orden: 121, subtema: "4.4. Olores dentro de las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El 'olor' de 'Código Duplicado' (Duplicated Code) dentro de una clase (ej. en dos métodos) ¿cómo se soluciona?",
        opciones: { A: "Moviendo el código duplicado a un nuevo método privado y llamando a ese método desde ambos lugares.", B: "Copiando el código una tercera vez para estar seguros.", C: "Eliminando la clase.", D: "Haciendo el método más largo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Esto es una aplicación de 'Extraer Método' (Extract Method) para eliminar la duplicación y seguir el principio 'DRY' (Don't Repeat Yourself).",
        unidad: 4, orden: 122, subtema: "4.4. Olores dentro de las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Un bloque `switch` o una cadena larga de `if-else-if` basada en el 'tipo' de un objeto (ej. `if (tipo == 'admin') ... else if (tipo == 'guest') ...`) es un 'olor'. ¿Por qué?",
        opciones: { A: "No es un 'olor', es la forma correcta de programar.", B: "Es un 'olor' (Complejidad Condicional) porque viola el Principio Abierto/Cerrado. Cada vez que se añade un nuevo 'tipo', hay que modificar este `switch`.", C: "Porque los `switch` son lentos.", D: "Porque debería ser una 'Clase Grande'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Este 'olor' (a veces llamado 'Conditional Complexity' o 'Switch Statements') sugiere que la lógica debería manejarse con polimorfismo (ej. usando el patrón Strategy o State).",
        unidad: 4, orden: 123, subtema: "4.4. Olores dentro de las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El 'olor' de 'Nombres' (Names) pobres (ej. `int x;`, `void procesar()`) es un problema porque...",
        opciones: { A: "El código no compila.", B: "Reduce drásticamente la legibilidad y la mantenibilidad del código.", C: "Aumenta el tamaño del archivo ejecutable.", D: "Es un 'olor' de bajo impacto que no importa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El código se lee mucho más de lo que se escribe. Nombres vagos o engañosos (un 'olor' de nombres) obligan al siguiente programador a descifrar la intención, perdiendo tiempo.",
        unidad: 4, orden: 124, subtema: "4.4. Olores dentro de las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El refactor 'Extraer Clase' (Extract Class) se aplica cuando...",
        opciones: { A: "Un método es demasiado largo.", B: "Una clase tiene demasiadas responsabilidades (olor: 'Clase Grande').", C: "Hay código duplicado.", D: "El nombre de la clase es malo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si una clase `Factura` también maneja la lógica de `Cliente` y `Producto`, se aplica 'Extraer Clase' para mover las responsabilidades (y datos) de `Cliente` y `Producto` a sus propias clases nuevas.",
        unidad: 4, orden: 125, subtema: "4.4. Olores dentro de las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "¿Qué es el 'olor' de 'Envidia de Características' (Feature Envy)?",
        opciones: { A: "Un método en la Clase A que está más interesado (usa más) en los datos de la Clase B que en los de su propia Clase A.", B: "Una clase que es demasiado grande.", C: "Código duplicado entre dos clases.", D: "Un método que es demasiado largo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es un 'olor' *entre* clases. El método 'envidia' los datos de la otra clase. El 'refactor' obvio es 'Mover Método' (Move Method) para que el método viva en la Clase B, junto a los datos que utiliza.",
        unidad: 4, orden: 126, subtema: "4.5. Olores entre las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El 'olor' de 'Cadena de Mensajes' (Message Chains) (ej. `usuario.getPedido().getLinea().getProducto().getPrecio()`) es un problema porque...",
        opciones: { A: "Acopla fuertemente al cliente con la estructura interna de todos esos objetos (viola la Ley de Demeter).", B: "Es muy rápido de ejecutar.", C: "Es un ejemplo de código limpio.", D: "Es un 'olor' dentro de una sola clase." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El cliente está 'excavando' (deep-diving) en la estructura. Si la `Linea` cambia y ya no tiene un `Producto`, el código del cliente se rompe. El refactor es 'Ocultar Delegado' (Hide Delegate).",
        unidad: 4, orden: 127, subtema: "4.5. Olores entre las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si la Clase A y la Clase B necesitan comunicarse, y en lugar de llamarse directamente, lo hacen a través de la Clase C (que no aporta valor, solo reenvía la llamada), ¿qué 'olor' es C?",
        opciones: { A: "Clase Grande (God Class)", B: "Intermediario (Middle Man)", C: "Código Duplicado", D: "Herencia Rechazada" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La clase 'Intermediaria' (Middle Man) solo añade complejidad y delegación innecesaria. El 'refactor' es 'Eliminar Intermediario' (Remove Middle Man) y permitir que A llame a B directamente.",
        unidad: 4, orden: 128, subtema: "4.5. Olores entre las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El 'olor' de 'Herencia Rechazada' (Refused Bequest) ocurre cuando...",
        opciones: { A: "Una superclase es perfecta.", B: "Una subclase hereda métodos de su superclase, pero no los necesita o los sobrescribe para no hacer nada (lanzar excepción).", C: "Dos clases tienen código duplicado.", D: "Una clase usa datos de otra clase." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Esto indica que la jerarquía de herencia es incorrecta (la subclase no *es un* tipo de la superclase). El 'refactor' suele ser 'Reemplazar Herencia con Delegación' (composition over inheritance).",
        unidad: 4, orden: 129, subtema: "4.5. Olores entre las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "El 'olor' de 'Biblioteca de Clases' (Class Library) en el contexto de 'olores entre clases' se refiere a...",
        opciones: { A: "Usar bibliotecas de terceros, lo cual siempre es malo.", B: "El abuso de la herencia para 'reutilizar' código, cuando la composición (delegación) sería más flexible.", C: "No tener suficientes clases.", D: "Tener clases que son demasiado responsables." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. (Contexto: 'Ajuste al cambio' / 'Biblioteca de clases'). Cuando la herencia se usa solo para reutilizar código de la superclase (en lugar de por polimorfismo), el sistema se vuelve rígido. El refactor es 'Reemplazar Herencia con Delegación'.",
        unidad: 4, orden: 130, subtema: "4.5. Olores entre las clases", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si tienes un `Método Largo` (Olor), ¿cuál es el 'refactor' (remedio) principal que aplicarías?",
        opciones: { A: "Extraer Método (Extract Method)", B: "Extraer Clase (Extract Class)", C: "Mover Método (Move Method)", D: "Renombrar Método (Rename Method)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El refactor 'Extraer Método' es el remedio directo para un 'Método Largo'. Consiste en tomar una parte de la lógica del método largo y moverla a un nuevo método (generalmente privado).",
        unidad: 4, orden: 131, subtema: "4.6. Ejemplos de refactorización de programas", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si tienes 'Código Duplicado' (Olor) en dos clases diferentes, ¿cuál es un 'refactor' común?",
        opciones: { A: "Mover el código duplicado a una tercera clase (Helper) o a una superclase (si es apropiado) y llamarla desde ambas.", B: "Ignorar la duplicación.", C: "Copiar el código una tercera vez.", D: "Renombrar las clases." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Si la duplicación es entre clases, se puede 'Extraer Método' y luego 'Mover Método' a una clase común, o usar 'Extraer Superclase' si comparten un ancestro conceptual.",
        unidad: 4, orden: 132, subtema: "4.6. Ejemplos de refactorización de programas", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si tienes una 'Clase Grande' (Olor), ¿cuál es el 'refactor' principal?",
        opciones: { A: "Extraer Clase (Extract Class)", B: "Fusionar Clases (Inline Class)", C: "Extraer Método (Extract Method)", D: "Renombrar Clase (Rename Class)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El remedio para una clase que hace demasiado (Clase Grande) es 'Extraer Clase', moviendo responsabilidades (y los datos y métodos asociados) a una o más clases nuevas.",
        unidad: 4, orden: 133, subtema: "4.6. Ejemplos de refactorización de programas", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si tienes una 'Lista Larga de Parámetros' (Olor), ¿cuál es el 'refactor' principal?",
        opciones: { A: "Añadir más parámetros.", B: "Introducir Objeto Parámetro (Introduce Parameter Object)", C: "Extraer Método (Extract Method)", D: "Eliminar la lista de parámetros." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El refactor 'Introducir Objeto Parámetro' (o 'Preservar Objeto Completo') consiste en agrupar los parámetros que lógicamente van juntos (ej. `(fechaInicio, fechaFin, tipo)`) en una nueva clase (ej. `RangoFechas`).",
        unidad: 4, orden: 134, subtema: "4.6. Ejemplos de refactorización de programas", tituloUnidad: "Refactorización"
    },
    {
        pregunta: "Si un método en la Clase A pasa la mayor parte del tiempo llamando a métodos de la Clase B (Olor: 'Envidia de Características'), ¿cuál es el 'refactor'?",
        opciones: { A: "Mover Método (Move Method) de A hacia B.", B: "Mover Método (Move Method) de B hacia A.", C: "Extraer Clase (Extract Class) desde A.", D: "Renombrar el método en A." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Si el método 'envidia' a la Clase B, el 'refactor' es 'Mover Método' para que el método resida en la Clase B, cerca de los datos que utiliza.",
        unidad: 4, orden: 135, subtema: "4.6. Ejemplos de refactorización de programas", tituloUnidad: "Refactorización"
    }
];
