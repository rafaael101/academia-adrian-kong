// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_AMBIENTES_PROGRAMACION_VISUAL = "ambientes-prog-visual";

// --- 🤖 PREGUNTAS DE AMBIENTES DE PROGRAMACIÓN VISUAL ---
export const preguntasAmbientesProgramacionVisual = [
    // --- UNIDAD I. Introducción a la programación visual ---
    {
        pregunta: "¿Qué describe mejor la evolución histórica de los ambientes de programación visual?",
        opciones: {
            A: "Pasaron de ser exclusivamente de línea de comandos a entornos con interfaces gráficas y herramientas de arrastrar y soltar.",
            B: "Siempre han sido interfaces gráficas sin necesidad de código.",
            C: "Empezaron como aplicaciones móviles y luego pasaron a escritorio.",
            D: "Solo se han utilizado para el diseño de juegos."
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "La historia muestra una evolución desde entornos de línea de comandos hacia IDEs visuales con interfaces gráficas y herramientas drag and drop.",
        unidad: 1,
        orden: 1,
        subtema: "1.1 Historia de los ambientes de programación visual",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "En los primeros ambientes de programación visual, ¿cuál era una limitación común?",
        opciones: {
            A: "Solo funcionaban en la nube.",
            B: "No permitían depuración del código.",
            C: "Ofrecían pocas abstracciones gráficas y soporte limitado a lenguajes específicos.",
            D: "Obligaban a programar únicamente en C#."
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "En la historia inicial, los ambientes visuales ofrecían pocas abstracciones gráficas y estaban muy ligados a un lenguaje o plataforma concreta.",
        unidad: 1,
        orden: 2,
        subtema: "1.1 Historia de los ambientes de programación visual",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál fue un hito importante en la masificación de los ambientes de programación visual?",
        opciones: {
            A: "La aparición de herramientas como Visual Basic y Delphi.",
            B: "La eliminación total del código fuente.",
            C: "El uso exclusivo de lenguajes interpretados.",
            D: "La desaparición de las interfaces gráficas."
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Visual Basic y Delphi popularizaron el desarrollo rápido de aplicaciones con interfaces gráficas y programación visual.",
        unidad: 1,
        orden: 3,
        subtema: "1.1 Historia de los ambientes de programación visual",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "En la historia de los ambientes de programación visual, ¿qué impacto tuvo el paradigma orientado a objetos?",
        opciones: {
            A: "No tuvo relación con los ambientes visuales.",
            B: "Permitió mapear controles visuales a objetos reutilizables con propiedades y eventos.",
            C: "Obligó a eliminar los formularios.",
            D: "Solo se usó en lenguajes de scripting."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "La orientación a objetos permitió tratar controles visuales como objetos con propiedades, métodos y eventos, facilitando la reutilización.",
        unidad: 1,
        orden: 4,
        subtema: "1.1 Historia de los ambientes de programación visual",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué tendencia reciente caracteriza la historia moderna de los ambientes de programación visual?",
        opciones: {
            A: "Volver a interfaces solo de texto.",
            B: "Integración con servicios en la nube y desarrollo web.",
            C: "Eliminar el soporte a depuración.",
            D: "Limitar el uso a sistemas operativos antiguos."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los IDE modernos se integran con herramientas de nube, control de versiones y desarrollo web, continuando la evolución de la programación visual.",
        unidad: 1,
        orden: 5,
        subtema: "1.1 Historia de los ambientes de programación visual",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál fue una característica clave de las primeras versiones de ASP clásico frente a ASP.NET?",
        opciones: {
            A: "ASP clásico era completamente orientado a objetos.",
            B: "ASP clásico generaba HTML mezclando script en el servidor, mientras que ASP.NET introduce un modelo basado en clases y controles.",
            C: "ASP clásico usaba XAML para las vistas.",
            D: "ASP clásico permitía compilar el código a ensamblados .NET."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP clásico mezclaba script con HTML, mientras que ASP.NET introduce un modelo orientado a objetos con controles y code-behind.",
        unidad: 1,
        orden: 6,
        subtema: "1.2 Evolución del desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué aporte importante trajo ASP.NET Web Forms en su momento?",
        opciones: {
            A: "Un modelo de programación de eventos similar a aplicaciones de escritorio.",
            B: "Eliminó el uso de controles visuales.",
            C: "Solo permitía código en VBScript.",
            D: "Prohibía el uso de HTML."
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "ASP.NET Web Forms ofreció un modelo basado en eventos y controles parecido al desarrollo de escritorio, facilitando el salto a la web.",
        unidad: 1,
        orden: 7,
        subtema: "1.2 Evolución del desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál fue un cambio relevante con la llegada de ASP.NET MVC?",
        opciones: {
            A: "Se eliminó por completo el HTML.",
            B: "Se separaron claramente responsabilidades en Modelo, Vista y Controlador.",
            C: "Se abandonó C# como lenguaje soportado.",
            D: "Solo se permitieron bases de datos NoSQL."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP.NET MVC introdujo separación de responsabilidades en capas Modelo, Vista y Controlador, mejorando mantenibilidad y pruebas.",
        unidad: 1,
        orden: 8,
        subtema: "1.2 Evolución del desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué ventaja introdujo ASP.NET Core frente a versiones anteriores?",
        opciones: {
            A: "Solo se puede ejecutar en Windows.",
            B: "Es multiplataforma y con alto rendimiento, además de ser modular.",
            C: "Prohíbe el uso de controladores.",
            D: "Elimina la posibilidad de usar servicios web."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP.NET Core es multiplataforma, de alto rendimiento y con un modelo modular, modernizando el ecosistema ASP.NET.",
        unidad: 1,
        orden: 9,
        subtema: "1.2 Evolución del desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "En la evolución de ASP.NET, ¿qué tendencia actual se observa?",
        opciones: {
            A: "Uso exclusivo de Web Forms.",
            B: "Adopción de APIs REST, aplicaciones SPA y microservicios.",
            C: "Regreso al modelo monolítico sin servicios.",
            D: "Abandono de la nube."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Hoy se usan ASP.NET Core, APIs REST, SPA y microservicios integrados con la nube como parte de la evolución del framework.",
        unidad: 1,
        orden: 10,
        subtema: "1.2 Evolución del desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué es ASP.NET dentro del ecosistema Microsoft?",
        opciones: {
            A: "Un sistema operativo.",
            B: "Un framework para construir aplicaciones web sobre .NET.",
            C: "Un gestor de bases de datos.",
            D: "Un lenguaje de programación independiente."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "ASP.NET es un framework para crear aplicaciones y servicios web sobre la plataforma .NET.",
        unidad: 1,
        orden: 11,
        subtema: "1.3 Fundamentos y características de ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál de las siguientes es una característica importante de ASP.NET?",
        opciones: {
            A: "Solo permite páginas estáticas.",
            B: "Soporta separación entre código y presentación (code-behind).",
            C: "No se integra con bases de datos.",
            D: "Solo funciona con lenguaje VB6."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP.NET permite separar la lógica de negocio en archivos de código (code-behind) y el diseño en archivos de vista.",
        unidad: 1,
        orden: 12,
        subtema: "1.3 Fundamentos y características de ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué rol juega el ciclo de vida de la página en ASP.NET Web Forms?",
        opciones: {
            A: "No tiene relevancia en el framework.",
            B: "Define eventos como Load, Init y PreRender que permiten controlar el procesamiento de la página.",
            C: "Solo se utiliza en aplicaciones de consola.",
            D: "Sirve únicamente para controlar el diseño visual."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "El ciclo de vida de la página maneja eventos que determinan en qué momento se ejecuta cada sección de código.",
        unidad: 1,
        orden: 13,
        subtema: "1.3 Fundamentos y características de ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué ventaja ofrece ASP.NET en cuanto a seguridad?",
        opciones: {
            A: "No soporta autenticación.",
            B: "Incluye mecanismos integrados de autenticación y autorización configurables.",
            C: "Solo permite usuarios anónimos.",
            D: "Impide el uso de HTTPS."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP.NET tiene soporte para autenticación y autorización, roles y políticas de acceso.",
        unidad: 1,
        orden: 14,
        subtema: "1.3 Fundamentos y características de ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál es una característica de rendimiento de ASP.NET?",
        opciones: {
            A: "No tiene caché de ningún tipo.",
            B: "Incorpora mecanismos de caché para mejorar el rendimiento de las aplicaciones.",
            C: "Solo ejecuta una petición a la vez.",
            D: "No soporta balanceo de carga."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP.NET ofrece caché de salida y otros mecanismos para optimizar el rendimiento de las aplicaciones web.",
        unidad: 1,
        orden: 15,
        subtema: "1.3 Fundamentos y características de ASP.NET",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "En un modelo cliente/servidor web, ¿qué rol desempeña el navegador?",
        opciones: {
            A: "Actúa como servidor de base de datos.",
            B: "Es el cliente que envía solicitudes HTTP al servidor.",
            C: "Compila el código del servidor.",
            D: "Gestiona los servicios web."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El navegador web es el cliente que envía peticiones al servidor y muestra las respuestas.",
        unidad: 1,
        orden: 16,
        subtema: "1.4 Tecnologías Cliente/Servidor",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué tecnología se ejecuta típicamente del lado del servidor en aplicaciones ASP.NET?",
        opciones: {
            A: "HTML puro.",
            B: "C# o VB.NET compilado en el servidor.",
            C: "JavaScript de navegador.",
            D: "Hojas de estilo CSS."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "En ASP.NET el código C# o VB.NET se ejecuta del lado del servidor y genera la respuesta para el cliente.",
        unidad: 1,
        orden: 17,
        subtema: "1.4 Tecnologías Cliente/Servidor",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál es una ventaja del modelo cliente/servidor en aplicaciones web?",
        opciones: {
            A: "No se requiere conexión a internet.",
            B: "Centraliza la lógica y los datos en el servidor, facilitando el mantenimiento.",
            C: "Obliga a tener la misma configuración en todos los clientes.",
            D: "Solo permite clientes de escritorio."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La centralización en el servidor facilita mantenimiento, seguridad y actualizaciones.",
        unidad: 1,
        orden: 18,
        subtema: "1.4 Tecnologías Cliente/Servidor",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué tipo de comunicación se usa habitualmente entre cliente y servidor en una aplicación web?",
        opciones: {
            A: "Llamadas HTTP/HTTPS.",
            B: "FTP exclusivamente.",
            C: "SNMP.",
            D: "ARP."
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Las aplicaciones web usan protocolos HTTP o HTTPS para la comunicación entre cliente y servidor.",
        unidad: 1,
        orden: 19,
        subtema: "1.4 Tecnologías Cliente/Servidor",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué describe mejor una arquitectura cliente/servidor de tres capas?",
        opciones: {
            A: "Cliente, servidor web y base de datos en una sola máquina.",
            B: "Capa de presentación, capa de lógica de negocio y capa de datos separadas.",
            C: "Tres clientes para un servidor.",
            D: "Tres servidores de bases de datos sin clientes."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "En tres capas se separan presentación, lógica de negocio y acceso a datos, cada una con responsabilidades claras.",
        unidad: 1,
        orden: 20,
        subtema: "1.4 Tecnologías Cliente/Servidor",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué es un ambiente de desarrollo integrado (IDE)?",
        opciones: {
            A: "Un sistema operativo para programadores.",
            B: "Una herramienta que integra editor de código, compilador, depurador y otras utilidades.",
            C: "Un tipo de base de datos.",
            D: "Un lenguaje de programación."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Un IDE integra diversas herramientas para facilitar el desarrollo de software en un solo entorno.",
        unidad: 1,
        orden: 21,
        subtema: "1.5 Ambientes de desarrollo",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de ambiente de desarrollo para .NET?",
        opciones: {
            A: "Visual Studio.",
            B: "Photoshop.",
            C: "Illustrator.",
            D: "Word."
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Visual Studio es el IDE típico para el desarrollo con .NET y ASP.NET.",
        unidad: 1,
        orden: 22,
        subtema: "1.5 Ambientes de desarrollo",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué funcionalidad de un ambiente de desarrollo ayuda a detectar errores mientras se escribe código?",
        opciones: {
            A: "Compilación manual.",
            B: "IntelliSense, resaltado de sintaxis y análisis en tiempo real.",
            C: "El explorador de archivos del sistema.",
            D: "El gestor de tareas del sistema operativo."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "IntelliSense y el análisis estático ayudan a detectar errores de sintaxis o tipos mientras se escribe.",
        unidad: 1,
        orden: 23,
        subtema: "1.5 Ambientes de desarrollo",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál es una ventaja de usar un solo ambiente de desarrollo para todo el ciclo de vida del software?",
        opciones: {
            A: "Obliga a usar solo un lenguaje.",
            B: "Facilita la integración de edición, compilación, pruebas y despliegue en una misma herramienta.",
            C: "Impide el control de versiones.",
            D: "Evita el uso de bibliotecas externas."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un IDE integrado simplifica el flujo de trabajo y reduce el tiempo de cambio entre herramientas.",
        unidad: 1,
        orden: 24,
        subtema: "1.5 Ambientes de desarrollo",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué característica de un ambiente de desarrollo visual ayuda a construir interfaces de usuario?",
        opciones: {
            A: "Editor de texto plano sin soporte gráfico.",
            B: "Diseñadores visuales de formularios y controles.",
            C: "Solo la línea de comandos.",
            D: "El explorador de soluciones."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los diseñadores de formularios permiten arrastrar y configurar controles de forma gráfica.",
        unidad: 1,
        orden: 25,
        subtema: "1.5 Ambientes de desarrollo",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué es el .NET Framework SDK?",
        opciones: {
            A: "Un sistema gestor de bases de datos.",
            B: "Un conjunto de herramientas, bibliotecas y compiladores para desarrollar sobre .NET.",
            C: "Un lenguaje de programación.",
            D: "Un navegador web."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El SDK incluye compiladores, bibliotecas de clases y herramientas necesarias para el desarrollo .NET.",
        unidad: 1,
        orden: 26,
        subtema: "1.6 Entorno de desarrollo .NET framework SDK",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Cuál de las siguientes opciones es una característica del .NET Framework?",
        opciones: {
            A: "No tiene garbage collector.",
            B: "Incluye una biblioteca de clases base amplia y un runtime común (CLR).",
            C: "Solo funciona en Linux.",
            D: "No soporta programación orientada a objetos."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El .NET Framework incluye la BCL y el CLR, proporcionando servicios de ejecución y bibliotecas.",
        unidad: 1,
        orden: 27,
        subtema: "1.6 Entorno de desarrollo .NET framework SDK",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué rol cumple el CLR dentro del entorno .NET?",
        opciones: {
            A: "Es un editor de texto.",
            B: "Es el entorno de ejecución que gestiona memoria, seguridad y ejecución del código .NET.",
            C: "Es un gestor de base de datos.",
            D: "Es un compilador de C++."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "El Common Language Runtime (CLR) es el motor de ejecución de aplicaciones .NET.",
        unidad: 1,
        orden: 28,
        subtema: "1.6 Entorno de desarrollo .NET framework SDK",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué comando o herramienta del SDK se utiliza para compilar aplicaciones .NET desde línea de comandos?",
        opciones: {
            A: "msbuild o csc.",
            B: "format.",
            C: "ping.",
            D: "ipconfig."
        },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Herramientas como csc y msbuild forman parte del SDK para compilar y construir proyectos .NET.",
        unidad: 1,
        orden: 29,
        subtema: "1.6 Entorno de desarrollo .NET framework SDK",
        tituloUnidad: "Introducción a la programación visual"
    },
    {
        pregunta: "¿Qué ventaja ofrece tener instalado el .NET Framework SDK en un equipo de desarrollo?",
        opciones: {
            A: "Permite ejecutar videojuegos sin tarjeta gráfica.",
            B: "Facilita la compilación, depuración y documentación de aplicaciones .NET.",
            C: "Sustituye al sistema operativo.",
            D: "Evita el uso de IDEs."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El SDK proporciona herramientas esenciales para desarrollar, compilar y depurar aplicaciones .NET.",
        unidad: 1,
        orden: 30,
        subtema: "1.6 Entorno de desarrollo .NET framework SDK",
        tituloUnidad: "Introducción a la programación visual"
    },

    // --- UNIDAD II. Programación base de C# ---
    {
        pregunta: "En C#, ¿cuál de los siguientes es un tipo de dato de valor?",
        opciones: {
            A: "string",
            B: "int",
            C: "object",
            D: "dynamic"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El tipo int es un tipo de valor en C#, mientras que string y object son tipos de referencia.",
        unidad: 2,
        orden: 31,
        subtema: "2.1 Tipos de datos, Operadores y Expresiones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué operador se utiliza en C# para la suma aritmética?",
        opciones: {
            A: "+",
            B: "++",
            C: "&",
            D: "%"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "El operador + se utiliza para sumar valores numéricos.",
        unidad: 2,
        orden: 32,
        subtema: "2.1 Tipos de datos, Operadores y Expresiones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "En C#, ¿qué representa una expresión?",
        opciones: {
            A: "Una instrucción de salto.",
            B: "Una combinación de operandos y operadores que produce un valor.",
            C: "Solo una variable.",
            D: "Un comentario en el código."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Una expresión combina operandos y operadores y se evalúa para producir un resultado.",
        unidad: 2,
        orden: 33,
        subtema: "2.1 Tipos de datos, Operadores y Expresiones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál de los siguientes es un tipo de dato de referencia en C#?",
        opciones: {
            A: "bool",
            B: "double",
            C: "string",
            D: "int"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "string es un tipo de referencia, mientras que bool, double e int son tipos de valor.",
        unidad: 2,
        orden: 34,
        subtema: "2.1 Tipos de datos, Operadores y Expresiones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué tipo de operador es '==' en C#?",
        opciones: {
            A: "Asignación",
            B: "Lógico",
            C: "Relacional o de igualdad",
            D: "Bit a bit"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "El operador == compara dos operandos y devuelve true si son iguales.",
        unidad: 2,
        orden: 35,
        subtema: "2.1 Tipos de datos, Operadores y Expresiones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál de las siguientes es una sentencia de selección en C#?",
        opciones: {
            A: "for",
            B: "if",
            C: "while",
            D: "do"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "if es una sentencia de selección; for, while y do son sentencias de iteración.",
        unidad: 2,
        orden: 36,
        subtema: "2.2 Sentencias principales del lenguaje de programación C#",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué palabra clave se utiliza para declarar una clase en C#?",
        opciones: {
            A: "class",
            B: "struct",
            C: "new",
            D: "namespace"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "La palabra clave class se usa para definir una clase.",
        unidad: 2,
        orden: 37,
        subtema: "2.2 Sentencias principales del lenguaje de programación C#",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué sentencia se utiliza en C# para repetir un bloque mientras una condición sea verdadera?",
        opciones: {
            A: "switch",
            B: "if",
            C: "while",
            D: "break"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "while repite el bloque de código mientras la condición sea verdadera.",
        unidad: 2,
        orden: 38,
        subtema: "2.2 Sentencias principales del lenguaje de programación C#",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál de las siguientes sentencias sirve para terminar anticipadamente la ejecución de un ciclo?",
        opciones: {
            A: "continue",
            B: "break",
            C: "return",
            D: "goto"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "break sale del ciclo actual, mientras que continue salta a la siguiente iteración.",
        unidad: 2,
        orden: 39,
        subtema: "2.2 Sentencias principales del lenguaje de programación C#",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué instrucción indica el final de un método y devuelve opcionalmente un valor?",
        opciones: {
            A: "break",
            B: "continue",
            C: "return",
            D: "yield"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "return finaliza la ejecución de un método y puede devolver un valor al llamador.",
        unidad: 2,
        orden: 40,
        subtema: "2.2 Sentencias principales del lenguaje de programación C#",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué palabra clave se utiliza para declarar una constante en C#?",
        opciones: {
            A: "const",
            B: "readonly",
            C: "static",
            D: "final"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "La palabra clave const declara una constante cuyo valor no puede cambiar.",
        unidad: 2,
        orden: 41,
        subtema: "2.3 Constantes",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿En qué momento debe asignarse el valor de una constante en C#?",
        opciones: {
            A: "En tiempo de ejecución.",
            B: "Al momento de la declaración.",
            C: "Nunca requiere valor.",
            D: "Después de compilar."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Una constante debe tener un valor asignado en el momento de su declaración.",
        unidad: 2,
        orden: 42,
        subtema: "2.3 Constantes",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál es una desventaja de usar demasiadas constantes literales dispersas en el código?",
        opciones: {
            A: "Mejoran la legibilidad.",
            B: "Dificultan el mantenimiento porque los valores se repiten en muchos lugares.",
            C: "Permiten más reutilización.",
            D: "Obligan a usar herencia."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Valores literales repetidos complican el mantenimiento; es mejor declararlos como constantes con nombre.",
        unidad: 2,
        orden: 43,
        subtema: "2.3 Constantes",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué diferencia principal existe entre const y readonly en C#?",
        opciones: {
            A: "const se puede cambiar en tiempo de ejecución.",
            B: "readonly solo puede asignarse en el constructor o en la declaración.",
            C: "readonly es para tipos de valor únicamente.",
            D: "No hay diferencia."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "readonly permite asignar el valor en el constructor, mientras que const requiere valor en la declaración.",
        unidad: 2,
        orden: 44,
        subtema: "2.3 Constantes",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo válido de declaración de constante?",
        opciones: {
            A: "int const PI = 3.14;",
            B: "const double PI = 3.14;",
            C: "constant double PI = 3.14;",
            D: "double PI const = 3.14;"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La sintaxis correcta es: const tipo Nombre = valor;",
        unidad: 2,
        orden: 45,
        subtema: "2.3 Constantes",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál de los siguientes operadores realiza la operación módulo en C#?",
        opciones: {
            A: "+",
            B: "-",
            C: "%",
            D: "/"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El operador % calcula el residuo de una división.",
        unidad: 2,
        orden: 46,
        subtema: "2.4 Operadores aritméticos y lógicos",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué operador lógico en C# evalúa a verdadero solo si ambas condiciones son verdaderas?",
        opciones: {
            A: "||",
            B: "&&",
            C: "!",
            D: "&"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El operador && es un AND lógico de cortocircuito.",
        unidad: 2,
        orden: 47,
        subtema: "2.4 Operadores aritméticos y lógicos",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué hace el operador lógico ! en C#?",
        opciones: {
            A: "Compara dos valores.",
            B: "Invierte el valor booleano de una expresión.",
            C: "Realiza una suma.",
            D: "Realiza una multiplicación."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El operador ! niega el valor booleano de la expresión.",
        unidad: 2,
        orden: 48,
        subtema: "2.4 Operadores aritméticos y lógicos",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál de las siguientes expresiones lógicas en C# es verdadera?",
        opciones: {
            A: "(5 > 3) && (2 > 4)",
            B: "(5 > 3) || (2 > 4)",
            C: "!(5 > 3)",
            D: "(5 == 3) && true"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "5 > 3 es verdadero, 2 > 4 es falso; con || basta que una condición sea verdadera.",
        unidad: 2,
        orden: 49,
        subtema: "2.4 Operadores aritméticos y lógicos",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué operador se utiliza para incrementar una variable en una unidad en C#?",
        opciones: {
            A: "+=",
            B: "++",
            C: "--",
            D: "*="
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El operador ++ incrementa el valor de la variable en 1.",
        unidad: 2,
        orden: 50,
        subtema: "2.4 Operadores aritméticos y lógicos",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál es la estructura de selección más sencilla en C#?",
        opciones: {
            A: "switch",
            B: "if",
            C: "for",
            D: "while"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "if permite ejecutar un bloque de código si una condición es verdadera.",
        unidad: 2,
        orden: 51,
        subtema: "2.5 Estructuras de selección",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué estructura usarías para elegir entre múltiples casos discretos de un valor?",
        opciones: {
            A: "if anidado",
            B: "switch",
            C: "while",
            D: "do-while"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "switch permite seleccionar entre varios casos según el valor de una expresión.",
        unidad: 2,
        orden: 52,
        subtema: "2.5 Estructuras de selección",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué palabra clave se utiliza para cubrir un caso por defecto en una estructura switch?",
        opciones: {
            A: "else",
            B: "case default",
            C: "default",
            D: "otherwise"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "La etiqueta default se ejecuta cuando ningún case coincide.",
        unidad: 2,
        orden: 53,
        subtema: "2.5 Estructuras de selección",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué problema puede presentar un uso excesivo de if anidados?",
        opciones: {
            A: "Mejora demasiado el rendimiento.",
            B: "Reduce la legibilidad y dificulta el mantenimiento del código.",
            C: "Impide compilar el programa.",
            D: "Hace que el programa no pueda usar ciclos."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Muchos if anidados hacen que el flujo de control sea difícil de seguir.",
        unidad: 2,
        orden: 54,
        subtema: "2.5 Estructuras de selección",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál es la forma correcta de un if-else básico en C#?",
        opciones: {
            A: "if (condicion) sentencia;",
            B: "if condicion then sentencia;",
            C: "if (condicion) { ... } else { ... }",
            D: "if condicion: ... else: ..."
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "La sintaxis de C# requiere paréntesis y llaves en if-else.",
        unidad: 2,
        orden: 55,
        subtema: "2.5 Estructuras de selección",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué palabras clave se utilizan en C# para el manejo de excepciones?",
        opciones: {
            A: "try, catch, finally",
            B: "begin, rescue, ensure",
            C: "throw, rescue, end",
            D: "if, else, switch"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "C# maneja excepciones con bloques try, catch y finally.",
        unidad: 2,
        orden: 56,
        subtema: "2.6 Manejo estructurado de excepciones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué instrucción se utiliza en C# para lanzar una excepción?",
        opciones: {
            A: "raise",
            B: "throw",
            C: "error",
            D: "exception"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La palabra clave throw lanza una excepción explícitamente.",
        unidad: 2,
        orden: 57,
        subtema: "2.6 Manejo estructurado de excepciones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál es el propósito del bloque finally en C#?",
        opciones: {
            A: "Definir la excepción.",
            B: "Ejecutar código que debe correr siempre, ocurra o no una excepción.",
            C: "Ignorar la excepción.",
            D: "Reemplazar al bloque catch."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "finally se ejecuta siempre, se lance o no una excepción, ideal para liberar recursos.",
        unidad: 2,
        orden: 58,
        subtema: "2.6 Manejo estructurado de excepciones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué tipo de excepción se lanza típicamente cuando se intenta acceder a un índice fuera de rango en un arreglo?",
        opciones: {
            A: "NullReferenceException",
            B: "IndexOutOfRangeException",
            C: "DivideByZeroException",
            D: "FormatException"
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "IndexOutOfRangeException se lanza cuando se accede a posiciones inválidas en arreglos.",
        unidad: 2,
        orden: 59,
        subtema: "2.6 Manejo estructurado de excepciones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué buena práctica se recomienda respecto al manejo de excepciones?",
        opciones: {
            A: "Atrapar todas las excepciones y ignorarlas.",
            B: "Usar bloques catch específicos y registrar la información del error.",
            C: "No usar try-catch nunca.",
            D: "Lanzar excepciones en cada línea de código."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es recomendable usar catch específicos y registrar información para facilitar el diagnóstico.",
        unidad: 2,
        orden: 60,
        subtema: "2.6 Manejo estructurado de excepciones",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué estructura repetitiva en C# es adecuada cuando conoces de antemano el número de iteraciones?",
        opciones: {
            A: "while",
            B: "do-while",
            C: "for",
            D: "if"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "for es ideal cuando se conoce el número de iteraciones.",
        unidad: 2,
        orden: 61,
        subtema: "2.7 Estructuras repetitivas",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué diferencia principal hay entre while y do-while en C#?",
        opciones: {
            A: "while no admite condiciones.",
            B: "do-while ejecuta el bloque al menos una vez antes de evaluar la condición.",
            C: "while no usa llaves.",
            D: "No hay diferencia."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "do-while evalúa la condición al final, garantizando al menos una ejecución.",
        unidad: 2,
        orden: 62,
        subtema: "2.7 Estructuras repetitivas",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Cuál de las siguientes es una forma correcta del ciclo for en C#?",
        opciones: {
            A: "for i = 0 to 10",
            B: "for (int i = 0; i < 10; i++)",
            C: "for (i < 10)",
            D: "for (int i; i++; i < 10)"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La forma típica es for (inicialización; condición; incremento).",
        unidad: 2,
        orden: 63,
        subtema: "2.7 Estructuras repetitivas",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué instrucción se usa para saltar directamente a la siguiente iteración de un ciclo?",
        opciones: {
            A: "break",
            B: "continue",
            C: "return",
            D: "goto"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "continue omite el resto del bloque e inicia la siguiente iteración del ciclo.",
        unidad: 2,
        orden: 64,
        subtema: "2.7 Estructuras repetitivas",
        tituloUnidad: "Programación base de C#"
    },
    {
        pregunta: "¿Qué riesgo existe al usar ciclos sin una condición de finalización adecuada?",
        opciones: {
            A: "Se mejora el rendimiento.",
            B: "Se puede generar un ciclo infinito y bloquear el programa.",
            C: "Se evita consumir memoria.",
            D: "No hay riesgo."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un ciclo sin condición de salida puede quedarse ejecutándose indefinidamente.",
        unidad: 2,
        orden: 65,
        subtema: "2.7 Estructuras repetitivas",
        tituloUnidad: "Programación base de C#"
    },

    // --- UNIDAD III. ASP.NET ---
    {
        pregunta: "¿Qué se entiende por interfaz de usuario en una aplicación web ASP.NET?",
        opciones: {
            A: "El código C# del servidor.",
            B: "La parte visible con la que interactúa el usuario, compuesta por páginas y controles.",
            C: "El servidor de base de datos.",
            D: "El sistema operativo del servidor."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La interfaz de usuario es la capa de presentación con la que el usuario interactúa.",
        unidad: 3,
        orden: 66,
        subtema: "3.1 Interfaz de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Cuál es un objetivo principal del diseño de la interfaz de usuario?",
        opciones: {
            A: "Ocultar la información al usuario.",
            B: "Facilitar la interacción, siendo clara, usable y consistente.",
            C: "Aumentar la complejidad visual.",
            D: "Eliminar la navegación."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La interfaz debe ser usable y comprensible para el usuario final.",
        unidad: 3,
        orden: 67,
        subtema: "3.1 Interfaz de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Cuál de los siguientes elementos pertenece a la interfaz de usuario?",
        opciones: {
            A: "Tablas en la base de datos.",
            B: "Formularios, botones y cuadros de texto.",
            C: "Servicios de Windows.",
            D: "El CLR."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Formularios y controles visuales forman parte de la capa de interfaz.",
        unidad: 3,
        orden: 68,
        subtema: "3.1 Interfaz de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué buena práctica se recomienda al diseñar la interfaz de usuario?",
        opciones: {
            A: "Sobrecargar la pantalla con mucha información.",
            B: "Usar una navegación clara y agrupar elementos relacionados.",
            C: "Usar colores y fuentes aleatorias.",
            D: "Evitar mensajes de ayuda."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Una interfaz organizada y clara mejora la experiencia del usuario.",
        unidad: 3,
        orden: 69,
        subtema: "3.1 Interfaz de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué factor es importante considerar al diseñar la interfaz en aplicaciones web responsivas?",
        opciones: {
            A: "Solo el tamaño de pantalla de escritorio.",
            B: "La adaptación a diferentes dispositivos y resoluciones.",
            C: "Ignorar los móviles.",
            D: "Eliminar las hojas de estilo."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La interfaz debe adaptarse a distintas pantallas, especialmente móviles.",
        unidad: 3,
        orden: 70,
        subtema: "3.1 Interfaz de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "En ASP.NET Web Forms, ¿qué representa un formulario web (.aspx)?",
        opciones: {
            A: "Una clase de base de datos.",
            B: "Una página que define la interfaz y el comportamiento para el usuario.",
            C: "Un archivo de configuración.",
            D: "Un servicio de red."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La página .aspx representa un formulario web con controles y lógica asociada.",
        unidad: 3,
        orden: 71,
        subtema: "3.2 Formulario web, instanciación, invocación.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué archivo suele contener la lógica de un formulario web en ASP.NET Web Forms?",
        opciones: {
            A: "web.config",
            B: "Global.asax",
            C: "El archivo code-behind (.aspx.cs).",
            D: "appsettings.json"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "La lógica se implementa en el archivo code-behind de la página.",
        unidad: 3,
        orden: 72,
        subtema: "3.2 Formulario web, instanciación, invocación.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Cómo se instancia un formulario web en ASP.NET desde el navegador?",
        opciones: {
            A: "Mediante una petición HTTP a la URL del formulario.",
            B: "Con un comando de consola.",
            C: "Compilando manualmente el archivo .cs.",
            D: "No es posible instanciar formularios web."
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "El navegador solicita la URL de la página y el servidor procesa la instancia.",
        unidad: 3,
        orden: 73,
        subtema: "3.2 Formulario web, instanciación, invocación.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué evento de un formulario web se ejecuta típicamente cuando la página se carga por primera vez?",
        opciones: {
            A: "Page_Load",
            B: "Page_Unload",
            C: "Form_Closed",
            D: "Main"
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Page_Load es un evento clave del ciclo de vida de la página.",
        unidad: 3,
        orden: 74,
        subtema: "3.2 Formulario web, instanciación, invocación.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué sucede al invocar un formulario web mediante un enlace o botón de navegación?",
        opciones: {
            A: "Se ejecuta código en el cliente únicamente.",
            B: "Se envía una nueva solicitud al servidor que procesa la página solicitada.",
            C: "Se compila el servidor web.",
            D: "No se vuelve a ejecutar el ciclo de vida de la página."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Cada navegación a una página implica una nueva solicitud y ejecución del ciclo de vida.",
        unidad: 3,
        orden: 75,
        subtema: "3.2 Formulario web, instanciación, invocación.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué compone principalmente la interfaz gráfica de usuario en ASP.NET Web Forms?",
        opciones: {
            A: "Clases de acceso a datos.",
            B: "Controles web como Label, TextBox, Button y GridView.",
            C: "Servicios Windows.",
            D: "Tablas de la base de datos."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los controles web construyen la interfaz gráfica de usuario en la página.",
        unidad: 3,
        orden: 76,
        subtema: "3.3 Interfaz gráfica de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué característica diferencia a un control web de ASP.NET de un simple elemento HTML?",
        opciones: {
            A: "No puede generar HTML.",
            B: "Puede tener propiedades y eventos manejados en el servidor.",
            C: "No se puede estilizar.",
            D: "Siempre es estático."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los controles ASP.NET exponen propiedades y eventos que se procesan en el servidor.",
        unidad: 3,
        orden: 77,
        subtema: "3.3 Interfaz gráfica de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué es importante al construir una interfaz gráfica para que sea accesible?",
        opciones: {
            A: "Usar solo colores brillantes.",
            B: "Proporcionar etiquetas, textos alternativos y navegación clara.",
            C: "Eliminar todos los textos.",
            D: "Evitar atajos de teclado."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La accesibilidad requiere etiquetas, textos alternativos y estructura adecuada.",
        unidad: 3,
        orden: 78,
        subtema: "3.3 Interfaz gráfica de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "En la interfaz gráfica, ¿qué control se usa usualmente para mostrar texto no editable?",
        opciones: {
            A: "TextBox",
            B: "Label",
            C: "Button",
            D: "CheckBox"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Label se utiliza para mostrar textos descriptivos o resultados.",
        unidad: 3,
        orden: 79,
        subtema: "3.3 Interfaz gráfica de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué se debe evitar en una interfaz gráfica bien diseñada?",
        opciones: {
            A: "Mensajes de error claros.",
            B: "Retroalimentación al usuario.",
            C: "Sobrecarga visual y demasiados controles sin agrupar.",
            D: "Controles alineados."
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "La sobrecarga visual dificulta que el usuario identifique las acciones principales.",
        unidad: 3,
        orden: 80,
        subtema: "3.3 Interfaz gráfica de usuario",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué propiedad de un control Button en ASP.NET se usa para cambiar el texto que muestra?",
        opciones: {
            A: "ID",
            B: "Text",
            C: "Visible",
            D: "Enabled"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La propiedad Text define el texto visible en muchos controles.",
        unidad: 3,
        orden: 81,
        subtema: "3.4 Propiedades y eventos de los controles comunes (Botones, TextBox, Etiquetas, etc)",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué evento se dispara al hacer clic en un Button en ASP.NET Web Forms?",
        opciones: {
            A: "Page_Load",
            B: "Click",
            C: "TextChanged",
            D: "Init"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El evento Click se ejecuta cuando el usuario hace clic en el botón.",
        unidad: 3,
        orden: 82,
        subtema: "3.4 Propiedades y eventos de los controles comunes (Botones, TextBox, Etiquetas, etc)",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué propiedad de un TextBox controla si el usuario puede escribir en él?",
        opciones: {
            A: "ReadOnly",
            B: "Enabled siempre en true",
            C: "TextMode",
            D: "AutoPostBack"
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "ReadOnly true impide la edición, aunque el control siga visible.",
        unidad: 3,
        orden: 83,
        subtema: "3.4 Propiedades y eventos de los controles comunes (Botones, TextBox, Etiquetas, etc)",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué propiedad común controla la visibilidad de un control en ASP.NET?",
        opciones: {
            A: "Enabled",
            B: "ID",
            C: "Visible",
            D: "ToolTip"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Visible determina si el control se renderiza o no.",
        unidad: 3,
        orden: 84,
        subtema: "3.4 Propiedades y eventos de los controles comunes (Botones, TextBox, Etiquetas, etc)",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué evento de TextBox se puede usar para reaccionar cuando el texto cambia y se envía al servidor?",
        opciones: {
            A: "Click",
            B: "TextChanged",
            C: "Load",
            D: "Unload"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "TextChanged se lanza cuando el texto cambia y se produce un postback.",
        unidad: 3,
        orden: 85,
        subtema: "3.4 Propiedades y eventos de los controles comunes (Botones, TextBox, Etiquetas, etc)",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Cuál es el propósito principal de un control contenedor como Panel en ASP.NET?",
        opciones: {
            A: "Almacenar datos en memoria.",
            B: "Agrupar otros controles para organizarlos y aplicar propiedades comunes.",
            C: "Conectarse a la base de datos.",
            D: "Ejecutar consultas SQL."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los contenedores agrupan controles para gestionar diseño y propiedades.",
        unidad: 3,
        orden: 86,
        subtema: "3.5 Propiedades de los contenedores más comunes",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué propiedad de un contenedor influye en su comportamiento de diseño y disposición?",
        opciones: {
            A: "CssClass",
            B: "CommandName",
            C: "ValidationGroup",
            D: "Text"
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "CssClass permite aplicar estilos CSS que controlan la disposición del contenedor.",
        unidad: 3,
        orden: 87,
        subtema: "3.5 Propiedades de los contenedores más comunes",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué contenedor se utiliza comúnmente para definir regiones reutilizables en una página maestra?",
        opciones: {
            A: "ContentPlaceHolder",
            B: "Label",
            C: "TextBox",
            D: "Button"
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "ContentPlaceHolder define regiones donde el contenido de las páginas de contenido será insertado.",
        unidad: 3,
        orden: 88,
        subtema: "3.5 Propiedades de los contenedores más comunes",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué propiedad de un contenedor permite mostrar u ocultar varios controles a la vez?",
        opciones: {
            A: "Visible",
            B: "Text",
            C: "ToolTip",
            D: "TabIndex"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Al cambiar Visible del contenedor, se afectan también sus controles internos.",
        unidad: 3,
        orden: 89,
        subtema: "3.5 Propiedades de los contenedores más comunes",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué ventaja tiene usar contenedores para organizar la interfaz?",
        opciones: {
            A: "Disminuye la reutilización.",
            B: "Permite aplicar estilos y comportamiento de forma coherente a grupos de controles.",
            C: "Impide el uso de hojas de estilo.",
            D: "Obliga a poner todo en una sola página."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los contenedores facilitan la organización visual y lógica de la interfaz.",
        unidad: 3,
        orden: 90,
        subtema: "3.5 Propiedades de los contenedores más comunes",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué control de ASP.NET se utiliza comúnmente para crear menús de navegación jerárquicos?",
        opciones: {
            A: "Menu",
            B: "Label",
            C: "TextBox",
            D: "GridView"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "El control Menu permite definir elementos jerárquicos para la navegación.",
        unidad: 3,
        orden: 91,
        subtema: "3.6 Propiedades y eventos de los controles para creación de menús.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué propiedad de un control de menú define los elementos que lo componen?",
        opciones: {
            A: "Items",
            B: "Text",
            C: "CommandArgument",
            D: "Visible"
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "La colección Items contiene los elementos del menú.",
        unidad: 3,
        orden: 92,
        subtema: "3.6 Propiedades y eventos de los controles para creación de menús.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué evento se dispara al seleccionar un elemento de menú?",
        opciones: {
            A: "Click",
            B: "MenuItemClick",
            C: "SelectedIndexChanged",
            D: "Load"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "MenuItemClick se usa para responder a la selección de un elemento.",
        unidad: 3,
        orden: 93,
        subtema: "3.6 Propiedades y eventos de los controles para creación de menús.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué propiedad de un ítem de menú se usa para definir la URL a la que navegará?",
        opciones: {
            A: "Text",
            B: "NavigateUrl",
            C: "Value",
            D: "ToolTip"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "NavigateUrl especifica la dirección a la que apunta el elemento del menú.",
        unidad: 3,
        orden: 94,
        subtema: "3.6 Propiedades y eventos de los controles para creación de menús.",
        tituloUnidad: "ASP.NET"
    },
    {
        pregunta: "¿Qué buena práctica se recomienda al diseñar menús de navegación?",
        opciones: {
            A: "Crear menús muy profundos y complejos.",
            B: "Usar nombres claros y pocos niveles para facilitar la navegación.",
            C: "Cambiar el orden de los ítems en cada carga.",
            D: "No indicar al usuario en qué sección se encuentra."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La navegación debe ser sencilla, con nombres claros y niveles razonables.",
        unidad: 3,
        orden: 95,
        subtema: "3.6 Propiedades y eventos de los controles para creación de menús.",
        tituloUnidad: "ASP.NET"
    },

    // --- UNIDAD IV. Desarrollo de la aplicación ---
    {
        pregunta: "¿Qué describe mejor el modelo de desarrollo de aplicaciones ASP.NET?",
        opciones: {
            A: "Aplicaciones de escritorio únicamente.",
            B: "Aplicaciones web con separación entre presentación, lógica y datos.",
            C: "Solo aplicaciones móviles.",
            D: "Scripts ejecutados en el cliente únicamente."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP.NET promueve la separación de capas para facilitar el mantenimiento y la escalabilidad.",
        unidad: 4,
        orden: 96,
        subtema: "4.1 Modelo de desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué modelo de arquitectura se usa frecuentemente con ASP.NET para separar responsabilidades?",
        opciones: {
            A: "Monolito sin capas.",
            B: "MVC (Modelo-Vista-Controlador).",
            C: "Solo cliente ligero.",
            D: "SOA únicamente."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ASP.NET MVC y ASP.NET Core utilizan el patrón Modelo-Vista-Controlador.",
        unidad: 4,
        orden: 97,
        subtema: "4.1 Modelo de desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál es una ventaja del modelo por capas en ASP.NET?",
        opciones: {
            A: "Aumenta la dependencia entre módulos.",
            B: "Permite cambiar la capa de datos sin modificar la interfaz de usuario.",
            C: "Impide realizar pruebas unitarias.",
            D: "Solo sirve para proyectos pequeños."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "La separación de capas permite modificar o reemplazar la capa de datos sin afectar la presentación.",
        unidad: 4,
        orden: 98,
        subtema: "4.1 Modelo de desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué capa en un modelo típico ASP.NET se encarga de la lógica del negocio?",
        opciones: {
            A: "Capa de presentación.",
            B: "Capa de acceso a datos.",
            C: "Capa de negocio o servicios.",
            D: "Capa de sistema operativo."
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "La capa de negocio implementa las reglas y procesos del dominio.",
        unidad: 4,
        orden: 99,
        subtema: "4.1 Modelo de desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "En un modelo de desarrollo ASP.NET, ¿qué componente suele exponer servicios a clientes externos?",
        opciones: {
            A: "Clases de entidad.",
            B: "Controladores de API o servicios web.",
            C: "Controles Label.",
            D: "Archivos CSS."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Los controladores de API o servicios web exponen endpoints consumidos por clientes externos.",
        unidad: 4,
        orden: 100,
        subtema: "4.1 Modelo de desarrollo de aplicaciones ASP.NET",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué opción se selecciona típicamente en Visual Studio para crear un nuevo proyecto ASP.NET con C#?",
        opciones: {
            A: "Console App (.NET)",
            B: "ASP.NET Web Application o ASP.NET Core Web App.",
            C: "Class Library",
            D: "WPF Application"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La plantilla de proyecto web ASP.NET permite crear aplicaciones web con C#.",
        unidad: 4,
        orden: 101,
        subtema: "4.2 Creación de un proyecto Web con ASP.NET en Visual Studio y lenguaje C#.",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "Al crear un proyecto ASP.NET en Visual Studio, ¿qué archivo suele definir la configuración principal en ASP.NET Core?",
        opciones: {
            A: "Program.cs y appsettings.json",
            B: "index.html",
            C: "Global.asax",
            D: "Main.cs"
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "En ASP.NET Core, Program.cs y appsettings.json contienen configuración importante.",
        unidad: 4,
        orden: 102,
        subtema: "4.2 Creación de un proyecto Web con ASP.NET en Visual Studio y lenguaje C#.",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué ventaja ofrece Visual Studio para la creación de proyectos ASP.NET?",
        opciones: {
            A: "No permite plantillas.",
            B: "Incluye plantillas, asistentes y configuración inicial automática.",
            C: "Obliga a crear todo manualmente.",
            D: "No soporta depuración."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Visual Studio automatiza gran parte del trabajo inicial con plantillas y asistentes.",
        unidad: 4,
        orden: 103,
        subtema: "4.2 Creación de un proyecto Web con ASP.NET en Visual Studio y lenguaje C#.",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué componente define la estructura de carpetas, referencias y archivos del proyecto en Visual Studio?",
        opciones: {
            A: "Explorador de soluciones.",
            B: "Ventana de errores.",
            C: "Propiedades del proyecto.",
            D: "Gestor de servidores."
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "El Explorador de soluciones muestra y gestiona la estructura del proyecto.",
        unidad: 4,
        orden: 104,
        subtema: "4.2 Creación de un proyecto Web con ASP.NET en Visual Studio y lenguaje C#.",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué debe configurarse correctamente al crear el proyecto para que la aplicación se ejecute?",
        opciones: {
            A: "El tema de Windows.",
            B: "El servidor web de desarrollo y el puerto de escucha.",
            C: "El color del editor.",
            D: "El fondo de escritorio."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La configuración del servidor (IIS Express, Kestrel) y el puerto son necesarios para ejecutar la aplicación.",
        unidad: 4,
        orden: 105,
        subtema: "4.2 Creación de un proyecto Web con ASP.NET en Visual Studio y lenguaje C#.",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué son las páginas maestras (Master Pages) en ASP.NET Web Forms?",
        opciones: {
            A: "Páginas que contienen solo código C#.",
            B: "Plantillas que definen diseño común para múltiples páginas de contenido.",
            C: "Archivos de configuración.",
            D: "Páginas de error."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las Master Pages permiten definir un diseño común y reutilizable.",
        unidad: 4,
        orden: 106,
        subtema: "4.3 Páginas maestras",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué control se utiliza dentro de una página maestra para definir regiones modificables?",
        opciones: {
            A: "ContentPlaceHolder",
            B: "Panel",
            C: "Literal",
            D: "GridView"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "ContentPlaceHolder define zonas que las páginas de contenido pueden rellenar.",
        unidad: 4,
        orden: 107,
        subtema: "4.3 Páginas maestras",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál es una ventaja de usar páginas maestras?",
        opciones: {
            A: "Duplicar el diseño en cada página.",
            B: "Permitir un diseño consistente y mantenimiento centralizado.",
            C: "Impedir cambios globales.",
            D: "Solo sirve para proyectos muy pequeños."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Una Master Page permite definir encabezados, menús y pie de página comunes.",
        unidad: 4,
        orden: 108,
        subtema: "4.3 Páginas maestras",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cómo se asocia una página de contenido a una página maestra en ASP.NET Web Forms?",
        opciones: {
            A: "Mediante herencia de clases.",
            B: "Especificando MasterPageFile en la directiva @Page.",
            C: "Copiando y pegando el HTML.",
            D: "No es posible asociarlas."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "La directiva @Page incluye el atributo MasterPageFile para indicar la Master Page.",
        unidad: 4,
        orden: 109,
        subtema: "4.3 Páginas maestras",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué elemento de la página maestra suele contener el menú principal de navegación?",
        opciones: {
            A: "Un ContentPlaceHolder secundario.",
            B: "Una sección fija del diseño, como el encabezado.",
            C: "Un GridView.",
            D: "El pie de página solamente."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Menús y encabezados se colocan en secciones fijas para mantener consistencia.",
        unidad: 4,
        orden: 110,
        subtema: "4.3 Páginas maestras",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál es el propósito principal de los formularios web en ASP.NET?",
        opciones: {
            A: "Mostrar únicamente datos estáticos.",
            B: "Capturar y enviar datos ingresados por el usuario al servidor.",
            C: "Modificar el sistema operativo.",
            D: "Crear tablas de base de datos."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los formularios sirven para recoger datos del usuario y enviarlos al servidor.",
        unidad: 4,
        orden: 111,
        subtema: "4.4 Formularios en Web",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "En ASP.NET Web Forms, ¿qué control se usa comúnmente para crear un formulario con controles de servidor?",
        opciones: {
            A: "<form runat=\"server\">",
            B: "<div>",
            C: "<span>",
            D: "<section>"
        },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "El formulario con runat=\"server\" permite manejar eventos en el servidor.",
        unidad: 4,
        orden: 112,
        subtema: "4.4 Formularios en Web",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué evento se dispara al enviar el formulario al servidor en Web Forms?",
        opciones: {
            A: "Page_Init",
            B: "Page_Load en postback y eventos de controles como Button.Click",
            C: "Main",
            D: "Form_Closed"
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Al hacer postback se ejecuta de nuevo el ciclo de vida, incluyendo Page_Load y eventos de controles.",
        unidad: 4,
        orden: 113,
        subtema: "4.4 Formularios en Web",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué atributo HTML debe tener un formulario ASP.NET para que el servidor lo reconozca como formulario de servidor?",
        opciones: {
            A: "name=\"server\"",
            B: "runat=\"server\"",
            C: "id=\"form1\"",
            D: "type=\"server\""
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "runat=\"server\" indica que el formulario y sus controles serán manejados en el servidor.",
        unidad: 4,
        orden: 114,
        subtema: "4.4 Formularios en Web",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué buena práctica debe considerarse al diseñar formularios web?",
        opciones: {
            A: "No validar los datos.",
            B: "Organizar campos por secciones lógicas y solicitar solo información necesaria.",
            C: "Pedir la mayor cantidad de datos posible.",
            D: "No mostrar mensajes de error."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Formularios claros y concisos mejoran la experiencia de usuario y reducen errores.",
        unidad: 4,
        orden: 115,
        subtema: "4.4 Formularios en Web",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Por qué es importante validar los datos de entrada en formularios web?",
        opciones: {
            A: "Para hacer más lento el sistema.",
            B: "Para garantizar integridad de datos y seguridad del sistema.",
            C: "Para evitar usar bases de datos.",
            D: "Para no mostrar errores."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La validación evita datos incorrectos o maliciosos que afecten al sistema.",
        unidad: 4,
        orden: 116,
        subtema: "4.5 Validaciones de entrada de datos",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué tipo de datos debe validarse típicamente en un formulario?",
        opciones: {
            A: "Solo los campos opcionales.",
            B: "Solo campos numéricos.",
            C: "Todos los campos relevantes, como correos, números y fechas.",
            D: "Ningún campo."
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Todos los datos relevantes deben validarse para garantizar su formato y coherencia.",
        unidad: 4,
        orden: 117,
        subtema: "4.5 Validaciones de entrada de datos",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál es un ejemplo de validación de rango en un formulario?",
        opciones: {
            A: "Verificar que el campo no esté vacío.",
            B: "Verificar que la edad esté entre 18 y 65 años.",
            C: "Verificar que el texto tenga formato de correo.",
            D: "Verificar que dos contraseñas coincidan."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Una validación de rango comprueba que el valor esté dentro de un intervalo permitido.",
        unidad: 4,
        orden: 118,
        subtema: "4.5 Validaciones de entrada de datos",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué posible consecuencia puede tener un formulario sin validaciones?",
        opciones: {
            A: "Mejora la seguridad.",
            B: "Permite inyección de datos erróneos o maliciosos.",
            C: "Evita errores en la base de datos.",
            D: "No tiene impacto."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Sin validación pueden entrar datos incorrectos o ataques como inyección SQL.",
        unidad: 4,
        orden: 119,
        subtema: "4.5 Validaciones de entrada de datos",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué validación debe hacerse incluso si ya se validó en el lado del cliente?",
        opciones: {
            A: "Ninguna, es suficiente con el cliente.",
            B: "Validación en el servidor.",
            C: "Solo en la interfaz.",
            D: "Solo en la base de datos."
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Siempre se debe validar en el servidor, ya que el cliente puede ser manipulado.",
        unidad: 4,
        orden: 120,
        subtema: "4.5 Validaciones de entrada de datos",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué tecnología se usa comúnmente para validaciones del lado del cliente?",
        opciones: {
            A: "C# en el servidor.",
            B: "JavaScript ejecutado en el navegador.",
            C: "Consultas SQL.",
            D: "Servicios Windows."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "JavaScript permite validar datos antes de enviarlos al servidor.",
        unidad: 4,
        orden: 121,
        subtema: "4.5.1 Validaciones del lado del cliente",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál es una ventaja de la validación del lado del cliente?",
        opciones: {
            A: "Aumenta el tráfico al servidor.",
            B: "Proporciona retroalimentación rápida al usuario sin recargar la página.",
            C: "Sustituye completamente la validación del servidor.",
            D: "Es más segura que la del servidor."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El usuario recibe mensajes inmediatos sin necesidad de postback.",
        unidad: 4,
        orden: 122,
        subtema: "4.5.1 Validaciones del lado del cliente",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué limitación importante tiene la validación del lado del cliente?",
        opciones: {
            A: "No puede usarse en navegadores modernos.",
            B: "Puede ser deshabilitada o manipulada por el usuario.",
            C: "Genera excepciones en el servidor.",
            D: "Impide el uso de estilos CSS."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El usuario puede desactivar JavaScript o alterar el código, por lo que no es confiable para seguridad.",
        unidad: 4,
        orden: 123,
        subtema: "4.5.1 Validaciones del lado del cliente",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué llibrerías suelen apoyar las validaciones del lado del cliente en formularios modernos?",
        opciones: {
            A: "jQuery Validation o frameworks como Angular/React.",
            B: "ADO.NET exclusivamente.",
            C: "Entity Framework.",
            D: "IIS Manager."
        },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Existen librerías específicas para manejar reglas de validación en el cliente.",
        unidad: 4,
        orden: 124,
        subtema: "4.5.1 Validaciones del lado del cliente",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué tipo de validación es ideal para campos que requieren formato específico, como correos?",
        opciones: {
            A: "Validación de rango.",
            B: "Validación mediante expresiones regulares.",
            C: "Validación de existencia.",
            D: "Validación de integridad referencial."
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las expresiones regulares permiten verificar patrones como correos y teléfonos.",
        unidad: 4,
        orden: 125,
        subtema: "4.5.1 Validaciones del lado del cliente",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Dónde se ejecuta la validación del lado del servidor?",
        opciones: {
            A: "En el navegador.",
            B: "En el servidor web donde corre la aplicación.",
            C: "En la base de datos únicamente.",
            D: "En el sistema operativo del cliente."
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La validación del lado del servidor se ejecuta en el servidor donde se aloja la aplicación.",
        unidad: 4,
        orden: 126,
        subtema: "4.5.2 Validaciones del lado del servidor",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál es una característica clave de las validaciones del lado del servidor en una aplicación ASP.NET?",
        opciones: {
            A: "Se ejecutan únicamente en el navegador del usuario",
            B: "Requieren siempre JavaScript habilitado",
            C: "Se realizan en el servidor antes de procesar la lógica de negocio",
            D: "Solo muestran mensajes de error en el cliente"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Las validaciones del lado del servidor se ejecutan en el servidor cuando el formulario es enviado, antes de ejecutar la lógica de negocio o acceder a la base de datos. No dependen del navegador ni de JavaScript.",
        unidad: 4,
        orden: 127,
        subtema: "4.5.2 Validaciones del lado del servidor",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué sucede si solo se implementan validaciones del lado del cliente y el usuario las desactiva?",
        opciones: {
            A: "La aplicación sigue protegida por defecto",
            B: "El servidor rechazará automáticamente cualquier petición",
            C: "Los datos pueden llegar inválidos o maliciosos al servidor",
            D: "El formulario no puede enviarse nunca"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Si solo se valida en el cliente, el usuario puede desactivar o manipular esas validaciones, permitiendo que datos inválidos o maliciosos lleguen al servidor. Por eso es indispensable validar también en el servidor.",
        unidad: 4,
        orden: 128,
        subtema: "4.5.2 Validaciones del lado del servidor",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "En ASP.NET Web Forms, ¿cuál es una forma común de realizar validaciones del lado del servidor?",
        opciones: {
            A: "Usar únicamente funciones JavaScript",
            B: "Revisar los valores en el evento Page_Load sin condiciones",
            C: "Verificar Page.IsValid después de ejecutar los validadores",
            D: "Validar solo en el constructor de la página"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "En ASP.NET Web Forms se utilizan controles validadores y, tras ejecutar la validación, se revisa la propiedad Page.IsValid para saber si el formulario es válido antes de continuar con el procesamiento.",
        unidad: 4,
        orden: 129,
        subtema: "4.5.2 Validaciones del lado del servidor",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál de las siguientes opciones representa una buena práctica en validaciones del lado del servidor?",
        opciones: {
            A: "Aceptar siempre los datos si pasaron la validación del cliente",
            B: "Validar solo campos obligatorios y no rangos de valores",
            C: "Tratar cualquier dato de entrada como no confiable",
            D: "Evitar mensajes de error detallados para el usuario"
        },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "En el servidor se debe considerar toda entrada como no confiable, validando tipos, rangos y formatos. Esto ayuda a prevenir inyecciones y otros ataques independientemente de la validación del cliente.",
        unidad: 4,
        orden: 130,
        subtema: "4.5.2 Validaciones del lado del servidor",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué tipo de ataques se reduce principalmente al aplicar validaciones robustas en el lado del servidor?",
        opciones: {
            A: "Ataques de fuerza bruta de contraseñas",
            B: "Ataques de inyección (SQL Injection, XSS)",
            C: "Ataques de denegación de servicio (DoS)",
            D: "Ataques a nivel de red (sniffing)"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las validaciones del lado del servidor permiten filtrar entradas peligrosas, minimizando los ataques de inyección como SQL Injection y XSS, al impedir que datos malformados se usen directamente en consultas o salidas.",
        unidad: 4,
        orden: 131,
        subtema: "4.5.2 Validaciones del lado del servidor",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de crear controles de usuario en ASP.NET?",
        opciones: {
            A: "Reemplazar completamente las páginas maestras",
            B: "Encapsular funcionalidad reutilizable en una interfaz propia",
            C: "Evitar el uso de CSS en el proyecto",
            D: "Deshabilitar la validación del lado del servidor"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los controles de usuario permiten agrupar interfaz y lógica común en un componente reutilizable, facilitando la consistencia y mantenimiento en distintas partes de la aplicación.",
        unidad: 4,
        orden: 132,
        subtema: "4.6 Creación de controles de usuario",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Cuál de las siguientes situaciones justifica mejor la creación de un control de usuario?",
        opciones: {
            A: "Se necesita un diseño distinto en cada página",
            B: "Se repetirá el mismo bloque de interfaz y lógica en varias páginas",
            C: "Se desea almacenar datos en una tabla adicional",
            D: "Se quiere cambiar el tema visual del sitio"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Cuando un mismo conjunto de controles y lógica se repite en varias páginas, un control de usuario permite encapsularlo y reutilizarlo, evitando duplicación de código.",
        unidad: 4,
        orden: 133,
        subtema: "4.6 Creación de controles de usuario",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué archivo se genera típicamente al crear un control de usuario en ASP.NET Web Forms?",
        opciones: {
            A: "Archivo con extensión .aspx",
            B: "Archivo con extensión .csproj",
            C: "Archivo con extensión .ascx",
            D: "Archivo con extensión .master"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Los controles de usuario en ASP.NET Web Forms se definen en archivos con extensión .ascx, que contienen el marcado y el código asociado del control.",
        unidad: 4,
        orden: 134,
        subtema: "4.6 Creación de controles de usuario",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "Al diseñar un control de usuario, ¿qué es importante para facilitar su reutilización?",
        opciones: {
            A: "Usar nombres de propiedades genéricos e imprecisos",
            B: "Exponer propiedades y eventos claros para su configuración",
            C: "Evitar cualquier tipo de parametrización",
            D: "Vincularlo rígidamente a una sola página"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un control de usuario reutilizable debe exponer propiedades y eventos bien definidos que permitan configurarlo y responder a su comportamiento desde diferentes páginas.",
        unidad: 4,
        orden: 135,
        subtema: "4.6 Creación de controles de usuario",
        tituloUnidad: "Desarrollo de la aplicación"
    },
    {
        pregunta: "¿Qué ventaja aporta el uso de controles de usuario a la mantenibilidad del proyecto?",
        opciones: {
            A: "Disminuye la necesidad de pruebas",
            B: "Permite aplicar cambios en un solo lugar para múltiples páginas",
            C: "Impide modificar estilos globales",
            D: "Obliga a duplicar la lógica en cada página"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Al encapsular funcionalidad en un control de usuario, una modificación realizada en el control se refleja en todas las páginas que lo utilizan, reduciendo esfuerzo y errores.",
        unidad: 4,
        orden: 136,
        subtema: "4.6 Creación de controles de usuario",
        tituloUnidad: "Desarrollo de la aplicación"
    },

    // --- UNIDAD V. Base de datos en las aplicaciones Web ---
    {
        pregunta: "¿Qué describe mejor a ADO.NET en el contexto de aplicaciones ASP.NET?",
        opciones: {
            A: "Un sistema operativo para servidores",
            B: "Un framework para estilos CSS",
            C: "Un conjunto de clases para acceso a datos",
            D: "Un motor de base de datos relacional"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "ADO.NET es un conjunto de clases de .NET diseñado para facilitar el acceso y la manipulación de datos en distintas fuentes, como bases de datos SQL Server.",
        unidad: 5,
        orden: 137,
        subtema: "5.1 Componentes ADO.NET",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál es una característica importante del modelo de desconexión de ADO.NET?",
        opciones: {
            A: "Mantiene la conexión abierta durante toda la vida de la aplicación",
            B: "Utiliza objetos como DataSet para trabajar sin conexión continua",
            C: "Sólo permite operaciones de lectura",
            D: "Solo funciona con bases de datos Oracle"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ADO.NET permite trabajar en modo desconectado usando estructuras como DataSet que almacenan los datos en memoria, evitando mantener la conexión abierta.",
        unidad: 5,
        orden: 138,
        subtema: "5.1 Componentes ADO.NET",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un proveedor de datos mencionado para ADO.NET?",
        opciones: {
            A: "SQL Server",
            B: "OLE DB",
            C: "Oracle",
            D: "HTML5"
        },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "HTML5 es un estándar de marcado para la web, no un proveedor de datos. Los proveedores listados incluyen SQL Server, OLE DB, Oracle y ODBC.",
        unidad: 5,
        orden: 139,
        subtema: "5.2 Proveedores de datos (SQL Server, OLE DB, Oracle y ODBC).",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué rol cumple el proveedor de datos en ADO.NET?",
        opciones: {
            A: "Define el diseño de la interfaz gráfica",
            B: "Gestiona la comunicación específica con un tipo de base de datos",
            C: "Compila el proyecto ASP.NET",
            D: "Encripta automáticamente todos los datos"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un proveedor de datos encapsula la lógica de conexión y comandos para un tipo específico de motor de base de datos, como SQL Server u Oracle.",
        unidad: 5,
        orden: 140,
        subtema: "5.2 Proveedores de datos (SQL Server, OLE DB, Oracle y ODBC).",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál de las siguientes clases forma parte de las clases que componen un proveedor de datos en ADO.NET?",
        opciones: {
            A: "HttpContext",
            B: "SqlConnection",
            C: "ViewState",
            D: "HtmlTextWriter"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "SqlConnection es una clase típica de ADO.NET usada por el proveedor de datos de SQL Server para manejar conexiones a la base de datos.",
        unidad: 5,
        orden: 141,
        subtema: "5.3 Clases que componen cada proveedor de datos.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál es la responsabilidad principal de la clase Connection en ADO.NET?",
        opciones: {
            A: "Representar un registro individual",
            B: "Ejecutar consultas SQL directamente",
            C: "Administrar la conexión física a la base de datos",
            D: "Formatear los datos para la interfaz gráfica"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "La clase Connection se encarga de abrir, cerrar y gestionar la conexión con la fuente de datos, como una base de datos SQL Server.",
        unidad: 5,
        orden: 142,
        subtema: "5.3.1 Clase Connection.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué propiedad es esencial configurar en un objeto Connection antes de abrirlo?",
        opciones: {
            A: "DataSourceID",
            B: "CommandText",
            C: "ConnectionString",
            D: "AutoPostBack"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "La propiedad ConnectionString especifica los detalles de la base de datos (servidor, base, autenticación, etc.) y debe configurarse antes de abrir la conexión.",
        unidad: 5,
        orden: 143,
        subtema: "5.3.1 Clase Connection.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál es la función principal de la clase Command en ADO.NET?",
        opciones: {
            A: "Almacenar múltiple tablas en memoria",
            B: "Representar y ejecutar una instrucción SQL o procedimiento almacenado",
            C: "Realizar el mapeo objeto-relacional completo",
            D: "Configurar parámetros de estilo CSS"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La clase Command encapsula una instrucción SQL o llamada a procedimiento almacenado y permite su ejecución contra la base de datos.",
        unidad: 5,
        orden: 144,
        subtema: "5.3.2 Clase Command.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál es un uso típico de la clase DataReader en ADO.NET?",
        opciones: {
            A: "Modificar datos en memoria desconectada",
            B: "Leer registros de forma secuencial y hacia adelante",
            C: "Definir la cadena de conexión",
            D: "Generar automáticamente procedimientos almacenados"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "DataReader proporciona un acceso rápido y de solo lectura a los datos, recorriendo los registros de forma secuencial y hacia adelante.",
        unidad: 5,
        orden: 145,
        subtema: "5.3.3 Data Reader.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué característica distingue a DataAdapter en ADO.NET?",
        opciones: {
            A: "Solo funciona con conexiones abiertas permanentemente",
            B: "Respuesta exclusivamente a procedimientos almacenados",
            C: "Llena y sincroniza DataSet con la base de datos",
            D: "Genera el diseño de las páginas ASP.NET"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "DataAdapter actúa como puente entre la base de datos y las estructuras desconectadas como DataSet, permitiendo llenar datos y actualizar cambios.",
        unidad: 5,
        orden: 146,
        subtema: "5.3.4 Data Adapter.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué representa un DataSet en ADO.NET?",
        opciones: {
            A: "Una sola fila de datos",
            B: "Un conjunto de tablas y relaciones en memoria",
            C: "Una conexión directa a la base de datos",
            D: "Un comando SQL predefinido"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "DataSet puede contener múltiples DataTable y relaciones entre ellas, representando un modelo de datos desconectado en memoria.",
        unidad: 5,
        orden: 147,
        subtema: "5.4.1 Clase DataSet.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál de las siguientes afirmaciones describe mejor a DataTable?",
        opciones: {
            A: "Es un contenedor de conexiones",
            B: "Representa una tabla con filas y columnas en memoria",
            C: "Solo almacena la definición de columnas",
            D: "Solo se usa para resultados numéricos"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "DataTable modela una tabla en memoria, con sus columnas, filas y restricciones, trabajando como parte de un DataSet o de forma independiente.",
        unidad: 5,
        orden: 148,
        subtema: "5.4.2 Clase DataTable.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué define principalmente un objeto DataColumn dentro de un DataTable?",
        opciones: {
            A: "Los índices de las filas",
            B: "La estructura de una columna: nombre, tipo de datos, restricciones",
            C: "El orden de las tablas dentro del DataSet",
            D: "Las claves externas del servidor"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "DataColumn representa una columna dentro de un DataTable, definiendo su nombre, tipo de datos y restricciones como claves o valores únicos.",
        unidad: 5,
        orden: 149,
        subtema: "5.4.3 Clase DataColumn.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué representa un objeto DataRow en ADO.NET?",
        opciones: {
            A: "Una consulta SQL",
            B: "Una columna de la tabla",
            C: "Una fila individual con valores para cada columna",
            D: "La conexión a la base de datos"
        },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "DataRow almacena los valores de una fila dentro de un DataTable, con un valor por cada DataColumn definida.",
        unidad: 5,
        orden: 150,
        subtema: "5.4.4 Clase DataRow.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Para qué se usa principalmente DataRelation dentro de un DataSet?",
        opciones: {
            A: "Para almacenar las cadenas de conexión",
            B: "Para definir relaciones lógicas entre DataTable",
            C: "Para ejecutar comandos en la base de datos",
            D: "Para aplicar estilos gráficos a los datos"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "DataRelation permite establecer relaciones entre tablas dentro de un DataSet, como claves primarias y foráneas, facilitando recorridos jerárquicos.",
        unidad: 5,
        orden: 151,
        subtema: "5.4.5 Clase DataRelation.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "En el contexto del subtema 'Sql Server', ¿qué describe mejor a SQL Server?",
        opciones: {
            A: "Un lenguaje de programación",
            B: "Un sistema gestor de bases de datos relacional de Microsoft",
            C: "Un entorno de desarrollo integrado",
            D: "Un framework de pruebas automatizadas"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "SQL Server es un sistema gestor de bases de datos relacional desarrollado por Microsoft, ampliamente usado en aplicaciones ASP.NET.",
        unidad: 5,
        orden: 152,
        subtema: "5.5 Sql Server",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué paso es básico al crear una base de datos en SQL Server para una aplicación ASP.NET?",
        opciones: {
            A: "Crear primero todas las vistas",
            B: "Definir el nombre de la base y la ruta de los archivos de datos",
            C: "Configurar únicamente los índices",
            D: "Crear los usuarios de la aplicación en ASP.NET"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La creación de una base de datos implica definir su nombre y la ubicación de los archivos físicos de datos y de log antes de definir tablas e índices.",
        unidad: 5,
        orden: 153,
        subtema: "5.5.1 Creación de base de datos",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué elemento NO es obligatorio al crear una tabla en SQL Server?",
        opciones: {
            A: "Nombre de la tabla",
            B: "Definición de columnas",
            C: "Tipo de datos de cada columna",
            D: "Índice cluster obligatorio en todas las columnas"
        },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Al crear una tabla se requiere nombre, columnas y tipos de datos. Un índice cluster puede ser recomendable pero no es obligatorio en todas las columnas.",
        unidad: 5,
        orden: 154,
        subtema: "5.5.2 Creación de tablas",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué ventaja ofrecen los procedimientos almacenados específicos (INSERT, UPDATE, DELETE, SELECT)?",
        opciones: {
            A: "Dificultan la seguridad del sistema",
            B: "Separan la lógica de acceso a datos del código de la aplicación",
            C: "Impiden usar transacciones",
            D: "Evitan el uso de parámetros"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los procedimientos almacenados encapsulan la lógica de acceso a datos, permitiendo reutilización, seguridad y mantenimiento independiente del código de la aplicación.",
        unidad: 5,
        orden: 155,
        subtema: "5.5.3 Creación de procedimientos almacenados específicos (INSERT, UPDATE, DELETE Y SELECT)",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué característica distingue a los procedimientos almacenados generales frente a los específicos?",
        opciones: {
            A: "Solo pueden hacer INSERT",
            B: "Son más genéricos y reutilizables para distintas tablas o consultas",
            C: "No aceptan parámetros",
            D: "Solo se pueden usar una vez"
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Los procedimientos generales se diseñan para manejar múltiples escenarios o tablas, usando parámetros y lógica condicional, lo que aumenta su reutilización.",
        unidad: 5,
        orden: 156,
        subtema: "5.5.4 Creación de procedimientos almacenados generales",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué facilita el asistente de Visual Studio para la conexión a una base de datos?",
        opciones: {
            A: "La generación automática de código C# sin intervención",
            B: "La creación guiada de cadenas de conexión y objetos de acceso a datos",
            C: "La creación de pruebas unitarias",
            D: "La gestión de permisos del sistema operativo"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El asistente ayuda a configurar cadenas de conexión y componentes de datos de forma guiada, simplificando la conexión a bases de datos desde el proyecto.",
        unidad: 5,
        orden: 157,
        subtema: "5.6 Asistente de Visual Studio para la conexión a una base de datos.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál es el propósito de los controles para el manejo de datos en ASP.NET, como los controles de origen y de visualización?",
        opciones: {
            A: "Modificar el tamaño de la ventana del navegador",
            B: "Vincular datos a la interfaz de forma declarativa",
            C: "Compilar automáticamente el proyecto",
            D: "Configurar la seguridad del sistema operativo"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los controles de datos permiten enlazar fuentes de datos con controles de presentación (como grids o listas) de manera declarativa y sencilla.",
        unidad: 5,
        orden: 158,
        subtema: "5.6.1 Controles para el manejo de datos.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál de los siguientes componentes pertenece al conjunto DataSet, TableAdapter, DataGridView, BindingSource y BindingNavigator?",
        opciones: {
            A: "DataGridView",
            B: "SqlServerAgent",
            C: "IISExpress",
            D: "WebConfigEditor"
        },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "DataGridView es un control de interfaz que permite mostrar y editar datos tabulares y se integra con otros componentes como DataSet y BindingSource.",
        unidad: 5,
        orden: 159,
        subtema: "5.6.2 DataSet, TableAdapter, DataGridView, BindingSource y BindingNavigator.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué papel cumple el TableAdapter en aplicaciones con DataSet tipados?",
        opciones: {
            A: "Gestiona la navegación entre formularios",
            B: "Provee métodos para llenar y actualizar tablas en el DataSet",
            C: "Solo define el esquema de columnas",
            D: "Genera automáticamente páginas maestras"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "TableAdapter encapsula las consultas SELECT, INSERT, UPDATE y DELETE para una tabla específica del DataSet, facilitando el llenado y actualización de datos.",
        unidad: 5,
        orden: 160,
        subtema: "5.6.2 DataSet, TableAdapter, DataGridView, BindingSource y BindingNavigator.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Cuál es una forma típica de conexión a una base de datos a través de código en C#?",
        opciones: {
            A: "Usando únicamente etiquetas HTML",
            B: "Creando un objeto SqlConnection y abriéndolo mediante Open()",
            C: "Escribiendo la cadena de conexión en un archivo .txt",
            D: "Llamando directamente al sistema operativo"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "En C# se crea usualmente un objeto SqlConnection con su ConnectionString y se invoca al método Open() para establecer la conexión antes de ejecutar comandos.",
        unidad: 5,
        orden: 161,
        subtema: "5.7 Conexión a una base de datos a través de código.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },
    {
        pregunta: "¿Qué buena práctica se debe aplicar al manejar conexiones a base de datos en código?",
        opciones: {
            A: "Mantener la conexión abierta el mayor tiempo posible",
            B: "Nunca cerrar la conexión explícitamente",
            C: "Abrir la conexión lo más tarde posible y cerrarla lo antes posible",
            D: "Compartir la misma conexión global para todos los hilos"
        },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Es recomendable abrir las conexiones solo cuando se necesitan y cerrarlas de inmediato al terminar, liberando recursos y mejorando el rendimiento.",
        unidad: 5,
        orden: 162,
        subtema: "5.7 Conexión a una base de datos a través de código.",
        tituloUnidad: "Base de datos en las aplicaciones Web"
    },

    // --- UNIDAD VI. Pruebas del sistema ---
    {
        pregunta: "¿Qué son las pruebas unitarias en el contexto de un sistema ASP.NET?",
        opciones: {
            A: "Pruebas sobre la red de comunicación",
            B: "Pruebas sobre componentes individuales del sistema",
            C: "Pruebas ejecutadas solo por el usuario final",
            D: "Pruebas que validan únicamente el diseño gráfico"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Las pruebas unitarias verifican el correcto funcionamiento de unidades pequeñas y aisladas del código, como métodos o clases.",
        unidad: 6,
        orden: 163,
        subtema: "6.1 Pruebas unitarias",
        tituloUnidad: "Pruebas del sistema"
    },
    {
        pregunta: "¿Cuál es una característica importante de las pruebas unitarias?",
        opciones: {
            A: "Dependen de la base de datos en producción",
            B: "Deben ser rápidas y repetibles",
            C: "Deben incluir siempre la interfaz gráfica",
            D: "Se ejecutan solo una vez al final del proyecto"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las pruebas unitarias deben poder ejecutarse rápidamente y de forma repetible para apoyar la integración continua y el refactorizado del código.",
        unidad: 6,
        orden: 164,
        subtema: "6.1 Pruebas unitarias",
        tituloUnidad: "Pruebas del sistema"
    },
    {
        pregunta: "¿Qué se busca al realizar pruebas de integración?",
        opciones: {
            A: "Verificar únicamente la velocidad del sistema",
            B: "Comprobar la interacción correcta entre módulos o componentes",
            C: "Evaluar solo el diseño gráfico",
            D: "Medir el consumo eléctrico del servidor"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Las pruebas de integración validan que los distintos módulos del sistema colaboran correctamente cuando se combinan.",
        unidad: 6,
        orden: 165,
        subtema: "6.2 Pruebas de integración",
        tituloUnidad: "Pruebas del sistema"
    },
    {
        pregunta: "Durante el diseño y ejecución de pruebas funcionales, ¿sobre qué se basan típicamente los casos de prueba?",
        opciones: {
            A: "Sobre la arquitectura interna del código",
            B: "Sobre los requisitos y casos de uso del sistema",
            C: "Sobre la configuración del servidor web",
            D: "Sobre el rendimiento de la red"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las pruebas funcionales comprueban que el sistema cumple los requisitos y casos de uso definidos, desde la perspectiva de la funcionalidad esperada.",
        unidad: 6,
        orden: 166,
        subtema: "6.3 Diseño y ejecución de pruebas funcionales",
        tituloUnidad: "Pruebas del sistema"
    },
    {
        pregunta: "¿Qué caracteriza a una prueba de validación en el ciclo de pruebas?",
        opciones: {
            A: "Verifica que el sistema fue construido correctamente internamente",
            B: "Comprueba que el sistema construido satisface las necesidades del cliente",
            C: "Se ejecuta exclusivamente por el equipo de desarrollo",
            D: "Solo analiza el consumo de recursos"
        },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Las pruebas de validación se orientan a confirmar que el sistema cumple las necesidades y expectativas acordadas con el usuario o cliente.",
        unidad: 6,
        orden: 167,
        subtema: "6.4 Realización de pruebas de validación",
        tituloUnidad: "Pruebas del sistema"
    },
    {
        pregunta: "¿Quién suele participar de forma principal en las pruebas de aceptación?",
        opciones: {
            A: "Solo el administrador de bases de datos",
            B: "El usuario final o cliente que recibirá el sistema",
            C: "Únicamente el equipo de infraestructura",
            D: "El equipo de marketing del producto"
        },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Las pruebas de aceptación son realizadas por el usuario final o cliente para decidir si el sistema es aceptable para su puesta en producción.",
        unidad: 6,
        orden: 168,
        subtema: "6.5 Realización de pruebas de aceptación",
        tituloUnidad: "Pruebas del sistema"
    },
    {
        pregunta: "¿Qué aspecto es clave al evaluar los resultados de las pruebas del sistema?",
        opciones: {
            A: "Solo contar el número de pruebas ejecutadas",
            B: "Analizar los incidentes encontrados y su impacto en la calidad",
            C: "Ignorar las fallas menores",
            D: "Detener el proyecto ante el primer error"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La evaluación de resultados implica analizar los defectos detectados, su severidad, frecuencia e impacto para tomar decisiones sobre correcciones y riesgos.",
        unidad: 6,
        orden: 169,
        subtema: "6.6 Evaluación de resultados",
        tituloUnidad: "Pruebas del sistema"
    },
    {
        pregunta: "¿Qué beneficio directo tiene documentar los resultados de las pruebas del sistema?",
        opciones: {
            A: "Evitar el uso de herramientas de seguimiento",
            B: "Facilitar el seguimiento de errores y la trazabilidad de correcciones",
            C: "Aumentar el tamaño del proyecto sin ventaja real",
            D: "Eliminar la necesidad de reuniones de revisión"
        },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La documentación de resultados permite rastrear defectos, justificar decisiones y mantener la trazabilidad entre pruebas, incidencias y correcciones realizadas.",
        unidad: 6,
        orden: 170,
        subtema: "6.6 Evaluación de resultados",
        tituloUnidad: "Pruebas del sistema"
    }
];