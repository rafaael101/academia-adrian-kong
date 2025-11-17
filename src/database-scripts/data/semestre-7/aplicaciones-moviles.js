// ID del curso
export const ID_APLICACIONES_MOVILES = "aplicaciones-moviles";

// Array de preguntas
export const preguntasAplicacionesMoviles = [
    // --- UNIDAD 1: El ciclo de vida de una aplicación móvil ---

    // 1.1 Antecedentes e historia de las plataformas de desarrollo y operación
    {
        pregunta: "¿Cuál era el 'Sistema Operativo' (SO) móvil *dominante* (en smartphones) *antes* de iOS y Android?",
        opciones: { A: "Symbian OS (Nokia).", B: "iOS (Apple).", C: "Android (Google).", D: "Windows 95." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Symbian (Nokia) y BlackBerry OS (BlackBerry) dominaban el mercado. (B) y (C) son los dominantes *actuales*. (D) es un SO de escritorio.",
        unidad: 1, orden: 1, subtema: "1.1 Antecedentes e historia", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Qué dos 'plataformas' (SO) dominan *actualmente* (99%) el mercado de desarrollo móvil?",
        opciones: { A: "iOS (Apple) y Android (Google).", B: "Symbian (Nokia) y BlackBerry OS.", C: "Windows Phone y PalmOS.", D: "KaiOS y Tizen." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son obsoletos. (D) son minoritarios.",
        unidad: 1, orden: 2, subtema: "1.1 Antecedentes e historia", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Cuál era el 'lenguaje' de programación *original* (principal) para el desarrollo nativo en 'iOS' (Apple)?",
        opciones: { A: "Swift.", B: "Java.", C: "Objective-C.", D: "Kotlin." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) 'Swift' es el lenguaje *moderno* (reemplazo). (B) y (D) son de 'Android'.",
        unidad: 1, orden: 3, subtema: "1.1 Antecedentes e historia", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Cuál era el 'lenguaje' de programación *original* (principal) para el desarrollo nativo en 'Android' (Google)?",
        opciones: { A: "Swift.", B: "Java.", C: "Objective-C.", D: "Kotlin." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (D) 'Kotlin' es el lenguaje *moderno* (reemplazo). (A) y (C) son de 'iOS'.",
        unidad: 1, orden: 4, subtema: "1.1 Antecedentes e historia", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "Google (para Android) y Apple (para iOS) ahora promueven 'lenguajes modernos' para reemplazar a Java y Objective-C. ¿Cuáles son, respectivamente?",
        opciones: { A: "Dart y Swift.", B: "Kotlin y Swift.", C: "C# y Swift.", D: "Java y Kotlin." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) 'Dart' es el lenguaje de 'Flutter'. (C) 'C#' es de 'Xamarin'/'MAUI'. (D) es incorrecto.",
        unidad: 1, orden: 5, subtema: "1.1 Antecedentes e historia", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },

    // 1.2 Herramientas de desarrollo.
    {
        pregunta: "¿Qué es un 'SDK' (Software Development Kit)?",
        opciones: { A: "Es el 'IDE' (editor de texto).", B: "Es el 'conjunto' de 'herramientas' (APIs, librerías, compilador) 'específicas' de una 'plataforma' (ej. Android SDK).", C: "Es el 'emulador' (dispositivo virtual).", D: "Es la 'tienda de aplicaciones' (App Store)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es el 'IDE'. (C) es el 'Emulador'. (D) es la 'App Store'.",
        unidad: 1, orden: 6, subtema: "1.2 Herramientas de desarrollo", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Cuál es el 'IDE' (Entorno de Desarrollo Integrado) 'oficial' para el desarrollo 'nativo' de 'Android'?",
        opciones: { A: "Xcode.", B: "Visual Studio Code.", C: "Android Studio.", D: "Eclipse (obsoleto)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es para 'iOS'. (B) es para 'Cross-platform' (Flutter/React). (D) fue el IDE *anterior* a (C).",
        unidad: 1, orden: 7, subtema: "1.2 Herramientas de desarrollo", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Cuál es el 'IDE' (Entorno de Desarrollo Integrado) 'oficial' para el desarrollo 'nativo' de 'iOS'?",
        opciones: { A: "Xcode.", B: "Visual Studio Code.", C: "Android Studio.", D: "AppCode (obsoleto)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es para 'Cross-platform'. (C) es para 'Android'. (D) era de 'JetBrains' (obsoleto).",
        unidad: 1, orden: 8, subtema: "1.2 Herramientas de desarrollo", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Qué es un 'Emulador' (Emulator) o 'Simulador' (Simulator)?",
        opciones: { A: "Es el 'código fuente' (.java, .swift).", B: "Es un 'software' que 'simula' el 'hardware' y 'SO' de un 'dispositivo móvil' en la 'computadora'.", C: "Es la 'App Store'.", D: "Es el 'SDK'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es el 'código'. (C) es la 'tienda'. (D) es el 'kit'.",
        unidad: 1, orden: 9, subtema: "1.2 Herramientas de desarrollo", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "'Flutter' (Dart) y 'React Native' (JavaScript) son 'herramientas' para desarrollo...",
        opciones: { A: "'Nativo' (iOS/Android).", B: "'Híbrido' (Cross-platform / Multiplataforma).", C: "'Web' (HTML/CSS).", D: "'De bajo nivel' (Assembly)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Kotlin'/'Swift'. (C) es 'Web'. (D) es incorrecto.",
        unidad: 1, orden: 10, subtema: "1.2 Herramientas de desarrollo", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },

    // 1.3 Elementos de una aplicación.
    {
        pregunta: "En 'Android', ¿cuál es el 'elemento' (clase) que representa una 'pantalla' (screen) de la UI?",
        opciones: { A: "Activity (Actividad).", B: "ViewController (Controlador de Vista).", C: "Function (Función).", D: "JSON." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es en 'iOS'. (C) es 'lógica'. (D) es 'datos'.",
        unidad: 1, orden: 11, subtema: "1.3 Elementos de una aplicación", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "En 'iOS', ¿cuál es el 'elemento' (clase) que representa una 'pantalla' (screen) de la UI?",
        opciones: { A: "Activity (Actividad).", B: "ViewController (Controlador de Vista).", C: "Function (Función).", D: "Plist." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es en 'Android'. (C) es 'lógica'. (D) es 'configuración'.",
        unidad: 1, orden: 12, subtema: "1.3 Elementos de una aplicación", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Qué es un 'Layout' (Diseño) (ej. un archivo XML en Android)?",
        opciones: { A: "Es la 'lógica' (código) de la app.", B: "Es el 'contenedor' (archivo) que 'define' la 'estructura' (posición) de los 'elementos de UI' (botones, texto).", C: "Es el 'icono' de la app.", D: "Es la 'base de datos'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es el 'código' (.java, .kt). (C) es un 'asset'. (D) es 'persistencia'.",
        unidad: 1, orden: 13, subtema: "1.3 Elementos de una aplicación", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Qué es el `AndroidManifest.xml` (Android) o `Info.plist` (iOS)?",
        opciones: { A: "Es el 'código' principal de la app.", B: "Es el 'archivo de configuración' (manifiesto) que 'describe' la app (nombre, permisos, componentes) al 'SO'.", C: "Es la 'base de datos'.", D: "Es la 'UI' (Layout)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es el 'código'. (C) es 'persistencia'. (D) es el 'Layout'.",
        unidad: 1, orden: 14, subtema: "1.3 Elementos de una aplicación", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "Los 'Widgets' o 'UI Components' (ej. `Button`, `TextView`, `UILabel`) son:",
        opciones: { A: "Los 'elementos visuales' (bloques de construcción) de la 'interfaz de usuario'.", B: "Los 'datos' (base de datos).", C: "La 'lógica' (algoritmos).", D: "Los 'hilos' (concurrencia)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'persistencia'. (C) es 'lógica'. (D) es 'concurrencia'.",
        unidad: 1, orden: 15, subtema: "1.3 Elementos de una aplicación", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },

    // 1.4 Almacenamiento del estado de la aplicación.
    {
        pregunta: "¿Qué es el 'Estado de la Aplicación' (Application State)?",
        opciones: { A: "Es el 'código fuente' (.java, .swift).", B: "Son los 'datos' (variables) que la app 'recuerda' (en RAM o disco) en un momento dado.", C: "Es el 'IDE' (Android Studio).", D: "Es el 'ciclo de vida' (Lifecycle)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'código'. (C) es 'herramienta'. (D) es el 'proceso'.",
        unidad: 1, orden: 16, subtema: "1.4 Almacenamiento del estado", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Qué es el 'Ciclo de Vida' (Lifecycle) de una 'Activity' (Android)?",
        opciones: { A: "Es la 'secuencia' de 'estados' (métodos callback) (ej. 'onCreate', 'onStart', 'onPause') por la que pasa la 'Activity'.", B: "Es el 'almacenamiento' (SharedPreferences).", C: "Es la 'UI' (Layout).", D: "Es el 'IDE' (Android Studio)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'persistencia'. (C) es 'UI'. (D) es 'herramienta'.",
        unidad: 1, orden: 17, subtema: "1.4 Almacenamiento del estado", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "Si el usuario 'recibe una llamada' (la app pasa a 'fondo' pero sigue 'parcialmente visible'), ¿qué 'estado' (método) se invoca?",
        opciones: { A: "onCreate() (Crear).", B: "onStart() (Iniciar).", C: "onPause() (Pausar).", D: "onDestroy() (Destruir)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Crear'. (B) es 'Iniciar'. (D) es 'Destruir'.",
        unidad: 1, orden: 18, subtema: "1.4 Almacenamiento del estado", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Qué mecanismo se usa para 'almacenar' (persistir) 'datos pequeños' y 'simples' (ej. 'Configuración', 'Login')?",
        opciones: { A: "`SharedPreferences` (Android) o `UserDefaults` (iOS).", B: "Variables 'Globales' (RAM).", C: "Una 'Base de Datos' (ej. SQLite, Room).", D: "Archivos 'de texto' (Files)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'volátil' (se pierde). (C) es para 'datos complejos' (estructurados). (D) es para 'datos grandes' (no estructurados).",
        unidad: 1, orden: 19, subtema: "1.4 Almacenamiento del estado", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "¿Qué pasa con el 'estado' (variables de instancia) de una 'Activity' (Android) si el SO la 'destruye' (ej. por poca RAM)?",
        opciones: { A: "Se 'pierde' (a menos que se guarde en `onSaveInstanceState`).", B: "Se 'guarda' automáticamente (en `SharedPreferences`).", C: "Se 'encripta' (Seguridad).", D: "Se 'envía' a la nube (Cloud)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso (no es automático). (C) y (D) son incorrectos.",
        unidad: 1, orden: 20, subtema: "1.4 Almacenamiento del estado", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },

    // 1.5 Ejemplo que implemente todos los estados de una aplicación.
    {
        pregunta: "(Ejemplo) ¿En qué 'estado' (método) del ciclo de vida (Activity) se debe 'cargar' (inflar) el 'Layout' (UI)?",
        opciones: { A: "onCreate() (Creación).", B: "onStop() (Detenido).", C: "onPause() (Pausa).", D: "onResume() (Reanudar)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'oculto'. (C) es 'pausado'. (D) es 'interactivo'.",
        unidad: 1, orden: 21, subtema: "1.5 Ejemplo (estados)", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "(Ejemplo) ¿En qué 'estado' se deben 'liberar' (release) los 'recursos pesados' (ej. Cámara, GPS) cuando la app 'deja de ser visible'?",
        opciones: { A: "onCreate() (Crear).", B: "onStart() (Iniciar).", C: "onStop() (Detener).", D: "onResume() (Reanudar)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'crear'. (B) es 'visible'. (D) es 'interactivo'.",
        unidad: 1, orden: 22, subtema: "1.5 Ejemplo (estados)", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "(Ejemplo) ¿En qué 'estado' se debe 'iniciar' (ej. 'animaciones', 'refrescar datos') cuando la app 'es visible' e 'interactiva'?",
        opciones: { A: "onCreate() (Crear).", B: "onStop() (Detenido).", C: "onPause() (Pausa).", D: "onResume() (Reanudar)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es 'crear'. (B) es 'oculto'. (C) es 'pausado'.",
        unidad: 1, orden: 23, subtema: "1.5 Ejemplo (estados)", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "(Ejemplo) ¿Qué 'estado' se llama *justo antes* de que la app sea 'destruida' (terminada) por el SO?",
        opciones: { A: "onDestroy() (Destruir).", B: "onCreate() (Crear).", C: "onStart() (Iniciar).", D: "onPause() (Pausa)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'crear'. (C) es 'iniciar'. (D) es 'pausa'.",
        unidad: 1, orden: 24, subtema: "1.5 Ejemplo (estados)", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    {
        pregunta: "(Ejemplo) Si la app pasa de `onPause()` (pausada) a 'visible' (interactiva) de nuevo, ¿qué 'estado' (método) se llama?",
        opciones: { A: "onCreate() (se recrea).", B: "onResume() (se reanuda).", C: "onStop() (se detiene).", D: "onDestroy() (se destruye)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (no se recrea). (C) y (D) son falsos.",
        unidad: 1, orden: 25, subtema: "1.5 Ejemplo (estados)", tituloUnidad: "El ciclo de vida de una aplicación móvil"
    },
    // --- UNIDAD 2: Aplicaciones con múltiples tareas ---

    // 2.1 Ejecución de tareas dentro de una aplicación.
    {
        pregunta: "En desarrollo Android, ¿qué 'elemento' (clase) representa una 'tarea' (pantalla) individual?",
        opciones: { A: "Una 'Activity' (Actividad).", B: "Un 'Intent' (Intento).", C: "Un 'Service' (Servicio).", D: "Un 'ViewController' (Controlador de Vista)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) Un 'Intent' es el *mensaje* para iniciarla. (C) es una tarea en 'fondo' (background). (D) es el equivalente en 'iOS'.",
        unidad: 2, orden: 26, subtema: "2.1 Ejecución de tareas (dentro)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "En Android, ¿qué 'objeto' se usa para 'iniciar' (ejecutar) *otra* 'Activity' (tarea) dentro de la misma app?",
        opciones: { A: "Un 'Intent Explícito' (Explicit Intent).", B: "Un 'Intent Implícito' (Implicit Intent).", C: "Un 'Bundle'.", D: "Un 'Service'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). 'Explícito' significa que se 'especifica' la 'clase' exacta (ej. `DetailActivity.class`). (B) es para 'tareas externas' (ej. abrir el navegador). (C) es para 'datos'. (D) es para 'fondo'.",
        unidad: 2, orden: 27, subtema: "2.1 Ejecución de tareas (dentro)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "¿Qué 'método' (función) se llama para 'ejecutar' (lanzar) el 'Intent' que inicia la nueva 'Activity'?",
        opciones: { A: "intent.run()", B: "startActivity(intent)", C: "Activity.start(intent)", D: "new Activity(intent)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son sintaxis incorrectas.",
        unidad: 2, orden: 28, subtema: "2.1 Ejecución de tareas (dentro)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "En iOS (Storyboard), ¿cómo se le llama a la 'transición' (ejecución) de una 'tarea' (ViewController) a otra?",
        opciones: { A: "Un 'Intent'.", B: "Un 'Activity'.", C: "Un 'Segue' (Transición).", D: "Un 'Bundle'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (D) son de 'Android'. (B) es el 'elemento' de Android.",
        unidad: 2, orden: 29, subtema: "2.1 Ejecución de tareas (dentro)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "El sistema (Android/iOS) maneja la 'pila' (stack) de 'tareas' (Activities/ViewControllers) usando un mecanismo llamado:",
        opciones: { A: "El 'Heap' (Montículo).", B: "La 'Cola de Mensajes' (Message Queue).", C: "La 'Pila de Retroceso' (Back Stack) (LIFO).", D: "El 'Product Backlog'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (LIFO - Last-In, First-Out). (A) es 'memoria'. (B) es 'concurrencia'. (D) es 'Agile'.",
        unidad: 2, orden: 30, subtema: "2.1 Ejecución de tareas (dentro)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },

    // 2.2 Envío y recuperación de datos entre tareas.
    {
        pregunta: "En Android, ¿cómo se 'envían' (pasan) datos (ej. un 'ID') de la 'Activity A' a la 'Activity B'?",
        opciones: { A: "Usando 'variables globales' (static).", B: "Usando `intent.putExtra(\"clave\", valor)`.", C: "Usando 'SharedPreferences'.", D: "Usando 'SQLite' (Base de Datos)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es una 'mala práctica'. (C) y (D) son 'persistencia' (excesivo para pasar datos).",
        unidad: 2, orden: 31, subtema: "2.2 Envío y recuperación de datos", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "En Android, ¿cómo 'recupera' la 'Activity B' los datos enviados por la 'Activity A'?",
        opciones: { A: "Usando `getIntent().getExtras()` (o `getIntent().getStringExtra(\"clave\")`).", B: "Usando `new Intent()`.", C: "Usando `SharedPreferences.getString(\"clave\")`.", D: "Usando `SQLite.query()`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es incorrecto. (C) y (D) son 'persistencia'.",
        unidad: 2, orden: 32, subtema: "2.2 Envío y recuperación de datos", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "El objeto 'Bundle' (Paquete) en Android es...",
        opciones: { A: "La 'Activity' (pantalla).", B: "Un 'contenedor' (HashMap) de 'pares clave-valor' usado para 'transportar' datos (en Intents o `onSaveInstanceState`).", C: "La 'base de datos'.", D: "El 'hilo' (thread) principal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Activity'. (C) es 'SQLite'. (D) es 'Main Thread'.",
        unidad: 2, orden: 33, subtema: "2.2 Envío y recuperación de datos", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "En iOS (Storyboard), ¿en qué 'método' se 'preparan' (envían) los 'datos' *antes* de una 'transición' (Segue)?",
        opciones: { A: "En `viewDidLoad()`.", B: "En `prepare(for segue: UIStoryboardSegue, sender: Any?)`.", C: "En `Intent.putExtra()`.", D: "En `getExtras()`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'al cargar'. (C) y (D) son 'Android'.",
        unidad: 2, orden: 34, subtema: "2.2 Envío y recuperación de datos", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "En Android, si la 'Activity A' necesita 'recuperar un resultado' de la 'Activity B' (ej. 'elegir una foto'), ¿qué debe usar A?",
        opciones: { A: "Debe usar `startActivity(intent)`.", B: "Debe usar `startActivityForResult(intent, ...)` (y el callback `onActivityResult`).", C: "Debe usar un 'Intent Implícito'.", D: "Debe usar 'SharedPreferences'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) 'lanza y olvida'. (C) es para 'externos'. (D) es 'persistencia'.",
        unidad: 2, orden: 35, subtema: "2.2 Envío y recuperación de datos", tituloUnidad: "Aplicaciones con múltiples tareas"
    },

    // 2.3 Ejecución de tareas externas a una aplicación.
    {
        pregunta: "¿Qué es una 'Tarea Externa' (External Task)?",
        opciones: { A: "Es 'iniciar' *otra* 'Activity' (pantalla) 'dentro' de 'mi' aplicación.", B: "Es 'iniciar' (ejecutar) *otra* 'aplicación' (ej. 'Cámara', 'Navegador', 'Mapas') para 'realizar' una 'acción'.", C: "Es 'ejecutar' un 'hilo' (thread) en 'fondo'.", D: "Es 'guardar' en 'SharedPreferences'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tarea Interna'. (C) es 'Concurrencia'. (D) es 'Persistencia'.",
        unidad: 2, orden: 36, subtema: "2.3 Ejecución de tareas externas", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "En Android, ¿qué 'tipo' de 'Intent' se usa para 'ejecutar tareas externas' (ej. 'abrir el Navegador')?",
        opciones: { A: "Un 'Intent Explícito' (Especifica la clase).", B: "Un 'Intent Implícito' (Especifica la 'Acción').", C: "Un 'Bundle'.", D: "Un 'Service'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'Implícito' (ej. `ACTION_VIEW`, `ACTION_DIAL`) le 'pide' al 'SO' que 'encuentre' una app que 'sepa hacer' esa acción. (A) es para 'tareas internas'.",
        unidad: 2, orden: 37, subtema: "2.3 Ejecución de tareas externas", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "(Ejemplo Android) ¿Qué 'Acción' (Action) de Intent se usa para 'abrir' una 'página web' (URL) en el 'navegador'?",
        opciones: { A: "Intent.ACTION_CALL", B: "Intent.ACTION_IMAGE_CAPTURE", C: "Intent.ACTION_VIEW", D: "Intent.ACTION_SEND" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Llamar'. (B) es 'Tomar Foto'. (D) es 'Compartir'.",
        unidad: 2, orden: 38, subtema: "2.3 Ejecución de tareas externas", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "(Ejemplo Android) ¿Qué 'Acción' (Action) de Intent se usa para 'compartir' (ej. 'texto') con 'otras apps' (WhatsApp, Twitter)?",
        opciones: { A: "Intent.ACTION_CALL", B: "Intent.ACTION_VIEW", C: "Intent.ACTION_SEND", D: "Intent.ACTION_PICK" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Llamar'. (B) es 'Ver'. (D) es 'Elegir' (ej. Contacto).",
        unidad: 2, orden: 39, subtema: "2.3 Ejecución de tareas externas", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "En iOS, ¿qué 'mecanismo' se usa para 'ejecutar tareas externas' (ej. 'abrir una URL' o 'llamar')?",
        opciones: { A: "'URL Schemes' (Esquemas de URL) (ej. `tel://`, `http://`).", B: "'Intents' (Intenciones).", C: "'Segues' (Transiciones).", D: "'Bundles' (Paquetes)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Se usa `UIApplication.shared.open(URL(string: ...))`). (B) y (D) son 'Android'. (C) es para 'tareas internas' (Storyboard).",
        unidad: 2, orden: 40, subtema: "2.3 Ejecución de tareas externas", tituloUnidad: "Aplicaciones con múltiples tareas"
    },

    // 2.4 Ejemplo de aplicación que ejecute múltiples tareas.
    {
        pregunta: "(Ejemplo) Una app de 'Contactos'. La 'Lista de Contactos' es la 'Tarea A'. El 'Detalle del Contacto' es la 'Tarea B'. ¿Qué tipo de ejecución es esta?",
        opciones: { A: "Ejecución de 'Tarea Externa' (abrir otra app).", B: "Ejecución de 'Tarea Interna' (con 'Intent Explícito' o 'Segue').", C: "Ejecución 'Asincrónica' (hilo).", D: "Ejecución 'Persistente' (BBDD)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'externa'. (C) es 'concurrencia'. (D) es 'persistencia'.",
        unidad: 2, orden: 41, subtema: "2.4 Ejemplo (múltiples tareas)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "(Ejemplo) En la app de 'Contactos' (A -> B), ¿cómo 'pasa' la 'Tarea A' (Lista) el 'ID' del contacto a la 'Tarea B' (Detalle)?",
        opciones: { A: "Usando `intent.putExtra(\"ID\", contacto_id)`.", B: "Usando `startActivityForResult()`.", C: "Usando `Intent.ACTION_VIEW`.", D: "Usando `SharedPreferences`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es para 'retornar' datos. (C) es 'externo'. (D) es 'persistencia' (mala práctica para esto).",
        unidad: 2, orden: 42, subtema: "2.4 Ejemplo (múltiples tareas)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "(Ejemplo) En la 'Tarea B' (Detalle), el usuario 'pulsa' el 'número de teléfono'. La app 'abre' la 'app de Teléfono' (Dialer). ¿Qué tipo de ejecución es esta?",
        opciones: { A: "Ejecución de 'Tarea Externa' (con 'Intent Implícito' `ACTION_DIAL` o `tel://`).", B: "Ejecución de 'Tarea Interna' (con 'Intent Explícito').", C: "Ejecución 'Persistente' (SQLite).", D: "Ejecución 'Recursiva'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'interna'. (C) es 'persistencia'. (D) es 'recursión'.",
        unidad: 2, orden: 43, subtema: "2.4 Ejemplo (múltiples tareas)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "(Ejemplo) En la 'Tarea B' (Detalle), el usuario 'pulsa' 'Editar Foto'. La app 'abre' la 'Galería' (Tarea Externa C) para 'elegir' una foto.",
        opciones: { A: "La Tarea B usa `startActivity(intent)` para 'lanzar' C.", B: "La Tarea B usa `startActivityForResult(intent)` para 'esperar' la 'foto' de C.", C: "La Tarea B usa un 'Intent Explícito' para 'lanzar' C.", D: "La Tarea B usa `SharedPreferences` para 'recibir' la foto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) 'lanza y olvida' (no recibe la foto). (C) es 'Implícito' (externo). (D) es 'persistencia'.",
        unidad: 2, orden: 44, subtema: "2.4 Ejemplo (múltiples tareas)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    {
        pregunta: "(Ejemplo) Si el usuario está en 'Tarea B' (Detalle) y 'pulsa' el 'botón de retroceso' (Back), ¿qué pasa (según el Back Stack)?",
        opciones: { A: "La 'Tarea B' se 'destruye' (pop); la 'Tarea A' (Lista) se 'reanuda' (resume).", B: "La 'Tarea A' se 'destruye'; la 'Tarea B' se 'reanuda'.", C: "La 'App' se 'cierra'.", D: "Se 'abre' la 'Tarea C' (Teléfono)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es incorrecto. (C) solo pasa si 'A' es la 'única' tarea. (D) es incorrecto.",
        unidad: 2, orden: 45, subtema: "2.4 Ejemplo (múltiples tareas)", tituloUnidad: "Aplicaciones con múltiples tareas"
    },
    // --- UNIDAD 3: La interfaz de usuario ---

    // 3.1 Tipos de diseños.
    {
        pregunta: "¿Qué es un 'Diseño de UI' (UI Layout)?",
        opciones: { A: "Es la 'lógica' (código) de la app.", B: "Es la 'base de datos' (persistencia).", C: "Es la 'estructura visual' (organización y posicionamiento) de los 'elementos' (botones, texto) en la pantalla.", D: "Es el 'ciclo de vida' (lifecycle)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es la 'lógica de negocio'. (B) es 'persistencia'. (D) es el 'ciclo de vida'.",
        unidad: 3, orden: 46, subtema: "3.1 Tipos de diseños", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "En Android, ¿qué 'Diseño' (Layout) apila los elementos 'uno tras otro' (vertical u horizontalmente)?",
        opciones: { A: "LinearLayout (Diseño Lineal).", B: "RelativeLayout (Diseño Relativo).", C: "ConstraintLayout (Diseño de Restricciones).", D: "FrameLayout (Diseño de Marcos)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) posiciona elementos 'relativo' a otros. (C) usa 'restricciones' (flechas). (D) apila elementos 'encima' (como capas).",
        unidad: 3, orden: 47, subtema: "3.1 Tipos de diseños", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "En Android, ¿qué 'Diseño' (Layout) (moderno y preferido) permite 'posicionar' elementos 'relativo' a 'otros elementos' o al 'padre' usando 'restricciones' (flechas)?",
        opciones: { A: "LinearLayout (Diseño Lineal).", B: "RelativeLayout (Diseño Relativo).", C: "ConstraintLayout (Diseño de Restricciones).", D: "FrameLayout (Diseño de Marcos)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es el más 'flexible' y 'eficiente'. (A) es 'lineal'. (B) es el 'antecesor' (antiguo) de (C). (D) es para 'superponer' (stack).",
        unidad: 3, orden: 48, subtema: "3.1 Tipos de diseños", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "En iOS (SwiftUI), ¿qué 'Diseño' (Layout) se usa para 'apilar' elementos 'verticalmente'?",
        opciones: { A: "HStack (Stack Horizontal).", B: "VStack (Stack Vertical).", C: "ZStack (Stack de Profundidad).", D: "LinearLayout." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'horizontal'. (C) es 'superponer' (como FrameLayout). (D) es 'Android'.",
        unidad: 3, orden: 49, subtema: "3.1 Tipos de diseños", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "Un 'Diseño Adaptativo' (Adaptive Layout) es aquel que...",
        opciones: { A: "Se 'ajusta' (adapta) a 'diferentes tamaños de pantalla' (ej. teléfono vs. tablet).", B: "Es 'estático' (fijo) y 'no cambia'.", C: "Solo funciona en 'Android'.", D: "Solo funciona en 'iOS'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'estático'. (C) y (D) son falsos (ambos lo soportan).",
        unidad: 3, orden: 50, subtema: "3.1 Tipos de diseños", tituloUnidad: "La interfaz de usuario"
    },

    // 3.2 Tipos de elementos de interfaz de usuario.
    {
        pregunta: "¿Qué es un 'Elemento de Interfaz de Usuario' (UI Component / Widget)?",
        opciones: { A: "Es un 'bloque de construcción' (ej. `Button`, `TextView`) que el 'usuario' 've' o con el que 'interactúa'.", B: "Es la 'lógica' (código) de la app.", C: "Es la 'base de datos' (persistencia).", D: "Es el 'ciclo de vida'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'lógica'. (C) es 'persistencia'. (D) es 'lifecycle'.",
        unidad: 3, orden: 51, subtema: "3.2 Tipos de elementos de interfaz", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "En Android, ¿qué 'elemento' se usa para 'mostrar texto' (no editable) al usuario?",
        opciones: { A: "EditText (Campo de Edición).", B: "TextView (Vista de Texto).", C: "Button (Botón).", D: "ImageView (Vista de Imagen)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'editable'. (C) es 'clicable'. (D) es para 'imágenes'.",
        unidad: 3, orden: 52, subtema: "3.2 Tipos de elementos de interfaz", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "En Android, ¿qué 'elemento' se usa para 'recibir texto' (editable) del usuario?",
        opciones: { A: "EditText (Campo de Edición).", B: "TextView (Vista de Texto).", C: "Button (Botón).", D: "ImageView (Vista de Imagen)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'no editable'. (C) es 'clicable'. (D) es para 'imágenes'.",
        unidad: 3, orden: 53, subtema: "3.2 Tipos de elementos de interfaz", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "En Android/iOS, ¿qué 'elemento' se usa para 'mostrar' una 'lista larga' (scrollable) de 'datos' (ej. contactos, emails)?",
        opciones: { A: "`RecyclerView` (Android) o `List` (SwiftUI).", B: "`TextView` / `UILabel`.", C: "`Button` / `UIButton`.", D: "`LinearLayout` / `VStack`." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'texto'. (C) es 'botón'. (D) es 'diseño' (pero no 'virtualizado'/'eficiente' como (A)).",
        unidad: 3, orden: 54, subtema: "3.2 Tipos de elementos de interfaz", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "¿Qué es un 'Listener' (Oyente) o 'Event Handler' (Manejador de Eventos)?",
        opciones: { A: "Es el 'elemento' (ej. 'Button').", B: "Es el 'bloque de código' (callback) que se 'ejecuta' *cuando* ocurre un 'evento' (ej. un 'clic').", C: "Es el 'diseño' (Layout).", D: "Es el 'texto' (TextView)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. `miBoton.setOnClickListener { ... }`). (A) es el 'emisor'. (C) es 'diseño'. (D) es 'texto'.",
        unidad: 3, orden: 55, subtema: "3.2 Tipos de elementos de interfaz", tituloUnidad: "La interfaz de usuario"
    },

    // 3.3 Ejemplos de aplicaciones con diferentes diseños y componentes.
    {
        pregunta: "(Ejemplo) Una app de 'Calculadora'. ¿Qué 'Diseño' (Layout) es más 'apropiado' para la 'cuadrícula' (grid) de botones?",
        opciones: { A: "`GridLayout` (Android) o `LazyVGrid` (iOS).", B: "`LinearLayout` (Vertical).", C: "`FrameLayout` (Superpuesto).", D: "`ScrollView` (Deslizante)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) solo apila vertical. (C) apila encima. (D) es para 'scroll'.",
        unidad: 3, orden: 56, subtema: "3.3 Ejemplos de aplicaciones", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "(Ejemplo) Una app de 'Instagram' (Feed). ¿Qué 'Componente' (Widget) es el 'principal' para mostrar el 'feed' (la lista de fotos)?",
        opciones: { A: "`RecyclerView` (Android) o `List` (iOS).", B: "`TextView` (Android) o `Text` (iOS).", C: "`Button` (Android) o `Button` (iOS).", D: "`EditText` (Android) o `TextField` (iOS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'texto'. (C) es 'botón'. (D) es 'entrada de texto'.",
        unidad: 3, orden: 57, subtema: "3.3 Ejemplos de aplicaciones", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "(Ejemplo) Una app de 'Spotify' (Reproductor). El 'Slider' (barra deslizante) para 'controlar' el 'progreso' de la canción es un...",
        opciones: { A: "`SeekBar` (Android) o `Slider` (iOS).", B: "`ProgressBar` (Barra de Progreso) (solo 'ver').", C: "`Switch` (Interruptor) (On/Off).", D: "`TextView` (Texto)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'no interactivo'. (C) es 'booleano'. (D) es 'texto'.",
        unidad: 3, orden: 58, subtema: "3.3 Ejemplos de aplicaciones", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "(Ejemplo) Una app de 'Configuración' (Settings). ¿Qué 'Componente' (Widget) se usa para 'activar/desactivar' el 'WiFi'?",
        opciones: { A: "`Button` (Botón).", B: "`Switch` (Interruptor) o `ToggleButton`.", C: "`SeekBar` (Slider).", D: "`EditText` (Campo de Texto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'acción'. (C) es 'rango'. (D) es 'texto'.",
        unidad: 3, orden: 59, subtema: "3.3 Ejemplos de aplicaciones", tituloUnidad: "La interfaz de usuario"
    },
    {
        pregunta: "(Ejemplo) Una app de 'Formulario de Registro'. El 'Diseño' (Layout) principal suele ser:",
        opciones: { A: "Un `LinearLayout` (Vertical) 'dentro' de un `ScrollView`.", B: "Un `FrameLayout` (Superpuesto).", C: "Un `GridLayout` (Cuadrícula).", D: "Un `RelativeLayout` (sin scroll)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'superpuesto'. (C) es 'cuadrícula'. (D) es 'relativo' (y fallaría si el formulario es 'largo').",
        unidad: 3, orden: 60, subtema: "3.3 Ejemplos de aplicaciones", tituloUnidad: "La interfaz de usuario"
    },
    // --- UNIDAD 4: Aplicaciones basadas en listas y bases de datos ---

    // 4.1. Creación de listas y su manipulación
    {
        pregunta: "En Android, ¿qué 'componente' (Widget) es el estándar moderno para 'mostrar listas' (listas largas y eficientes)?",
        opciones: { A: "ListView (Vista de Lista) (Obsoleto).", B: "RecyclerView (Vista Recicladora).", C: "TextView (Vista de Texto).", D: "ScrollView (Vista Deslizante)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'RecyclerView' (A) 'ListView' es el obsoleto. (C) es para texto. (D) no es 'eficiente' (no recicla vistas).",
        unidad: 4, orden: 61, subtema: "4.1 Creación de listas y manipulación", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "¿Qué 'patrón de diseño' (componente) actúa como 'puente' (bridge) entre los 'Datos' (Data source) y el 'RecyclerView' (UI)?",
        opciones: { A: "El 'Adapter' (Adaptador).", B: "El 'ViewHolder' (Contenedor de Vista).", C: "El 'LayoutManager' (Gestor de Diseño).", D: "El 'Activity'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) 'ViewHolder' *sostiene* la vista (la fila). (C) 'LayoutManager' *posiciona* las vistas (lineal, grid). (D) es la 'pantalla'.",
        unidad: 4, orden: 62, subtema: "4.1 Creación de listas y manipulación", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En un 'RecyclerView', ¿cuál es la 'función' del 'ViewHolder' (Contenedor de Vista)?",
        opciones: { A: "Es 'decidir' *cómo* se 'posicionan' los items (LayoutManager).", B: "Es 'gestionar' los 'datos' (Adapter).", C: "Es 'almacenar' (cachear) las 'referencias' (ej. TextViews) de *una sola fila* (item view) para 'evitar' `findViewById`.", D: "Es 'manejar' el 'clic' (Listener)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es la 'optimización' clave. (A) es 'LayoutManager'. (B) es 'Adapter'. (D) es 'OnClickListener'.",
        unidad: 4, orden: 63, subtema: "4.1 Creación de listas y manipulación", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "(Manipulación) Si 'añades' un 'nuevo' item a tu 'fuente de datos' (la lista de datos), ¿qué 'método' del 'Adapter' debes llamar?",
        opciones: { A: "adapter.notifyDataSetChanged() (Notificar que *todo* cambió).", B: "adapter.notifyItemInserted(position) (Notificar *solo* la inserción).", C: "A o B (pero B es más eficiente).", D: "No se llama a nada (es automático)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) funciona, pero es 'ineficiente' (redibuja todo). (B) es la 'forma correcta' y 'eficiente' (con animación). (D) es falso.",
        unidad: 4, orden: 64, subtema: "4.1 Creación de listas y manipulación", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "(Manipulación) ¿Dónde se debe 'implementar' el 'manejador de clics' (click listener) para *un item* de la lista?",
        opciones: { A: "En el 'Activity' (Actividad).", B: "En el 'Adapter' (Adaptador), usualmente 'dentro' del 'ViewHolder'.", C: "En el 'LayoutManager' (Gestor de Diseño).", D: "En el 'XML' del Layout." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (no sabe de los items). (C) es 'posicionamiento'. (D) es 'estático'.",
        unidad: 4, orden: 65, subtema: "4.1 Creación de listas y manipulación", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },

    // 4.2. Creación de bases de datos SQLite
    {
        pregunta: "¿Qué es 'SQLite'?",
        opciones: { A: "Es una 'base de datos' (SQL) 'ligera', 'sin servidor' (serverless) y 'basada en archivos', 'integrada' en Android e iOS.", B: "Es una 'base de datos' (SQL) 'pesada' (Cliente-Servidor) (ej. MySQL, PostgreSQL).", C: "Es una 'base de datos NoSQL' (ej. MongoDB, Firebase).", D: "Es un 'ORM' (Room)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Cliente-Servidor'. (C) es 'NoSQL'. (D) es un 'ORM' (que *usa* SQLite).",
        unidad: 4, orden: 66, subtema: "4.2 Creación de bases de datos SQLite", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En Android (nativo), ¿qué 'clase ayudante' (helper class) se usa para 'gestionar' la 'creación' y 'versión' de la BD SQLite?",
        opciones: { A: "SQLiteDatabase (la BD).", B: "SQLiteOpenHelper (El Ayudante).", C: "Cursor (El Puntero).", D: "RoomDatabase (El ORM)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es la 'BD' (se obtiene de (B)). (C) es el 'resultado' (select). (D) es 'Room' (abstracción).",
        unidad: 4, orden: 67, subtema: "4.2 Creación de bases de datos SQLite", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En `SQLiteOpenHelper`, ¿qué 'método' se llama *automáticamente* (una sola vez) cuando la 'base de datos' *no existe*?",
        opciones: { A: "El 'Constructor'.", B: "onCreate(db)", C: "onUpgrade(db, oldV, newV)", D: "onOpen(db)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Aquí es donde se ejecuta el `CREATE TABLE ...`). (A) es 'instanciación'. (C) es 'actualización'. (D) es 'apertura'.",
        unidad: 4, orden: 68, subtema: "4.2 Creación de bases de datos SQLite", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En `SQLiteOpenHelper`, ¿qué 'método' se llama *automáticamente* cuando 'incrementas' el 'número de versión'?",
        opciones: { A: "El 'Constructor'.", B: "onCreate(db)", C: "onUpgrade(db, oldV, newV)", D: "onOpen(db)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Aquí es donde se ejecuta el `ALTER TABLE ...` o `DROP TABLE ...`). (A) es 'instanciación'. (B) es 'creación'. (D) es 'apertura'.",
        unidad: 4, orden: 69, subtema: "4.2 Creación de bases de datos SQLite", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "Para 'crear' una 'tabla' (table) en SQLite, ¿qué 'lenguaje' (comando) se usa?",
        opciones: { A: "Java / Kotlin.", B: "Swift.", C: "SQL (ej. `CREATE TABLE MiTabla (...)`).", D: "XML." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son 'lenguajes' (que *ejecutan* (C)). (D) es 'layout'.",
        unidad: 4, orden: 70, subtema: "4.2 Creación de bases de datos SQLite", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },

    // 4.3. Manejo de objetos para acceso a los datos
    {
        pregunta: "¿Qué es un 'ORM' (Object-Relational Mapper)?",
        opciones: { A: "Es la 'Base de Datos' (SQLite).", B: "Es una 'capa de abstracción' (herramienta) que 'traduce' (mapea) 'Tablas' (SQL) a 'Objetos' (Clases) y viceversa.", C: "Es el 'Controlador' (Controller) de la UI.", D: "Es el 'Layout' (XML)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es la 'BD'. (C) es 'UI'. (D) es 'UI'.",
        unidad: 4, orden: 71, subtema: "4.3 Manejo de objetos (acceso datos)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "¿Qué 'problema' (mismatch) resuelve un 'ORM'?",
        opciones: { A: "El 'Desajuste de Impedancia Objeto-Relacional' (Object-Relational Impedance Mismatch).", B: "El 'Problema del Nodo Oculto' (WiFi).", C: "El 'Problema del Diamante' (Herencia).", D: "El 'Stack Overflow' (Recursión)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Redes'. (C) es 'OOP'. (D) es 'Programación'.",
        unidad: 4, orden: 72, subtema: "4.3 Manejo de objetos (acceso datos)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "¿Cuál es la 'librería' (ORM) 'recomendada' por Google para la 'persistencia' de 'objetos' en 'Android'?",
        opciones: { A: "SQLiteOpenHelper (nativo, sin ORM).", B: "Room (Persistencia de Objetos).", C: "Firebase Realtime Database (NoSQL, en la nube).", D: "SharedPreferences (clave-valor simple)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). 'Room' es el 'ORM' (que *usa* (A) por debajo). (C) es 'nube'. (D) es 'simple'.",
        unidad: 4, orden: 73, subtema: "4.3 Manejo de objetos (acceso datos)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En 'Room' (Android), ¿qué 'anotación' (@) se usa para 'definir' un 'objeto' (clase) como una 'tabla' (table)?",
        opciones: { A: "@Dao (Data Access Object).", B: "@Database (Base de Datos).", C: "@Entity (Entidad).", D: "@Query (Consulta)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es la 'interfaz' (CRUD). (B) es la 'BD'. (D) es la 'sentencia SQL'.",
        unidad: 4, orden: 74, subtema: "4.3 Manejo de objetos (acceso datos)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En 'Room' (Android), ¿qué 'anotación' (@) se usa para 'definir' la 'interfaz' que 'contiene' los 'métodos de acceso' (ej. `insert`, `select`)?",
        opciones: { A: "@Dao (Data Access Object).", B: "@Database (Base de Datos).", C: "@Entity (Entidad).", D: "@Insert (Insertar)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es la 'BD'. (C) es la 'tabla'. (D) es un *método* 'dentro' de (A).",
        unidad: 4, orden: 75, subtema: "4.3 Manejo de objetos (acceso datos)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },

    // 4.4. Ejecución de tareas asíncronas
    {
        pregunta: "¿Qué es una 'Tarea Asíncrona' (Asynchronous Task)?",
        opciones: { A: "Una 'tarea' (ej. 'descargar' o 'BBDD') que se 'ejecuta' en el 'Hilo Principal' (UI Thread) 'bloqueando' la UI.", B: "Una 'tarea' (ej. 'descargar' o 'BBDD') que se 'ejecuta' en un 'Hilo de Fondo' (Background Thread) *sin* 'bloquear' la UI.", C: "Una 'tarea' (ej. 'clic') que 'ejecuta' la UI.", D: "Una 'tarea' que 'ya terminó'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Sincrónico' (y causa 'ANR'). (C) es 'UI'. (D) es 'terminada'.",
        unidad: 4, orden: 76, subtema: "4.4 Ejecución de tareas asíncronas", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "¿Por qué *no* se deben 'ejecutar' 'operaciones de Red' (Network) o 'Base de Datos' (DB) en el 'Hilo Principal' (UI Thread)?",
        opciones: { A: "Porque 'sí' se deben ejecutar ahí.", B: "Porque 'congelan' (freeze) la 'interfaz de usuario' (UI) y causan un error 'ANR' (Application Not Responding).", C: "Porque 'fallan' (dan error) si se ejecutan ahí.", D: "Porque 'gastan' 'batería'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (Android *sí* lo 'fuerza' (NetworkOnMainThreadException), pero (B) es la 'razón'). (D) es 'parcialmente' cierto, pero (B) es la 'razón'.",
        unidad: 4, orden: 77, subtema: "4.4 Ejecución de tareas asíncronas", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En Android (Kotlin), ¿cuál es la 'herramienta' *moderna* (preferida) para 'manejar' 'tareas asíncronas'?",
        opciones: { A: "AsyncTask (obsoleto).", B: "Coroutines (Corrutinas).", C: "Handlers (Manejadores).", D: "Loaders (Cargadores)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'obsoleto'. (C) es 'bajo nivel'. (D) es 'obsoleto'.",
        unidad: 4, orden: 78, subtema: "4.4 Ejecución de tareas asíncronas", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "En iOS (Swift), ¿cuál es la 'herramienta' *moderna* (preferida) para 'manejar' 'tareas asíncronas'?",
        opciones: { A: "AsyncTask.", B: "Coroutines.", C: "async/await (Concurrencia Estructurada).", D: "Callbacks (delegates)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) y (B) son 'Kotlin/Android'. (D) es la 'forma antigua' (antes de Swift 5.5).",
        unidad: 4, orden: 79, subtema: "4.4 Ejecución de tareas asíncronas", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "¿Qué es un 'Callback' (Llamada de retorno) en tareas asíncronas?",
        opciones: { A: "Es la 'función' que 'inicia' la tarea (ej. `descargar()`).", B: "Es la 'función' (ej. `onSuccess(datos)`) que la 'tarea de fondo' 'llama' *cuando termina*.", C: "Es la 'función' que 'bloquea' el 'hilo UI'.", D: "Es un 'error'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es la 'invocación'. (C) es lo opuesto. (D) es falso.",
        unidad: 4, orden: 80, subtema: "4.4 Ejecución de tareas asíncronas", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },

    // 4.5. Creación de una aplicación con base de datos
    {
        pregunta: "(Ejemplo) Para 'crear' un *nuevo* usuario (Create) en la BD, ¿qué 'método' (CRUD) de 'Room' se usa?",
        opciones: { A: "@Query(\"SELECT * FROM Users\")", B: "@Insert", C: "@Update", D: "@Delete" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Leer'. (C) es 'Actualizar'. (D) es 'Borrar'.",
        unidad: 4, orden: 81, subtema: "4.5 Ejemplo (App con BD)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "(Ejemplo) Para 'leer' *todos* los usuarios (Read) de la BD, ¿qué 'método' (CRUD) de 'Room' se usa?",
        opciones: { A: "@Query(\"SELECT * FROM Users\")", B: "@Insert", C: "@Update", D: "@Delete" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Crear'. (C) es 'Actualizar'. (D) es 'Borrar'.",
        unidad: 4, orden: 82, subtema: "4.5 Ejemplo (App con BD)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "(Ejemplo) Para 'actualizar' un usuario (Update) en la BD, ¿qué 'método' (CRUD) de 'Room' se usa?",
        opciones: { A: "@Query(\"SELECT * FROM Users\")", B: "@Insert", C: "@Update", D: "@Delete" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Leer'. (B) es 'Crear'. (D) es 'Borrar'.",
        unidad: 4, orden: 83, subtema: "4.5 Ejemplo (App con BD)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "(Ejemplo) Para 'borrar' un usuario (Delete) de la BD, ¿qué 'método' (CRUD) de 'Room' se usa?",
        opciones: { A: "@Query(\"SELECT * FROM Users\")", B: "@Insert", C: "@Update", D: "@Delete" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es 'Leer'. (B) es 'Crear'. (C) es 'Actualizar'.",
        unidad: 4, orden: 84, subtema: "4.5 Ejemplo (App con BD)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    {
        pregunta: "(Ejemplo) La 'Activity' (UI) *no debe* llamar al 'DAO' (Room) *directamente* (Baja Cohesión). ¿Qué 'capa' (Arquitectura) debe ir en medio?",
        opciones: { A: "Un 'Repositorio' (Repository) y/o 'ViewModel' (MVVM).", B: "Un 'Intent'.", C: "Un 'Bundle'.", D: "Un 'Adapter'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (UI -> ViewModel -> Repository -> DAO). (B) y (C) son para 'navegación'. (D) es para 'RecyclerView'.",
        unidad: 4, orden: 85, subtema: "4.5 Ejemplo (App con BD)", tituloUnidad: "Aplicaciones basadas en listas y BD"
    },
    // --- UNIDAD 5: Funciones del dispositivo ---

    // 5.1. Cámara.
    {
        pregunta: "¿Qué es lo *primero* que debe hacer una app (en Android/iOS) *antes* de intentar usar la 'Cámara'?",
        opciones: { A: "'Pedir permiso' (Request Permission) al usuario en tiempo de ejecución (runtime).", B: "Abrir la base de datos (SQLite).", C: "Llamar al GPS.", D: "Iniciar un 'Service' (Servicio)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es un requisito de 'privacidad'. (B) es persistencia. (C) es otro sensor. (D) es un servicio de fondo.",
        unidad: 5, orden: 86, subtema: "5.1 Cámara", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En Android, ¿qué 'Intent Implícito' (Implicit Intent) se usa para 'pedir' a la 'app de cámara' (externa) que 'tome una foto'?",
        opciones: { A: "MediaStore.ACTION_IMAGE_CAPTURE", B: "Intent.ACTION_VIEW", C: "Intent.ACTION_SEND", D: "Intent.ACTION_CAMERA_START" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Ver' (ej. URL). (C) es 'Compartir'. (D) no existe.",
        unidad: 5, orden: 87, subtema: "5.1 Cámara", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En iOS, ¿qué 'controlador' (controller) se usa para 'abrir' la 'cámara' (o galería) de forma nativa?",
        opciones: { A: "UIImagePickerController", B: "UIViewController", C: "UITableViewController", D: "CameraIntent" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el controlador estándar de Apple para esta tarea. (B) es la clase base de una pantalla. (C) es para 'listas'. (D) es un concepto de 'Android'.",
        unidad: 5, orden: 88, subtema: "5.1 Cámara", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En Android, ¿en qué 'archivo' (manifesto) se debe 'declarar' (declarar el 'uso') del permiso `android.permission.CAMERA`?",
        opciones: { A: "En `build.gradle` (script de build).", B: "En `AndroidManifest.xml` (manifiesto de la app).", C: "En `strings.xml` (recursos de texto).", D: "En `layout.xml` (diseño de UI)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El manifiesto declara *qué* necesita la app. (A) es 'dependencias'. (C) es 'texto'. (D) es 'UI'.",
        unidad: 5, orden: 89, subtema: "5.1 Cámara", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En Android, la API 'Camera2' (moderna) vs. la API 'Camera' (obsoleta)...",
        opciones: { A: "'Camera2' es 'más simple' (más fácil) que la 'Camera' (obsoleta).", B: "'Camera2' es 'más compleja' pero ofrece 'control granular' (manual) sobre el hardware.", C: "'Camera2' es para 'iOS'.", D: "'Camera2' es para 'tomar fotos' (Camera1 es para video)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (es mucho *más* compleja). (C) es 'iOS'. (D) es falso (ambas hacen todo).",
        unidad: 5, orden: 90, subtema: "5.1 Cámara", tituloUnidad: "Funciones del dispositivo"
    },

    // 5.2. GPS.
    {
        pregunta: "¿Qué 'función del dispositivo' (hardware) permite a una app 'determinar' la 'ubicación geográfica' (latitud, longitud)?",
        opciones: { A: "El 'Acelerómetro'.", B: "El 'Giroscopio'.", C: "El 'GPS' (Global Positioning System).", D: "La 'Cámara'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son 'movimiento'. (D) es 'imagen'.",
        unidad: 5, orden: 91, subtema: "5.2 GPS", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En Android, ¿qué 'permiso' (permission) se necesita para 'acceder' a la 'ubicación precisa'?",
        opciones: { A: "ACCESS_FINE_LOCATION (Precisa/GPS).", B: "ACCESS_COARSE_LOCATION (Aproximada/Red).", C: "ACCESS_CAMERA (Cámara).", D: "INTERNET (Internet)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es para ubicación 'aproximada' (ahorra batería). (C) y (D) son otros permisos.",
        unidad: 5, orden: 92, subtema: "5.2 GPS", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En iOS, ¿en qué 'archivo' (manifesto) se debe 'declarar' la 'razón' (Usage Description) por la que se usará la 'ubicación'?",
        opciones: { A: "Info.plist (ej. `NSLocationWhenInUseUsageDescription`).", B: "Main.storyboard (UI).", C: "AppDelegate.swift (código).", D: "build.gradle (Android)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'UI'. (C) es 'código'. (D) es 'Android'.",
        unidad: 5, orden: 93, subtema: "5.2 GPS", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "¿Qué es el 'Geofencing' (Geovallado)?",
        opciones: { A: "Es 'mostrar' un 'mapa' (Google Maps).", B: "Es 'crear' una 'valla virtual' (perímetro) y 'recibir' una 'notificación' (evento) cuando el 'usuario' 'entra' o 'sale' de esa área.", C: "Es 'medir' la 'velocidad' (Acelerómetro).", D: "Es 'medir' la 'orientación' (Giroscopio)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Mapas'. (C) y (D) son 'movimiento'.",
        unidad: 5, orden: 94, subtema: "5.2 GPS", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En Android, ¿por qué se prefiere usar el 'Fused Location Provider' (Proveedor de Ubicación Combinada)?",
        opciones: { A: "Porque 'ahorra batería' al 'combinar' 'GPS', 'WiFi' y 'Red Móvil' (Network).", B: "Porque es 'solo GPS' (más preciso pero gasta más batería).", C: "Porque es 'solo WiFi' (menos preciso).", D: "Porque es 'obsoleto'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) y (C) son falsos (es 'combinado'). (D) es falso (es el 'recomendado').",
        unidad: 5, orden: 95, subtema: "5.2 GPS", tituloUnidad: "Funciones del dispositivo"
    },

    // 5.3. Acelerómetro y giroscopio.
    {
        pregunta: "¿Qué 'mide' el 'Acelerómetro' (Accelerometer)?",
        opciones: { A: "Mide la 'orientación' (rotación) (Giroscopio).", B: "Mide la 'ubicación' (latitud/longitud) (GPS).", C: "Mide la 'aceleración lineal' (movimiento) y la 'gravedad'.", D: "Mide el 'norte magnético' (Magnetómetro)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Giroscopio'. (B) es 'GPS'. (D) es 'Magnetómetro/Brújula'.",
        unidad: 5, orden: 96, subtema: "5.3 Acelerómetro y giroscopio", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "¿Qué 'mide' el 'Giroscopio' (Gyroscope)?",
        opciones: { A: "Mide la 'velocidad angular' (rotación u orientación).", B: "Mide la 'ubicación' (latitud/longitud) (GPS).", C: "Mide la 'aceleración lineal' (movimiento) (Acelerómetro).", D: "Mide la 'luz' (Sensor de Luz)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'GPS'. (C) es 'Acelerómetro'. (D) es 'Sensor de Luz'.",
        unidad: 5, orden: 97, subtema: "5.3 Acelerómetro y giroscopio", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "¿Para qué 'característica' (feature) se usa *principalmente* el 'Acelerómetro'?",
        opciones: { A: "Para 'detectar' la 'orientación' (vertical/horizontal) de la 'pantalla'.", B: "Para 'detectar' el 'norte' (Brújula).", C: "Para 'detectar' el 'sonido' (Micrófono).", D: "Para 'detectar' la 'ubicación' (GPS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Magnetómetro'. (C) es 'Micrófono'. (D) es 'GPS'.",
        unidad: 5, orden: 98, subtema: "5.3 Acelerómetro y giroscopio", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "¿Para qué 'característica' (feature) se usa *principalmente* el 'Giroscopio' (junto al Acelerómetro)?",
        opciones: { A: "Para 'contar pasos' (Podómetro).", B: "Para 'juegos de Realidad Virtual (VR)' o 'Realidad Aumentada (AR)' (movimiento 3D).", C: "Para 'medir' la 'temperatura'.", D: "Para 'medir' la 'presión' (Barómetro)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) usa 'Acelerómetro'. (C) es 'Termómetro'. (D) es 'Barómetro'.",
        unidad: 5, orden: 99, subtema: "5.3 Acelerómetro y giroscopio", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "¿Qué es la 'Fusión de Sensores' (Sensor Fusion) (ej. Acelerómetro + Giroscopio + Magnetómetro)?",
        opciones: { A: "Es 'usar' *solo un* sensor (ej. solo Acelerómetro).", B: "Es 'combinar' los 'datos' de *múltiples* sensores para 'obtener' una 'lectura más precisa' y 'estable'.", C: "Es 'apagar' los sensores.", D: "Es 'vender' los sensores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) y (D) son falsos.",
        unidad: 5, orden: 100, subtema: "5.3 Acelerómetro y giroscopio", tituloUnidad: "Funciones del dispositivo"
    },

    // 5.4. Mapas.
    {
        pregunta: "¿Qué 'servicio' (API) es el *más común* para 'mostrar' 'mapas' (Maps) en una aplicación móvil?",
        opciones: { A: "Google Maps SDK (para Android/iOS) o Apple MapKit (para iOS).", B: "SQLite (Base de Datos).", C: "Firebase (Backend).", D: "Camera2 API (Cámara)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'persistencia'. (C) es 'backend'. (D) es 'cámara'.",
        unidad: 5, orden: 101, subtema: "5.4 Mapas", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "Para 'usar' el 'SDK de Google Maps', ¿qué se 'requiere' (además del SDK)?",
        opciones: { A: "Una 'API Key' (Clave de API) de 'Google Cloud Platform'.", B: "Un 'permiso' de 'Cámara'.", C: "Un 'permiso' de 'Contactos'.", D: "Un 'acelerómetro'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son irrelevantes.",
        unidad: 5, orden: 102, subtema: "5.4 Mapas", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En un 'mapa', ¿qué 'elemento' (componente) se usa para 'marcar' un 'punto' (ubicación) específico (ej. un 'pin')?",
        opciones: { A: "Un 'Marker' (Marcador) o 'Annotation' (Anotación).", B: "Un 'Polyline' (Polilínea).", C: "Un 'Polygon' (Polígono).", D: "Un 'TextView'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'línea' (ruta). (C) es 'área'. (D) es 'texto'.",
        unidad: 5, orden: 103, subtema: "5.4 Mapas", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "En un 'mapa', ¿qué 'elemento' (componente) se usa para 'dibujar' una 'ruta' (camino) (ej. 'cómo llegar')?",
        opciones: { A: "Un 'Marker' (Marcador).", B: "Un 'Polyline' (Polilínea).", C: "Un 'Polygon' (Polígono).", D: "Un 'TextView'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'punto'. (C) es 'área'. (D) es 'texto'.",
        unidad: 5, orden: 104, subtema: "5.4 Mapas", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "¿Qué es el 'Geocoding' (Geocodificación)?",
        opciones: { A: "Es 'convertir' una 'Dirección Postal' (ej. 'Av. Reforma 123') en 'Coordenadas' (Lat/Lon).", B: "Es 'convertir' 'Coordenadas' (Lat/Lon) en 'Dirección Postal' (ej. 'Av. Reforma 123').", C: "Es 'dibujar' una 'ruta' (Polyline).", D: "Es 'poner' un 'pin' (Marker)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Reverse Geocoding' (Geocodificación Inversa). (C) y (D) son incorrectos.",
        unidad: 5, orden: 105, subtema: "5.4 Mapas", tituloUnidad: "Funciones del dispositivo"
    },

    // 5.5. Ejemplos de aplicaciones que incorporen las funciones del dispositivo.
    {
        pregunta: "(Ejemplo) Una app como 'Instagram' o 'TikTok'. ¿Qué 'función del dispositivo' es *crítica* para su 'core' (núcleo)?",
        opciones: { A: "La 'Cámara' (Camera).", B: "El 'Acelerómetro'.", C: "El 'GPS'.", D: "La 'Base de Datos' (SQLite)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son secundarios (ej. filtros AR, geotags). (D) es persistencia.",
        unidad: 5, orden: 106, subtema: "5.5 Ejemplos (funciones)", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "(Ejemplo) Una app como 'Uber' o 'Waze'. ¿Qué *dos* 'funciones' son *críticas* para su 'core'?",
        opciones: { A: "Cámara y Acelerómetro.", B: "GPS (Ubicación) y Mapas (Visualización).", C: "Acelerómetro y Giroscopio.", D: "SQLite y SharedPreferences." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) son 'movimiento'. (D) es 'persistencia'.",
        unidad: 5, orden: 107, subtema: "5.5 Ejemplos (funciones)", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "(Ejemplo) Una app de 'Fitness' (ej. 'Contador de Pasos') o un 'Juego de Carreras' (control por inclinación). ¿Qué 'función' es *crítica*?",
        opciones: { A: "El 'Acelerómetro' (y/o Giroscopio).", B: "La 'Cámara'.", C: "El 'GPS'.", D: "Los 'Mapas'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son irrelevantes (o secundarios, en el caso de (C) para 'correr').",
        unidad: 5, orden: 108, subtema: "5.5 Ejemplos (funciones)", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "(Ejemplo) Una app de 'Brújula' (Compass). ¿Qué 'sensor' (función) utiliza *principalmente*?",
        opciones: { A: "El 'Magnetómetro' (Brújula).", B: "El 'Giroscopio'.", C: "El 'Acelerómetro'.", D: "La 'Cámara'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) ayudan a 'estabilizar' la brújula (Sensor Fusion), pero (A) es el 'sensor' principal.",
        unidad: 5, orden: 109, subtema: "5.5 Ejemplos (funciones)", tituloUnidad: "Funciones del dispositivo"
    },
    {
        pregunta: "(Ejemplo) Una app como 'Pokémon GO' (Realidad Aumentada) incorpora:",
        opciones: { A: "Cámara (AR), GPS (Ubicación), Mapas (Mundo), Acelerómetro/Giroscopio (Orientación).", B: "Solo la 'Cámara'.", C: "Solo el 'GPS'.", D: "Solo los 'Mapas'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un ejemplo de 'fusión' de casi todas las funciones del dispositivo. (B), (C) y (D) son incompletos.",
        unidad: 5, orden: 110, subtema: "5.5 Ejemplos (funciones)", tituloUnidad: "Funciones del dispositivo"
    }
];