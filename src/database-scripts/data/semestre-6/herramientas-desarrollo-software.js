// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_HERRAMIENTAS_DESARROLLO_SOFTWARE = "herramientas-desarrollo-software";

// --- 🤖 PREGUNTAS DE HERRAMIENTAS PARA EL DESARROLLO DE SOFTWARE ---
export const preguntasHerramientasDesarrolloSoftware = [
    // --- UNIDAD 1: Entornos integrados de desarrollo ---

    // ---------------------------------------------------------
    // 1.1 Definición y antecedentes
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un Entorno de Desarrollo Integrado (IDE)?",
        opciones: { A: "Un sistema operativo para servidores.", B: "Una aplicación de software que proporciona servicios integrales para facilitar la programación a los desarrolladores.", C: "Un tipo de base de datos.", D: "Un navegador web avanzado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un IDE combina herramientas comunes (editor, compilador, depurador) en una sola interfaz gráfica (GUI).",
        unidad: 1, orden: 1, subtema: "1.1 Definición y antecedentes", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Cuáles son los tres componentes fundamentales que suelen constituir un IDE básico?",
        opciones: { A: "Editor de código, Herramientas de automatización de compilación (Build) y Depurador (Debugger).", B: "Teclado, Mouse y Monitor.", C: "HTML, CSS y JavaScript.", D: "Servidor, Cliente y Red." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Estos tres elementos permiten escribir, transformar y corregir el software sin salir del entorno.",
        unidad: 1, orden: 2, subtema: "1.1 Definición y antecedentes", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "Históricamente, ¿cuál fue uno de los primeros lenguajes en introducir un IDE que popularizó el ciclo rápido de 'editar-compilar-ejecutar' en los años 80?",
        opciones: { A: "Assembly", B: "Turbo Pascal (Borland).", C: "Java", D: "Python" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Turbo Pascal integró el editor y el compilador en memoria, haciendo el desarrollo mucho más rápido que los sistemas anteriores.",
        unidad: 1, orden: 3, subtema: "1.1 Definición y antecedentes", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Cuál es la función principal del 'Intelligent Code Completion' (como IntelliSense) en un IDE?",
        opciones: { A: "Escribir todo el programa solo.", B: "Acelerar el proceso de codificación reduciendo errores tipográficos y sugiriendo funciones o variables disponibles.", C: "Compilar el código.", D: "Cambiar el color del texto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ayuda al programador mostrando listas de métodos, parámetros y documentación en tiempo real.",
        unidad: 1, orden: 4, subtema: "1.1 Definición y antecedentes", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "Antes de la existencia de los IDEs modernos, ¿cómo se realizaba comúnmente el desarrollo de software?",
        opciones: { A: "Usando editores de texto simples y ejecutando compiladores desde la línea de comandos por separado.", B: "No se programaba.", C: "Usando Word.", D: "Directamente en binario." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El flujo estaba fragmentado entre diferentes herramientas no integradas.",
        unidad: 1, orden: 5, subtema: "1.1 Definición y antecedentes", tituloUnidad: "Entornos integrados de desarrollo"
    },

    // ---------------------------------------------------------
    // 1.2 Tipos de entornos integrados de desarrollo
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué caracteriza a un 'Cloud IDE' (IDE en la Nube) frente a uno tradicional de escritorio?",
        opciones: { A: "Es más lento.", B: "Se ejecuta en un navegador web, permitiendo acceder al entorno de desarrollo desde cualquier dispositivo sin instalación local.", C: "No permite guardar archivos.", D: "Solo sirve para HTML." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ejemplos como AWS Cloud9 o Gitpod permiten portabilidad y colaboración en tiempo real.",
        unidad: 1, orden: 6, subtema: "1.2 Tipos de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Qué distingue a un IDE 'Multi-lenguaje' (ej. Eclipse, VS Code) de uno 'Específico'?",
        opciones: { A: "El precio.", B: "Su capacidad de soportar diversos lenguajes de programación mediante plugins o extensiones, en lugar de estar atado a uno solo.", C: "Que es más difícil de usar.", D: "Que no tiene compilador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los IDEs modernos suelen ser agnósticos al lenguaje gracias a su arquitectura de extensiones.",
        unidad: 1, orden: 7, subtema: "1.2 Tipos de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "En el contexto de desarrollo móvil, ¿qué tipo de IDE es Android Studio o Xcode?",
        opciones: { A: "IDEs de propósito general.", B: "IDEs especializados en plataformas y ecosistemas específicos.", C: "Editores de texto plano.", D: "Navegadores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Están altamente especializados con emuladores y herramientas de diseño para sus respectivos sistemas operativos (Android e iOS).",
        unidad: 1, orden: 8, subtema: "1.2 Tipos de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Qué es un entorno RAD (Rapid Application Development)?",
        opciones: { A: "Un entorno lento.", B: "Un tipo de IDE enfocado en la velocidad de desarrollo, priorizando el diseño visual y la generación de código.", C: "Una herramienta para hacer radio.", D: "Un compilador de C++." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Herramientas como Delphi o Visual Basic clásico son ejemplos de RAD.",
        unidad: 1, orden: 9, subtema: "1.2 Tipos de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Cuál es una ventaja principal de utilizar un IDE basado en contenedores (Container-based)?",
        opciones: { A: "Ocupa menos RAM.", B: "Garantiza que el entorno de desarrollo sea idéntico al de producción, evitando el problema de 'en mi máquina funciona'.", C: "Es más colorido.", D: "No requiere internet." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Al definir el entorno en un Dockerfile, todos los desarrolladores del equipo tienen las mismas dependencias exactas.",
        unidad: 1, orden: 10, subtema: "1.2 Tipos de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },

    // ---------------------------------------------------------
    // 1.3 Ejemplos y uso de entornos integrados de desarrollo
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué IDE es conocido por ser el estándar de facto para el desarrollo en el ecosistema de Microsoft .NET?",
        opciones: { A: "Xcode", B: "Visual Studio", C: "NetBeans", D: "PyCharm" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Visual Studio es un IDE robusto y completo diseñado para C#, C++, F# y tecnologías Azure.",
        unidad: 1, orden: 11, subtema: "1.3 Ejemplos y uso de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Cuál es el IDE oficial y recomendado por Google para el desarrollo de aplicaciones Android?",
        opciones: { A: "Eclipse ADT", B: "Android Studio", C: "Sublime Text", D: "Unity" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Android Studio está basado en IntelliJ IDEA y ofrece herramientas específicas para Android (Gradle, AVD).",
        unidad: 1, orden: 12, subtema: "1.3 Ejemplos y uso de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "Aunque técnicamente es un 'editor de código', ¿qué herramienta de Microsoft ha ganado popularidad masiva como IDE ligero gracias a sus extensiones?",
        opciones: { A: "Notepad", B: "Visual Studio Code (VS Code)", C: "WordPad", D: "Atom" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. VS Code difumina la línea entre editor y IDE debido a su potente ecosistema de extensiones y depuración integrada.",
        unidad: 1, orden: 13, subtema: "1.3 Ejemplos y uso de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Qué IDE desarrollado por JetBrains es altamente valorado en la comunidad Java por sus capacidades de refactorización inteligente?",
        opciones: { A: "IntelliJ IDEA", B: "JCreator", C: "BlueJ", D: "Vim" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. IntelliJ IDEA es conocido por su análisis profundo del código y asistencia al desarrollador.",
        unidad: 1, orden: 14, subtema: "1.3 Ejemplos y uso de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },
    {
        pregunta: "¿Para qué plataforma de hardware es indispensable el uso del IDE Xcode?",
        opciones: { A: "Windows", B: "Linux", C: "Ecosistema Apple (macOS, iOS, watchOS).", D: "Android" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Xcode es el IDE propietario de Apple necesario para compilar y firmar aplicaciones para sus dispositivos.",
        unidad: 1, orden: 15, subtema: "1.3 Ejemplos y uso de entornos integrados de desarrollo", tituloUnidad: "Entornos integrados de desarrollo"
    },

    // --- UNIDAD 2: Generadores de interfaz de usuario ---

    // ---------------------------------------------------------
    // 2.1 Definición y antecedentes
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un Generador de Interfaz de Usuario (GUI Builder)?",
        opciones: { A: "Un programa para pintar cuadros.", B: "Una herramienta de software que permite crear interfaces gráficas mediante manipulación visual (arrastrar y soltar) en lugar de escribir código puro.", C: "Un generador de bases de datos.", D: "Un virus." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permiten diseñar la parte visual de la aplicación de manera intuitiva, generando el código subyacente automáticamente.",
        unidad: 2, orden: 16, subtema: "2.1 Definición y antecedentes", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Qué significa el acrónimo WYSIWYG en el contexto de diseñadores de interfaces?",
        opciones: { A: "What You See Is What You Get (Lo que ves es lo que obtienes).", B: "Where You See Is Where You Go.", C: "Why You Stay In Where You Go.", D: "No significa nada." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Indica que la interfaz que diseñas en la herramienta se verá exactamente igual cuando ejecutes la aplicación.",
        unidad: 2, orden: 17, subtema: "2.1 Definición y antecedentes", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Cuál fue uno de los entornos pioneros en los años 90 que hizo masivo el uso de generadores de interfaces visuales mediante 'Drag and Drop'?",
        opciones: { A: "C puro.", B: "Visual Basic 1.0", C: "Python.", D: "Assembly." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Visual Basic revolucionó el mercado al permitir crear aplicaciones completas arrastrando botones y cajas de texto.",
        unidad: 2, orden: 18, subtema: "2.1 Definición y antecedentes", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Qué ventaja ofrece separar la definición de la interfaz (XML/XAML) de la lógica del programa (Código)?",
        opciones: { A: "Ninguna, es más lento.", B: "Permite que diseñadores y programadores trabajen en paralelo y facilita el mantenimiento.", C: "Hace que el programa pese más.", D: "Es obligatorio por ley." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Este desacoplamiento es clave en patrones modernos como MVC o MVVM.",
        unidad: 2, orden: 19, subtema: "2.1 Definición y antecedentes", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Qué suele hacer el GUI Builder 'detrás de escena' cuando arrastras un botón a la ventana?",
        opciones: { A: "Dibuja un pixel.", B: "Genera automáticamente el código fuente necesario para instanciar, configurar y posicionar ese widget.", C: "Envía un correo.", D: "Reproduce un sonido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Automatiza la escritura de código repetitivo (boilerplate) de la interfaz.",
        unidad: 2, orden: 20, subtema: "2.1 Definición y antecedentes", tituloUnidad: "Generadores de interfaz de usuario"
    },

    // ---------------------------------------------------------
    // 2.2 Tipos de generadores de interfaz de usuario
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es la diferencia entre un GUI Builder 'Standalone' y uno 'Integrado'?",
        opciones: { A: "El precio.", B: "El integrado vive dentro del IDE (como WinForms en VS), mientras que el standalone es una herramienta separada (como SceneBuilder).", C: "El standalone no genera código.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Las herramientas integradas suelen ofrecer mejor sincronización con el código del proyecto.",
        unidad: 2, orden: 21, subtema: "2.2 Tipos de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Qué tipo de generador de interfaz se utiliza para diseñar páginas web visualmente sin escribir HTML/CSS manualmente?",
        opciones: { A: "Compiladores C++.", B: "Editores WYSIWYG web (ej. Dreamweaver antiguo o Webflow moderno).", C: "Bases de datos SQL.", D: "Terminales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permiten maquetar sitios web manipulando elementos visuales que se traducen a código web.",
        unidad: 2, orden: 22, subtema: "2.2 Tipos de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Qué es una herramienta de prototipado UI (como Figma) y cómo se diferencia de un GUI Builder tradicional?",
        opciones: { A: "Es lo mismo.", B: "Figma genera la aplicación final ejecutable.", C: "Las herramientas de prototipado crean maquetas visuales no funcionales (mockups), mientras que un GUI Builder crea la interfaz real de la app.", D: "Figma es para bases de datos." },
        respuesta_correcta: "C",
        dificultad: "Intermedio",
        explicacion: "Correcto. Aunque herramientas modernas de diseño (como Figma) empiezan a exportar código, su foco principal es el diseño UX/UI, no la implementación final.",
        unidad: 2, orden: 23, subtema: "2.2 Tipos de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "En el desarrollo moderno, ¿qué enfoque de construcción de UI ha ganado terreno frente al 'Drag and Drop' absoluto?",
        opciones: { A: "UI Declarativa (ej. Flutter, SwiftUI, React).", B: "Código binario.", C: "Tarjetas perforadas.", D: "Dibujo en papel." },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. Se define la interfaz como una estructura de código legible que describe 'qué' se quiere mostrar, a menudo con previsualización en tiempo real (Hot Reload).",
        unidad: 2, orden: 24, subtema: "2.2 Tipos de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Qué caracteriza a un generador de interfaz 'Cross-Platform'?",
        opciones: { A: "Solo funciona en Windows.", B: "Permite diseñar una interfaz una vez y desplegarla en múltiples sistemas operativos (iOS, Android, Web).", C: "Es muy caro.", D: "Usa cables cruzados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Herramientas asociadas a frameworks como Xamarin o Flutter permiten esta versatilidad.",
        unidad: 2, orden: 25, subtema: "2.2 Tipos de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },

    // ---------------------------------------------------------
    // 2.3 Ejemplos y uso de generadores de interfaz de usuario
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué herramienta visual se utiliza comúnmente para diseñar interfaces en aplicaciones JavaFX?",
        opciones: { A: "Scene Builder", B: "Swing Designer", C: "Paint", D: "Notepad" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Scene Builder es una herramienta standalone que genera archivos FXML para ser consumidos por aplicaciones Java.",
        unidad: 2, orden: 26, subtema: "2.3 Ejemplos y uso de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Cómo se llama el diseñador visual integrado en Xcode para crear interfaces de iOS?",
        opciones: { A: "iOS Maker", B: "Interface Builder (Storyboards/XIBs)", C: "App Designer", D: "Cocoa Builder" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Interface Builder permite conectar visualmente los elementos gráficos con el código mediante 'Outlets' y 'Actions'.",
        unidad: 2, orden: 27, subtema: "2.3 Ejemplos y uso de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "En el entorno de Visual Studio para escritorio (Windows Forms / WPF), ¿qué panel se utiliza para agregar controles al formulario?",
        opciones: { A: "Toolbox (Cuadro de herramientas)", B: "Solution Explorer", C: "Console", D: "Error List" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Desde la Toolbox se arrastran botones, etiquetas y otros widgets al lienzo de diseño.",
        unidad: 2, orden: 28, subtema: "2.3 Ejemplos y uso de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "¿Qué herramienta de Qt permite diseñar interfaces gráficas que generan código C++ o Python?",
        opciones: { A: "Qt Designer", B: "Qt Painter", C: "Qt Coder", D: "Visual Qt" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Qt Designer es la herramienta estándar para crear archivos .ui en el framework Qt.",
        unidad: 2, orden: 29, subtema: "2.3 Ejemplos y uso de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    {
        pregunta: "En Android Studio, ¿qué dos vistas principales ofrece el 'Layout Editor'?",
        opciones: { A: "Día y Noche.", B: "Design (Visual) y Code/Split (XML).", C: "Java y Kotlin.", D: "Play y Stop." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite ver la representación visual y el código XML simultáneamente para un control preciso.",
        unidad: 2, orden: 30, subtema: "2.3 Ejemplos y uso de generadores de interfaz de usuario", tituloUnidad: "Generadores de interfaz de usuario"
    },
    // --- UNIDAD 3: Herramientas para acelerar la construcción de software ---

    // ---------------------------------------------------------
    // 3.1 Definiciones y antecedentes
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el principio fundamental detrás del uso de herramientas para acelerar la construcción de software?",
        opciones: { A: "Escribir todo el código desde cero para aprender más.", B: "La reutilización de código (Code Reuse) para evitar reinventar la rueda.", C: "Hacer que el software sea más lento.", D: "Aumentar el tamaño del archivo ejecutable." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Utilizar soluciones probadas y optimizadas ahorra tiempo, reduce errores y mejora la mantenibilidad.",
        unidad: 3, orden: 31, subtema: "3.1 Definiciones y antecedentes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "Históricamente, ¿cuál fue una de las primeras formas de reutilización de código antes de las bibliotecas modernas?",
        opciones: { A: "Copiar y pegar código (Copy-Paste) de manuales impresos.", B: "Usar GitHub.", C: "Descargar npm.", D: "Usar Inteligencia Artificial." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Antes de los repositorios digitales, los programadores transcribían subrutinas comunes de libros y revistas técnicas.",
        unidad: 3, orden: 32, subtema: "3.1 Definiciones y antecedentes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué término describe el software pre-escrito que provee funcionalidades genéricas listas para ser integradas en una aplicación?",
        opciones: { A: "Middleware", B: "Componente de Software Reutilizable (Off-the-shelf).", C: "Hardware.", D: "Sistema Operativo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Se refiere a componentes 'de estantería' que se integran para acelerar el desarrollo.",
        unidad: 3, orden: 33, subtema: "3.1 Definiciones y antecedentes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Cómo impacta la reutilización de software en la calidad del producto final?",
        opciones: { A: "Aumenta la cantidad de errores.", B: "Generalmente incrementa la fiabilidad, ya que se usa código que ha sido probado extensivamente en otros proyectos.", C: "No tiene impacto.", D: "Hace el código ilegible." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una biblioteca popular ha sido depurada por miles de desarrolladores, siendo más robusta que una solución hecha en casa rápidamente.",
        unidad: 3, orden: 34, subtema: "3.1 Definiciones y antecedentes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué riesgo conlleva depender excesivamente de herramientas de terceros para la construcción de software?",
        opciones: { A: "Que el desarrollo sea demasiado rápido.", B: "La dependencia tecnológica (Vendor Lock-in) y el riesgo de que la herramienta deje de recibir mantenimiento.", C: "Que el software sea gratis.", D: "Que ocupe muy poco espacio." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Si la herramienta queda obsoleta o cambia su licencia, el proyecto puede sufrir graves consecuencias.",
        unidad: 3, orden: 35, subtema: "3.1 Definiciones y antecedentes", tituloUnidad: "Herramientas para acelerar la construcción"
    },

    // ---------------------------------------------------------
    // 3.2 Bibliotecas de funciones y clases
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es una Biblioteca (Library) en programación?",
        opciones: { A: "Un edificio con libros.", B: "Una colección de implementaciones de comportamiento (funciones, clases) que pueden ser invocadas por el programa principal.", C: "Un programa que se ejecuta solo.", D: "Una base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El desarrollador tiene el control y decide cuándo llamar a las funciones de la biblioteca.",
        unidad: 3, orden: 36, subtema: "3.2 Bibliotecas de funciones y clases", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Cuál es la diferencia clave en el flujo de control entre una Biblioteca y un Framework?",
        opciones: { A: "No hay diferencia.", B: "En una Biblioteca, tu código llama a la biblioteca. En un Framework, el framework llama a tu código (Inversión de Control).", C: "Las bibliotecas son más caras.", D: "Los frameworks son para diseño gráfico." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Esta distinción es fundamental: en la biblioteca tú eres el conductor; en el framework, el framework conduce y tú solo llenas detalles.",
        unidad: 3, orden: 37, subtema: "3.2 Bibliotecas de funciones y clases", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué tipo de enlazado (linking) de bibliotecas copia el código de la biblioteca directamente dentro del ejecutable final?",
        opciones: { A: "Enlazado Dinámico (.dll, .so)", B: "Enlazado Estático (.lib, .a)", C: "Enlazado Web", D: "Enlazado Bluetooth" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El enlazado estático hace el ejecutable más grande pero independiente de archivos externos.",
        unidad: 3, orden: 38, subtema: "3.2 Bibliotecas de funciones y clases", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de una biblioteca de JavaScript (no un framework completo)?",
        opciones: { A: "Angular", B: "Lodash", C: "Linux", D: "MySQL" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Lodash es una colección de utilidades para manipular arrays y objetos, pero no dicta la estructura de tu aplicación.",
        unidad: 3, orden: 39, subtema: "3.2 Bibliotecas de funciones y clases", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué es una DLL en Windows?",
        opciones: { A: "Direct Low Level.", B: "Dynamic Link Library (Biblioteca de Enlace Dinámico).", C: "Data Link Layer.", D: "Digital Line Loop." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite que múltiples programas compartan el mismo código en memoria, ahorrando recursos.",
        unidad: 3, orden: 40, subtema: "3.2 Bibliotecas de funciones y clases", tituloUnidad: "Herramientas para acelerar la construcción"
    },

    // ---------------------------------------------------------
    // 3.3 Marcos de trabajo (Frameworks)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un Framework (Marco de Trabajo)?",
        opciones: { A: "Un esquema de base de datos.", B: "Una estructura conceptual y tecnológica de soporte definida, con módulos de software concretos, que sirve de base para organizar y desarrollar software.", C: "Un editor de texto.", D: "Un antivirus." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El framework provee el 'esqueleto' de la aplicación y el desarrollador completa la 'carne' (funcionalidad específica).",
        unidad: 3, orden: 41, subtema: "3.3 Marcos de trabajo", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿A qué principio de diseño de software se le conoce coloquialmente como el 'Principio de Hollywood' en el contexto de frameworks?",
        opciones: { A: "No nos llames, nosotros te llamaremos (Inversión de Control).", B: "El show debe continuar.", C: "Todo es posible.", D: "Luces, cámara, acción." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El framework controla el flujo principal y 'llama' a tu código cuando es necesario (ej. al hacer clic en un botón).",
        unidad: 3, orden: 42, subtema: "3.3 Marcos de trabajo", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué ventaja principal ofrece usar un framework web como Django, Laravel o Spring Boot?",
        opciones: { A: "Ninguna.", B: "Provee funcionalidades 'out-of-the-box' como autenticación, manejo de base de datos y enrutamiento, acelerando drásticamente el inicio del proyecto.", C: "Hace que la web se vea en 3D.", D: "Elimina la necesidad de servidores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Evita tener que programar desde cero aspectos básicos y repetitivos de cualquier aplicación web.",
        unidad: 3, orden: 43, subtema: "3.3 Marcos de trabajo", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué significa que un framework sea 'opinado' (opinionated)?",
        opciones: { A: "Que tiene malas críticas.", B: "Que impone una forma específica y estricta de estructurar el código y hacer las cosas (convención sobre configuración).", C: "Que es flexible y te deja hacer lo que quieras.", D: "Que habla mucho." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Reduce la fatiga de toma de decisiones, aunque resta flexibilidad.",
        unidad: 3, orden: 44, subtema: "3.3 Marcos de trabajo", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Cuál es un ejemplo de un Framework para desarrollo de aplicaciones multiplataforma?",
        opciones: { A: "Notepad", B: "Flutter / React Native", C: "Excel", D: "HTML" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Estos frameworks permiten escribir código una vez y desplegarlo en iOS y Android.",
        unidad: 3, orden: 45, subtema: "3.3 Marcos de trabajo", tituloUnidad: "Herramientas para acelerar la construcción"
    },

    // ---------------------------------------------------------
    // 3.4 Interfaces de programación de aplicaciones (API)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es una API (Application Programming Interface)?",
        opciones: { A: "Un programa para limpiar virus.", B: "Un conjunto de definiciones y protocolos que permite que dos componentes de software se comuniquen entre sí.", C: "Un tipo de pantalla táctil.", D: "Una marca de computadoras." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Actúa como un contrato o traductor entre dos sistemas que no necesariamente hablan el mismo idioma interno.",
        unidad: 3, orden: 46, subtema: "3.4 Interfaces de programación de aplicaciones (API)", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué estilo de arquitectura de API utiliza métodos HTTP (GET, POST, PUT, DELETE) para manipular recursos?",
        opciones: { A: "SOAP", B: "REST (Representational State Transfer)", C: "BIOS", D: "Assembly" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. REST es el estándar dominante en la web actual por su simplicidad y uso de los verbos HTTP existentes.",
        unidad: 3, orden: 47, subtema: "3.4 Interfaces de programación de aplicaciones (API)", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué formato de intercambio de datos se ha convertido en el estándar de facto para las APIs modernas debido a su ligereza?",
        opciones: { A: "XML", B: "JSON (JavaScript Object Notation)", C: "CSV", D: "Word Doc" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. JSON es fácil de leer para humanos y fácil de parsear para las máquinas, reemplazando en gran medida a XML.",
        unidad: 3, orden: 48, subtema: "3.4 Interfaces de programación de aplicaciones (API)", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "Si utilizas la API de Google Maps en tu aplicación, ¿qué estás logrando?",
        opciones: { A: "Hackear a Google.", B: "Consumir un servicio externo para integrar mapas sin tener que desarrollar tu propio sistema de cartografía mundial.", C: "Hacer tu app más lenta.", D: "Instalar Google Earth." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un ejemplo clásico de aceleración de desarrollo mediante integración de APIs de terceros.",
        unidad: 3, orden: 49, subtema: "3.4 Interfaces de programación de aplicaciones (API)", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué es un 'API Key'?",
        opciones: { A: "Una llave física para abrir el servidor.", B: "Un código único que se pasa a la API para identificar y autenticar al desarrollador o aplicación que hace la petición.", C: "Una contraseña maestra.", D: "Un error de código." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite al proveedor de la API controlar el acceso, limitar el uso (rate limiting) y cobrar por el servicio.",
        unidad: 3, orden: 50, subtema: "3.4 Interfaces de programación de aplicaciones (API)", tituloUnidad: "Herramientas para acelerar la construcción"
    },

    // ---------------------------------------------------------
    // 3.5 Ejemplos y utilización de las herramientas más importantes
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué herramienta 'Front-end' popularizó el diseño web responsivo (mobile-first) proporcionando componentes CSS y JS listos para usar?",
        opciones: { A: "Bootstrap", B: "Notepad", C: "MySQL", D: "Linux" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Bootstrap permite crear sitios web atractivos y adaptables rápidamente sin escribir CSS complejo desde cero.",
        unidad: 3, orden: 51, subtema: "3.5 Ejemplos y utilización de las herramientas más importantes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué es 'npm' (Node Package Manager) y cómo acelera el desarrollo?",
        opciones: { A: "Un reproductor de música.", B: "El registro de software más grande del mundo que permite instalar y gestionar bibliotecas de JavaScript con un solo comando.", C: "Un editor de texto.", D: "Un virus." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite importar miles de paquetes (como React, Express, etc.) instantáneamente al proyecto.",
        unidad: 3, orden: 52, subtema: "3.5 Ejemplos y utilización de las herramientas más importantes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Para qué se utiliza comúnmente la biblioteca 'Pandas' en Python?",
        opciones: { A: "Desarrollo de videojuegos 3D.", B: "Análisis y manipulación de datos (Data Science).", C: "Diseño gráfico.", D: "Seguridad informática." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es la herramienta estándar para manejar estructuras de datos tipo tabla (DataFrames) eficientemente.",
        unidad: 3, orden: 53, subtema: "3.5 Ejemplos y utilización de las herramientas más importantes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "En el ecosistema Java, ¿qué herramienta de construcción gestiona automáticamente las dependencias (bibliotecas externas) definidas en un archivo XML?",
        opciones: { A: "Maven", B: "Javac", C: "Notepad", D: "Paint" },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. Maven (o Gradle) descarga automáticamente los .jar necesarios, evitando tener que hacerlo manualmente.",
        unidad: 3, orden: 54, subtema: "3.5 Ejemplos y utilización de las herramientas más importantes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    {
        pregunta: "¿Qué framework de JavaScript mantenido por Facebook se basa en componentes para construir interfaces de usuario?",
        opciones: { A: "Laravel", B: "React", C: "Django", D: "Flask" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. React es la biblioteca/framework más popular para el desarrollo frontend moderno basado en componentes.",
        unidad: 3, orden: 55, subtema: "3.5 Ejemplos y utilización de las herramientas más importantes", tituloUnidad: "Herramientas para acelerar la construcción"
    },
    // --- UNIDAD 4: Herramientas para pruebas unitarias ---

    // ---------------------------------------------------------
    // 4.1 Definición y antecedentes
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es una 'Prueba Unitaria' (Unit Test)?",
        opciones: { A: "Probar todo el sistema completo manualmente.", B: "Un método de prueba de software donde se prueban unidades individuales o componentes de código (generalmente funciones o métodos) de manera aislada.", C: "Una prueba que hace el usuario final.", D: "Una prueba de hardware." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El objetivo es validar que cada 'pieza' del software funcione correctamente por separado.",
        unidad: 4, orden: 56, subtema: "4.1 Definición y antecedentes", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué metodología de desarrollo promueve escribir la prueba unitaria *antes* de escribir el código de la aplicación?",
        opciones: { A: "Waterfall (Cascada).", B: "TDD (Test Driven Development).", C: "Debugging.", D: "Spaghetti Code." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El ciclo de TDD es: Rojo (falla el test), Verde (escribe código para pasar), Refactor (mejora).",
        unidad: 4, orden: 57, subtema: "4.1 Definición y antecedentes", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Cuál es un beneficio clave de tener una buena cobertura de pruebas unitarias al momento de hacer 'Refactoring'?",
        opciones: { A: "Hace que el código sea más lento.", B: "Da seguridad al desarrollador, ya que si rompe algo al limpiar el código, las pruebas fallarán inmediatamente alertando del error.", C: "No sirve de nada.", D: "Aumenta el costo de licencias." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Actúan como una red de seguridad que garantiza que los cambios no introduzcan 'regresiones' (errores en funcionalidades que ya servían).",
        unidad: 4, orden: 58, subtema: "4.1 Definición y antecedentes", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "Para que una prueba unitaria sea considerada 'buena', ¿qué característica debe cumplir respecto a las dependencias externas (como bases de datos)?",
        opciones: { A: "Debe conectarse siempre a la base de datos real de producción.", B: "Debe ser independiente y aislada, utilizando dobles de prueba (mocks/stubs) para simular dependencias externas.", C: "Debe requerir internet.", D: "Debe ejecutarse manualmente." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Si toca la base de datos real, se considera una prueba de integración, no unitaria. Las unitarias deben ser rápidas y aisladas.",
        unidad: 4, orden: 59, subtema: "4.1 Definición y antecedentes", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué significa el término 'Assert' (Aserción) en el contexto de pruebas?",
        opciones: { A: "Insertar datos.", B: "Una sentencia que verifica si el resultado obtenido de la ejecución del código coincide con el resultado esperado.", C: "Borrar el código.", D: "Compilar el programa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el corazón de la prueba; si la aserción es falsa, la prueba falla (ej. Assert.AreEqual(5, suma(2,3))).",
        unidad: 4, orden: 60, subtema: "4.1 Definición y antecedentes", tituloUnidad: "Herramientas para pruebas unitarias"
    },

    // ---------------------------------------------------------
    // 4.2 Tipos de herramientas para pruebas unitarias
    // ---------------------------------------------------------
    {
        pregunta: "¿A qué familia de frameworks de pruebas pertenecen JUnit (Java), NUnit (.NET) y PHPUnit?",
        opciones: { A: "Familia xUnit.", B: "Familia Adobe.", C: "Familia Linux.", D: "Familia SQL." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Todos comparten una arquitectura y terminología similar derivada del SUnit original de Smalltalk.",
        unidad: 4, orden: 61, subtema: "4.2 Tipos de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué función cumplen las herramientas de 'Mocking' (como Mockito o Moq) dentro de las pruebas unitarias?",
        opciones: { A: "Burlarse del programador.", B: "Crear objetos simulados que imitan el comportamiento de objetos reales complejos, permitiendo probar una clase de forma aislada.", C: "Medir la velocidad del procesador.", D: "Diseñar interfaces gráficas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permiten decir 'cuando llame a este método falso, devuelve X', sin ejecutar la lógica real compleja.",
        unidad: 4, orden: 62, subtema: "4.2 Tipos de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué miden las herramientas de 'Cobertura de Código' (Code Coverage)?",
        opciones: { A: "El largo del código.", B: "El porcentaje de líneas, ramas o sentencias de código fuente que son ejecutadas por los tests automatizados.", C: "La calidad de los comentarios.", D: "La temperatura del CPU." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ayudan a identificar qué partes de la aplicación no se están probando.",
        unidad: 4, orden: 63, subtema: "4.2 Tipos de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué es un 'Test Runner'?",
        opciones: { A: "Un videojuego de carreras.", B: "La herramienta o componente que busca las pruebas en el proyecto, las ejecuta y reporta los resultados (Pasa/Falla).", C: "Un compilador.", D: "Un tipo de variable." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el motor que orquesta la ejecución de la suite de pruebas.",
        unidad: 4, orden: 64, subtema: "4.2 Tipos de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué diferencia hay entre un framework de pruebas BDD (Behavior Driven Development) como Cucumber/Jasmine y uno tradicional?",
        opciones: { A: "No hay diferencia.", B: "Los frameworks BDD permiten escribir las pruebas en un lenguaje natural legible por humanos (Gherkin) enfocado en el comportamiento del usuario.", C: "BDD es solo para bases de datos.", D: "BDD es más antiguo." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Usan sintaxis tipo 'Given-When-Then' (Dado que, Cuando, Entonces).",
        unidad: 4, orden: 65, subtema: "4.2 Tipos de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },

    // ---------------------------------------------------------
    // 4.3 Ejemplos y uso de herramientas para pruebas unitarias
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el framework de pruebas unitarias estándar de facto para el lenguaje Java?",
        opciones: { A: "PyTest", B: "JUnit", C: "Jest", D: "MSTest" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. JUnit es la herramienta más utilizada en el ecosistema Java, integrada en casi todos los IDEs.",
        unidad: 4, orden: 66, subtema: "4.3 Ejemplos y uso de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "En el ecosistema JavaScript/Node.js, ¿qué herramienta desarrollada por Facebook se ha vuelto muy popular por incluir Runner, Assertions y Mocks en un solo paquete?",
        opciones: { A: "JUnit", B: "Jest", C: "PHPUnit", D: "NUnit" },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Jest es famoso por su configuración cero (Zero-config) y su uso en proyectos React.",
        unidad: 4, orden: 67, subtema: "4.3 Ejemplos y uso de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué anotación se utiliza comúnmente en JUnit 5 para indicar que un método es una prueba?",
        opciones: { A: "@Test", B: "@Run", C: "@Check", D: "@Main" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La anotación @Test (org.junit.jupiter.api.Test) marca el método para que el Runner lo ejecute.",
        unidad: 4, orden: 68, subtema: "4.3 Ejemplos y uso de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "Si estás desarrollando en C# con Visual Studio, ¿qué herramienta nativa de Microsoft sueles utilizar para pruebas?",
        opciones: { A: "MSTest", B: "Karma", C: "Mocha", D: "RSpec" },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. MSTest es el framework oficial de Microsoft, aunque NUnit y xUnit también son muy populares en .NET.",
        unidad: 4, orden: 69, subtema: "4.3 Ejemplos y uso de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
    {
        pregunta: "¿Qué herramienta se utiliza comúnmente en Python que destaca por su sintaxis sencilla sin necesidad de clases para los tests?",
        opciones: { A: "PyTest", B: "JUnit", C: "CppUnit", D: "TestNG" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. PyTest permite escribir pruebas como funciones simples y ofrece una salida muy detallada de los errores.",
        unidad: 4, orden: 70, subtema: "4.3 Ejemplos y uso de herramientas para pruebas unitarias", tituloUnidad: "Herramientas para pruebas unitarias"
    },
];
