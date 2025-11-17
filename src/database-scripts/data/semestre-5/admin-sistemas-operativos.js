// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_ADMINISTRACION_SISTEMAS_OPERATIVOS = "admin-sistemas-operativos";

// --- 🤖 PREGUNTAS DE ADMINISTRACIÓN DE SISTEMAS OPERATIVOS ---
export const preguntasAdministracionSistemasOperativos = [
    // --- UNIDAD I. Fundamentos de sistemas operativos ---
    {
        pregunta: "¿Cuál es la definición principal de un Sistema Operativo (SO)?",
        opciones: { A: "Es un componente de hardware, como la CPU o la RAM.", B: "Es un software que gestiona los recursos del hardware y provee servicios a las aplicaciones.", C: "Es una aplicación de usuario, como un procesador de texto.", D: "Es el lenguaje de programación con el que se crea el software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El SO (B) actúa como intermediario entre el hardware (CPU, memoria, disco) y el software de aplicación, administrando los recursos de manera eficiente.",
        unidad: 1, orden: 1, subtema: "1.1. Conceptos básicos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Qué es el 'Kernel' (Núcleo) de un Sistema Operativo?",
        opciones: { A: "La interfaz gráfica de usuario (GUI).", B: "El componente central del SO que gestiona directamente el hardware.", C: "Un programa antivirus.", D: "El navegador web predeterminado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El Kernel (B) es el corazón del SO. Se encarga de la gestión de memoria, procesos y la comunicación directa con los dispositivos de hardware.",
        unidad: 1, orden: 2, subtema: "1.1. Conceptos básicos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Qué es una 'Llamada al Sistema' (System Call)?",
        opciones: { A: "Un error crítico del sistema (pantalla azul).", B: "El mecanismo que usan las aplicaciones para solicitar un servicio al Kernel del SO.", C: "Un comando escrito en la terminal.", D: "El proceso de arranque del computador." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las aplicaciones no pueden acceder al hardware directamente. Cuando necesitan un recurso (ej. leer un archivo), realizan una 'system call' (B) para que el Kernel lo haga por ellas.",
        unidad: 1, orden: 3, subtema: "1.1. Conceptos básicos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "El concepto de 'Abstracción' en un SO se refiere a:",
        opciones: { A: "Hacer el sistema más lento.", B: "Ocultar la complejidad del hardware al programador y al usuario.", C: "Mostrar todos los detalles técnicos del hardware.", D: "Un tipo de licenciamiento de software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El SO crea abstracciones (B), como 'archivos' o 'procesos'. El programador interactúa con el 'archivo' sin necesidad de saber en qué sector físico del disco se guarda.",
        unidad: 1, orden: 4, subtema: "1.1. Conceptos básicos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Qué es un 'Controlador de Dispositivo' (Driver)?",
        opciones: { A: "El usuario que administra el sistema.", B: "Un componente de hardware.", C: "Un software específico que permite al SO comunicarse y controlar un dispositivo de hardware.", D: "La interfaz gráfica del SO." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El driver (C) actúa como 'traductor' entre el Kernel (que da órdenes genéricas) y el hardware específico (que tiene su propio lenguaje), como una impresora o tarjeta gráfica.",
        unidad: 1, orden: 5, subtema: "1.1. Conceptos básicos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Cuál es la función principal del SO relacionada con la 'Gestión de Memoria'?",
        opciones: { A: "Decidir qué programa se ejecuta en la CPU.", B: "Asignar y liberar espacios de memoria (RAM) a los procesos de forma segura.", C: "Almacenar archivos permanentemente en el disco duro.", D: "Conectar el computador a Internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El SO (B) debe gestionar la memoria RAM, asegurando que un proceso no invada la memoria de otro y asignando el espacio necesario para que las aplicaciones se ejecuten.",
        unidad: 1, orden: 6, subtema: "1.2. Funciones y objetivos de los Sistemas Operativos (SO)", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "La 'Gestión de Procesos' es una función del SO que implica:",
        opciones: { A: "Instalar y desinstalar software.", B: "Crear, planificar, y finalizar procesos, gestionando su acceso a la CPU.", C: "Revisar los correos electrónicos.", D: "Administrar los nombres de dominio (DNS)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El SO (B) debe administrar los múltiples programas que se ejecutan (procesos), decidiendo cuál usa la CPU en cada momento (planificación) y cómo se comunican entre sí.",
        unidad: 1, orden: 7, subtema: "1.2. Funciones y objetivos de los Sistemas Operativos (SO)", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Cuál es el objetivo de la 'Gestión de Almacenamiento Secundario' (Discos Duros, SSD)?",
        opciones: { A: "Administrar la memoria RAM.", B: "Controlar el acceso a la red.", C: "Organizar la información en archivos y directorios, y gestionar el espacio libre en disco.", D: "Proporcionar una interfaz gráfica." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Esta función (C) se encarga de todo lo relacionado con el almacenamiento permanente, incluyendo el sistema de archivos (NTFS, ext4) y la lectura/escritura de datos.",
        unidad: 1, orden: 8, subtema: "1.2. Funciones y objetivos de los Sistemas Operativos (SO)", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "Un objetivo clave del SO como 'Máquina Extendida' (o Virtual) es:",
        opciones: { A: "Hacer que el hardware sea más rápido.", B: "Proporcionar una interfaz de usuario (GUI o CLI) más amigable y fácil de usar que el hardware puro.", C: "Ejecutar otros sistemas operativos dentro de él.", D: "Asegurar que solo un programa se ejecute a la vez." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El SO (B) actúa como una 'máquina extendida' al ocultar la complejidad del hardware y ofrecer una interfaz (como ventanas e iconos) mucho más sencilla de operar.",
        unidad: 1, orden: 9, subtema: "1.2. Funciones y objetivos de los Sistemas Operativos (SO)", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "El objetivo del SO como 'Administrador de Recursos' es:",
        opciones: { A: "Gestionar el presupuesto de la empresa.", B: "Asignar de manera eficiente y justa los recursos (CPU, memoria, E/S) entre los múltiples procesos que compiten por ellos.", C: "Contratar personal para el área de TI.", D: "Vender licencias de software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El SO (B) actúa como un 'árbitro', asegurando que ningún proceso monopolice la CPU y que todos los programas en ejecución obtengan los recursos que necesitan de forma ordenada.",
        unidad: 1, orden: 10, subtema: "1.2. Funciones y objetivos de los Sistemas Operativos (SO)", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Qué caracterizaba a los SO de 'Procesamiento por Lotes' (Batch)?",
        opciones: { A: "Permitían la interacción directa del usuario en tiempo real.", B: "Ejecutaban trabajos (jobs) uno tras otro, sin intervención del usuario, a partir de tarjetas perforadas.", C: "Tenían interfaces gráficas muy avanzadas.", D: "Se usaban principalmente en smartphones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "En los primeros SO (B), los trabajos se agrupaban en 'lotes' (ej. en tarjetas) y se procesaban secuencialmente por el computador sin interacción humana durante la ejecución.",
        unidad: 1, orden: 11, subtema: "1.3. Evolución de los Sistemas Operativos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Cuál fue el avance clave de los SO de 'Tiempo Compartido' (Time-Sharing)?",
        opciones: { A: "Eliminaron la necesidad de la CPU.", B: "Permitían que múltiples usuarios interactuaran con el sistema simultáneamente a través de terminales.", C: "Solo podían ejecutar un programa a la vez.", D: "Funcionaban con tarjetas perforadas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El tiempo compartido (B) (ej. UNIX) fue revolucionario porque el SO cambiaba tan rápido entre procesos (multitarea) que daba a cada usuario la ilusión de tener el computador para él solo.",
        unidad: 1, orden: 12, subtema: "1.3. Evolución de los Sistemas Operativos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "Los 'Sistemas Operativos de Red' (NOS) evolucionaron para:",
        opciones: { A: "Funcionar sin conexión a Internet.", B: "Permitir compartir recursos (archivos, impresoras) entre diferentes computadoras en una red.", C: "Funcionar solo en una máquina aislada.", D: "Eliminar la gestión de memoria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un NOS (B), como las primeras versiones de Windows NT, incluye servicios y protocolos para facilitar la comunicación y la compartición de recursos en una red local (LAN).",
        unidad: 1, orden: 13, subtema: "1.3. Evolución de los Sistemas Operativos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "Los 'Sistemas Operativos Distribuidos' se diferencian de los de Red en que:",
        opciones: { A: "Son menos potentes.", B: "El usuario ve múltiples computadoras y debe gestionarlas manualmente.", C: "Presentan un conjunto de computadoras independientes como un solo sistema coherente (Transparencia).", D: "No usan red." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "En un SO de Red (B), el usuario sabe que accede a 'la impresora de la PC-05'. En un SO Distribuido (C), el usuario pide 'imprimir' y el SO gestiona dónde, ocultando la infraestructura.",
        unidad: 1, orden: 14, subtema: "1.3. Evolución de los Sistemas Operativos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "La evolución hacia SO móviles (como Android o iOS) se centró en:",
        opciones: { A: "Gestión de servidores de alta potencia.", B: "Eficiencia energética, conectividad constante (WiFi/Datos) e interfaces táctiles.", C: "Uso de tarjetas perforadas.", D: "Soporte para mainframes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los SO móviles (B) tuvieron que resolver nuevos retos: gestionar una batería limitada, múltiples sensores (GPS, acelerómetro) y una interfaz de usuario completamente diferente (táctil).",
        unidad: 1, orden: 15, subtema: "1.3. Evolución de los Sistemas Operativos", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Qué define a un 'SO Libre' (como Linux)?",
        opciones: { A: "Que siempre es gratuito (cero costo).", B: "Que los usuarios tienen la libertad de ejecutar, copiar, distribuir, estudiar y modificar el software.", C: "Que no tiene soporte técnico.", D: "Que es desarrollado por una única empresa (como Microsoft)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El 'Software Libre' (B) se define por las 4 libertades. Aunque suele ser gratuito, la libertad (acceso al código fuente) es el concepto clave, no el precio (gratis).",
        unidad: 1, orden: 16, subtema: "1.4. SO libres y licenciamiento", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Qué es la licencia 'GNU GPL' (General Public License)?",
        opciones: { A: "Una licencia 'permisiva' que permite cerrar el código en trabajos derivados.", B: "Una licencia 'Copyleft' que obliga a que los trabajos derivados también sean libres y se distribuyan bajo GPL.", C: "Una licencia que prohíbe el uso comercial.", D: "Una licencia de tipo 'Shareware'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La GPL (B) es la licencia 'copyleft' más famosa. Garantiza que si modificas y redistribuyes software GPL, tu nueva versión debe mantener la misma licencia y libertades.",
        unidad: 1, orden: 17, subtema: "1.4. SO libres y licenciamiento", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "Una licencia 'permisiva' (como MIT o BSD) se diferencia de la GPL en que:",
        opciones: { A: "Prohíbe modificar el código.", B: "Es más restrictiva que la GPL.", C: "Permite que las modificaciones se distribuyan bajo una licencia diferente, incluso propietaria (código cerrado).", D: "Requiere que el software sea siempre gratuito." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Las licencias permisivas (C) tienen muy pocas restricciones. Básicamente exigen mantener el 'copyright' original, pero permiten usar ese código libre dentro de un producto de código cerrado.",
        unidad: 1, orden: 18, subtema: "1.4. SO libres y licenciamiento", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "¿Qué es el 'Software Propietario' (o privativo)?",
        opciones: { A: "Software cuyo código fuente no está disponible y su uso está restringido por un EULA.", B: "Software que solo pertenece a una persona.", C: "Software que es obligatoriamente gratuito.", D: "Un sinónimo de software libre." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "El software propietario (A) (ej. Windows, macOS) es lo opuesto al libre. El usuario no puede ver, modificar o redistribuir el código fuente, solo usar el programa bajo los términos de la licencia (EULA).",
        unidad: 1, orden: 19, subtema: "1.4. SO libres y licenciamiento", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    {
        pregunta: "El término 'Open Source' (Código Abierto) es:",
        opciones: { A: "Exactamente lo opuesto a 'Software Libre'.", B: "Un término con un enfoque más técnico y pragmático sobre los beneficios del código compartido, muy similar a 'Software Libre'.", C: "Una licencia que solo permite ver el código, pero no modificarlo.", D: "Una marca de hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Open Source y Software Libre (B) describen casi el mismo tipo de licencias, pero con filosofías diferentes. 'Libre' se enfoca en la ética y las libertades; 'Abierto' se enfoca en los beneficios técnicos y de desarrollo.",
        unidad: 1, orden: 20, subtema: "1.4. SO libres y licenciamiento", tituloUnidad: "Fundamentos de sistemas operativos"
    },
    // --- UNIDAD II. Administración de procesos en los Sistemas Operativos ---
    {
        pregunta: "¿Qué es un 'proceso' en un Sistema Operativo?",
        opciones: { A: "Un archivo de texto en el disco.", B: "Un programa que está guardado en la memoria USB.", C: "Un programa en ejecución, con su propio estado y recursos asignados.", D: "El hardware de la CPU." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Un programa es pasivo (código en disco). Un proceso (C) es activo: es ese programa cargado en memoria y en ejecución, gestionado por el SO.",
        unidad: 2, orden: 21, subtema: "2.1 . Conceptos y estados de un proceso", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "Si un proceso está en estado 'Listo' (Ready), ¿qué significa?",
        opciones: { A: "Está usando la CPU en este momento.", B: "Está esperando a que ocurra un evento (ej. E/S de disco).", C: "Está esperando a que el planificador le asigne la CPU para poder ejecutarse.", D: "El proceso ha terminado su ejecución." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "En 'Listo' (C), el proceso tiene todo lo que necesita para ejecutarse, excepto la CPU, que está siendo usada por otro proceso. Solo espera su turno.",
        unidad: 2, orden: 22, subtema: "2.1 . Conceptos y estados de un proceso", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿A qué estado pasa un proceso que está en 'Ejecución' (Running) cuando necesita leer un dato del disco duro?",
        opciones: { A: "Nuevo (New)", B: "Listo (Ready)", C: "Terminado (Terminated)", D: "Bloqueado (Blocked) o Espera (Waiting)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "La E/S (disco, red) es lenta. Para no desperdiciar la CPU, el SO mueve el proceso a 'Bloqueado' (D) y pone otro proceso 'Listo' en la CPU. Cuando la E/S termina, pasa a 'Listo'.",
        unidad: 2, orden: 23, subtema: "2.1 . Conceptos y estados de un proceso", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿Qué es el 'Bloque de Control de Proceso' (PCB - Process Control Block)?",
        opciones: { A: "El código fuente del programa.", B: "Una estructura de datos del Kernel que almacena toda la información de un proceso (estado, ID, registros, memoria).", C: "Un archivo de configuración del usuario.", D: "El hardware donde se ejecuta el proceso." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El PCB (B) es el 'carnet de identidad' del proceso para el SO. Contiene todo lo que el SO necesita saber para gestionar ese proceso y restaurar su ejecución.",
        unidad: 2, orden: 24, subtema: "2.1 . Conceptos y estados de un proceso", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "Un 'Cambio de Contexto' (Context Switch) es:",
        opciones: { A: "Cambiar el fondo de pantalla.", B: "El proceso de guardar el estado (PCB) de un proceso y cargar el de otro para que use la CPU.", C: "Formatear el disco duro.", D: "Instalar un nuevo proceso." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Es el mecanismo (B) que permite la multitarea. Es una operación costosa (consume tiempo de CPU) donde el SO 'intercambia' los procesos que están en la CPU.",
        unidad: 2, orden: 25, subtema: "2.1 . Conceptos y estados de un proceso", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿Cuál es la diferencia principal entre un 'proceso' y un 'hilo' (thread)?",
        opciones: { A: "No hay diferencia, son sinónimos.", B: "Los hilos son más pesados y lentos que los procesos.", C: "Un proceso tiene su propio espacio de memoria; los hilos de un mismo proceso comparten el espacio de memoria.", D: "Los procesos comparten memoria y los hilos no." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Los hilos (C) son 'procesos ligeros'. Múltiples hilos pueden existir dentro de un solo proceso, compartiendo sus recursos (memoria, archivos), lo que los hace más rápidos para comunicarse.",
        unidad: 2, orden: 26, subtema: "2.2 . Procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "Si abres un navegador web y este carga varias pestañas a la vez, ¿qué modelo se está usando probablemente?",
        opciones: { A: "Un solo proceso, un solo hilo.", B: "Multiproceso (un proceso por pestaña) o Multihilo (un hilo por pestaña).", C: "Un sistema por lotes.", D: "Un sistema sin SO." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los navegadores modernos (B) usan múltiples hilos o procesos para que una pestaña que se bloquea no detenga a las demás. Es un ejemplo claro de concurrencia.",
        unidad: 2, orden: 27, subtema: "2.2 . Procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿Por qué crear un hilo es 'más barato' (más rápido) que crear un proceso?",
        opciones: { A: "Porque los hilos no necesitan usar la CPU.", B: "Porque crear un proceso requiere duplicar todo el espacio de memoria, mientras que un hilo solo reutiliza la memoria del proceso padre.", C: "Porque los hilos solo funcionan en Linux.", D: "Porque los procesos no se pueden crear dinámicamente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Crear un proceso implica que el SO asigne y configure un nuevo espacio de memoria virtual, PCB, etc. Crear un hilo (B) es más rápido porque hereda y comparte la mayoría de estos recursos del proceso que lo crea.",
        unidad: 2, orden: 28, subtema: "2.2 . Procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "Los 'Hilos a nivel de Usuario' (User-level threads):",
        opciones: { A: "Son gestionados directamente por el Kernel del SO.", B: "Son gestionados por una biblioteca en el espacio de usuario, y el Kernel no sabe que existen.", C: "Son más lentos que los hilos de Kernel.", D: "Pueden ejecutarse en múltiples núcleos de CPU al mismo tiempo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Los hilos de usuario (B) son rápidos de crear, pero si uno de ellos hace una llamada al sistema bloqueante (ej. leer disco), el Kernel bloquea el proceso entero, deteniendo a todos los demás hilos.",
        unidad: 2, orden: 29, subtema: "2.2 . Procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "Los 'Hilos a nivel de Kernel' (Kernel-level threads):",
        opciones: { A: "Son gestionados por la aplicación, el Kernel no los ve.", B: "El Kernel los gestiona y planifica individualmente; si uno se bloquea, otros pueden seguir ejecutándose.", C: "No pueden usar múltiples núcleos.", D: "Son más rápidos de crear que los hilos de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Son el modelo dominante hoy (Windows, Linux). El Kernel (B) gestiona cada hilo, permitiendo verdadero paralelismo en CPUs multinúcleo y mejor gestión de bloqueo.",
        unidad: 2, orden: 30, subtema: "2.2 . Procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "El término 'Concurrencia' se refiere a:",
        opciones: { A: "Dos o más procesos ejecutándose exactamente en el mismo instante de tiempo.", B: "La gestión de dos o más procesos que avanzan de forma intercalada en el tiempo.", C: "Un proceso que se ejecuta solo.", D: "Un error del sistema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La concurrencia (B) es la *apariencia* de simultaneidad. En una CPU de un solo núcleo, los procesos se intercalan (A, B, A, B). El 'Paralelismo' (A) es la ejecución *real* simultánea (en múltiples núcleos).",
        unidad: 2, orden: 31, subtema: "2.3 . Concurrencia", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿Qué es una 'Condición de Carrera' (Race Condition)?",
        opciones: { A: "Cuando un proceso se ejecuta más rápido que otro.", B: "Un error que ocurre cuando el resultado de un cómputo depende del orden (inesperado) en que se completan los procesos.", C: "Una competencia de hardware.", D: "El estado 'Listo' del proceso." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Ocurre (B) cuando dos procesos acceden a un recurso compartido (ej. una variable) al mismo tiempo, y el resultado final depende de quién 'llegó' primero, llevando a resultados incorrectos.",
        unidad: 2, orden: 32, subtema: "2.3 . Concurrencia", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "La 'Exclusión Mutua' (Mutex) es un mecanismo que:",
        opciones: { A: "Permite que todos los procesos entren a la 'sección crítica' al mismo tiempo.", B: "Asegura que solo un proceso a la vez pueda acceder a un recurso compartido (sección crítica).", C: "Elimina los procesos del sistema.", D: "Acelera las condiciones de carrera." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un Mutex (B) (Candado) es una herramienta de sincronización. Un proceso 'adquiere' el candado, entra a la sección crítica (ej. modificar la variable), y 'libera' el candado para que otro pueda entrar.",
        unidad: 2, orden: 33, subtema: "2.3 . Concurrencia", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿Qué es un 'Semáforo' en la gestión de concurrencia?",
        opciones: { A: "Un tipo de hardware.", B: "Un mecanismo similar al Mutex, pero que permite que un número 'N' de procesos (en lugar de solo 1) accedan a un recurso.", C: "Una luz en la interfaz gráfica.", D: "Un error de 'Condición de Carrera'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Mientras un Mutex es un candado binario (0 o 1), un Semáforo (B) es un contador. Si el semáforo se inicializa en 5, permite que 5 procesos accedan al recurso (ej. 5 conexiones a una BD).",
        unidad: 2, orden: 34, subtema: "2.3 . Concurrencia", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "El 'Interbloqueo' (Deadlock) ocurre cuando:",
        opciones: { A: "El sistema se apaga.", B: "Dos o más procesos se bloquean mutuamente, cada uno esperando un recurso que el otro posee.", C: "Un proceso termina correctamente.", D: "La memoria RAM está llena." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es un problema clásico de concurrencia (B). Proceso A tiene Recurso 1 y espera por Recurso 2. Proceso B tiene Recurso 2 y espera por Recurso 1. Ninguno puede avanzar.",
        unidad: 2, orden: 35, subtema: "2.3 . Concurrencia", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿Qué es la 'Planificación de Procesos' (CPU Scheduling)?",
        opciones: { A: "La decisión de cuándo instalar un software.", B: "El algoritmo del SO que decide qué proceso (en estado 'Listo') debe usar la CPU a continuación.", C: "La administración de archivos en el disco.", D: "La conexión a la red." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El planificador (B) es el componente del SO que gestiona la 'fila' de procesos listos y aplica una política (algoritmo) para asignar la CPU de manera eficiente.",
        unidad: 2, orden: 36, subtema: "2.4 . Planificación de procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "El algoritmo de planificación 'FIFO' (First-In, First-Out) o FCFS:",
        opciones: { A: "Ejecuta primero el proceso más corto.", B: "Asigna la CPU al proceso que primero la solicitó (el primero en la cola).", C: "Es un algoritmo 'apropiativo' (con desalojo).", D: "Da prioridad a los procesos interactivos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Es el algoritmo más simple (B). Es 'no apropiativo': una vez que un proceso obtiene la CPU, no la suelta hasta que termina o se bloquea por E/S, lo que puede causar largas esperas.",
        unidad: 2, orden: 37, subtema: "2.4 . Planificación de procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "El algoritmo 'SJF' (Shortest Job First) es óptimo para el tiempo de espera promedio, pero su problema es:",
        opciones: { A: "Es muy fácil de implementar.", B: "No saber con certeza cuánto durará el próximo 'burst' (ráfaga) de CPU.", C: "El 'Efecto Convoy', donde procesos largos bloquean a cortos.", D: "Es muy lento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "SJF ejecuta el proceso más corto primero. Es ideal en teoría, pero en la práctica (B) el SO no puede saber el futuro (cuánto durará un proceso), por lo que debe estimarlo.",
        unidad: 2, orden: 38, subtema: "2.4 . Planificación de procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "¿Cómo funciona el algoritmo 'Round Robin' (Planificación Circular)?",
        opciones: { A: "Ejecuta el trabajo más corto primero (SJF).", B: "Es no apropiativo (FIFO).", C: "Asigna a cada proceso un pequeño 'quantum' de tiempo de CPU. Si no termina, se va al final de la cola.", D: "Solo se usa para servidores web." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Round Robin (C) es el algoritmo de 'tiempo compartido'. Es 'apropiativo': usa un temporizador. Da a cada proceso (ej. 20ms) y luego lo interrumpe (cambio de contexto) y pasa al siguiente, creando equidad.",
        unidad: 2, orden: 39, subtema: "2.4 . Planificación de procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    {
        pregunta: "La 'Planificación por Prioridades' implica que:",
        opciones: { A: "Todos los procesos tienen la misma prioridad.", B: "El planificador siempre elige el proceso con la prioridad más alta (ej. un número más bajo).", C: "Se basa en el orden de llegada (FIFO).", D: "Se basa en el tamaño del proceso (SJF)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Se asigna un valor de prioridad (B) a cada proceso (ej. procesos del sistema > procesos de usuario). El SO siempre ejecutará el proceso 'Listo' de mayor prioridad.",
        unidad: 2, orden: 40, subtema: "2.4 . Planificación de procesos e hilos", tituloUnidad: "Administración de procesos en los Sistemas Operativos"
    },
    // --- UNIDAD III. Servicios (Licenciamiento) ---
    {
        pregunta: "¿Cuál es la función principal del servicio 'DHCP' (Dynamic Host Configuration Protocol)?",
        opciones: { A: "Traducir nombres de dominio a direcciones IP.", B: "Transferir archivos entre cliente y servidor.", C: "Asignar automáticamente direcciones IP y otros parámetros de red a los clientes.", D: "Alojar páginas web." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "DHCP (C) evita la configuración manual. Cuando un dispositivo se conecta a la red, le 'presta' una dirección IP de un rango disponible, junto con la máscara de subred, gateway y DNS.",
        unidad: 3, orden: 41, subtema: "3.1. Servicio DHCP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "El proceso de asignación de DHCP se resume en el acrónimo 'DORA'. ¿Qué significa?",
        opciones: { A: "Data, Open, Read, Acknowledge.", B: "Discover, Offer, Request, Acknowledge.", C: "Domain, Open, Route, Access.", D: "Delete, Overwrite, Rename, Archive." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es el diálogo cliente-servidor: 1. Cliente (Discover): '¿Hay algún DHCP?'. 2. Servidor (Offer): 'Yo tengo esta IP para ti'. 3. Cliente (Request): 'OK, quiero esa IP'. 4. Servidor (Acknowledge): 'Confirmado, es tuya por X tiempo'.",
        unidad: 3, orden: 42, subtema: "3.1. Servicio DHCP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es una 'concesión' (lease) de DHCP?",
        opciones: { A: "El nombre del servidor DHCP.", B: "El tiempo limitado por el cual un cliente puede usar una dirección IP asignada.", C: "La dirección IP física (MAC).", D: "Un tipo de licencia de software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Las IPs de DHCP no son permanentes. Se 'alquilan' (B) por un tiempo (ej. 24 horas). Antes de que expire, el cliente debe renovar la concesión o la IP vuelve al 'pool' disponible.",
        unidad: 3, orden: 43, subtema: "3.1. Servicio DHCP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Una 'Reserva' de DHCP permite:",
        opciones: { A: "Bloquear el acceso a internet.", B: "Asignar siempre la misma dirección IP a un dispositivo específico (basado en su MAC Address).", C: "Que el servidor DHCP no asigne IPs.", D: "Cambiar la MAC Address del dispositivo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es útil para servidores o impresoras. Se crea una reserva (B) para que, aunque la asignación sea dinámica, ese dispositivo (identificado por su MAC) reciba siempre la misma IP.",
        unidad: 3, orden: 44, subtema: "3.1. Servicio DHCP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué problema resuelve DHCP en una red grande?",
        opciones: { A: "La lentitud de la red.", B: "Los virus y malware.", C: "El conflicto de IPs duplicadas y la carga administrativa de configurar IPs manualmente.", D: "La falta de acceso a páginas web." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Sin DHCP (C), un administrador tendría que ir a cada máquina a poner una IP, y podría equivocarse poniendo una IP ya usada (conflicto). DHCP automatiza y centraliza esto.",
        unidad: 3, orden: 45, subtema: "3.1. Servicio DHCP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Cuál es la función principal del servicio 'DNS' (Domain Name System)?",
        opciones: { A: "Asignar direcciones IP dinámicamente (DHCP).", B: "Traducir nombres de dominio legibles (ej. 'google.com') a direcciones IP (ej. '142.250.70.142').", C: "Transferir archivos (FTP).", D: "Enviar correos electrónicos (SMTP)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "DNS (B) es la 'guía telefónica' de Internet. Permite a los humanos usar nombres fáciles de recordar, mientras que las máquinas usan las direcciones IP numéricas para comunicarse.",
        unidad: 3, orden: 46, subtema: "3.2. Servicio DNS", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es una 'consulta DNS recursiva'?",
        opciones: { A: "Cuando el cliente pregunta directamente al servidor raíz.", B: "Cuando un cliente pregunta a su servidor DNS local, y este se encarga de hacer todas las consultas necesarias (a raíz, TLD, etc.) para obtener la respuesta.", C: "Una consulta que falla.", D: "Una consulta por un registro MX." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "En una consulta recursiva (B), el cliente (PC) confía en su resolver (ej. el DNS del ISP). El resolver hace el trabajo 'iterativo' de preguntar a los servidores raíz, luego al .com, y luego al de google.com.",
        unidad: 3, orden: 47, subtema: "3.2. Servicio DNS", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Los 'Servidores Raíz' (Root Servers) en DNS:",
        opciones: { A: "Contienen todas las IPs de todos los dominios del mundo.", B: "Saben dónde encontrar los servidores de TLD (Top-Level Domain, ej. .com, .org, .mx).", C: "Son los servidores DHCP.", D: "Se encuentran en la computadora de cada usuario." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Los servidores raíz (B) están en la cima de la jerarquía. No saben dónde está 'google.com', pero saben quién es el responsable de *todos* los dominios '.com' y te redirigen allí.",
        unidad: 3, orden: 48, subtema: "3.2. Servicio DNS", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es la 'caché de DNS'?",
        opciones: { A: "El registro de un dominio.", B: "Una memoria temporal (en el SO o en el resolver) que guarda las respuestas DNS recientes.", C: "Un tipo de registro DNS.", D: "Un error del servidor DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Para no preguntar siempre a los servidores raíz por 'google.com', el SO y los resolvers guardan la respuesta (B) por un tiempo (TTL - Time To Live). Esto acelera la navegación.",
        unidad: 3, orden: 49, subtema: "3.2. Servicio DNS", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Si un servidor DNS no tiene una respuesta en su caché, ¿qué tipo de consulta hace a otros servidores DNS?",
        opciones: { A: "Recursiva.", B: "Iterativa.", C: "De Correo (MX).", D: "De texto (TXT)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los servidores DNS entre sí hablan de forma 'iterativa' (B). El resolver local pregunta al raíz: '¿google.com?'. Raíz responde: 'No sé, pregunta a .com'. Resolver pregunta a .com: '¿google.com?'. .com responde: 'No sé, pregunta a ns1.google.com'.",
        unidad: 3, orden: 50, subtema: "3.2. Servicio DNS", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "El 'Espacio de Nombres de Dominio' (DNS Namespace) tiene una estructura:",
        opciones: { A: "Lineal (como una lista).", B: "Jerárquica (como un árbol invertido).", C: "Circular.", D: "Plana (sin estructura)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La estructura (B) es un árbol. La 'raíz' ( . ) está arriba, de ella cuelgan los TLDs (.com, .org), y de ellos los dominios (google.com), y de ellos los subdominios (www.google.com).",
        unidad: 3, orden: 51, subtema: "3.2.1. Espacio de nombres de dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es un TLD (Top-Level Domain)?",
        opciones: { A: "La parte más específica del dominio (ej. 'www').", B: "El nombre completo (ej. 'www.google.com').", C: "La parte más a la derecha del dominio (ej. .com, .mx, .edu).", D: "El servidor raíz." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El TLD (C) es el primer nivel de la jerarquía bajo la raíz. Hay TLDs genéricos (gTLD como .com, .net) y de código de país (ccTLD como .mx, .es, .co).",
        unidad: 3, orden: 52, subtema: "3.2.1. Espacio de nombres de dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "En 'ventas.miempresa.com', ¿qué parte es el 'dominio de segundo nivel' (SLD)?",
        opciones: { A: "ventas", B: "miempresa", C: ".com", D: "ventas.miempresa" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El TLD es '.com'. El SLD (B) es la parte que se registra bajo el TLD, en este caso 'miempresa'. 'ventas' es un subdominio (tercer nivel).",
        unidad: 3, orden: 53, subtema: "3.2.1. Espacio de nombres de dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es un 'Nombre de Dominio Totalmente Calificado' (FQDN)?",
        opciones: { A: "Un nombre de dominio sin el TLD (ej. 'google').", B: "Un nombre que incluye el host, el dominio y el TLD, terminando implícitamente en la raíz (ej. 'www.google.com.').", C: "Una dirección IP.", D: "Un registro MX." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Un FQDN (B) es la dirección completa y no ambigua de un host en el árbol DNS. Técnicamente, siempre termina con un punto (la raíz), aunque se suele omitir.",
        unidad: 3, orden: 54, subtema: "3.2.1. Espacio de nombres de dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "La 'delegación' en DNS significa que:",
        opciones: { A: "El servidor raíz maneja todos los dominios.", B: "El servidor TLD (.com) es responsable de gestionar los subdominios de 'google.com' (ej. 'mail.google.com').", C: "El servidor TLD (.com) 'delega' la autoridad sobre 'google.com' a los servidores de nombres de Google.", D: "El cliente DNS no puede resolver nombres." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "La jerarquía funciona por delegación (C). El raíz delega .com. El .com delega 'google.com' a los DNS de Google, y estos son los únicos 'autoritativos' para ese dominio.",
        unidad: 3, orden: 55, subtema: "3.2.1. Espacio de nombres de dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué entidad gestiona la asignación de TLDs (como .com, .org) y coordina el espacio de IPs?",
        opciones: { A: "ICANN (Internet Corporation for Assigned Names and Numbers).", B: "Cada gobierno local.", C: "Google.", D: "Microsoft." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "ICANN (A) es la organización global sin fines de lucro que coordina la asignación y mantenimiento de los identificadores únicos de Internet, incluyendo los TLDs.",
        unidad: 3, orden: 56, subtema: "3.2.2. Registrar un dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Para registrar un dominio (ej. 'miempresa.com'), ¿qué debe hacer una persona?",
        opciones: { A: "Contactar directamente a ICANN.", B: "Pagar a un 'Registrador' (Registrar) acreditado (ej. GoDaddy, Akky, Namecheap).", C: "Configurar un servidor DNS y esperar a que ICANN lo encuentre.", D: "Enviar un correo electrónico a Google." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "ICANN gestiona, pero no vende al público. Los 'Registradores' (B) son las empresas autorizadas para vender y administrar registros de dominios al público.",
        unidad: 3, orden: 57, subtema: "3.2.2. Registrar un dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Al registrar un dominio, ¿qué información crítica se debe proporcionar?",
        opciones: { A: "El modelo de la computadora del administrador.", B: "Los nombres de los 'Servidores de Nombres' (NS) que serán autoritativos para ese dominio.", C: "El número de empleados de la empresa.", D: "La dirección IP del servidor web." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El registrador debe saber (B) a qué servidores DNS debe 'apuntar' el TLD (.com) cuando alguien pregunte por tu dominio (ej. 'ns1.mihosting.com' y 'ns2.mihosting.com').",
        unidad: 3, orden: 58, subtema: "3.2.2. Registrar un dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "La información de contacto del propietario de un dominio (nombre, email, teléfono) se almacena en:",
        opciones: { A: "El registro A del dominio.", B: "El registro MX del dominio.", C: "La base de datos 'WHOIS'.", D: "Un archivo de texto en el servidor web." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "WHOIS (C) es una base de datos pública (aunque ahora a menudo protegida por privacidad) que almacena la información de contacto técnica y administrativa del propietario de un dominio.",
        unidad: 3, orden: 59, subtema: "3.2.2. Registrar un dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "El registro de un dominio es:",
        opciones: { A: "Una compra perpetua (para siempre).", B: "Un alquiler temporal (generalmente anual) que debe renovarse.", C: "Gratuito para empresas.", D: "Gestionado por DHCP." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "No se 'compra' un dominio, se 'alquila' (B). Se paga por el derecho de uso por un período (1, 2, 5 años) y se debe renovar antes de que expire, o queda libre para otros.",
        unidad: 3, orden: 60, subtema: "3.2.2. Registrar un dominio", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué tipo de registro DNS (Resource Record) se usa para apuntar un nombre de host (ej. 'www') a una dirección IPv4?",
        opciones: { A: "Registro A", B: "Registro AAAA", C: "Registro MX", D: "Registro CNAME" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "El registro 'A' (Address) (A) es el más común. Mapea un nombre de host (como 'www' o '@' para el dominio raíz) a una dirección IP de 32 bits (IPv4).",
        unidad: 3, orden: 61, subtema: "3.2.3. Tipos de registro", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Si deseo apuntar un nombre de host a una dirección IPv6, ¿qué tipo de registro DNS debo usar?",
        opciones: { A: "Registro A", B: "Registro AAAA", C: "Registro PTR", D: "Registro NS" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El registro 'AAAA' (B) (quad-A) cumple la misma función que el 'A', pero para las direcciones IPv6 de 128 bits, que son mucho más largas.",
        unidad: 3, orden: 62, subtema: "3.2.3. Tipos de registro", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "El registro 'MX' (Mail Exchanger) se utiliza para:",
        opciones: { A: "Indicar la dirección IP del servidor web.", B: "Especificar qué servidor de correo es responsable de recibir emails para ese dominio.", C: "Crear un alias para otro nombre de dominio.", D: "Almacenar texto arbitrario (SPF)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Cuando alguien envía un correo a 'usuario@miempresa.com', el servidor emisor busca el registro MX (B) de 'miempresa.com' para saber a qué servidor (ej. 'mail.miempresa.com') debe entregar el correo.",
        unidad: 3, orden: 63, subtema: "3.2.3. Tipos de registro", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Para qué sirve un registro 'CNAME' (Canonical Name)?",
        opciones: { A: "Para apuntar un nombre a una IP (como el A).", B: "Para crear un alias, apuntando un nombre de host a otro nombre de host.", C: "Para indicar el servidor de correo (como el MX).", D: "Para la resolución inversa (IP a Nombre)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "CNAME (B) es un alias. Es útil si 'ftp.miempresa.com' y 'www.miempresa.com' están en la misma IP. Se crea un registro A para 'www' y un CNAME para 'ftp' que apunte a 'www'. Si la IP cambia, solo se edita el registro A.",
        unidad: 3, orden: 64, subtema: "3.2.3. Tipos de registro", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Los registros 'NS' (Name Server) y 'SOA' (Start of Authority):",
        opciones: { A: "Apuntan a la IP del servidor web.", B: "Indican qué servidores DNS son los 'autoritativos' (NS) para la zona y quién es el administrador principal (SOA).", C: "Se usan para enviar correos.", D: "Son para direcciones IPv6." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "El registro NS (B) 'delega' la autoridad (ej. .com dice que los NS de google.com son...). El SOA (B) es el registro principal de la 'zona', con datos como el email del admin y tiempos de refresco.",
        unidad: 3, orden: 65, subtema: "3.2.3. Tipos de registro", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es el servicio 'FTP' (File Transfer Protocol)?",
        opciones: { A: "Un protocolo para navegar en páginas web (HTTP).", B: "Un protocolo para asignar IPs (DHCP).", C: "Un protocolo de red para la transferencia de archivos entre un cliente y un servidor.", D: "Un protocolo para enviar correos (SMTP)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "FTP (C) es uno de los protocolos más antiguos, diseñado específicamente para subir (upload) y descargar (download) archivos de un servidor remoto.",
        unidad: 3, orden: 66, subtema: "3.3. Servicio FTP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "FTP utiliza dos puertos (canales) de comunicación. ¿Para qué sirven?",
        opciones: { A: "Uno para subir y otro para bajar archivos.", B: "Uno para Windows y otro para Linux.", C: "Puerto 21 (Control) para comandos y Puerto 20 (Datos) para transferir el archivo.", D: "Ambos se usan para comandos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "FTP (C) usa un canal de 'Control' (puerto 21) para enviar comandos (USER, PASS, LIST, GET) y un canal de 'Datos' (puerto 20 en modo activo) para la transferencia del contenido del archivo.",
        unidad: 3, orden: 67, subtema: "3.3. Servicio FTP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Cuál es el principal problema de seguridad del FTP estándar?",
        opciones: { A: "Es demasiado rápido.", B: "Transmite los datos, incluyendo usuario y contraseña, en texto plano (sin cifrar).", C: "Solo funciona en Windows.", D: "Requiere mucho ancho de banda." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El FTP original (B) no tiene cifrado. Cualquiera que 'escuche' (sniffing) la red puede capturar el nombre de usuario y la contraseña, así como los archivos transferidos.",
        unidad: 3, orden: 68, subtema: "3.3. Servicio FTP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué protocolos modernos y seguros son la alternativa a FTP?",
        opciones: { A: "HTTP y DNS.", B: "DHCP.", C: "FTPS (FTP sobre SSL/TLS) y SFTP (SSH File Transfer Protocol).", D: "Telnet." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Para solucionar el problema de seguridad, se crearon FTPS (C), que añade cifrado SSL/TLS al FTP tradicional, y SFTP (C), que no usa FTP, sino que transfiere archivos sobre el protocolo seguro SSH.",
        unidad: 3, orden: 69, subtema: "3.3. Servicio FTP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "El 'Modo Pasivo' (PASV) de FTP se diseñó para solucionar problemas con:",
        opciones: { A: "Contraseñas débiles.", B: "Archivos muy grandes.", C: "Firewalls del lado del cliente.", D: "Servidores lentos." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "En modo 'Activo', el servidor (puerto 20) inicia la conexión de datos *hacia* el cliente. Los Firewalls del cliente (C) bloquean esto. En modo 'Pasivo', el cliente inicia ambas conexiones (control y datos) *hacia* el servidor.",
        unidad: 3, orden: 70, subtema: "3.3. Servicio FTP", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es un 'Servicio Web' (Web Server)?",
        opciones: { A: "Un navegador web como Chrome o Firefox.", B: "Un software en un servidor (ej. Apache, Nginx) que escucha peticiones HTTP y entrega páginas web.", C: "Un protocolo de transferencia de archivos (FTP).", D: "El cableado físico de Internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El Servidor Web (B) es el programa que 'aloja' los archivos de un sitio (HTML, CSS, imágenes) y los envía a los navegadores de los clientes que los solicitan vía HTTP/HTTPS.",
        unidad: 3, orden: 71, subtema: "3.4. Servicio Web", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué protocolo utiliza un Servicio Web para la comunicación estándar (no segura) y segura?",
        opciones: { A: "FTP (puerto 21) y FTPS (puerto 990).", B: "DNS (puerto 53) y DHCP (puerto 67).", C: "HTTP (puerto 80) y HTTPS (puerto 443).", D: "SMTP (puerto 25) y POP3 (puerto 110)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "HTTP (C) es el protocolo de transferencia de hipertexto (puerto 80). HTTPS (C) es la versión segura (Hypertext Transfer Protocol Secure) que cifra la comunicación usando SSL/TLS (puerto 443).",
        unidad: 3, orden: 72, subtema: "3.4. Servicio Web", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Software como Apache, Nginx e IIS (Internet Information Services) son ejemplos de:",
        opciones: { A: "Sistemas Operativos.", B: "Servidores Web.", C: "Servidores de Correo.", D: "Servidores DNS." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Estos (B) son los programas más populares que implementan el servicio web, capaces de procesar peticiones HTTP y servir contenido.",
        unidad: 3, orden: 73, subtema: "3.4. Servicio Web", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "El contenido 'Estático' en un servidor web se refiere a:",
        opciones: { A: "Archivos (HTML, CSS, JPG) que se entregan al cliente tal como están almacenados.", B: "Contenido generado dinámicamente por un script (PHP, Python) en el servidor.", C: "Videos en streaming.", D: "Bases de datos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Contenido estático (A) no cambia. Si 100 usuarios piden 'logo.png', los 100 reciben el mismo archivo. El contenido 'dinámico' (B) se genera al momento (ej. un carrito de compras).",
        unidad: 3, orden: 74, subtema: "3.4. Servicio Web", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es un 'Host Virtual' (Virtual Host) en un servidor web?",
        opciones: { A: "Una máquina virtual (VM).", B: "Una técnica que permite a un solo servidor web alojar múltiples sitios web (dominios) en la misma IP.", C: "Un tipo de certificado SSL.", D: "Un navegador web." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los 'Virtual Hosts' (B) (en Apache) o 'Server Blocks' (en Nginx) permiten que un solo servidor (una IP) responda a 'sitio1.com' y 'sitio2.com' con contenido diferente para cada uno.",
        unidad: 3, orden: 75, subtema: "3.4. Servicio Web", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué protocolo se utiliza para el 'envío' de correo electrónico entre servidores?",
        opciones: { A: "POP3 (Post Office Protocol 3)", B: "IMAP (Internet Message Access Protocol)", C: "SMTP (Simple Mail Transfer Protocol)", D: "HTTP (Hypertext Transfer Protocol)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "SMTP (C), usualmente en el puerto 25, es el protocolo estándar para 'empujar' (push) correos desde un cliente a un servidor, y para la transferencia entre servidores de correo.",
        unidad: 3, orden: 76, subtema: "3.5. Servicio de correo electrónico", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Cuál es la diferencia entre los protocolos POP3 e IMAP?",
        opciones: { A: "POP3 envía correos e IMAP los recibe.", B: "IMAP envía correos y POP3 los recibe.", C: "POP3 descarga los correos al cliente (y usualmente los borra del servidor); IMAP sincroniza los correos (permanecen en el servidor).", D: "POP3 es seguro e IMAP no." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "POP3 (C) es un modelo antiguo (descargar y borrar). IMAP (C) es el modelo moderno: permite ver el correo desde múltiples dispositivos (PC, móvil) porque los correos y carpetas están sincronizados en el servidor.",
        unidad: 3, orden: 77, subtema: "3.5. Servicio de correo electrónico", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué es un MUA (Mail User Agent) y un MTA (Mail Transfer Agent)?",
        opciones: { A: "MUA es el servidor (Postfix) y MTA es el cliente (Outlook).", B: "MUA es el cliente (Outlook, Thunderbird); MTA es el software del servidor (Postfix, Exchange) que transfiere correos.", C: "Ambos son protocolos (SMTP e IMAP).", D: "MUA es el destinatario y MTA es el remitente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "El MUA (B) es el programa del usuario. El MTA (B) es el 'servicio de correo' en sí, el software del servidor que usa SMTP para enrutar y entregar los mensajes a otros MTAs.",
        unidad: 3, orden: 78, subtema: "3.5. Servicio de correo electrónico", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "El registro DNS 'SPF' (Sender Policy Framework) ayuda a:",
        opciones: { A: "Alojar páginas web.", B: "Asignar IPs.", C: "Combatir el 'spam' (correo no deseado) validando que un servidor está autorizado para enviar correos de un dominio.", D: "Transferir archivos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "SPF (C) es un registro TXT en el DNS que lista las IPs de los servidores autorizados a enviar correos @miempresa.com. Ayuda a evitar la suplantación de identidad (spoofing).",
        unidad: 3, orden: 79, subtema: "3.5. Servicio de correo electrónico", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "Software como Postfix, Sendmail y Microsoft Exchange son ejemplos de:",
        opciones: { A: "Clientes de correo (MUA).", B: "Servidores de correo (MTA).", C: "Servidores web.", D: "Servidores DNS." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Estos (B) son los programas de servidor (MTA) más conocidos que gestionan el almacenamiento, envío y recepción de correos electrónicos usando SMTP, POP3 e IMAP.",
        unidad: 3, orden: 80, subtema: "3.5. Servicio de correo electrónico", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Cuál es el propósito de un 'Servicio de Acceso Remoto'?",
        opciones: { A: "Permitir a un usuario controlar o acceder a un sistema (ej. un servidor) a través de una red (como Internet).", B: "Enviar correos electrónicos.", C: "Alojar sitios web.", D: "Imprimir documentos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "El acceso remoto (A) es fundamental para la administración de sistemas, permitiendo a los administradores gestionar servidores que están físicamente en otro lugar.",
        unidad: 3, orden: 81, subtema: "3.6. Servicio de acceso remoto", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Cuál es el principal problema de seguridad del protocolo 'Telnet'?",
        opciones: { A: "Es muy lento.", B: "Solo funciona en Linux.", C: "Transmite toda la sesión, incluyendo usuario y contraseña, en texto plano (sin cifrar).", D: "Es demasiado moderno y complejo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Telnet (C) (puerto 23) fue el protocolo original de acceso remoto por terminal, pero es extremadamente inseguro. Ha sido reemplazado casi en su totalidad por SSH.",
        unidad: 3, orden: 82, subtema: "3.6. Servicio de acceso remoto", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "'SSH' (Secure Shell) es el estándar moderno para acceso remoto por línea de comandos porque:",
        opciones: { A: "Es idéntico a Telnet.", B: "Cifra toda la comunicación (autenticación y datos), previniendo el 'sniffing'.", C: "No requiere contraseña.", D: "Solo permite transferir archivos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "SSH (B), en el puerto 22, proporciona una 'shell' (terminal) remota segura al cifrar toda la sesión, haciendo imposible que alguien en la red intercepte la contraseña o los comandos.",
        unidad: 3, orden: 83, subtema: "3.6. Servicio de acceso remoto", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "¿Qué tipo de acceso remoto proporciona 'RDP' (Remote Desktop Protocol) de Microsoft?",
        opciones: { A: "Solo una línea de comandos (terminal).", B: "Una experiencia de escritorio gráfico completo (GUI) de un sistema Windows remoto.", C: "Transferencia de archivos (FTP).", D: "Servicio de correo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Mientras SSH da una terminal (CLI), RDP (B) (puerto 3389) transmite la interfaz gráfica completa, permitiendo controlar un PC Windows remoto como si se estuviera sentado frente a él.",
        unidad: 3, orden: 84, subtema: "3.6. Servicio de acceso remoto", tituloUnidad: "Servicios (Licenciamiento)"
    },
    {
        pregunta: "'VNC' (Virtual Network Computing) es un servicio de acceso remoto que:",
        opciones: { A: "Es solo para línea de comandos (como SSH).", B: "Es similar a RDP, transmitiendo el escritorio gráfico, y es multiplataforma (Linux, Mac, Windows).", C: "Es un protocolo de correo.", D: "Se usa para asignar IPs (DHCP)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "VNC (B) es otra solución popular para el control de escritorio gráfico remoto. A diferencia de RDP (nativo de Windows), VNC es un estándar abierto y funciona en casi cualquier SO.",
        unidad: 3, orden: 85, subtema: "3.6. Servicio de acceso remoto", tituloUnidad: "Servicios (Licenciamiento)"
    },
    // --- UNIDAD IV. Active Directory (AD) o Directorio Activo (DA) ---
    {
        pregunta: "¿Qué es 'Active Directory' (AD) de Microsoft?",
        opciones: { A: "Un sistema operativo de red.", B: "Un servicio de directorio que centraliza la autenticación y autorización de usuarios y recursos en una red Windows.", C: "Un servidor web como Apache.", D: "Un protocolo de acceso remoto como SSH." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "AD (B) es la base de datos central de una red Windows. Almacena usuarios, contraseñas, equipos, impresoras y permisos, permitiendo la administración centralizada.",
        unidad: 4, orden: 86, subtema: "4.1. Instalación del controlador de dominio", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Un 'Controlador de Dominio' (Domain Controller - DC) es:",
        opciones: { A: "Cualquier computadora cliente en la red.", B: "El navegador web.", C: "Un servidor que ejecuta Active Directory Domain Services (AD DS) y almacena la base de datos de AD.", D: "Un firewall." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El DC (C) es el servidor (o servidores) que 'controla' el dominio. Autentica los inicios de sesión ('logons') y aplica las políticas de seguridad.",
        unidad: 4, orden: 87, subtema: "4.1. Instalación del controlador de dominio", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Un 'Dominio' en el contexto de AD es:",
        opciones: { A: "Un nombre de internet (ej. google.com).", B: "Un límite administrativo y de seguridad para un conjunto de objetos (usuarios, equipos).", C: "Un grupo de trabajo (Workgroup).", D: "Un solo controlador de dominio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un dominio (B) (ej. 'miempresa.local') es el contenedor principal. Todos los usuarios y equipos dentro de ese dominio comparten políticas y una base de datos de seguridad común.",
        unidad: 4, orden: 88, subtema: "4.1. Instalación del controlador de dominio", tituloUnidad: "ActiveA Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Un 'Bosque' (Forest) de Active Directory es:",
        opciones: { A: "Un solo controlador de dominio.", B: "El nivel más alto de la estructura de AD, que puede contener uno o más 'Árboles' (Trees) y dominios.", C: "Un grupo de usuarios.", D: "El servidor DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El 'Bosque' (B) es el límite de seguridad máximo. El primer dominio que se crea en una organización define el bosque. Otros dominios pueden unirse a él, confiando entre sí.",
        unidad: 4, orden: 89, subtema: "4.1. Instalación del controlador de dominio", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué rol de servidor debe instalarse en Windows Server para 'promover' un servidor a Controlador de Dominio?",
        opciones: { A: "Servidor Web (IIS).", B: "Servicios de Dominio de Active Directory (AD DS).", C: "Servidor DHCP.", D: "Servidor FTP." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Primero se instala el 'rol' de AD DS (B). Una vez instalado, se ejecuta el asistente de 'promoción' para configurar el nuevo dominio o añadirlo a uno existente.",
        unidad: 4, orden: 90, subtema: "4.1. Instalación del controlador de dominio", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Una 'tarea previa' crucial antes de instalar el primer Controlador de Dominio es:",
        opciones: { A: "Instalar un juego en el servidor.", B: "Asignar una dirección IP estática al servidor.", C: "Conectar un micrófono.", D: "Poner el servidor en modo DHCP." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Un DC es un servicio crítico (como el DNS que depende de él). No puede cambiar de IP. Debe tener una IP estática (B) configurada manualmente antes de la promoción.",
        unidad: 4, orden: 91, subtema: "4.1.1. Tareas previas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "En las tareas previas, el servidor que será DC debe apuntar su configuración de DNS a:",
        opciones: { A: "Un DNS público como 8.8.8.8 (Google).", B: "Sí mismo (a su propia IP estática o 127.0.0.1).", C: "No necesita DNS.", D: "El servidor DHCP." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "AD depende críticamente de DNS. Al promover el primer DC, este también se convierte en servidor DNS. Debe consultarse a sí mismo (B) para resolver los nombres del dominio que él mismo crea.",
        unidad: 4, orden: 92, subtema: "4.1.1. Tareas previas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Antes de la instalación, es recomendable que el servidor tenga:",
        opciones: { A: "El firewall desactivado.", B: "Las últimas actualizaciones de seguridad de Windows instaladas.", C: "Una conexión a Internet muy lenta.", D: "Poca memoria RAM." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Siendo un componente de seguridad tan crítico, es una buena práctica (B) asegurar que el SO base esté completamente actualizado antes de instalar AD DS.",
        unidad: 4, orden: 93, subtema: "4.1.1. Tareas previas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué se debe verificar respecto al 'Nombre del Equipo' (Hostname) antes de la promoción?",
        opciones: { A: "Que sea un nombre aleatorio (ej. 'WIN-SDF87G').", B: "Que sea un nombre descriptivo y final (ej. 'SRV-DC01'), ya que cambiarlo después es complejo.", C: "Que tenga menos de 3 letras.", D: "Que sea igual al nombre del dominio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es una tarea previa importante (B). Cambiar el nombre a un servidor *después* de que es un Controlador de Dominio es un proceso complicado y riesgoso. Es mejor hacerlo antes.",
        unidad: 4, orden: 94, subtema: "4.1.1. Tareas previas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "El 'Nivel Funcional' del Bosque y del Dominio es una tarea previa que define:",
        opciones: { A: "La velocidad de la red.", B: "Las características de AD que estarán disponibles y la versión más antigua de Windows Server permitida como DC.", C: "Cuántos usuarios se pueden crear.", D: "El color de la interfaz de Windows." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Al crear un dominio (B), se elige un nivel funcional (ej. 'Windows Server 2016'). Esto significa que solo DCs de 2016 o superior pueden unirse, y se activan las características de AD de esa versión.",
        unidad: 4, orden: 95, subtema: "4.1.1. Tareas previas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Al instalar (promover) el 'primer' DC en una organización, ¿qué se debe crear?",
        opciones: { A: "Un nuevo 'Bosque' (Forest).", B: "Un DC 'secundario' (RODC).", C: "Unir el servidor a un dominio existente.", D: "Una nueva 'Unidad Organizativa' (OU)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "La primera instalación (A) es la más importante, ya que define la raíz del nuevo bosque y crea el primer dominio (ej. 'miempresa.local').",
        unidad: 4, orden: 96, subtema: "4.1.2. Instalación", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Si ya existe un dominio (ej. 'miempresa.local') y se instala un segundo DC, ¿qué opción se debe elegir?",
        opciones: { A: "Crear un nuevo bosque.", B: "Crear un nuevo dominio.", C: "Añadir un controlador de dominio a un dominio existente.", D: "Crear un nuevo árbol." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Para redundancia y balanceo de carga (C), se instalan múltiples DCs. El segundo (y siguientes) se unen al dominio ya creado, replicando la base de datos de AD.",
        unidad: 4, orden: 97, subtema: "4.1.2. Instalación", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué es la contraseña 'DSRM' (Directory Services Restore Mode) que se solicita durante la instalación?",
        opciones: { A: "La contraseña del administrador del dominio.", B: "Una contraseña especial usada para arrancar el DC en 'Modo Seguro' y restaurar AD desde un backup.", C: "La contraseña de la BIOS.", D: "La clave de la licencia de Windows." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La contraseña DSRM (B) es crítica para la recuperación de desastres. Es diferente a la del administrador y solo se usa si AD se corrompe y necesita ser restaurado.",
        unidad: 4, orden: 98, subtema: "4.1.2. Instalación", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué servicios se instalan 'automáticamente' junto con el primer DC?",
        opciones: { A: "Servidor Web (IIS) y Servidor FTP.", B: "Servidor DNS y Catálogo Global (GC).", C: "Servidor DHCP y Correo (Exchange).", D: "Ninguno, deben instalarse manualmente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "AD no puede funcionar sin DNS (B). El asistente de promoción instala y configura automáticamente el rol de DNS en el primer DC para que maneje la zona del nuevo dominio.",
        unidad: 4, orden: 99, subtema: "4.1.2. Instalación", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La carpeta 'SYSVOL' creada durante la instalación de AD contiene:",
        opciones: { A: "Los archivos de log de Windows.", B: "Las bases de datos de todos los usuarios.", C: "Archivos públicos (como scripts de inicio de sesión y GPOs) que deben replicarse a todos los DCs.", D: "El sistema operativo Windows." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "SYSVOL (C) es una carpeta compartida especial. Almacena las plantillas de las Directivas de Grupo (GPO) y otros archivos que deben ser idénticos en todos los controladores de dominio.",
        unidad: 4, orden: 100, subtema: "4.1.2. Instalación", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué es una 'Unidad Organizativa' (OU - Organizational Unit)?",
        opciones: { A: "Un contenedor genérico (como 'Users') que no se puede modificar.", B: "Un contenedor dentro de AD creado por el administrador para organizar objetos (usuarios, equipos) y aplicar GPOs.", C: "Un dominio separado.", D: "Un grupo de seguridad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Las OUs (B) son la base de la administración. Permiten delegar control (ej. un admin para la OU 'Ventas') y aplicar políticas específicas (ej. 'Bloquear USB' solo a la OU 'Alumnos').",
        unidad: 4, orden: 101, subtema: "4.2. Administración del directorio activo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Diferencia entre un 'Grupo de Seguridad' y un 'Grupo de Distribución' en AD:",
        opciones: { A: "No hay diferencia.", B: "Seguridad se usa para asignar permisos (ej. a carpetas); Distribución se usa para listas de email (ej. en Exchange).", C: "Distribución se usa para permisos y Seguridad para email.", D: "Los Grupos de Seguridad no pueden tener usuarios." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un Grupo de Seguridad (B) tiene un SID (identificador de seguridad) y se usa para dar permisos. Un Grupo de Distribución (B) es solo una lista de correos y no puede usarse para asignar permisos.",
        unidad: 4, orden: 102, subtema: "4.2. Administración del directorio activo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La 'Delegación de Control' en AD permite:",
        opciones: { A: "Borrar todo el dominio.", B: "Dar permisos específicos a un usuario o grupo sobre una OU (ej. 'Resetear contraseñas'), sin hacerlo Administrador del Dominio.", C: "Que los usuarios se unan al dominio.", D: "Instalar un nuevo DC." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es un principio de seguridad clave (B). En lugar de dar permisos totales (Admin del Dominio), se delegan tareas mínimas (ej. al soporte técnico) sobre una OU específica.",
        unidad: 4, orden: 103, subtema: "4.2. Administración del directorio activo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué es un 'Catálogo Global' (Global Catalog - GC)?",
        opciones: { A: "Un DC que solo guarda datos de su propio dominio.", B: "Un rol en un DC que almacena una copia parcial de todos los objetos de todos los dominios del 'Bosque'.", C: "La lista de todos los grupos de seguridad.", D: "El servidor DNS." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "El GC (B) es el 'índice' del bosque. Permite a los usuarios encontrar objetos (ej. impresoras) en otros dominios y es crucial para el inicio de sesión universal.",
        unidad: 4, orden: 104, subtema: "4.2. Administración del directorio activo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Los roles 'FSMO' (Flexible Single Master Operations) son:",
        opciones: { A: "Roles que todos los DCs tienen.", B: "Cinco roles únicos (ej. Maestro de Esquema, PDC Emulator) que son críticos y solo los posee un DC a la vez.", C: "Permisos de usuario.", D: "Tipos de GPOs." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Ciertas operaciones (B) son tan sensibles (ej. modificar el Esquema de AD) que solo un DC ('maestro') puede hacerlas. Si ese DC falla, el rol debe ser 'transferido' o 'tomado' (seized) por otro.",
        unidad: 4, orden: 105, subtema: "4.2. Administración del directorio activo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Cuál es la herramienta administrativa (consola MMC) principal para crear usuarios, grupos y OUs?",
        opciones: { A: "Administrador de Directivas de Grupo (GPMC).", B: "Sitios y Servicios de Active Directory.", C: "Usuarios y Equipos de ActiveDirectory (ADUC).", D: "Dominios y Confianzas de Active Directory." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "ADUC (C) (dsa.msc) es la herramienta del día a día. Se usa para gestionar el 90% de los objetos: crear/borrar usuarios, resetear contraseñas, añadir usuarios a grupos, y crear OUs.",
        unidad: 4, orden: 106, subtema: "4.2.1. Herramientas administrativas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Para qué se utiliza la consola 'Sitios y Servicios de Active Directory'?",
        opciones: { A: "Para crear usuarios.", B: "Para definir la topología física de la red (Subredes, Sitios) y gestionar la replicación de AD entre DCs.", C: "Para gestionar GPOs.", D: "Para gestionar DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Esta herramienta (B) mapea la estructura física (ej. 'Oficina-CDMX', 'Oficina-MTY') y las subredes IP, controlando *cuándo* y *cómo* los DCs replican datos entre sitios (ej. para no saturar enlaces WAN).",
        unidad: 4, orden: 107, subtema: "4.2.1. Herramientas administrativas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La consola 'Administración de Directivas de Grupo' (GPMC) se usa para:",
        opciones: { A: "Crear, editar, vincular (link) y solucionar problemas de GPOs.", B: "Resetear contraseñas de usuarios.", C: "Gestionar los roles FSMO.", D: "Crear Sitios y Subredes." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "GPMC (Group Policy Management Console) (A) es la herramienta centralizada para todo lo relacionado con las Directivas de Grupo (GPOs), que aplican configuraciones a usuarios y equipos.",
        unidad: 4, orden: 108, subtema: "4.2.1. Herramientas administrativas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "El 'Centro de Administración de Active Directory' (ADAC) es:",
        opciones: { A: "Una herramienta antigua de línea de comandos.", B: "Una interfaz gráfica moderna (basada en PowerShell) que reemplaza y mejora a 'Usuarios y Equipos de AD'.", C: "Una herramienta solo para GPOs.", D: "Un editor del Esquema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "ADAC (B) es la evolución de ADUC. Ofrece una interfaz más rica, búsqueda mejorada y expone visualmente los comandos de PowerShell que se ejecutan por detrás.",
        unidad: 4, orden: 109, subtema: "4.2.1. Herramientas administrativas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué herramienta se usa para gestionar las relaciones de confianza (Trusts) entre dominios o bosques?",
        opciones: { A: "Usuarios y Equipos de Active Directory.", B: "Dominios y Confianzas de Active Directory.", C: "Editor del Esquema de Active Directory.", D: "Administrador de DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Esta consola (B) se usa para administrar los niveles funcionales del dominio/bosque y para crear 'confianzas' manuales, permitiendo que usuarios de un bosque accedan a recursos de otro.",
        unidad: 4, orden: 110, subtema: "4.2.1. Herramientas administrativas", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué es un 'Objeto' en Active Directory?",
        opciones: { A: "Solo los usuarios.", B: "Una entidad en la base de datos (como un Usuario, un Grupo, un Equipo, una OU, una Impresora).", C: "Un archivo en el disco duro.", D: "Una directiva de grupo (GPO)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "AD es una base de datos de objetos (B). Cada objeto tiene 'atributos' (ej. un objeto Usuario tiene atributos como 'Nombre', 'Apellido', 'Contraseña', 'MiembroDe').",
        unidad: 4, orden: 111, subtema: "4.2.2. Administración básica de objetos", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Al crear un nuevo 'Usuario' en AD, ¿qué es el 'Nombre de inicio de sesión de usuario' (User Principal Name - UPN)?",
        opciones: { A: "El nombre completo (Ej. 'Juan Pérez').", B: "Un identificador único con formato de email (ej. 'jperez@miempresa.local').", C: "El nombre de estilo antiguo (Ej. 'MIEMPRESA\\jperez').", D: "La contraseña del usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El UPN (B) es el formato de inicio de sesión moderno y preferido, especialmente en entornos híbridos con la nube (Azure AD). El nombre de la opción C es el 'sAMAccountName'.",
        unidad: 4, orden: 112, subtema: "4.2.2. Administración básica de objetos", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La estrategia de permisos recomendada en AD es 'AGDLP' o 'AGP'. ¿Qué implica?",
        opciones: { A: "Añadir Usuarios (A) directamente a los Permisos (P).", B: "Añadir Usuarios (A) a Grupos Globales (G), y añadir esos Grupos (G) a los Permisos (P) de un recurso.", C: "Añadir Permisos (P) a los Usuarios (A).", D: "Añadir Grupos (G) a otros Grupos (G)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La mejor práctica (B) es: 1. Agrupar Usuarios por función (ej. 'G_Ventas') (A->G). 2. Dar Permisos al recurso (carpeta) a un Grupo Local ('DL_Carpeta_Ventas_Modificar'). 3. Hacer el Grupo Global (G_Ventas) miembro del Grupo Local (DL_...). (A->G->DL->P).",
        unidad: 4, orden: 113, subtema: "4.2.2. Administración básica de objetos", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué es un 'Perfil Móvil' (Roaming Profile) para un objeto usuario?",
        opciones: { A: "Un perfil que solo funciona en laptops.", B: "Una configuración que almacena el perfil del usuario (Escritorio, Mis Documentos) en un servidor de red.", C: "Una política de GPO.", D: "El teléfono móvil del usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Al configurar un perfil móvil (B), el usuario puede iniciar sesión en cualquier PC del dominio y su escritorio y configuraciones 'le siguen', ya que se descargan del servidor.",
        unidad: 4, orden: 114, subtema: "4.2.2. Administración básica de objetos", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Para que un equipo (PC) sea gestionado por AD (reciba GPOs, etc.), debe ser:",
        opciones: { A: "Ignorado por AD.", B: "Borrado de AD.", C: "'Unido al Dominio'.", D: "Configurado como Controlador de Dominio." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Una PC en un 'Grupo de Trabajo' es independiente. Al 'Unirla al Dominio' (C), se crea un objeto 'Equipo' en AD, y la PC empieza a autenticarse contra el DC y a recibir políticas.",
        unidad: 4, orden: 115, subtema: "4.2.2. Administración básica de objetos", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué es una 'Directiva de Grupo' (GPO - Group Policy Object)?",
        opciones: { A: "Un objeto de usuario.", B: "Un objeto de equipo.", C: "Un conjunto de configuraciones (ej. 'Prohibir Panel de Control') que se aplica a usuarios o equipos.", D: "Un script de inicio de sesión." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Las GPOs (C) son la principal herramienta de administración de AD. Permiten configurar masivamente miles de equipos y usuarios desde un punto central.",
        unidad: 4, orden: 116, subtema: "4.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Las GPOs se 'vinculan' (link) a contenedores en un orden específico (LSDOU). ¿Qué significa?",
        opciones: { A: "Linux, Servidor, Dominio, OU.", B: "Local, Sitio (Site), Dominio (Domain), Unidad Organizativa (OU).", C: "Local, Sincronizado, Directo, Urgente.", D: "Log, Script, Disco, Usuario." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Es el orden de procesamiento (B). Primero se aplica la GPO Local de la PC, luego las GPOs del Sitio, luego las del Dominio, y finalmente las de la OU. La última en aplicarse 'gana' en caso de conflicto.",
        unidad: 4, orden: 117, subtema: "4.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Una GPO tiene dos secciones de configuración:",
        opciones: { A: "Usuarios y Grupos.", B: "Configuración de Equipo y Configuración de Usuario.", C: "Sitios y Dominios.", D: "Scripts y Seguridad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las configuraciones de 'Equipo' (B) se aplican cuando la PC arranca (afectan a todos los usuarios de esa PC). Las de 'Usuario' (B) se aplican cuando el usuario inicia sesión (le siguen a donde vaya).",
        unidad: 4, orden: 118, subtema: "4.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué comando se utiliza en el cliente (Windows) para forzar la actualización de las Directivas de Grupo?",
        opciones: { A: "ipconfig /renew", B: "format c:", C: "gpupdate /force", D: "net use" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Por defecto, las GPOs se refrescan cada 90-120 minutos. El comando 'gpupdate /force' (C) obliga al cliente a contactar al DC y reaplicar todas las políticas inmediatamente.",
        unidad: 4, orden: 119, subtema: "4.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "El 'Filtrado de GPO' (Filtering) permite aplicar una GPO solo a:",
        opciones: { A: "Miembros de un Grupo de Seguridad específico.", B: "Usuarios que están en otro dominio.", C: "Equipos que están apagados.", D: "Usuarios que no son administradores." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Se puede vincular una GPO a una OU (ej. 'Ventas'), pero usar 'Filtrado de Seguridad' (A) para que *dentro* de esa OU, la GPO solo se aplique a los miembros del grupo 'Gerentes_Ventas'.",
        unidad: 4, orden: 120, subtema: "4.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué GPO es famosa por definir la 'Directiva de Contraseñas' (longitud, complejidad, historial)?",
        opciones: { A: "Default Domain Controllers Policy.", B: "Default Domain Policy.", C: "Local Security Policy.", D: "Una GPO personalizada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La 'Default Domain Policy' (B), vinculada a la raíz del dominio, es donde se deben configurar las políticas de contraseña y bloqueo de cuenta, ya que el dominio las gestiona centralmente.",
        unidad: 4, orden: 121, subtema: "4.3.1. Directivas de seguridad", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La 'Asignación de Derechos de Usuario' (ej. 'Permitir inicio de sesión local') es una directiva de seguridad que controla:",
        opciones: { A: "Qué usuarios pueden ejecutar qué acciones privilegiadas en un equipo.", B: "La complejidad de la contraseña.", C: "El firewall de Windows.", D: "Las actualizaciones de Windows." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Esta sección (A) de las GPOs de seguridad define quién puede hacer qué (ej. 'Apagar el sistema', 'Hacer copia de seguridad', 'Iniciar sesión como servicio').",
        unidad: 4, orden: 122, subtema: "4.3.1. Directivas de seguridad", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Las 'Directivas de Auditoría' (Audit Policies) permiten:",
        opciones: { A: "Bloquear usuarios.", B: "Registrar eventos de seguridad (ej. 'Inicio de sesión correcto', 'Fallo de inicio de sesión', 'Acceso a objeto').", C: "Cambiar contraseñas.", D: "Configurar el DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La auditoría (B) es clave para la seguridad forense. Permite al administrador registrar quién hizo qué y cuándo en el Visor de Eventos, para investigar incidentes.",
        unidad: 4, orden: 123, subtema: "4.3.1. Directivas de seguridad", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué GPO se utiliza para configurar centralizadamente el 'Firewall de Windows' en todos los equipos del dominio?",
        opciones: { A: "Default Domain Policy.", B: "Una GPO vinculada a la OU que contiene los equipos.", C: "La política local de cada equipo.", D: "El servidor DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Se puede (y debe) gestionar el Firewall mediante GPO (B). Se crea una GPO (ej. 'Pol-Firewall-Equipos') y se vincula a la OU de los equipos para abrir/cerrar puertos de forma centralizada.",
        unidad: 4, orden: 124, subtema: "4.3.1. Directivas de seguridad", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "Las 'Directivas de Restricción de Software' (SRP) o 'AppLocker' son directivas de seguridad para:",
        opciones: { A: "Controlar qué aplicaciones (ejecutables) tienen permitido ejecutarse en los equipos cliente.", B: "Gestionar contraseñas.", C: "Configurar la red.", D: "Auditar inicios de sesión." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Son una defensa contra malware (A). El administrador puede crear una 'lista blanca' (solo ejecutar esto) o 'lista negra' (no ejecutar esto) para prevenir que los usuarios ejecuten software no autorizado.",
        unidad: 4, orden: 125, subtema: "4.3.1. Directivas de seguridad", tituloUnidad: "ActiveD Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La 'Directiva de Grupo Local' (LGPO) se almacena en:",
        opciones: { A: "El Controlador de Dominio (DC) únicamente.", B: "Cada computadora Windows individualmente.", C: "El servidor DNS.", D: "El servidor DHCP." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Cada PC o Servidor (B) tiene su propia base de datos de políticas locales (se accede con gpedit.msc). Estas son las primeras en aplicarse (el 'L' en LSDOU).",
        unidad: 4, orden: 126, subtema: "4.3.2. Directivas de grupo local", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "En una PC unida a un dominio, si una GPO del Dominio y la GPO Local entran en conflicto:",
        opciones: { A: "Siempre gana la GPO Local.", B: "Se aplica un promedio de ambas.", C: "Causa un error y ninguna se aplica.", D: "Casi siempre gana la GPO del Dominio (AD)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Debido al orden LSDOU (Local -> Sitio -> Dominio -> OU), la política del Dominio (D) se aplica *después* de la Local, por lo tanto, la sobrescribe y 'gana' el conflicto.",
        unidad: 4, orden: 127, subtema: "4.3.2. Directivas de grupo local", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Cuándo es útil editar la Directiva de Grupo Local (gpedit.msc)?",
        opciones: { A: "En un Controlador de Dominio.", B: "Nunca, siempre debe usarse GPMC.", C: "En un equipo independiente (Workgroup) que no está unido a un dominio.", D: "Para crear usuarios de dominio." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "En un entorno de dominio, GPMC es lo correcto. Pero en una PC en casa o en un 'Grupo de Trabajo' (C), la única forma de gestionar políticas avanzadas es a través de la GPO Local.",
        unidad: 4, orden: 128, subtema: "4.3.2. Directivas de grupo local", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué herramienta se usa para editar la GPO Local?",
        opciones: { A: "gpmc.msc (Consola de Admin. de GPO de Dominio)", B: "gpedit.msc (Editor de Directivas de Grupo Local)", C: "dsa.msc (Usuarios y Equipos de AD)", D: "services.msc (Servicios)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El comando 'gpedit.msc' (B) abre el editor para la LGPO. 'gpmc.msc' (A) se instala en los DCs o con RSAT para gestionar las GPOs del *dominio*.",
        unidad: 4, orden: 129, subtema: "4.3.2. Directivas de grupo local", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La GPO Local puede tener configuraciones diferentes para:",
        opciones: { A: "Diferentes sitios de red.", B: "Administradores vs. No-Administradores en la misma PC.", C: "Diferentes dominios.", D: "Diferentes bosques." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Aunque es una sola GPO, el editor local permite aplicar 'Múltiples GPO Locales', definiendo políticas específicas para el grupo de Administradores, el de No-Administradores, o incluso usuarios específicos (B).",
        unidad: 4, orden: 130, subtema: "4.3.2. Directivas de grupo local", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "El 'Modelado de Directivas de Grupo' (Group Policy Modeling) en GPMC permite:",
        opciones: { A: "Aplicar GPOs inmediatamente.", B: "Simular el efecto (RSoP) de las GPOs en un usuario o equipo específico, antes de aplicarlas.", C: "Borrar todas las GPOs del dominio.", D: "Editar la GPO Local." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es una herramienta de planeación (B). Permite simular: '¿Qué pasaría si el usuario 'Juan' del grupo 'Ventas' inicia sesión en la PC 'LAPTOP-05' de la OU 'Portátiles'?'",
        unidad: 4, orden: 131, subtema: "4.3.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "La 'Herencia' (Inheritance) de GPOs significa que:",
        opciones: { A: "Las OUs de nivel superior no afectan a las OUs hijas.", B: "Por defecto, las GPOs vinculadas a una OU padre (ej. 'Ventas') se aplican también a las OUs hijas (ej. 'Ventas-Norte').", C: "Las GPOs Locales bloquean a las de Dominio.", D: "Las GPOs de Usuario no afectan a Equipos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las políticas 'fluyen hacia abajo' (B) en el árbol de OUs. Si se vincula 'Bloquear USB' a la OU 'General', todas las OUs dentro de 'General' heredarán esa política.",
        unidad: 4, orden: 132, subtema: "4.3.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué hace la opción 'Bloquear Herencia' (Block Inheritance) en una OU?",
        opciones: { A: "Impide que las GPOs vinculadas a esa OU se apliquen.", B: "Impide que las GPOs de contenedores padre (Dominio, OUs superiores) se apliquen a esta OU.", C: "Fuerza la aplicación de GPOs padre.", D: "Borra la OU." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Si la OU 'Servidores-Criticos' no debe recibir la GPO 'Reiniciar-Martes' del Dominio, se marca 'Bloquear Herencia' (B) en esa OU para detener el flujo de políticas.",
        unidad: 4, orden: 133, subtema: "4.3.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "¿Qué hace la opción 'Exigir' (Enforced) en el vínculo de una GPO?",
        opciones: { A: "Impide que esa GPO se aplique.", B: "Asegura que esa GPO 'gane' siempre, impidiendo que OUs hijas con 'Bloquear Herencia' puedan detenerla.", C: "La aplica solo a grupos de seguridad.", D: "La aplica solo a la GPO Local." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "'Exigir' (B) (o 'No Sobrescribir') es la contraparte de 'Bloquear Herencia'. Una GPO 'Exigida' (ej. la de contraseñas del dominio) no puede ser bloqueada por OUs hijas.",
        unidad: 4, orden: 134, subtema: "4.3.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    {
        pregunta: "El 'Resultado de Directivas de Grupo' (Group Policy Results) en GPMC es una herramienta para:",
        opciones: { A: "Simular GPOs (Modelado).", B: "Conectarse a un cliente y generar un informe RSoP (Conjunto Resultante de Directivas) de qué GPOs *realmente* se aplicaron.", C: "Editar GPOs.", D: "Crear usuarios." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es la herramienta de diagnóstico (B). El Modelado (A) es 'qué *debería* pasar'. El Resultado (B) es 'qué *pasó* realmente', mostrando qué GPOs se aplicaron y cuáles ganaron los conflictos.",
        unidad: 4, orden: 135, subtema: "4.3.3. Administración de directivas de grupo", tituloUnidad: "Active Directory (AD) o Directorio Activo (DA)"
    },
    // --- UNIDAD V. Instalación y configuración SO libres (Linux) ---
    {
        pregunta: "¿Qué es una 'Distribución' de Linux (Distro)?",
        opciones: { A: "El Kernel de Linux únicamente.", B: "Un sistema operativo completo que empaqueta el Kernel de Linux con software adicional (GUI, herramientas GNU, etc.).", C: "Un tipo de licencia de software.", D: "Un comando de la terminal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Linux es solo el Kernel. Una 'Distro' (B) (como Ubuntu, Fedora, Debian) es un paquete usable que combina el kernel con un gestor de paquetes, un entorno de escritorio (GNOME, KDE) y software de aplicación.",
        unidad: 5, orden: 136, subtema: "5.1. Distribuciones", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Ubuntu, Linux Mint y Pop!_OS son distribuciones basadas en:",
        opciones: { A: "Debian", B: "Red Hat (RHEL)", C: "Arch Linux", D: "Slackware" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Debian (A) es una de las 'familias' más grandes. Se enfoca en la estabilidad y el software libre. Ubuntu se basa en Debian, y Mint/Pop!_OS se basan en Ubuntu.",
        unidad: 5, orden: 137, subtema: "5.1. Distribuciones", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Fedora, CentOS Stream y Rocky Linux son distribuciones relacionadas con:",
        opciones: { A: "Debian", B: "Red Hat Enterprise Linux (RHEL)", C: "Arch Linux", D: "Gentoo" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "RHEL (B) es la distro comercial enfocada a empresas. Fedora es el 'campo de pruebas' de Red Hat (más moderno). CentOS/Rocky/AlmaLinux son clones 'libres' de RHEL.",
        unidad: 5, orden: 138, subtema: "5.1. Distribuciones", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es un 'Gestor de Paquetes' en Linux (ej. APT, DNF, Pacman)?",
        opciones: { A: "El entorno de escritorio (GUI).", B: "Una herramienta para instalar, actualizar, y eliminar software de forma centralizada desde 'repositorios'.", C: "El Kernel de Linux.", D: "Un editor de texto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Es una diferencia clave con Windows. En Linux (B), no se descargan '.exe' de sitios web. Se usa un comando (ej. 'apt install firefox') que busca el software en un almacén (repositorio) oficial.",
        unidad: 5, orden: 139, subtema: "5.1. Distribuciones", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Una 'Rolling Release' (ej. Arch Linux) se diferencia de una 'Fixed Release' (ej. Ubuntu LTS) en que:",
        opciones: { A: "Rolling Release es más estable.", B: "Rolling Release recibe actualizaciones constantes (nunca hay 'nueva versión'); Fixed Release tiene versiones mayores cada 6 meses o 2 años.", C: "Fixed Release no recibe actualizaciones.", D: "Rolling Release usa .rpm y Fixed Release usa .deb." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Ubuntu LTS (B) (Fixed) es estable y predecible. Arch (B) (Rolling) siempre tiene el software más nuevo, pero requiere actualizaciones constantes y puede ser menos estable.",
        unidad: 5, orden: 140, subtema: "5.1. Distribuciones", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es el 'particionamiento' durante la instalación de Linux?",
        opciones: { A: "Elegir el nombre de usuario.", B: "Dividir el disco duro en secciones (particiones) para organizar el SO (ej. /, /home, swap).", C: "Configurar la red.", D: "Seleccionar el idioma." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El instalador (B) requiere definir cómo se usará el disco. Como mínimo se necesita una partición 'raíz' ( / ) para el sistema y una 'swap' (área de intercambio).",
        unidad: 5, orden: 141, subtema: "5.2. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Para qué sirve la partición 'swap' (área de intercambio)?",
        opciones: { A: "Es donde se instala el Kernel.", B: "Es un espacio en el disco duro que se usa como 'memoria RAM virtual' cuando la RAM física se llena.", C: "Es donde se guardan los archivos de los usuarios (/home).", D: "Es donde se instala el gestor de arranque (GRUB)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Swap (B) actúa como un desbordamiento de la RAM. También se usa para la 'hibernación' (guardar el estado de la RAM al disco para apagar completamente).",
        unidad: 5, orden: 142, subtema: "5.2. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Se recomienda crear una partición separada para '/home' porque:",
        opciones: { A: "Es obligatorio para el Kernel.", B: "Permite reinstalar el sistema operativo (en '/') sin borrar los archivos y configuraciones personales (en '/home').", C: "Acelera la conexión a Internet.", D: "Es necesario para la partición swap." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es una buena práctica (B). Si separas '/home', puedes formatear y reinstalar la partición raíz ( / ) para actualizar tu distro, y luego 'montar' tu /home existente, conservando todos tus datos.",
        unidad: 5, orden: 143, subtema: "5.2. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es 'GRUB' (GRand Unified Bootloader)?",
        opciones: { A: "Un entorno de escritorio.", B: "El software que se carga al arrancar la PC y permite elegir qué SO iniciar (ej. Linux o Windows).", C: "El gestor de paquetes de Debian.", D: "El firewall de Linux." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "GRUB (B) es el gestor de arranque más común. Se instala en el MBR/EFI y presenta el menú de arranque, siendo esencial en sistemas de 'arranque dual' (Dual Boot).",
        unidad: 5, orden: 144, subtema: "5.2. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Durante la instalación, el usuario 'root' es:",
        opciones: { A: "Un usuario estándar sin privilegios.", B: "El 'superusuario' o administrador del sistema, con permisos absolutos (similar al 'Administrador' en Windows).", C: "Un usuario para el correo electrónico.", D: "Un usuario que se borra después de instalar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "'root' (B) es el usuario con ID 0. Tiene poder total sobre el sistema, por lo que las distros modernas (como Ubuntu) lo desactivan y fomentan el uso de 'sudo'.",
        unidad: 5, orden: 145, subtema: "5.2. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué comando se usa en Linux para ver la configuración IP actual de las interfaces de red?",
        opciones: { A: "ls -l", B: "ip addr show (o ifconfig)", C: "ping google.com", D: "netstat -an" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El comando moderno es 'ip addr' (B) o su forma corta 'ip a'. El comando clásico (ahora obsoleto en muchos sistemas) es 'ifconfig' (B).",
        unidad: 5, orden: 146, subtema: "5.3. Configuración de la red", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El archivo '/etc/resolv.conf' en Linux se utiliza para:",
        opciones: { A: "Configurar la dirección IP estática.", B: "Definir las direcciones IP de los servidores DNS que el sistema debe consultar.", C: "Alojar las reglas del firewall (iptables).", D: "Listar los usuarios del sistema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Este archivo (B) le dice al 'resolver' del sistema a dónde ir a preguntar por nombres de dominio. Usualmente contiene líneas como 'nameserver 8.8.8.8'.",
        unidad: 5, orden: 147, subtema: "5.3. Configuración de la red", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El archivo '/etc/hosts' permite:",
        opciones: { A: "Configurar el firewall.", B: "Mapear manualmente direcciones IP a nombres de host, antes de consultar al DNS.", C: "Definir el gateway.", D: "Almacenar contraseñas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es un archivo de resolución local (B). El sistema lo revisa *antes* de ir al DNS. Es útil para pruebas (ej. '127.0.0.1 misitio.local') sin tener un DNS real.",
        unidad: 5, orden: 148, subtema: "5.3. Configuración de la red", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "En las distros modernas basadas en Debian/Ubuntu, ¿dónde se configura una IP estática de forma persistente?",
        opciones: { A: "En /etc/hosts.", B: "Mediante 'ip addr add ...' (esto no es persistente).", C: "Editando el archivo '/etc/network/interfaces' (antiguo) o usando 'Netplan' (YAML) (moderno).", D: "En /etc/resolv.conf." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "La configuración de red (C) ha cambiado. En sistemas modernos (Ubuntu 18.04+) se usa Netplan (archivos .yaml en /etc/netplan/) para definir IPs estáticas, gateways, etc.",
        unidad: 5, orden: 149, subtema: "5.3. Configuración de la red", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué comando se usa para verificar la conectividad de red básica (ICMP) con otro host?",
        opciones: { A: "ssh", B: "ftp", C: "ping", D: "ip addr" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El comando 'ping' (C) (ej. 'ping 8.8.8.8') envía paquetes ICMP 'Echo Request' para verificar si un host está en línea y medir el tiempo de respuesta (latencia).",
        unidad: 5, orden: 150, subtema: "5.3. Configuración de la red", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es 'iptables' en el contexto de Linux?",
        opciones: { A: "Una base de datos de IPs.", B: "Una herramienta de línea de comandos para configurar el firewall del Kernel de Linux (Netfilter).", C: "Un servidor DHCP.", D: "Un servidor DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "iptables (B) es la interfaz de usuario para manipular las 'tablas' y 'cadenas' (chains) del framework Netfilter, permitiendo crear reglas de firewall (permitir, denegar, reenviar).",
        unidad: 5, orden: 151, subtema: "5.3.1. iptables", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "En iptables, las tres 'cadenas' (chains) principales de la tabla 'filter' son:",
        opciones: { A: "IN, OUT, MIDDLE", B: "HTTP, FTP, SSH", C: "INPUT, OUTPUT, FORWARD", D: "TCP, UDP, ICMP" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Estas cadenas (C) definen el flujo del paquete: INPUT (paquetes destinados al propio servidor), OUTPUT (paquetes originados por el servidor), FORWARD (paquetes que el servidor solo enruta, ej. un router).",
        unidad: 5, orden: 152, subtema: "5.3.1. iptables", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El comando 'iptables -A INPUT -p tcp --dport 22 -j ACCEPT' ¿qué hace?",
        opciones: { A: "Bloquea todo el tráfico.", B: "Bloquea el puerto 22 (SSH).", C: "Añade (-A) a la cadena INPUT una regla que Acepta (-j ACCEPT) paquetes TCP destinados al puerto 22 (SSH).", D: "Acepta todo el tráfico de salida." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Desglosando (C): -A (Append) a INPUT, -p (protocolo) tcp, --dport (puerto destino) 22 (SSH), -j (jump/target) ACCEPT (Aceptar). Es la regla básica para permitir SSH.",
        unidad: 5, orden: 153, subtema: "5.3.1. iptables", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es la 'política por defecto' (default policy) de una cadena de iptables?",
        opciones: { A: "La primera regla de la lista.", B: "La acción (ej. ACCEPT o DROP) que se aplica a un paquete si *ninguna* regla coincide con él.", C: "Una regla que siempre permite SSH.", D: "Una regla que se aplica al tráfico UDP." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Una configuración segura (B) es 'Denegar por defecto' (policy DROP) y luego 'Permitir explícitamente' (reglas ACCEPT para SSH, HTTP). Lo opuesto es 'Permitir por defecto' (policy ACCEPT) y 'Denegar explícitamente'.",
        unidad: 5, orden: 154, subtema: "5.3.1. iptables", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "'nftables' es el sucesor moderno de iptables. ¿Cuál es una de sus ventajas?",
        opciones: { A: "Es mucho más lento.", B: "Tiene una sintaxis más compleja y verbosa.", C: "Unifica iptables, ip6tables, arptables, etc., en una sola herramienta con mejor rendimiento.", D: "No permite reglas de firewall." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "iptables (C) tenía herramientas separadas para IPv4 e IPv6. 'nftables' (C) las integra, ofrece una sintaxis más limpia y mejor rendimiento al interactuar con el Kernel.",
        unidad: 5, orden: 155, subtema: "5.3.1. iptables", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Para configurar un servidor Linux como servidor DHCP, ¿qué software se instala comúnmente?",
        opciones: { A: "Apache (Servidor Web).", B: "BIND (Servidor DNS).", C: "ISC DHCP Server o Dnsmasq.", D: "Postfix (Servidor de Correo)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El estándar de facto por muchos años fue 'isc-dhcp-server' (C). 'Dnsmasq' (C) es una alternativa más ligera que a menudo combina DHCP y DNS simple.",
        unidad: 5, orden: 156, subtema: "5.3.2. DHCP", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "En el archivo de configuración de ISC DHCP ('dhcpd.conf'), ¿qué define el bloque 'subnet'?",
        opciones: { A: "Un solo cliente.", B: "El dominio DNS.", C: "Una red IP específica (ej. 192.168.1.0) y los parámetros (rango, gateway) para esa red.", D: "Las reglas del firewall." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Se crea un bloque 'subnet 192.168.1.0 netmask 255.255.255.0 { ... }' (C). Dentro se define el 'range' (rango de IPs a prestar) y opciones como 'routers' (gateway) y 'domain-name-servers'.",
        unidad: 5, orden: 157, subtema: "5.3.2. DHCP", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Cómo se crea una 'reserva' de DHCP en 'dhcpd.conf'?",
        opciones: { A: "No es posible en Linux.", B: "Creando un bloque 'host' que asocia una dirección MAC (hardware-ethernet) a una IP fija (fixed-address).", C: "Editando el archivo /etc/hosts.", D: "Usando iptables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Se define un bloque 'host impresora { ... }' (B) donde se especifica la MAC Address de la impresora y la IP que siempre debe recibir.",
        unidad: 5, orden: 158, subtema: "5.3.2. DHCP", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es 'DHCP relay' (retransmisión DHCP)?",
        opciones: { A: "Tener dos servidores DHCP.", B: "Un servicio (agente) que escucha peticiones DHCP (broadcast) en una subred y las reenvía (unicast) a un servidor DHCP en otra subred.", C: "Un cliente DHCP.", D: "Un error del servidor DHCP." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Las peticiones DHCP (DORA) son 'broadcast' y no cruzan routers. Si solo hay un servidor DHCP (B), se necesita un 'relay' en las otras subredes para capturar esas peticiones y enviárselas al servidor.",
        unidad: 5, orden: 159, subtema: "5.3.2. DHCP", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El servicio DHCP (isc-dhcp-server) debe 'escuchar' en:",
        opciones: { A: "La interfaz de red conectada a la WAN (Internet).", B: "La interfaz de red conectada a la LAN (la red interna que necesita las IPs).", C: "El puerto 80 (HTTP).", D: "La dirección de loopback (127.0.0.1)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El servidor DHCP (B) debe estar en la misma red local (LAN) que los clientes que solicitan IPs, o tener un 'relay' (ver pregunta anterior).",
        unidad: 5, orden: 160, subtema: "5.3.2. DHCP", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué software es el servidor DNS más utilizado e histórico en sistemas Linux/UNIX?",
        opciones: { A: "Apache", B: "ISC DHCP Server", C: "BIND (Berkeley Internet Name Domain)", D: "Postfix" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "BIND (C) es el estándar de facto para servidores DNS en Internet. Es robusto, completo y complejo. Alternativas modernas incluyen PowerDNS, Unbound (solo recursivo) o Dnsmasq (simple).",
        unidad: 5, orden: 161, subtema: "5.4. Servidor DNS", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Un servidor DNS puede ser 'Autoritativo' (Master/Slave) o 'Recursivo' (Caché). ¿Cuál es la diferencia?",
        opciones: { A: "Autoritativo envía correos; Recursivo los recibe.", B: "Autoritativo 'posee' los registros de una zona (ej. miempresa.com); Recursivo resuelve consultas para clientes (ej. busca google.com).", C: "No hay diferencia.", D: "Autoritativo es para Windows; Recursivo para Linux." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un servidor 'Autoritativo' (B) es el dueño de la zona (contiene los registros A, MX, etc.). Un servidor 'Recursivo' (B) (o 'resolver') es el que usan los clientes para preguntar por *cualquier* dominio.",
        unidad: 5, orden: 162, subtema: "5.4. Servidor DNS", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "En BIND, el archivo 'named.conf' (o 'named.conf.options') se usa para:",
        opciones: { A: "Definir los registros (A, MX) de una zona.", B: "La configuración global del servidor (ej. opciones de recursión, forwarders).", C: "Configurar el firewall.", D: "Almacenar la caché." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Este archivo (B) es la configuración principal del demonio 'named'. Aquí se define si el servidor permite recursión, a quién puede hacer 'forwarding', y (en 'named.conf.local') se declaran las zonas que maneja.",
        unidad: 5, orden: 163, subtema: "5.4. Servidor DNS", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Un 'Archivo de Zona' (Zone File) en BIND es:",
        opciones: { A: "El archivo de configuración principal (named.conf).", B: "Un archivo de texto (ej. 'db.miempresa.com') que contiene los registros de recursos (SOA, NS, A, MX, CNAME) para un dominio.", C: "La caché del DNS.", D: "El log de errores del servidor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El archivo de zona (B) es donde se define el dominio en sí. Comienza con el registro SOA y luego lista todos los 'hosts' (A), servidores de correo (MX), etc., de esa zona.",
        unidad: 5, orden: 164, subtema: "5.4. Servidor DNS", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "En DNS, una 'Zona de Búsqueda Inversa' (Reverse Lookup Zone) se usa para:",
        opciones: { A: "Resolver un Nombre a una IP (ej. google.com -> 1.2.3.4).", B: "Resolver una IP a un Nombre (ej. 1.2.3.4 -> google.com).", C: "Bloquear dominios.", D: "Alojar registros MX." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las zonas inversas (B) usan un dominio especial (in-addr.arpa) para mapear IPs de vuelta a nombres. Es usado por algunos servicios (como el correo) para verificar la identidad.",
        unidad: 5, orden: 165, subtema: "5.4. Servidor DNS", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Para instalar BIND en un sistema basado en Debian/Ubuntu, ¿qué comando se usaría?",
        opciones: { A: "apt install apache2", B: "apt install postfix", C: "apt install bind9", D: "apt install isc-dhcp-server" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El paquete de software para BIND (versión 9) en repositorios Debian/Ubuntu es 'bind9' (C). En sistemas Red Hat sería 'yum install bind' o 'dnf install bind'.",
        unidad: 5, orden: 166, subtema: "5.4.1. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El servicio (demonio) de BIND9 se llama:",
        opciones: { A: "apache2", B: "named", C: "dhcpd", D: "sshd" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El demonio de BIND se llama 'named' (B) (Name Server Daemon). Los comandos para gestionarlo serían 'systemctl start named' o 'systemctl status named' (dependiendo de la distro, a veces es 'bind9').",
        unidad: 5, orden: 167, subtema: "5.4.1. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El archivo de configuración principal de BIND9 en Ubuntu se encuentra en:",
        opciones: { A: "/etc/bind/named.conf", B: "/etc/apache2/apache2.conf", C: "/etc/hosts", D: "/var/log/syslog" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "El directorio de configuración principal es '/etc/bind/' (A). El archivo 'named.conf' incluye a 'named.conf.options', 'named.conf.local' y 'named.conf.default-zones'.",
        unidad: 5, orden: 168, subtema: "5.4.1. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Los 'archivos de zona' (donde se definen los registros A, MX) se ubican comúnmente en:",
        opciones: { A: "/var/www/html", B: "/etc/bind/", C: "/var/cache/bind/ (o /var/lib/bind/)", D: "/root/" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Aunque la *configuración* está en /etc/bind/, los *archivos de datos de zona* (C) (ej. 'db.dominio.com') suelen estar en un directorio de datos como /var/cache/bind o /var/lib/bind, por permisos.",
        unidad: 5, orden: 169, subtema: "5.4.1. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Después de instalar BIND, ¿qué es lo primero que se debe configurar para que actúe como un 'resolver' de caché para la LAN?",
        opciones: { A: "Definir zonas autoritativas.", B: "Configurar la recursión (allow-recursion) y 'forwarders' en 'named.conf.options'.", C: "Instalar Apache.", D: "Configurar iptables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Para que solo resuelva consultas (B), se configura la 'recursion' (para permitir que los clientes de la LAN pregunten) y 'forwarders' (para enviar esas consultas a un DNS externo, ej. 8.8.8.8).",
        unidad: 5, orden: 170, subtema: "5.4.1. Instalación", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Supuesto: Se necesita que 'www.miempresa.local' apunte a la IP '192.168.1.10'. ¿Cómo se define esto en el archivo de zona?",
        opciones: { A: "www IN CNAME 192.168.1.10", B: "www IN MX 10 192.168.1.10", C: "www IN A 192.168.1.10", D: "192.168.1.10 IN PTR www" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "La sintaxis (C) 'www IN A 192.168.1.10' crea un registro 'A' (Address) para el host 'www' dentro de la zona (miempresa.local) apuntando a la IP especificada.",
        unidad: 5, orden: 171, subtema: "5.4.2. Resolución del supuesto práctico", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Supuesto: Se debe declarar la zona 'miempresa.local' como autoritativa (master). ¿En qué archivo se hace esto?",
        opciones: { A: "En el archivo de zona (db.miempresa.local).", B: "En el archivo de configuración global (ej. 'named.conf.local').", C: "En /etc/hosts.", D: "En /etc/resolv.conf." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Primero se 'declara' la zona (B) en la configuración de BIND (named.conf.local) con un bloque 'zone miempresa.local { type master; file '...'; };' y luego se crea ese 'file' (A).",
        unidad: 5, orden: 172, subtema: "5.4.2. Resolución del supuesto práctico", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Supuesto: El servidor de correo de 'miempresa.local' está en 'mail.miempresa.local' (192.168.1.11). ¿Qué registros se necesitan?",
        opciones: { A: "Un registro CNAME para 'miempresa.local'.", B: "Un registro A para 'mail' (a 1.11) y un registro MX para la zona '@' (a 'mail.miempresa.local').", C: "Solo un registro MX apuntando a la IP 192.168.1.11.", D: "Un registro PTR." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Se necesitan dos registros (B). El MX ('@ IN MX 10 mail.miempresa.local.') le dice al mundo *quién* es el servidor de correo. Pero el servidor 'mail' debe tener un registro 'A' ('mail IN A 192.168.1.11') para que sepan su IP.",
        unidad: 5, orden: 173, subtema: "5.4.2. Resolución del supuesto práctico", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El registro 'SOA' (Start of Authority) en el archivo de zona es importante porque:",
        opciones: { A: "Define la IP del servidor web.", B: "Contiene el 'Número de Serie' (Serial), que debe incrementarse cada vez que se modifica la zona.", C: "Es el registro A de la zona.", D: "Define la política de recursión." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El número de serie (B) es crucial para la replicación (Master/Slave). El servidor esclavo solo pedirá la nueva zona si ve que el número de serie del maestro es mayor que el suyo.",
        unidad: 5, orden: 174, subtema: "5.4.2. Resolución del supuesto práctico", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "En la sintaxis del archivo de zona, el símbolo '@' (arroba) se usa como un atajo para:",
        opciones: { A: "El nombre del host 'www'.", B: "El nombre de la zona (el dominio raíz, ej. 'miempresa.local.').", C: "Una dirección IP.", D: "El servidor de correo (MX)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "En lugar de escribir 'miempresa.local. IN SOA ...' y 'miempresa.local. IN MX ...', se usa '@' (B) como sustituto del nombre de la zona definido en named.conf.",
        unidad: 5, orden: 175, subtema: "5.4.2. Resolución del supuesto práctico", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué comando de utilidad se usa para verificar la sintaxis de los archivos de configuración de BIND ('named.conf')?",
        opciones: { A: "dig", B: "nslookup", C: "named-checkconf", D: "ping" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Antes de reiniciar BIND, es vital ejecutar 'named-checkconf' (C). Si no devuelve nada, la sintaxis es correcta. Si hay un error, lo señalará, evitando que el servicio falle al reiniciar.",
        unidad: 5, orden: 176, subtema: "5.4.3. Utilidades de comprobación y prueba", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué hace la utilidad 'named-checkzone'?",
        opciones: { A: "Verifica la sintaxis del archivo 'named.conf'.", B: "Verifica la sintaxis de un 'archivo de zona' específico (ej. 'db.miempresa.com').", C: "Realiza una consulta DNS a un servidor.", D: "Mide el rendimiento del servidor DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Se usa así: 'named-checkzone miempresa.local /etc/bind/db.miempresa.local' (B). Verifica que la sintaxis del SOA, los registros A, MX, etc., sea correcta.",
        unidad: 5, orden: 177, subtema: "5.4.3. Utilidades de comprobación y prueba", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El comando 'dig' (Domain Information Groper) es una utilidad para:",
        opciones: { A: "Editar archivos de zona.", B: "Configurar el firewall.", C: "Realizar consultas DNS avanzadas y mostrar la respuesta detallada del servidor.", D: "Verificar la sintaxis de 'named.conf'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "'dig' (C) es la herramienta preferida en Linux para probar DNS. 'dig google.com' muestra el registro A. 'dig google.com MX' muestra los registros de correo.",
        unidad: 5, orden: 178, subtema: "5.4.3. Utilidades de comprobación y prueba", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "La utilidad 'nslookup' es:",
        opciones: { A: "El demonio de BIND (named).", B: "Una herramienta (disponible en Windows y Linux) para realizar consultas DNS, aunque 'dig' es más potente.", C: "El editor de archivos de zona.", D: "El verificador de sintaxis 'named-checkconf'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "'nslookup' (B) es la herramienta de consulta DNS clásica, común en Windows. En Linux, 'dig' (C) suele preferirse por dar información más completa.",
        unidad: 5, orden: 179, subtema: "5.4.3. Utilidades de comprobación y prueba", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Cómo se puede probar un servidor DNS específico (ej. 192.168.1.1) con 'dig'?",
        opciones: { A: "dig google.com 192.168.1.1", B: "dig @192.168.1.1 google.com", C: "dig -p 192.168.1.1 google.com", D: "No se puede especificar el servidor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La sintaxis (B) 'dig @servidor nombre' le dice a 'dig' que realice la consulta directamente a 'servidor' (192.168.1.1), ignorando el /etc/resolv.conf local. Es vital para probar un nuevo servidor.",
        unidad: 5, orden: 180, subtema: "5.4.3. Utilidades de comprobación y prueba", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es 'Envenenamiento de Caché DNS' (DNS Cache Poisoning)?",
        opciones: { A: "Un método para acelerar el DNS.", B: "Un ataque donde se inyectan datos DNS falsos en la caché de un servidor recursivo.", C: "Un error de sintaxis en el archivo de zona.", D: "Un servidor DNS legítimo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es un ataque de seguridad (B). Un atacante engaña al servidor DNS para que guarde una respuesta falsa (ej. 'mibanco.com' apunta a la IP del atacante), redirigiendo a los usuarios.",
        unidad: 5, orden: 181, subtema: "5.2.4. Seguridad", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Una medida de seguridad básica para un servidor DNS recursivo (resolver) es:",
        opciones: { A: "Permitir la recursión (allow-recursion) desde 'any' (cualquiera).", B: "Restringir la recursión (allow-recursion) solo a las IPs de la red local (LAN).", C: "Desactivar el firewall.", D: "Usar BIND versión 1.0." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un 'resolver abierto' (A) es peligroso, ya que puede ser usado en ataques de amplificación DDoS. Se debe configurar 'allow-recursion { 192.168.1.0/24; localhost; };' (B) para permitir solo a la red interna.",
        unidad: 5, orden: 182, subtema: "5.2.4. Seguridad", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es 'DNSSEC' (DNS Security Extensions)?",
        opciones: { A: "Un firewall para DNS.", B: "Un protocolo que usa criptografía (firmas digitales) para verificar que las respuestas DNS son auténticas y no han sido alteradas.", C: "Un servidor DNS recursivo.", D: "Un tipo de registro 'A'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "DNSSEC (B) combate el 'envenenamiento de caché'. Añade registros criptográficos (RRSIG, DNSKEY) que permiten al cliente verificar que la respuesta que recibió es la misma que el administrador de la zona publicó.",
        unidad: 5, orden: 183, subtema: "5.2.4. Seguridad", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "La 'Transferencia de Zona' (Zone Transfer - AXFR) debe restringirse por seguridad porque:",
        opciones: { A: "Es muy lenta.", B: "Permite a un atacante descargar una copia completa de todos los registros (hosts, IPs) de un dominio.", C: "Causa envenenamiento de caché.", D: "Es un protocolo obsoleto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "AXFR (B) es necesario para replicar entre Maestro y Esclavo, pero si se permite a 'cualquiera', un atacante puede obtener un mapa completo de la infraestructura interna de la empresa.",
        unidad: 5, orden: 184, subtema: "5.2.4. Seguridad", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Cómo se restringe la 'Transferencia de Zona' (AXFR) en BIND?",
        opciones: { A: "Usando 'allow-recursion'.", B: "Usando la directiva 'allow-transfer' en la definición de la zona (ej. permitir solo la IP del esclavo).", C: "Editando /etc/hosts.", D: "Desactivando DNSSEC." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Dentro del bloque 'zone { ... }' en 'named.conf.local', se añade la directiva 'allow-transfer { 192.168.1.11; };' (B) para especificar qué IPs (los servidores esclavos) pueden solicitar la zona.",
        unidad: 5, orden: 185, subtema: "5.2.4. Seguridad", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es un 'bastión host' (bastion host) o 'jump server' en el contexto de acceso remoto?",
        opciones: { A: "Un servidor web.", B: "Un único servidor, fuertemente securizado, expuesto a Internet que sirve como punto de entrada (salto) para acceder a la red interna.", C: "Un servidor DNS.", D: "Un cliente de VNC." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "En lugar de exponer SSH en todos los servidores, solo se expone en el 'bastión' (B). Los administradores se conectan primero al bastión, y desde allí 'saltan' (vía SSH) a los servidores internos.",
        unidad: 5, orden: 186, subtema: "5.5. Acceso remoto al sistema", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El acceso remoto a un servidor Linux (sin GUI) se realiza preferentemente usando:",
        opciones: { A: "Telnet", B: "RDP", C: "VNC", D: "SSH (Secure Shell)" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "SSH (D) es el estándar de oro para la administración de servidores Linux por línea de comandos (CLI), ya que proporciona una conexión cifrada y segura.",
        unidad: 5, orden: 187, subtema: "5.5. Acceso remoto al sistema", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Si se necesita acceso remoto al 'escritorio gráfico' (GUI) de un sistema Linux, ¿qué protocolos se usan?",
        opciones: { A: "SSH y Telnet.", B: "VNC (Virtual Network Computing) o RDP (usando xrdp).", C: "FTP y SMTP.", D: "DHCP y DNS." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Para ver la interfaz gráfica (B) (como GNOME o KDE) de forma remota, VNC es una solución común. También se puede instalar 'xrdp' en Linux para permitir que clientes RDP (de Windows) se conecten.",
        unidad: 5, orden: 188, subtema: "5.5. Acceso remoto al sistema", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El 'X11 Forwarding' (Reenvío de X11) es una característica de SSH que permite:",
        opciones: { A: "Transferir archivos.", B: "Ejecutar una aplicación gráfica (ej. 'gedit') en el servidor remoto, pero ver su ventana en el cliente local.", C: "Obtener una terminal de comandos.", D: "Cifrar el tráfico web." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Es una función avanzada de SSH (B). En lugar de transmitir *todo* el escritorio (como VNC), permite ejecutar solo una aplicación gráfica remota y que SSH 'redirija' su interfaz a la máquina local.",
        unidad: 5, orden: 189, subtema: "5.5. Acceso remoto al sistema", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es 'Mosh' (Mobile Shell)?",
        opciones: { A: "Un editor de texto.", B: "Una alternativa moderna a SSH, diseñada para conexiones inestables (móviles, WiFi) que mantiene la sesión activa incluso si cambia la IP.", C: "Un servidor VNC.", D: "Un protocolo de transferencia de archivos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Mosh (B) es una herramienta de acceso remoto que corre 'sobre' SSH (para autenticarse) pero usa su propio protocolo (sobre UDP) que es más robusto ante la pérdida de paquetes y cambios de red.",
        unidad: 5, orden: 190, subtema: "5.5. Acceso remoto al sistema", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El servicio (demonio) de SSH en Linux se llama:",
        opciones: { A: "ssh", B: "sshd (SSH Daemon)", C: "telnetd", D: "httpd" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El cliente es 'ssh' (B). El servidor (el demonio que escucha peticiones) es 'sshd' (B). El paquete suele ser 'openssh-server'.",
        unidad: 5, orden: 191, subtema: "5.5.1. SSH", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El archivo de configuración principal del servidor SSH ('sshd') se encuentra en:",
        opciones: { A: "/etc/ssh/ssh_config", B: "/etc/ssh/sshd_config", C: "/etc/hosts", D: "/etc/passwd" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Cuidado: 'ssh_config' (A) es la configuración del *cliente*. 'sshd_config' (B) es la configuración del *servidor* (demonio), donde se definen el puerto, el acceso de root, etc.",
        unidad: 5, orden: 192, subtema: "5.5.1. SSH", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Por seguridad, se recomienda cambiar la directiva 'PermitRootLogin' en 'sshd_config' a:",
        opciones: { A: "yes (Permitir siempre)", B: "no (Prohibir)", C: "prohibit-password (Permitir solo con llaves)", D: "Cualquiera de las opciones B o C." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Permitir el login de 'root' (A) es peligroso (ataques de fuerza bruta). Es mejor deshabilitarlo ('no') (B) y obligar a entrar con un usuario normal y usar 'sudo', o al menos 'prohibit-password' (C) (D).",
        unidad: 5, orden: 193, subtema: "5.5.1. SSH", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es la 'Autenticación basada en Llaves Públicas' (Public Key Authentication) en SSH?",
        opciones: { A: "Usar una contraseña muy larga.", B: "Un método más seguro que las contraseñas, donde el cliente debe poseer una 'llave privada' que coincide con una 'llave pública' en el servidor.", C: "Una característica de Telnet.", D: "Una forma de cifrar archivos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es el método preferido (B). El usuario genera un par de llaves (pública/privada). Copia la pública al archivo '~/.ssh/authorized_keys' del servidor. Para entrar, debe probar que posee la llave privada (que nunca sale de su PC).",
        unidad: 5, orden: 194, subtema: "5.5.1. SSH", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "El comando 'scp' (Secure Copy) utiliza SSH para:",
        opciones: { A: "Obtener una terminal remota.", B: "Copiar archivos de forma segura entre la máquina local y un host remoto.", C: "Configurar el servidor sshd.", D: "Editar archivos de texto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "'scp' (B) (ej. 'scp archivo.txt usuario@host:/ruta/') y 'sftp' son las utilidades de SSH para la transferencia de archivos, reemplazando al inseguro FTP.",
        unidad: 5, orden: 195, subtema: "5.5.1. SSH", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "VNC (Virtual Network Computing) funciona transmitiendo:",
        opciones: { A: "Comandos de texto (CLI).", B: "El 'framebuffer' (la imagen de la pantalla) del servidor al cliente, y recibiendo eventos (mouse, teclado) del cliente.", C: "Archivos (FTP).", D: "Consultas DNS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "VNC (B) es un protocolo de 'pantalla remota'. Es como ver un 'video' de la pantalla del servidor y enviar de vuelta los clics y el teclado.",
        unidad: 5, orden: 196, subtema: "5.5.2. VNC", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Un problema de seguridad del VNC tradicional es que:",
        opciones: { A: "Es demasiado rápido.", B: "Aunque la contraseña está cifrada, el resto del tráfico (la pantalla) a menudo no lo está.", C: "Solo funciona en Windows.", D: "Requiere SSH." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Las implementaciones básicas de VNC (B) pueden exponer la sesión a 'sniffing'. Por esta razón, VNC a menudo se 'tuneliza' a través de SSH.",
        unidad: 5, orden: 197, subtema: "5.5.2. VNC", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "¿Qué es 'tunelizar VNC sobre SSH'?",
        opciones: { A: "Usar VNC para conectarse a SSH.", B: "Establecer primero una conexión SSH segura, y luego usar esa conexión (túnel) para pasar el tráfico VNC (inseguro) por dentro.", C: "Una versión de VNC que no requiere contraseña.", D: "Desactivar SSH." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Es la forma segura de usar VNC (B). Se usa SSH para crear un 'túnel' cifrado entre el cliente y el servidor, y se configura VNC para que envíe sus datos a través de ese túnel, protegiéndolos.",
        unidad: 5, orden: 198, subtema: "5.5.2. VNC", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "Programas como 'TigerVNC', 'TightVNC' y 'RealVNC' son:",
        opciones: { A: "Servidores SSH.", B: "Servidores y clientes que implementan el protocolo VNC.", C: "Servidores web.", D: "Servidores de correo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Estos (B) son los paquetes de software más comunes (servidor y cliente) que se instalan en Linux y Windows para habilitar el acceso remoto por VNC.",
        unidad: 5, orden: 199, subtema: "5.5.2. VNC", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    {
        pregunta: "A diferencia de RDP, que crea una 'sesión' nueva, VNC comúnmente se conecta a:",
        opciones: { A: "La sesión de la consola (display :0), permitiendo ver exactamente lo que vería alguien frente al monitor.", B: "Una sesión de solo texto.", C: "Un servidor SSH.", D: "Un servidor FTP." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "RDP (B) suele crear una sesión virtual nueva para el usuario remoto. VNC (A) se 'adhiere' (attach) a la sesión gráfica que ya está corriendo en el servidor (la pantalla física), permitiendo el soporte remoto.",
        unidad: 5, orden: 200, subtema: "5.5.2. VNC", tituloUnidad: "Instalación y configuración SO libres (Linux)"
    },
    // --- UNIDAD VI. Servicios de Internet (Linux) ---
    {
        pregunta: "¿Qué es Apache HTTP Server?",
        opciones: { A: "Un sistema operativo de red.", B: "Un software de servidor web de código abierto y multiplataforma.", C: "Un protocolo de transferencia de archivos seguro.", D: "Una base de datos relacional." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Apache es uno de los servidores web más populares del mundo, conocido por su modularidad y flexibilidad. Su función principal es servir contenido web (HTTP/HTTPS).",
        unidad: 6, orden: 201, subtema: "6.1. Servidor web (Apache)", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Cuál es el nombre del demonio o servicio principal de Apache en sistemas basados en Red Hat (como CentOS/RHEL)?",
        opciones: { A: "apache2", B: "nginx", C: "httpd", D: "webserver" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "En distribuciones derivadas de Red Hat (RHEL, CentOS, Fedora), el paquete y el servicio de Apache se llaman 'httpd' (HyperText Transfer Protocol Daemon).",
        unidad: 6, orden: 202, subtema: "6.1. Servidor web (Apache)", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué protocolo utiliza principalmente un servidor web Apache para comunicarse con los clientes (navegadores)?",
        opciones: { A: "FTP (File Transfer Protocol)", B: "SMTP (Simple Mail Transfer Protocol)", C: "HTTP (Hypertext Transfer Protocol)", D: "SSH (Secure Shell)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El propósito fundamental de un servidor web es recibir peticiones HTTP (y HTTPS para conexiones seguras) de los clientes y devolverles recursos web (HTML, CSS, imágenes).",
        unidad: 6, orden: 203, subtema: "6.1. Servidor web (Apache)", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Cuál es el nombre del demonio o servicio de Apache en sistemas basados en Debian (como Ubuntu)?",
        opciones: { A: "httpd", B: "apache2", C: "http-server", D: "webd" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "A diferencia de Red Hat, las distribuciones basadas en Debian (Ubuntu, Linux Mint) nombran el paquete y el servicio de Apache como 'apache2'.",
        unidad: 6, orden: 204, subtema: "6.1. Servidor web (Apache)", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "La capacidad de Apache para cargar 'módulos' (como mod_ssl, mod_rewrite) le proporciona:",
        opciones: { A: "Mayor costo de licencia.", B: "Menor seguridad.", C: "Gran flexibilidad y extensibilidad.", D: "Compatibilidad solo con Windows." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "La arquitectura modular de Apache es una de sus mayores fortalezas, permitiendo a los administradores cargar solo las funcionalidades que necesitan (SSL, reescritura de URL, etc.).",
        unidad: 6, orden: 205, subtema: "6.1. Servidor web (Apache)", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.1.1. Instalación ---
    {
        pregunta: "¿Qué comando usarías para instalar Apache en un sistema CentOS 7/8?",
        opciones: { A: "apt-get install apache2", B: "yum install httpd", C: "pacman -S apache", D: "zypper install httpd" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "'yum' (o 'dnf' en versiones más nuevas) es el gestor de paquetes de Red Hat, y 'httpd' es el nombre del paquete de Apache en estas distribuciones.",
        unidad: 6, orden: 206, subtema: "6.1.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué comando usarías para instalar Apache en un sistema Ubuntu 20.04?",
        opciones: { A: "apt install apache2", B: "yum install apache2", C: "apt-get install httpd", D: "dnf install httpd" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "'apt' es el gestor de paquetes de Debian/Ubuntu, y 'apache2' es el nombre del paquete de Apache en estas distribuciones.",
        unidad: 6, orden: 207, subtema: "6.1.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "Después de instalar 'httpd' en CentOS, ¿qué es necesario hacer usualmente con el firewall?",
        opciones: { A: "Desinstalar el firewall.", B: "Abrir los puertos 80 (HTTP) y/o 443 (HTTPS).", C: "Bloquear el puerto 22 (SSH).", D: "Reiniciar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Por defecto, el firewall (firewalld) en CentOS bloquea el tráfico entrante. Es necesario permitir explícitamente el tráfico para los servicios 'http' y/o 'https' para que el servidor web sea accesible.",
        unidad: 6, orden: 208, subtema: "6.1.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "El comando 'apt update' antes de 'apt install apache2' sirve para:",
        opciones: { A: "Instalar Apache.", B: "Actualizar el sistema operativo completo.", C: "Sincronizar la lista de paquetes disponibles desde los repositorios.", D: "Configurar el firewall." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "'apt update' descarga la información más reciente sobre los paquetes disponibles y sus versiones, asegurando que 'apt install' pueda encontrar la versión correcta de 'apache2'.",
        unidad: 6, orden: 209, subtema: "6.1.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué gestor de paquetes utiliza Fedora (una distribución relacionada con Red Hat)?",
        opciones: { A: "apt", B: "yum (históricamente) y dnf (actualmente)", C: "pacman", D: "portage" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Fedora, RHEL y CentOS comparten la familia de gestores de paquetes RPM. 'yum' fue el estándar y 'dnf' (Dandified YUM) es su sucesor moderno.",
        unidad: 6, orden: 210, subtema: "6.1.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.1.2. Configuración en Linux ---
    {
        pregunta: "¿Cuál es la ruta principal del archivo de configuración de Apache en CentOS/RHEL?",
        opciones: { A: "/etc/apache2/apache2.conf", B: "/var/www/html/config.xml", C: "/etc/httpd/conf/httpd.conf", D: "/etc/nginx/nginx.conf" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "En sistemas basados en Red Hat, la configuración central de 'httpd' se encuentra en '/etc/httpd/conf/httpd.conf'.",
        unidad: 6, orden: 211, subtema: "6.1.2. Configuración en Linux", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Cuál es la ruta principal del archivo de configuración de Apache en Ubuntu/Debian?",
        opciones: { A: "/etc/apache2/apache2.conf", B: "/etc/httpd/httpd.conf", C: "/etc/config/apache.xml", D: "/var/www/config" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "En sistemas basados en Debian, la configuración principal de 'apache2' está en '/etc/apache2/apache2.conf', la cual a su vez suele incluir otros archivos (ports.conf, mods-enabled, sites-enabled).",
        unidad: 6, orden: 212, subtema: "6.1.2. Configuración en Linux", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "La directiva 'DocumentRoot' en la configuración de Apache especifica:",
        opciones: { A: "El usuario que ejecuta el servidor.", B: "El puerto en el que escucha el servidor.", C: "El directorio raíz desde donde se sirven los archivos web.", D: "El archivo de log de errores." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "DocumentRoot define la carpeta en el sistema de archivos (ej. '/var/www/html') que corresponde a la raíz del sitio web (ej. 'http://dominio.com/').",
        unidad: 6, orden: 213, subtema: "6.1.2. Configuración en Linux", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué son los 'Virtual Hosts' (Servidores Virtuales) en Apache?",
        opciones: { A: "Múltiples instalaciones de Apache en la misma máquina.", B: "La capacidad de alojar varios sitios web (dominios) en un solo servidor Apache.", C: "Máquinas virtuales que ejecutan Apache.", D: "Archivos de configuración de respaldo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los Virtual Hosts permiten que una única instancia de Apache responda a diferentes dominios (ej. sitio1.com y sitio2.com), sirviendo contenido distinto para cada uno.",
        unidad: 6, orden: 214, subtema: "6.1.2. Configuración en Linux", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "En Ubuntu, los archivos de configuración de los sitios web activados se encuentran comúnmente en:",
        opciones: { A: "/etc/apache2/sites-available", B: "/etc/apache2/sites-enabled", C: "/etc/httpd/conf.d", D: "/var/www/html" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "'sites-available' contiene todas las configuraciones posibles, pero Apache solo lee las que están en 'sites-enabled' (que suelen ser enlaces simbólicos a las de 'sites-available').",
        unidad: 6, orden: 215, subtema: "6.1.2. Configuración en Linux", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.1.3. Arranque y parada del servidor ---
    {
        pregunta: "¿Qué comando se usa en sistemas modernos (con systemd) para iniciar el servicio Apache en CentOS?",
        opciones: { A: "service httpd start", B: "systemctl start httpd", C: "/etc/init.d/httpd start", D: "apachectl start" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "'systemctl' es la herramienta estándar para gestionar servicios (demonios) en la mayoría de las distribuciones modernas de Linux que usan 'systemd'.",
        unidad: 6, orden: 216, subtema: "6.1.3. Arranque y parada del servidor", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué comando se usa en sistemas modernos (con systemd) para detener el servicio Apache en Ubuntu?",
        opciones: { A: "systemctl stop apache2", B: "service apache2 halt", C: "/etc/init.d/apache2 stop", D: "apachectl stop" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Al igual que para iniciar, 'systemctl stop' (seguido del nombre del servicio, 'apache2' en Ubuntu) es el comando para detener el servicio.",
        unidad: 6, orden: 217, subtema: "6.1.3. Arranque y parada del servidor", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué comando habilita el servicio 'httpd' para que arranque automáticamente cuando el sistema se inicia (en CentOS)?",
        opciones: { A: "systemctl startup httpd", B: "systemctl on httpd", C: "systemctl enable httpd", D: "chkconfig httpd on" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "'systemctl enable' crea los enlaces simbólicos necesarios para que systemd inicie el servicio 'httpd' automáticamente durante el proceso de arranque.",
        unidad: 6, orden: 218, subtema: "6.1.3. Arranque y parada del servidor", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "Después de modificar un archivo de configuración de Apache, ¿qué comando se debe ejecutar para que los cambios surtan efecto sin cortar las conexiones activas?",
        opciones: { A: "systemctl reload httpd", B: "systemctl stop httpd", C: "systemctl start httpd", D: "systemctl restart httpd" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "'reload' (o 'graceful') le indica a Apache que vuelva a cargar su configuración sin detenerse, permitiendo que los procesos hijos actuales terminen sus peticiones y los nuevos usen la nueva configuración. 'restart' detiene y luego inicia el servicio.",
        unidad: 6, orden: 219, subtema: "6.1.3. Arranque y parada del servidor", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "El comando 'apachectl configtest' (o 'httpd -t') se utiliza para:",
        opciones: { A: "Iniciar el servidor.", B: "Probar el rendimiento del servidor.", C: "Verificar la sintaxis de los archivos de configuración de Apache.", D: "Detener el servidor." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Es una práctica recomendada ejecutar este comando antes de reiniciar o recargar el servicio, para asegurarse de que no hay errores de sintaxis en la configuración que impidan que Apache inicie.",
        unidad: 6, orden: 220, subtema: "6.1.3. Arranque y parada del servidor", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.2. Servidor FTP ---
    {
        pregunta: "¿Qué significa FTP?",
        opciones: { A: "File Transfer Protocol (Protocolo de Transferencia de Archivos).", B: "Fast Transfer Protocol (Protocolo de Transferencia Rápida).", C: "File Transport Process (Proceso de Transporte de Archivos).", D: "Free Text Protocol (Protocolo de Texto Libre)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "FTP es un protocolo de red estándar utilizado para transferir archivos entre un cliente y un servidor en una red TCP/IP.",
        unidad: 6, orden: 221, subtema: "6.2. Servidor FTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Cuáles son los dos puertos TCP principales que utiliza el FTP en modo activo?",
        opciones: { A: "80 (Datos) y 8080 (Control).", B: "22 (Control) y 23 (Datos).", C: "25 (Control) y 110 (Datos).", D: "21 (Control) y 20 (Datos)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "El puerto 21 es para la conexión de control (comandos como 'USER', 'PASS', 'LIST'). El puerto 20 se utiliza para la conexión de datos (la transferencia del archivo en sí) en modo activo.",
        unidad: 6, orden: 222, subtema: "6.2. Servidor FTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué es el modo 'pasivo' en FTP?",
        opciones: { A: "Un modo donde solo se pueden descargar archivos.", B: "Un modo donde el servidor le dice al cliente a qué puerto (alto) conectarse para la transferencia de datos.", C: "Un modo donde FTP no requiere contraseña.", D: "Un modo donde el cliente abre el puerto 20." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "El modo pasivo fue creado para solucionar problemas con firewalls del lado del cliente. En lugar de que el servidor se conecte al cliente (puerto 20), el servidor abre un puerto aleatorio alto y espera a que el cliente inicie la conexión de datos.",
        unidad: 6, orden: 223, subtema: "6.2. Servidor FTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "Un servidor FTP 'anónimo' (Anonymous FTP) permite a los usuarios:",
        opciones: { A: "Acceder con cualquier contraseña.", B: "Acceder usando el nombre de usuario 'anonymous' o 'ftp', usualmente sin contraseña o con un email.", C: "Modificar todos los archivos del servidor.", D: "Ver la configuración del servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El FTP anónimo es una forma de permitir el acceso público (generalmente de solo lectura) a ciertos archivos, sin necesidad de una cuenta de usuario individual.",
        unidad: 6, orden: 224, subtema: "6.2. Servidor FTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "Un software de servidor FTP popular en Linux, conocido por su enfoque en la seguridad, es:",
        opciones: { A: "vsftpd (Very Secure FTP Daemon)", B: "Apache FTP Server", C: "FileZilla Server (principalmente Windows)", D: "IIS FTP (Windows)" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "vsftpd es una opción muy común en muchas distribuciones de Linux, ya que fue diseñado con la seguridad como prioridad principal.",
        unidad: 6, orden: 225, subtema: "6.2. Servidor FTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.2.1. Instalación (FTP) ---
    {
        pregunta: "¿Qué comando usarías para instalar 'vsftpd' en un sistema Ubuntu?",
        opciones: { A: "yum install vsftpd", B: "apt install vsftpd", C: "systemctl start vsftpd", D: "dnf install ftp" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Al igual que con Apache, 'apt' es el gestor de paquetes de Ubuntu, y 'vsftpd' es el nombre del paquete para el servidor 'Very Secure FTP Daemon'.",
        unidad: 6, orden: 226, subtema: "6.2.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué comando usarías para instalar 'vsftpd' en un sistema CentOS/RHEL?",
        opciones: { A: "apt-get install vsftpd", B: "yum install vsftpd", C: "pacman -S vsftpd", D: "apt install proftpd" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "'yum' (o 'dnf') es el gestor de paquetes para CentOS, y 'vsftpd' es el nombre común del paquete en los repositorios de Red Hat.",
        unidad: 6, orden: 227, subtema: "6.2.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "Después de instalar 'vsftpd', ¿qué servicio de systemd necesitarías iniciar y habilitar?",
        opciones: { A: "httpd", B: "ftpd", C: "vsftpd", D: "sshd" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El nombre del servicio de systemd generalmente coincide con el nombre del paquete, en este caso 'vsftpd'. (Ej. 'systemctl start vsftpd').",
        unidad: 6, orden: 228, subtema: "6.2.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "Además de los puertos 20 y 21, si configuras FTP en modo pasivo, ¿qué más necesitas abrir en el firewall?",
        opciones: { A: "El puerto 22 (SSH).", B: "Un rango de puertos altos (ej. 30000-31000) que hayas definido en la configuración de vsftpd.", C: "El puerto 80 (HTTP).", D: "No se necesita abrir más puertos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Para el modo pasivo, debes configurar 'vsftpd' para que use un rango específico de puertos (ej. 'pasv_min_port' y 'pasv_max_port') y luego abrir ese mismo rango en el firewall.",
        unidad: 6, orden: 229, subtema: "6.2.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "ProFTPD es:",
        opciones: { A: "Otro software de servidor FTP popular para Linux.", B: "El único cliente FTP para Linux.", C: "Un protocolo de seguridad para FTP.", D: "Un archivo de configuración de vsftpd." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Junto con vsftpd, ProFTPD es otra alternativa de servidor FTP de código abierto muy utilizada, conocida por su configuración modular similar a la de Apache.",
        unidad: 6, orden: 230, subtema: "6.2.1. Instalación", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.2.2. Configuración (FTP) ---
    {
        pregunta: "¿En qué archivo se encuentra la configuración principal de 'vsftpd'?",
        opciones: { A: "/etc/httpd/conf/httpd.conf", B: "/etc/ssh/sshd_config", C: "/etc/vsftpd.conf", D: "/var/www/html/config.php" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "La configuración de vsftpd se gestiona típicamente a través de un único archivo, '/etc/vsftpd.conf' (o '/etc/vsftpd/vsftpd.conf' en algunas distribuciones).",
        unidad: 6, orden: 231, subtema: "6.2.2. Configuración", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "Si quieres permitir que los usuarios locales del sistema (ej. 'usuario1') inicien sesión vía FTP, ¿qué directiva debes asegurarte que esté en 'YES' en vsftpd.conf?",
        opciones: { A: "anonymous_enable=YES", B: "local_enable=YES", C: "write_enable=YES", D: "pasv_enable=YES" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "'local_enable=YES' permite que las cuentas de usuario listadas en /etc/passwd (usuarios locales) puedan autenticarse en el servidor FTP.",
        unidad: 6, orden: 232, subtema: "6.2.2. Configuración", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "La directiva 'anonymous_enable=NO' en vsftpd.conf:",
        opciones: { A: "Permite el acceso anónimo.", B: "Deshabilita el acceso anónimo (usuarios 'ftp' o 'anonymous').", C: "Permite a los usuarios locales escribir.", D: "Habilita el modo pasivo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Esta es una configuración de seguridad común si solo deseas que los usuarios autenticados del sistema tengan acceso al FTP.",
        unidad: 6, orden: 233, subtema: "6.2.2. Configuración", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Para qué sirve la directiva 'chroot_local_user=YES' en vsftpd?",
        opciones: { A: "Para permitir que los usuarios vean todo el sistema de archivos.", B: "Para 'enjaular' (chroot) a los usuarios locales en su directorio 'home' después de iniciar sesión.", C: "Para cambiar el puerto del servidor FTP.", D: "Para habilitar la encriptación SSL." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Esta es una medida de seguridad crucial. Impide que un usuario de FTP pueda navegar por directorios fuera de su carpeta personal (ej. no puede ir a /etc o /root).",
        unidad: 6, orden: 234, subtema: "6.2.2. Configuración", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "La directiva 'write_enable=YES' en vsftpd.conf es necesaria para:",
        opciones: { A: "Permitir que los usuarios inicien sesión.", B: "Permitir que los usuarios vean el contenido de los directorios.", C: "Permitir comandos que modifican el sistema de archivos (como subir o borrar archivos).", D: "Deshabilitar el servidor." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Si 'write_enable' está en 'NO' (o comentado), el servidor FTP funcionará en modo de solo lectura, aunque el usuario tenga permisos de escritura en el sistema.",
        unidad: 6, orden: 235, subtema: "6.2.2. Configuración", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.2.3. Seguridad (FTP) ---
    {
        pregunta: "¿Cuál es la principal debilidad de seguridad del protocolo FTP estándar?",
        opciones: { A: "Es demasiado lento.", B: "Transmite los nombres de usuario, contraseñas y datos en texto plano.", C: "Solo funciona en Windows.", D: "Requiere puertos no estándar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "FTP no tiene encriptación. Cualquier persona en la red (un 'sniffer') puede capturar las credenciales de inicio de sesión y ver el contenido de los archivos transferidos.",
        unidad: 6, orden: 236, subtema: "6.2.3. Seguridad", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué protocolo es una alternativa segura a FTP que utiliza el puerto 22 (SSH)?",
        opciones: { A: "FTPS (FTP sobre SSL)", B: "SFTP (SSH File Transfer Protocol)", C: "HTTP (Hypertext Transfer Protocol)", D: "TFTP (Trivial File Transfer Protocol)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "SFTP no es FTP sobre SSL. Es un protocolo completamente diferente que se ejecuta sobre SSH, proporcionando autenticación y transferencia de archivos encriptadas.",
        unidad: 6, orden: 237, subtema: "6.2.3. Seguridad", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué es FTPS (o FTPES)?",
        opciones: { A: "Un sinónimo de SFTP.", B: "FTP con encriptación añadida usando certificados SSL/TLS.", C: "Un servidor FTP que solo permite modo pasivo.", D: "Un protocolo que solo transfiere texto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "FTPS es el protocolo FTP tradicional, pero 'envuelto' en una capa de seguridad SSL/TLS (la misma tecnología que usa HTTPS). A diferencia de SFTP, sigue usando los puertos 21 y de datos.",
        unidad: 6, orden: 238, subtema: "6.2.3. Seguridad", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "La técnica de 'enjaulamiento' (chroot jail) es una medida de seguridad para:",
        opciones: { A: "Limitar a un usuario de FTP a su directorio 'home'.", B: "Encriptar la contraseña del usuario.", C: "Acelerar la transferencia de archivos.", D: "Bloquear el acceso a usuarios anónimos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "El 'chroot' (Change Root) cambia el directorio raíz percibido por el proceso del usuario, impidiendo que vea o acceda a partes sensibles del sistema de archivos.",
        unidad: 6, orden: 239, subtema: "6.2.3. Seguridad", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Por qué se prefiere SFTP sobre FTP en entornos modernos?",
        opciones: { A: "Porque SFTP es más fácil de configurar.", B: "Porque SFTP utiliza encriptación robusta para credenciales y datos.", C: "Porque SFTP es más rápido que FTP.", D: "Porque FTP ya no es compatible con Linux." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La seguridad es la razón principal. Dado que SFTP se ejecuta sobre SSH, hereda toda su seguridad (encriptación fuerte), protegiendo contraseñas y datos de ser interceptados.",
        unidad: 6, orden: 240, subtema: "6.2.3. Seguridad", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.3. Servidor de correo electrónico ---
    {
        pregunta: "¿Qué rol cumple un MTA (Mail Transfer Agent) en un servidor de correo?",
        opciones: { A: "Permite al usuario leer su correo (como un cliente webmail).", B: "Recibe correos de otros servidores (SMTP) y los enruta o entrega localmente.", C: "Descarga correos del servidor al cliente (como POP3).", D: "Es un protocolo de seguridad para el correo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El MTA (ej. Postfix, Sendmail) es el 'cartero' del sistema. Habla SMTP con otros servidores para enviar y recibir correos. Es el componente central.",
        unidad: 6, orden: 241, subtema: "6.3. Servidor de correo electrónico", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué rol cumple un MUA (Mail User Agent)?",
        opciones: { A: "Es el servidor que almacena los correos.", B: "Es el software cliente que el usuario utiliza para leer y escribir correos (ej. Thunderbird, Outlook, Gmail).", C: "Es el protocolo para enviar correos.", D: "Es el agente que transfiere correos entre servidores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El MUA es el agente de usuario, la interfaz con la que interactúa la persona (cliente de escritorio, aplicación móvil o interfaz web).",
        unidad: 6, orden: 242, subtema: "6.3. Servidor de correo electrónico", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Cuál es la diferencia entre POP3 e IMAP?",
        opciones: { A: "POP3 se usa para enviar correos, IMAP para recibir.", B: "POP3 generalmente descarga los correos al cliente y los borra del servidor; IMAP sincroniza los correos y los mantiene en el servidor.", C: "POP3 es seguro, IMAP no.", D: "IMAP es más antiguo y obsoleto que POP3." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "IMAP es preferido para múltiples dispositivos (móvil, web, PC) porque mantiene el estado (leído/no leído, carpetas) sincronizado en el servidor. POP3 es un protocolo más simple de 'descargar y borrar'.",
        unidad: 6, orden: 243, subtema: "6.3. Servidor de correo electrónico", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué software implementa los protocolos POP3 e IMAP para que los MUA puedan acceder a los buzones?",
        opciones: { A: "Un MTA como Postfix.", B: "Un MDA/Servidor de entrega como Dovecot o Courier.", C: "Un servidor web como Apache.", D: "Un servidor FTP como vsftpd." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Postfix (MTA) recibe el correo y lo entrega. Dovecot (MDA/Servidor IMAP/POP3) toma ese correo del buzón y se lo sirve al cliente (MUA) cuando este se conecta por IMAP o POP3.",
        unidad: 6, orden: 244, subtema: "6.3. Servidor de correo electrónico", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "El puerto estándar para SMTP (envío de correo) es:",
        opciones: { A: "110 (POP3)", B: "143 (IMAP)", C: "25 (SMTP)", D: "80 (HTTP)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El puerto 25 es el puerto estándar que usan los servidores de correo (MTA) para comunicarse entre sí usando SMTP.",
        unidad: 6, orden: 245, subtema: "6.3. Servidor de correo electrónico", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.3.1. Servidor de correo electrónico Postfix ---
    {
        pregunta: "¿Qué es Postfix?",
        opciones: { A: "Un cliente de correo para leer emails.", B: "Un protocolo de seguridad para IMAP.", C: "Un Agente de Transferencia de Correo (MTA) moderno, seguro y rápido, diseñado para reemplazar a Sendmail.", D: "Un servidor POP3/IMAP." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Postfix es uno de los MTAs más populares del mundo Linux, conocido por su arquitectura modular, facilidad de configuración (comparado con Sendmail) y seguridad.",
        unidad: 6, orden: 246, subtema: "6.3.1. Servidor de correo electrónico Postfix", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Cuál es el archivo de configuración principal de Postfix?",
        opciones: { A: "/etc/postfix/master.cf", B: "/etc/postfix/main.cf", C: "/etc/dovecot/dovecot.conf", D: "/etc/sendmail.cf" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "'main.cf' contiene los parámetros globales y directivas principales de Postfix (cientos de opciones como 'myhostname', 'mydomain', 'mynetworks').",
        unidad: 6, orden: 247, subtema: "6.3.1. Servidor de correo electrónico Postfix", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Para qué sirve el archivo 'master.cf' en Postfix?",
        opciones: { A: "Es un respaldo de 'main.cf'.", B: "Contiene los parámetros de seguridad SSL.", C: "Define cómo se inician y ejecutan los diferentes demonios (procesos) de Postfix.", D: "Define los alias de correo." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Mientras 'main.cf' define el 'qué' (parámetros), 'master.cf' define el 'cómo' (qué servicios de Postfix se ejecutan, cómo se conectan entre sí y qué opciones tienen).",
        unidad: 6, orden: 248, subtema: "6.3.1. Servidor de correo electrónico Postfix", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "La directiva 'mynetworks' en 'main.cf' de Postfix se usa para:",
        opciones: { A: "Definir qué dominios aloja este servidor.", B: "Definir las redes IP (clientes) que tienen permiso para retransmitir (relay) correo.", C: "Definir el nombre del host.", D: "Bloquear spam." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Esta es una directiva de seguridad crucial para evitar que el servidor sea un 'Open Relay'. Define qué IPs (como '127.0.0.1', '192.168.1.0/24') pueden usar este servidor para enviar correos a dominios externos.",
        unidad: 6, orden: 249, subtema: "6.3.1. Servidor de correo electrónico Postfix", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "El comando 'postqueue -p' en Postfix se utiliza para:",
        opciones: { A: "Iniciar el servidor Postfix.", B: "Ver la cola de correos (mensajes en espera de ser entregados).", C: "Probar la configuración de 'main.cf'.", D: "Detener el servidor Postfix." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Este comando (equivalente a 'mailq') muestra un listado de los correos que están en la cola de Postfix, indicando por qué no han sido entregados aún.",
        unidad: 6, orden: 250, subtema: "6.3.1. Servidor de correo electrónico Postfix", tituloUnidad: "Servicios de Internet (Linux)"
    },
    // --- 6.3.2. Simple SMTP ---
    {
        pregunta: "¿Qué significa SMTP?",
        opciones: { A: "Simple Mail Transfer Protocol (Protocolo Simple de Transferencia de Correo).", B: "Secure Mail Transfer Protocol (Protocolo Seguro de Transferencia de Correo).", C: "Simple Message Text Protocol (Protocolo Simple de Mensajes de Texto).", D: "System Mail Transfer Protocol (Protocolo de Transferencia de Correo del Sistema)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "SMTP es el protocolo estándar de Internet para el *envío* de correo electrónico de un servidor (MTA) a otro, y de un cliente (MUA) al servidor.",
        unidad: 6, orden: 251, subtema: "6.3.2. Simple SMTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Cuál es el comando SMTP que se usa para iniciar la conversación con el servidor?",
        opciones: { A: "MAIL FROM", B: "DATA", C: "HELO (o EHLO)", D: "RCPT TO" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "El cliente inicia la sesión SMTP saludando al servidor con 'HELO' (o 'EHLO' para SMTP extendido) e identificando su propio nombre de dominio o FQDN.",
        unidad: 6, orden: 252, subtema: "6.3.2. Simple SMTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué comando SMTP especifica la dirección del remitente del correo?",
        opciones: { A: "MAIL FROM:<remitente@dominio.com>", B: "RCPT TO:<destinatario@dominio.com>", C: "DATA", D: "FROM: <remitente@dominio.com>" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Después del saludo (HELO/EHLO), el cliente indica quién envía el correo usando el comando 'MAIL FROM'.",
        unidad: 6, orden: 253, subtema: "6.3.2. Simple SMTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué comando SMTP especifica la dirección del destinatario del correo?",
        opciones: { A: "MAIL FROM:", B: "RCPT TO:<destinatario@dominio.com>", C: "DATA", D: "TO:" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Después de 'MAIL FROM', el cliente especifica a quién va dirigido el correo usando 'RCPT TO' (Recipient To). Se puede usar múltiples veces para múltiples destinatarios.",
        unidad: 6, orden: 254, subtema: "6.3.2. Simple SMTP", tituloUnidad: "Servicios de Internet (Linux)"
    },
    {
        pregunta: "¿Qué comando SMTP le indica al servidor que el cliente está listo para enviar el cuerpo del mensaje?",
        opciones: { A: "BODY", B: "SEND", C: "MESSAGE", D: "DATA" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Después de que el servidor acepta al remitente y al destinatario, el cliente envía 'DATA'. El servidor responde, y el cliente envía el cuerpo del mensaje (incluyendo cabeceras como Subject:), terminando con un punto ('.') en una línea nueva.",
        unidad: 6, orden: 255, subtema: "6.3.2. Simple SMTP", tituloUnidad: "Servicios de Internet (Linux)"
    }
];