// ID del curso
export const ID_ORGANIZACION_COMPUTADORAS = "organizacion-computadoras";

// Array de preguntas
export const preguntasOrganizacionComputadoras = [
    // --- UNIDAD 1: Organización de Computadoras ---
    // 1.1 Historia de las computadoras
    {
        pregunta: "¿Cuál es la característica principal de la arquitectura de Von Neumann (propuesta en 1945)?",
        opciones: { A: "Usar tubos de vacío.", B: "Almacenar tanto los datos como las instrucciones del programa en la misma memoria.", C: "Tener múltiples núcleos.", D: "Usar transistores en lugar de relés." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El concepto de 'programa almacenado' es la base de la computación moderna: datos e instrucciones conviven en el mismo espacio de memoria direccionable.",
        unidad: 1, orden: 1, subtema: "1.1 Historia de las computadoras", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué componente tecnológico marcó el inicio de la 'Segunda Generación' de computadoras (aprox. 1950s-60s)?",
        opciones: { A: "El tubo de vacío.", B: "El circuito integrado (chip).", C: "El transistor.", D: "El microprocesador." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El transistor reemplazó a los tubos de vacío, haciendo las computadoras más pequeñas, rápidas, fiables y eficientes energéticamente.",
        unidad: 1, orden: 2, subtema: "1.1 Historia de las computadoras", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué establece la 'Ley de Moore'?",
        opciones: { A: "El software se vuelve más lento cada 18 meses.", B: "El número de transistores en un microprocesador se duplica aproximadamente cada 2 años.", C: "El precio de las computadoras siempre sube.", D: "La velocidad de la luz limita la computación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Gordon Moore predijo esta tendencia exponencial en la densidad de integración de los circuitos, que impulsó la revolución digital.",
        unidad: 1, orden: 3, subtema: "1.1 Historia de las computadoras", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Cuál fue la primera computadora electrónica de propósito general (1946)?",
        opciones: { A: "ENIAC", B: "Abaco", C: "iPhone", D: "Altair 8800" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La ENIAC (Electronic Numerical Integrator and Computer) es considerada la primera computadora totalmente electrónica y programable (aunque por cables).",
        unidad: 1, orden: 4, subtema: "1.1 Historia de las computadoras", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué caracteriza a la 'Cuarta Generación' de computadoras (1971-presente)?",
        opciones: { A: "El uso de IA.", B: "El uso de tarjetas perforadas.", C: "La invención del microprocesador (CPU en un solo chip).", D: "El uso de redes neuronales." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La capacidad de poner toda la CPU en un solo chip de silicio (como el Intel 4004) dio origen a la computación personal.",
        unidad: 1, orden: 5, subtema: "1.1 Historia de las computadoras", tituloUnidad: "Organización de Computadoras"
    },
    // 1.2 Arquitectura Von Neumann
    {
        pregunta: "¿Cuáles son los tres componentes principales de la Arquitectura Von Neumann?",
        opciones: { A: "Monitor, Teclado, Mouse.", B: "CPU, Memoria, Dispositivos de Entrada/Salida (E/S).", C: "ALU, Registros, Bus.", D: "Windows, Linux, Mac." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el modelo clásico: una unidad de procesamiento (CPU), una unidad de almacenamiento (Memoria) y mecanismos para comunicarse con el exterior (E/S).",
        unidad: 1, orden: 6, subtema: "1.2 Arquitectura Von Neumann", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es el 'Cuello de botella de Von Neumann'?",
        opciones: { A: "Cuando el ventilador falla.", B: "La limitación de velocidad causada porque datos e instrucciones deben pasar por el mismo bus entre la CPU y la memoria.", C: "Cuando el disco duro está lleno.", D: "Un error de software." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Como la CPU es mucho más rápida que la memoria, y solo hay un camino (bus) para traer datos e instrucciones, la CPU pasa tiempo esperando (idle).",
        unidad: 1, orden: 7, subtema: "1.2 Arquitectura Von Neumann", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué función cumple el 'Bus de Direcciones'?",
        opciones: { A: "Transporta los datos reales.", B: "Indica a qué ubicación de memoria quiere acceder la CPU (para leer o escribir).", C: "Transporta señales de control (leer/escribir).", D: "Alimenta de energía a la placa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La CPU pone una dirección (ej. 0x00F4) en este bus para seleccionar una celda específica de la memoria.",
        unidad: 1, orden: 8, subtema: "1.2 Arquitectura Von Neumann", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es la 'Trayectoria de datos' (Datapath)?",
        opciones: { A: "El cable de internet.", B: "El camino físico por donde circulan los datos dentro de la CPU (entre registros y ALU) para ser procesados.", C: "La ruta del disco duro.", D: "El bus externo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el conjunto de unidades funcionales (ALU, multiplicadores, registros) y las interconexiones que realizan las operaciones sobre los datos.",
        unidad: 1, orden: 9, subtema: "1.2 Arquitectura Von Neumann", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "En el diagrama de bloques, ¿dónde reside la Unidad Aritmético-Lógica (ALU)?",
        opciones: { A: "En la Memoria RAM.", B: "En el Disco Duro.", C: "Dentro de la CPU (Unidad Central de Proceso).", D: "En la tarjeta de red." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La ALU es el 'cerebro matemático' que vive dentro del procesador central.",
        unidad: 1, orden: 10, subtema: "1.2 Arquitectura Von Neumann", tituloUnidad: "Organización de Computadoras"
    },
    // 1.3 Unidad Central de Proceso
    {
        pregunta: "¿Cuál es la función principal de la Unidad de Control (UC)?",
        opciones: { A: "Realizar sumas y restas.", B: "Almacenar datos permanentemente.", C: "Decodificar instrucciones y coordinar el flujo de datos entre los componentes.", D: "Mostrar gráficos en pantalla." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La UC es como el 'director de orquesta'. Le dice a la ALU qué operación hacer, a la memoria cuándo leer/escribir, etc.",
        unidad: 1, orden: 11, subtema: "1.3 Unidad Central de Proceso", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué son los 'Registros' de la CPU?",
        opciones: { A: "Espacios de memoria muy pequeños y extremadamente rápidos ubicados dentro del procesador.", B: "Archivos de texto.", C: "La memoria RAM.", D: "Historial de errores." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los registros (como AX, BX, PC) son la memoria más rápida de la computadora y se usan para guardar operandos inmediatos y direcciones.",
        unidad: 1, orden: 12, subtema: "1.3 Unidad Central de Proceso", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué almacena el registro 'Contador de Programa' (PC o IP)?",
        opciones: { A: "El resultado de la suma.", B: "La dirección de memoria de la *siguiente* instrucción a ejecutar.", C: "El número de programas instalados.", D: "La hora del sistema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El PC es crucial para el ciclo de instrucción. Le dice a la CPU en qué parte del código va y qué sigue.",
        unidad: 1, orden: 13, subtema: "1.3 Unidad Central de Proceso", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Cuáles son las fases del 'Ciclo de Instrucción' básico?",
        opciones: { A: "Encender, Cargar, Apagar.", B: "Fetch (Búsqueda), Decode (Decodificación), Execute (Ejecución).", C: "Leer, Escribir, Borrar.", D: "Compilar, Enlazar, Ejecutar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La CPU busca la instrucción en memoria, entiende qué debe hacer (decodifica) y finalmente la realiza (ejecuta).",
        unidad: 1, orden: 14, subtema: "1.3 Unidad Central de Proceso", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué función realiza la ALU (Unidad Aritmético-Lógica)?",
        opciones: { A: "Controlar el bus.", B: "Ejecutar operaciones matemáticas (suma, resta) y lógicas (AND, OR, NOT).", C: "Guardar el programa.", D: "Conectarse a internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la calculadora del procesador. Todo el procesamiento de datos real ocurre aquí.",
        unidad: 1, orden: 15, subtema: "1.3 Unidad Central de Proceso", tituloUnidad: "Organización de Computadoras"
    },
    // 1.4 Sección de memoria
    {
        pregunta: "En la 'Jerarquía de Memoria', ¿cuál es el tipo de memoria más rápida (pero más cara y pequeña)?",
        opciones: { A: "Disco Duro (HDD).", B: "Memoria RAM.", C: "Caché L1.", D: "Registros del procesador." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El orden de velocidad es: Registros > Caché > RAM > Disco. Los registros están dentro de la CPU y operan a su misma velocidad.",
        unidad: 1, orden: 16, subtema: "1.4 Sección de memoria", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es la 'Memoria Caché'?",
        opciones: { A: "Memoria oculta que almacena virus.", B: "Una memoria pequeña y rápida que guarda copias de los datos usados frecuentemente de la RAM para acelerar el acceso.", C: "Memoria USB.", D: "Memoria barata y lenta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La caché mitiga el 'cuello de botella de Von Neumann' al tener los datos más usados cerca de la CPU.",
        unidad: 1, orden: 17, subtema: "1.4 Sección de memoria", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es la 'Paginación' en la gestión de memoria?",
        opciones: { A: "Escribir en hojas de papel.", B: "Técnica que divide la memoria virtual en bloques de tamaño fijo llamados 'páginas' para gestionar la RAM eficientemente.", C: "Dividir el disco duro.", D: "Numerar las instrucciones." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La paginación permite que un programa use más memoria de la que físicamente existe (memoria virtual) y evita la fragmentación externa.",
        unidad: 1, orden: 18, subtema: "1.4 Sección de memoria", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Cuál es la diferencia entre memoria 'Volátil' y 'No Volátil'?",
        opciones: { A: "La volátil explota.", B: "La volátil pierde sus datos al perder energía (ej. RAM); la no volátil los conserva (ej. ROM, Disco).", C: "La volátil es lenta.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La RAM es volátil (se borra al apagar). El disco duro y la ROM son no volátiles (persisten).",
        unidad: 1, orden: 19, subtema: "1.4 Sección de memoria", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es la 'Segmentación' de memoria?",
        opciones: { A: "Romper la memoria física.", B: "Dividir la memoria en bloques lógicos de tamaño variable (ej. segmento de código, de datos, de pila).", C: "Usar varios discos duros.", D: "Es lo mismo que paginación." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La segmentación refleja la estructura lógica del programa (código, datos, stack) en la memoria.",
        unidad: 1, orden: 20, subtema: "1.4 Sección de memoria", tituloUnidad: "Organización de Computadoras"
    },
    // 1.5 Entrada/Salida
    {
        pregunta: "¿Cuál es la función de un 'Módulo de E/S' (Entrada/Salida)?",
        opciones: { A: "Hacer cálculos.", B: "Servir de interfaz entre la CPU/Memoria y los periféricos externos (que son lentos y diversos).", C: "Enfriar la CPU.", D: "Almacenar el BIOS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La CPU no se conecta directo al teclado o disco; usa un módulo de E/S que gestiona la velocidad y el protocolo de comunicación.",
        unidad: 1, orden: 21, subtema: "1.5 Entrada/Salida", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué son las 'Interrupciones' en E/S?",
        opciones: { A: "Cuando se va la luz.", B: "Señales que envían los dispositivos a la CPU para avisar que necesitan atención (ej. se presionó una tecla).", C: "Errores de hardware.", D: "Pausas para descansar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las interrupciones permiten que la CPU haga otras cosas mientras espera a los dispositivos lentos, mejorando la eficiencia.",
        unidad: 1, orden: 22, subtema: "1.5 Entrada/Salida", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es DMA (Acceso Directo a Memoria)?",
        opciones: { A: "Una marca de memoria.", B: "Un mecanismo que permite a los dispositivos de E/S transferir datos a la RAM sin molestar a la CPU constantemente.", C: "Acceder a la memoria ilegalmente.", D: "Un tipo de monitor." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El DMA es crucial para el rendimiento. Permite mover grandes bloques de datos (ej. desde el disco) mientras la CPU hace otro trabajo.",
        unidad: 1, orden: 23, subtema: "1.5 Entrada/Salida", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es un 'Driver' (controlador de dispositivo)?",
        opciones: { A: "El chofer de la computadora.", B: "Software que actúa como traductor entre el Sistema Operativo y el hardware específico del dispositivo.", C: "Un tornillo.", D: "Un tipo de virus." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El driver abstrae la complejidad del hardware, permitiendo que el SO use cualquier dispositivo (impresora, tarjeta gráfica) de forma estándar.",
        unidad: 1, orden: 24, subtema: "1.5 Entrada/Salida", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "Un teclado es un dispositivo de ____ y un monitor es un dispositivo de ____.",
        opciones: { A: "Salida / Entrada", B: "Entrada / Salida", C: "Almacenamiento / Proceso", D: "Proceso / Memoria" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El teclado envía datos a la PC (Entrada), el monitor muestra datos al usuario (Salida).",
        unidad: 1, orden: 25, subtema: "1.5 Entrada/Salida", tituloUnidad: "Organización de Computadoras"
    },
    // 1.6 Procesadores avanzados
    {
        pregunta: "¿Cuál es la diferencia principal entre arquitecturas RISC y CISC?",
        opciones: { A: "RISC es para Intel, CISC para AMD.", B: "RISC usa instrucciones simples y reducidas (ej. ARM); CISC usa instrucciones complejas y potentes (ej. x86).", C: "CISC es más rápido siempre.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. RISC (Reduced Instruction Set Computer) optimiza la ejecución de instrucciones simples. CISC (Complex) intenta hacer mucho trabajo en una sola instrucción.",
        unidad: 1, orden: 26, subtema: "1.6 Procesadores avanzados", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es el 'Pipelining' (Línea de montaje) en un procesador?",
        opciones: { A: "Conectar cables.", B: "Técnica que permite solapar la ejecución de varias instrucciones (mientras una se ejecuta, la siguiente se decodifica, etc.).", C: "Un virus de tubería.", D: "Usar agua para enfriar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El pipeline aumenta enormemente el rendimiento al mantener todas las partes de la CPU ocupadas procesando diferentes etapas de diferentes instrucciones a la vez.",
        unidad: 1, orden: 27, subtema: "1.6 Procesadores avanzados", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿En qué se diferencia la Arquitectura Harvard de la Von Neumann?",
        opciones: { A: "Harvard es más lenta.", B: "Harvard tiene memorias y buses *separados* para datos e instrucciones; Von Neumann usa una memoria unificada.", C: "Harvard no usa CPU.", D: "Von Neumann es para microcontroladores." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Harvard permite acceder a instrucciones y datos simultáneamente (mayor velocidad), muy común en DSPs y microcontroladores, y en las cachés modernas.",
        unidad: 1, orden: 28, subtema: "1.6 Procesadores avanzados", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "¿Qué es una arquitectura 'Multicore' (Múltiples núcleos)?",
        opciones: { A: "Tener varias computadoras.", B: "Integrar dos o más unidades de procesamiento (núcleos) independientes en un solo chip.", C: "Usar mucha memoria.", D: "Tener dos monitores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite el procesamiento paralelo real dentro de un solo procesador físico.",
        unidad: 1, orden: 29, subtema: "1.6 Procesadores avanzados", tituloUnidad: "Organización de Computadoras"
    },
    {
        pregunta: "Según la Taxonomía de Flynn, ¿qué es MIMD?",
        opciones: { A: "Single Instruction, Single Data.", B: "Multiple Instruction, Multiple Data (Múltiples instrucciones operando sobre múltiples datos).", C: "Un error de memoria.", D: "Single Instruction, Multiple Data." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. MIMD es la categoría donde entran los procesadores modernos multicore y los supercomputadores distribuidos: cada procesador hace algo distinto con datos distintos.",
        unidad: 1, orden: 30, subtema: "1.6 Procesadores avanzados", tituloUnidad: "Organización de Computadoras"
    },
    // --- UNIDAD 2: Aritmética binaria y representación de datos ---
    // 2.1 Sistemas numéricos
    {
        pregunta: "¿Cuál es la base del sistema hexadecimal y qué caracteres utiliza?",
        opciones: { A: "Base 10 (0-9).", B: "Base 2 (0 y 1).", C: "Base 16 (0-9 y A-F).", D: "Base 8 (0-7)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El sistema hexadecimal usa 16 símbolos: los dígitos del 0 al 9 y las letras de la A a la F para representar los valores del 10 al 15.",
        unidad: 2, orden: 31, subtema: "2.1 Sistemas numéricos", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Por qué se usa tanto el sistema hexadecimal en computación?",
        opciones: { A: "Porque las computadoras cuentan en 16 dedos.", B: "Porque es una forma compacta y legible de representar valores binarios (cada dígito hex representa exactamente 4 bits o 'nibble').", C: "Porque es más preciso que el decimal.", D: "Porque ocupa menos memoria RAM." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es mucho más fácil para un humano leer 'F5' que '11110101', y la conversión entre binario y hex es directa.",
        unidad: 2, orden: 32, subtema: "2.1 Sistemas numéricos", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "Para convertir el número binario `1010` a decimal, ¿qué operación realizas?",
        opciones: { A: "1*2³ + 0*2² + 1*2¹ + 0*2⁰", B: "1*1000 + 1*10", C: "Sumar todos los 1s.", D: "Dividir entre 2." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es un sistema posicional. El bit más a la izquierda vale 2³ (8), y el siguiente 1 vale 2¹ (2). Total: 8 + 2 = 10.",
        unidad: 2, orden: 33, subtema: "2.1 Sistemas numéricos", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Qué es el LSB (Least Significant Bit)?",
        opciones: { A: "El bit más a la izquierda (mayor valor).", B: "El bit más a la derecha (menor valor, 2⁰).", C: "El bit de signo.", D: "Un error de bit." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El LSB es el bit de menor peso en un número binario, ubicado en el extremo derecho. Determina si el número es par o impar.",
        unidad: 2, orden: 34, subtema: "2.1 Sistemas numéricos", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Cómo se convierte un número decimal a binario (método de divisiones sucesivas)?",
        opciones: { A: "Multiplicando por 2 repetidamente.", B: "Restando 1 hasta llegar a 0.", C: "Dividiendo el número decimal entre 2 repetidamente y tomando los residuos en orden inverso.", D: "Usando una tabla logarítmica." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Se divide el número entre 2 y se anota el residuo (0 o 1). Se repite con el cociente hasta llegar a 0. Los residuos leídos de abajo hacia arriba forman el binario.",
        unidad: 2, orden: 35, subtema: "2.1 Sistemas numéricos", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    // 2.2.1 Representación de números con signo (Complemento a 2)
    {
        pregunta: "En la representación de 'Signo y Magnitud' (8 bits), ¿qué representa el bit más significativo (MSB)?",
        opciones: { A: "El valor 128.", B: "El signo (0 positivo, 1 negativo).", C: "El exponente.", D: "Siempre es 0." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. En Signo y Magnitud, el MSB indica el signo y los otros 7 bits indican el valor absoluto. Tiene el problema del 'doble cero' (+0 y -0).",
        unidad: 2, orden: 36, subtema: "2.2.1 Representación de números con signo", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Cuál es la principal ventaja del 'Complemento a 2' sobre 'Signo y Magnitud'?",
        opciones: { A: "Es más fácil de leer para humanos.", B: "Permite realizar restas usando los mismos circuitos sumadores (A - B = A + (-B)) y elimina el doble cero.", C: "Ocupa menos bits.", D: "No usa números negativos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El Complemento a 2 simplifica enormemente el diseño del hardware de la ALU, ya que no necesita un circuito restador separado.",
        unidad: 2, orden: 37, subtema: "2.2.1 Representación de números con signo", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Cómo se obtiene el Complemento a 2 de un número binario?",
        opciones: { A: "Invirtiendo todos los bits (NOT).", B: "Agregando un 1 al principio.", C: "Invirtiendo todos los bits (Complemento a 1) y sumando 1 al resultado.", D: "Cambiando solo el bit de signo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El algoritmo es: invertir bits (0->1, 1->0) y luego sumar 1 al bit menos significativo.",
        unidad: 2, orden: 38, subtema: "2.2.1 Representación de números con signo", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "En Complemento a 2 de 8 bits, ¿cuál es el rango de valores representables?",
        opciones: { A: "0 a 255", B: "-127 a +127", C: "-128 a +127", D: "-256 a +255" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Con 8 bits, el rango es -2^7 a (2^7 - 1). El valor extra negativo (-128) existe porque no hay '-0'.",
        unidad: 2, orden: 39, subtema: "2.2.1 Representación de números con signo", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "Si tienes el número binario `11111111` en Complemento a 2 (8 bits), ¿qué valor decimal es?",
        opciones: { A: "255", B: "-127", C: "-0", D: "-1" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. Si inviertes `11111111` obtienes `00000000`, sumas 1 y da `00000001` (1). Como el original empezaba con 1, es negativo: -1.",
        unidad: 2, orden: 40, subtema: "2.2.1 Representación de números con signo", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    // 2.2.2 Representación de punto flotante
    {
        pregunta: "¿Qué estándar define la representación de números de punto flotante (decimales) en las computadoras modernas?",
        opciones: { A: "ISO 9001", B: "IEEE 754", C: "ASCII", D: "UTF-8" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El estándar IEEE 754 define cómo se almacenan los `float` (32 bits) y `double` (64 bits), usando signo, exponente y mantisa.",
        unidad: 2, orden: 41, subtema: "2.2.2 Representación de punto flotante", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Cuáles son las tres partes de un número en punto flotante IEEE 754?",
        opciones: { A: "Entero, Decimal, Signo.", B: "Signo, Exponente, Mantisa (o Significando).", C: "Base, Altura, Área.", D: "Bit alto, Bit bajo, Bit medio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Signo indica +/-. El Exponente mueve el punto decimal. La Mantisa contiene los dígitos significativos.",
        unidad: 2, orden: 42, subtema: "2.2.2 Representación de punto flotante", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Qué es el 'sesgo' (bias) en el exponente del punto flotante?",
        opciones: { A: "Un error en el cálculo.", B: "Un valor que se suma al exponente real para almacenarlo siempre como un número positivo.", C: "El número de bits de la mantisa.", D: "La precisión del número." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Para evitar lidiar con signos en el exponente, se suma un sesgo (ej. 127 en float de 32 bits). Así, un exponente de -5 se guarda como 122.",
        unidad: 2, orden: 43, subtema: "2.2.2 Representación de punto flotante", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Por qué los números de punto flotante tienen problemas de precisión?",
        opciones: { A: "Porque las computadoras son malas para las matemáticas.", B: "Porque hay infinitos números reales y solo una cantidad finita de bits para representarlos (redondeo).", C: "Porque usan base 10.", D: "Solo pasa en Windows." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Valores como 0.1 no tienen representación binaria exacta (son periódicos en binario), lo que introduce pequeños errores de redondeo.",
        unidad: 2, orden: 44, subtema: "2.2.2 Representación de punto flotante", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Qué es la 'Mantisa normalizada'?",
        opciones: { A: "Una mantisa que siempre es positiva.", B: "Una convención donde se asume un '1' implícito a la izquierda del punto binario (ej. 1.xxxx), ahorrando un bit.", C: "Una mantisa que vale 0.", D: "Un formato de texto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. En binario, cualquier número (salvo 0) empieza con 1. IEEE 754 no guarda ese '1' inicial, ganando un bit extra de precisión.",
        unidad: 2, orden: 45, subtema: "2.2.2 Representación de punto flotante", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    // 2.2.3 Suma y Resta Binaria
    {
        pregunta: "En suma binaria, ¿cuánto es `1 + 1`?",
        opciones: { A: "2", B: "0 con acarreo (carry) de 1 (resultado `10` en binario).", C: "1", D: "11" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. En binario solo existen 0 y 1. Al sumar 1+1, el resultado es 2, que se escribe como `10` (0 en esa posición y llevas 1).",
        unidad: 2, orden: 46, subtema: "2.2.3 Suma", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Qué es el 'Overflow' (Desbordamiento) en una suma aritmética?",
        opciones: { A: "Cuando se tira agua en la computadora.", B: "Cuando el resultado de una operación es demasiado grande para caber en el número de bits asignados (ej. sumar dos positivos y obtener un negativo).", C: "Cuando el resultado es 0.", D: "Cuando se divide por cero." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si sumas dos números de 8 bits y el resultado requiere 9 bits, ocurre un overflow y el resultado almacenado será incorrecto.",
        unidad: 2, orden: 47, subtema: "2.2.3 Suma", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "Al restar en binario usando Complemento a 2, la operación `A - B` se realiza como...",
        opciones: { A: "A + B", B: "A + (Complemento a 2 de B)", C: "A * B", D: "B - A" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Esta es la gran ventaja del C2. La resta se convierte en una suma de un número negativo.",
        unidad: 2, orden: 48, subtema: "2.2.4 Resta", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Qué es un 'bit de acarreo' (Carry bit)?",
        opciones: { A: "Un bit que se lleva de una posición a la siguiente más significativa durante una suma.", B: "El bit de signo.", C: "Un bit de paridad.", D: "El bit menos significativo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el 'llevo 1' que aprendemos en la escuela primaria, pero aplicado a sumas binarias.",
        unidad: 2, orden: 49, subtema: "2.2.3 Suma", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "En una suma de 8 bits, si sumas `11111111` (-1) + `00000001` (1), ¿qué sucede con el acarreo final?",
        opciones: { A: "Se genera un acarreo de salida que se descarta (en C2), y el resultado queda en `00000000`.", B: "Causa un error fatal.", C: "El resultado es `10000000`.", D: "No pasa nada." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La suma da `1 00000000`. En aritmética de tamaño fijo (8 bits), ese bit 9 se descarta, y el resultado correcto (0) permanece.",
        unidad: 2, orden: 50, subtema: "2.2.3 Suma", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    // 2.3 Codificación
    {
        pregunta: "¿Qué es el código ASCII?",
        opciones: { A: "Un código para imágenes.", B: "Un estándar de codificación de caracteres que asigna un número (0-127) a letras, números y símbolos.", C: "Un lenguaje de programación.", D: "Un sistema de encriptación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. ASCII (American Standard Code for Information Interchange) es la base de la representación de texto. Ej. 'A' es 65.",
        unidad: 2, orden: 51, subtema: "2.3.2 Código ASCII", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Qué es el código BCD (Binary Coded Decimal)?",
        opciones: { A: "Un código donde cada dígito decimal (0-9) se representa con 4 bits independientes.", B: "Un código binario puro.", C: "Un código hexadecimal.", D: "Un código para comprimir video." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. En BCD, el número 12 se guarda no como `1100` (12 en binario), sino como `0001 0010` (1 y 2 separados). Se usa en sistemas financieros.",
        unidad: 2, orden: 52, subtema: "2.3.1 Código BCD", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Cuál es una desventaja del código BCD comparado con el binario puro?",
        opciones: { A: "Es difícil de leer.", B: "Desperdicia espacio de almacenamiento (usa más bits para el mismo valor).", C: "No puede representar el cero.", D: "Es muy lento para imprimir." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. BCD usa 4 bits para contar solo hasta 9. Las combinaciones 1010 a 1111 se desperdician.",
        unidad: 2, orden: 53, subtema: "2.3.1 Código BCD", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "¿Qué es Unicode (ej. UTF-8)?",
        opciones: { A: "Un código antiguo.", B: "Un estándar que extiende ASCII para incluir caracteres de casi todos los idiomas del mundo y emojis.", C: "Un código solo para inglés.", D: "Un software de edición." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mientras ASCII solo tiene 128 caracteres, Unicode puede representar más de 140,000, solucionando el problema de los idiomas globales.",
        unidad: 2, orden: 54, subtema: "2.3.2 Código ASCII", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    {
        pregunta: "En ASCII, ¿cuál es la diferencia numérica entre una letra mayúscula 'A' y una minúscula 'a'?",
        opciones: { A: "No hay diferencia.", B: "32", C: "10", D: "1" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. 'A' es 65 y 'a' es 97. La diferencia es 32 (un solo bit, el bit 5, cambia). Esto hace muy fácil convertir mayúsculas a minúsculas en código.",
        unidad: 2, orden: 55, subtema: "2.3.2 Código ASCII", tituloUnidad: "Aritmética binaria y representación de datos"
    },
    // --- UNIDAD 3: Introducción al lenguaje ensamblador ---
    // 3.1.1 Máquina multinivel
    {
        pregunta: "¿Qué describe el concepto de 'Máquina Multinivel'?",
        opciones: { A: "Una computadora con muchas pantallas.", B: "Una visión de la computadora como una serie de capas de abstracción, donde cada nivel se construye sobre el inferior.", C: "Un servidor con múltiples procesadores.", D: "Un videojuego." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Esta organización estructura la complejidad: desde el nivel de lógica digital (transistores) hasta el nivel de lenguaje de alto nivel (aplicaciones).",
        unidad: 3, orden: 56, subtema: "3.1.1 Máquina multinivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "En la jerarquía de la máquina multinivel, ¿cuál es el nivel más bajo (Nivel 0)?",
        opciones: { A: "Sistema Operativo.", B: "Lenguaje Ensamblador.", C: "Nivel de Lógica Digital (Hardware).", D: "Lenguaje Máquina." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El nivel más bajo es el hardware físico: puertas lógicas, cables y transistores que ejecutan las señales eléctricas.",
        unidad: 3, orden: 57, subtema: "3.1.1 Máquina multinivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué es una 'Máquina Virtual' en el contexto de la organización multinivel?",
        opciones: { A: "Un software como VMware.", B: "Un nivel de abstracción que oculta los detalles del nivel inferior, presentando al programador una máquina hipotética más fácil de usar.", C: "Una computadora en la nube.", D: "Un emulador de juegos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Cada capa (ej. el Sistema Operativo) crea una 'máquina virtual' más amigable que la máquina física real subyacente.",
        unidad: 3, orden: 58, subtema: "3.1.1 Máquina multinivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué relación tiene el 'Nivel de Microarquitectura' (Nivel 1) con el 'Nivel de Máquina' (ISA - Nivel 2)?",
        opciones: { A: "No tienen relación.", B: "El Nivel 1 interpreta y ejecuta las instrucciones definidas en el Nivel 2.", C: "El Nivel 2 es hardware y el Nivel 1 es software.", D: "El Nivel 1 es para usuarios y el 2 para expertos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La microarquitectura (trayectoria de datos, ALU) es la implementación física que ejecuta el conjunto de instrucciones (ISA) visible para el programador.",
        unidad: 3, orden: 59, subtema: "3.1.1 Máquina multinivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Cómo se pasa de un nivel superior a uno inferior?",
        opciones: { A: "Mediante traducción (compilación/ensamblaje) o interpretación.", B: "Reiniciando la máquina.", C: "Cambiando el disco duro.", D: "Usando Internet." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Las instrucciones de alto nivel deben traducirse o interpretarse a instrucciones de bajo nivel que el hardware real pueda entender.",
        unidad: 3, orden: 60, subtema: "3.1.1 Máquina multinivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    // 3.1.2 Lenguaje de bajo nivel y lenguaje de alto nivel
    {
        pregunta: "¿Qué caracteriza a un 'Lenguaje de Bajo Nivel'?",
        opciones: { A: "Es fácil de leer para humanos.", B: "Está muy alejado del hardware.", C: "Proporciona poca o ninguna abstracción de la arquitectura del set de instrucciones de la computadora.", D: "Funciona en cualquier computadora." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los lenguajes de bajo nivel (Máquina, Ensamblador) manejan directamente registros y direcciones de memoria.",
        unidad: 3, orden: 61, subtema: "3.1.2 Lenguaje de bajo nivel y lenguaje de alto nivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Cuál es una ventaja principal de los 'Lenguajes de Alto Nivel' (ej. C, Java, Python)?",
        opciones: { A: "Son más rápidos que el ensamblador.", B: "Son portables (el mismo código puede correr en diferentes arquitecturas) y más fáciles de leer/mantener.", C: "Permiten controlar cada bit del hardware.", D: "No necesitan compilador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La abstracción permite escribir código 'humano' que no depende de si la CPU es Intel o ARM.",
        unidad: 3, orden: 62, subtema: "3.1.2 Lenguaje de bajo nivel y lenguaje de alto nivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué es el 'Lenguaje Máquina'?",
        opciones: { A: "Inglés técnico.", B: "El único lenguaje que la CPU entiende directamente, compuesto puramente de códigos binarios (0s y 1s).", C: "Lenguaje Ensamblador.", D: "Un lenguaje de scripts." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son las secuencias de bits reales que activan los circuitos lógicos de la CPU.",
        unidad: 3, orden: 63, subtema: "3.1.2 Lenguaje de bajo nivel y lenguaje de alto nivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Por qué alguien usaría un lenguaje de bajo nivel hoy en día?",
        opciones: { A: "Porque no saben programar en Java.", B: "Para escribir drivers de dispositivos, sistemas embebidos o secciones de código crítico donde se requiere máximo rendimiento y control directo del hardware.", C: "Porque es más fácil.", D: "Para hacer páginas web." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Aunque es difícil, el bajo nivel es necesario cuando la eficiencia o el acceso directo al hardware son la prioridad absoluta.",
        unidad: 3, orden: 64, subtema: "3.1.2 Lenguaje de bajo nivel y lenguaje de alto nivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "La relación entre una instrucción de Ensamblador y una de Máquina es generalmente:",
        opciones: { A: "1 a 1 (Una instrucción ensamblador = Una instrucción máquina).", B: "1 a Muchas (Una de ensamblador = Muchas de máquina).", C: "Muchas a 1.", D: "No hay relación." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El Ensamblador es básicamente una representación simbólica (mnemotécnica) del lenguaje máquina, con una correspondencia casi directa.",
        unidad: 3, orden: 65, subtema: "3.1.2 Lenguaje de bajo nivel y lenguaje de alto nivel", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    // 3.1.3 Lenguaje ensamblador
    {
        pregunta: "¿Qué es un 'Mnemónico' en lenguaje ensamblador?",
        opciones: { A: "Un error de memoria.", B: "Una abreviatura corta y fácil de recordar (ej. MOV, ADD) que representa un código de operación (opcode) de la máquina.", C: "Una variable.", D: "Un comentario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. En lugar de escribir `10110000` (binario), escribes `MOV AL, 5`. `MOV` es el mnemónico.",
        unidad: 3, orden: 66, subtema: "3.1.3 Lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Es el lenguaje ensamblador 'portable'?",
        opciones: { A: "Sí, funciona en cualquier CPU.", B: "No, es específico para cada arquitectura de procesador (x86 es diferente a ARM o MIPS).", C: "Solo entre Windows y Linux.", D: "Sí, si usas Java." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Como mapea directamente al hardware, si cambias de arquitectura de CPU, el conjunto de instrucciones cambia y el código ensamblador debe reescribirse.",
        unidad: 3, orden: 67, subtema: "3.1.3 Lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué programa traduce el código fuente ensamblador a código objeto?",
        opciones: { A: "Compilador.", B: "Intérprete.", C: "Ensamblador (Assembler).", D: "Linker." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La herramienta que hace la traducción se llama 'ensamblador' (ej. NASM, MASM).",
        unidad: 3, orden: 68, subtema: "3.1.3 Lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "En la instrucción `MOV AX, BX`, ¿qué son `AX` y `BX`?",
        opciones: { A: "Direcciones de memoria.", B: "Registros de la CPU.", C: "Variables globales.", D: "Puertos de E/S." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son nombres de registros de propósito general en la arquitectura x86.",
        unidad: 3, orden: 69, subtema: "3.1.3 Lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué tipo de archivo contiene el código fuente en ensamblador?",
        opciones: { A: ".exe", B: ".asm (o .s)", C: ".obj", D: ".dll" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La extensión estándar para el código fuente legible por humanos es `.asm`.",
        unidad: 3, orden: 70, subtema: "3.1.3 Lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    // 3.1.4 Estructura básica de un programa en lenguaje ensamblador
    {
        pregunta: "¿Qué es una 'Directiva' en ensamblador?",
        opciones: { A: "Una instrucción que ejecuta la CPU.", B: "Un comando para el programa ensamblador (no para la CPU) que da instrucciones sobre cómo ensamblar el código (ej. reservar memoria, definir secciones).", C: "Un comentario.", D: "Una etiqueta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Directivas como `DB` (Define Byte) o `SECTION .data` no se traducen a código máquina, solo guían al ensamblador.",
        unidad: 3, orden: 71, subtema: "3.1.4 Estructura básica de un programa en lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Para qué se usa la sección `.data` en un programa ensamblador?",
        opciones: { A: "Para escribir el código ejecutable.", B: "Para declarar variables e inicializar datos estáticos.", C: "Para variables no inicializadas.", D: "Para comentarios." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el segmento de datos donde se definen las constantes y variables con valores iniciales.",
        unidad: 3, orden: 72, subtema: "3.1.4 Estructura básica de un programa en lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Para qué se usa la sección `.text` (o `.code`)?",
        opciones: { A: "Para guardar texto.", B: "Para declarar variables.", C: "Contiene las instrucciones ejecutables del programa (el código real).", D: "Para la pila." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. En esta sección residen las instrucciones que la CPU va a ejecutar.",
        unidad: 3, orden: 73, subtema: "3.1.4 Estructura básica de un programa en lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué es una 'Etiqueta' (Label) en el código?",
        opciones: { A: "Un nombre simbólico seguido de dos puntos (ej. `inicio:`) que representa una dirección de memoria.", B: "Una variable.", C: "Una instrucción.", D: "Un error." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Las etiquetas se usan para marcar puntos en el código a los que se puede saltar (con `JMP`) o referenciar variables.",
        unidad: 3, orden: 74, subtema: "3.1.4 Estructura básica de un programa en lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Cómo se escribe un comentario en la mayoría de los ensambladores x86?",
        opciones: { A: "Con `//`", B: "Con `;` (punto y coma)", C: "Con `#`", D: "Con ``" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Todo lo que sigue a un `;` en una línea es ignorado por el ensamblador.",
        unidad: 3, orden: 75, subtema: "3.1.4 Estructura básica de un programa en lenguaje ensamblador", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    // 3.2.1 Proceso de ensamblaje
    {
        pregunta: "¿Cuál es la salida del proceso de ensamblaje (antes del enlazado)?",
        opciones: { A: "Un archivo ejecutable (.exe).", B: "Un archivo objeto (.obj o .o) que contiene código máquina pero con direcciones relativas y referencias no resueltas.", C: "Código fuente en C.", D: "Un archivo de texto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El ensamblador traduce las instrucciones, pero aún no sabe dónde se colocarán en memoria ni dónde están las librerías externas.",
        unidad: 3, orden: 76, subtema: "3.2.1 Proceso de ensamblaje", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué es la 'Tabla de Símbolos' generada durante el ensamblaje?",
        opciones: { A: "Una lista de errores.", B: "Una estructura que mapea los nombres simbólicos (etiquetas, variables) a sus direcciones relativas o valores.", C: "El código fuente.", D: "La tabla ASCII." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es esencial para que el ensamblador (y luego el enlazador) sepa a qué dirección se refiere cada etiqueta como `loop_inicio` o `mi_variable`.",
        unidad: 3, orden: 77, subtema: "3.2.1 Proceso de ensamblaje", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Por qué muchos ensambladores hacen 'dos pasadas' (two-pass) sobre el código?",
        opciones: { A: "Para revisar la ortografía.", B: "La primera pasada construye la tabla de símbolos (para conocer las direcciones de etiquetas futuras) y la segunda genera el código máquina.", C: "Para hacerlo más lento.", D: "Una para código y otra para datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si el código salta a una etiqueta que está *más adelante* (`JMP fin`), el ensamblador necesita una primera pasada para saber dónde está `fin` antes de poder generar el código del salto.",
        unidad: 3, orden: 78, subtema: "3.2.1 Proceso de ensamblaje", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "Si el ensamblador encuentra un error de sintaxis (ej. `MOVV AX, 5`), ¿qué sucede?",
        opciones: { A: "Lo corrige automáticamente.", B: "Genera el archivo objeto de todas formas.", C: "Detiene el proceso y reporta el error al programador.", D: "Quema el procesador." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Como cualquier traductor, si la sintaxis es inválida, no puede generar el código máquina correspondiente.",
        unidad: 3, orden: 79, subtema: "3.2.1 Proceso de ensamblaje", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿El archivo objeto (.obj) puede ejecutarse directamente?",
        opciones: { A: "Sí.", B: "No, le falta ser enlazado.", C: "Solo en modo administrador.", D: "Sí, si es pequeño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El archivo objeto es incompleto; necesita combinarse con otros módulos y librerías y recibir direcciones de memoria finales.",
        unidad: 3, orden: 80, subtema: "3.2.1 Proceso de ensamblaje", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    // 3.2.2 Proceso de enlazamiento
    {
        pregunta: "¿Cuál es la función del 'Enlazador' (Linker)?",
        opciones: { A: "Escribir código.", B: "Combinar uno o más archivos objeto y librerías, resolver referencias cruzadas y generar un único archivo ejecutable.", C: "Traducir C a ensamblador.", D: "Depurar el programa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Linker 'enlaza' las piezas sueltas. Si tu código llama a `printf`, el linker busca el código de `printf` en la librería y lo conecta.",
        unidad: 3, orden: 81, subtema: "3.2.2 Proceso de enlazamiento.", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué significa 'resolver referencias externas'?",
        opciones: { A: "Buscar en Google.", B: "Conectar una llamada a una función (cuyo código está en otro archivo) con la dirección de memoria real donde reside ese código.", C: "Borrar las librerías.", D: "Ordenar el código." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si usas una función que no está en tu archivo `.asm`, el ensamblador deja un 'hueco'. El enlazador llena ese hueco con la dirección correcta.",
        unidad: 3, orden: 82, subtema: "3.2.2 Proceso de enlazamiento.", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué es una 'Librería' en este contexto?",
        opciones: { A: "Una colección de archivos objeto pre-compilados y reutilizables (ej. funciones matemáticas, E/S).", B: "Un manual de usuario.", C: "Una base de datos.", D: "Un archivo de texto." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Las librerías contienen código común que no necesitas reescribir, el linker las une a tu programa.",
        unidad: 3, orden: 83, subtema: "3.2.2 Proceso de enlazamiento.", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Cuál es la diferencia entre enlazamiento estático y dinámico?",
        opciones: { A: "No hay diferencia.", B: "Estático copia el código de la librería dentro del ejecutable; Dinámico (DLL) carga la librería en tiempo de ejecución.", C: "Estático es para internet, dinámico para local.", D: "Estático es más lento." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El estático hace el ejecutable más grande pero autosuficiente. El dinámico (DLL/SO) ahorra espacio en disco y memoria compartiendo código común.",
        unidad: 3, orden: 84, subtema: "3.2.2 Proceso de enlazamiento.", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    {
        pregunta: "¿Qué produce finalmente el Linker?",
        opciones: { A: "Código fuente.", B: "Un archivo objeto.", C: "Un archivo ejecutable (ej. .exe) listo para ser cargado por el SO.", D: "Un archivo zip." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El resultado final es el programa completo que el sistema operativo puede cargar en memoria y ejecutar.",
        unidad: 3, orden: 85, subtema: "3.2.2 Proceso de enlazamiento.", tituloUnidad: "Introducción al lenguaje ensamblador"
    },
    // --- UNIDAD 4: Recursos del procesador ---
    // 4.1 Conjunto de registros
    {
        pregunta: "¿Cuál es la función del registro 'Contador de Programa' (PC o IP)?",
        opciones: { A: "Contar cuántos programas están abiertos.", B: "Almacenar la dirección de memoria de la *siguiente* instrucción que debe ejecutar la CPU.", C: "Guardar el resultado de la última suma.", D: "Contar el tiempo de encendido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El PC (Program Counter) o IP (Instruction Pointer) es vital para el ciclo de instrucción, apuntando siempre al siguiente paso del programa.",
        unidad: 4, orden: 86, subtema: "4.1 Conjunto de registros", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Para qué sirve el registro 'Apuntador de Pila' (SP o ESP)?",
        opciones: { A: "Para apuntar a la siguiente instrucción.", B: "Para almacenar la dirección del tope actual de la pila (Stack) en memoria.", C: "Para multiplicar números.", D: "Para guardar banderas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El SP (Stack Pointer) rastrea la posición del último dato introducido en la pila (LIFO), cambiando automáticamente con instrucciones PUSH y POP.",
        unidad: 4, orden: 87, subtema: "4.1 Conjunto de registros", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué son los 'Registros de Propósito General' (ej. AX, BX, CX, DX en x86)?",
        opciones: { A: "Registros que solo el sistema operativo puede usar.", B: "Memorias temporales dentro de la CPU que el programador puede usar libremente para guardar datos, contadores o direcciones durante las operaciones.", C: "Registros lentos.", D: "Registros de solo lectura." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son las 'manos' del procesador. AX se usa a menudo como acumulador, CX como contador, etc.",
        unidad: 4, orden: 88, subtema: "4.1 Conjunto de registros", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué información contiene el 'Registro de Banderas' (Flags o PSW)?",
        opciones: { A: "El nombre del usuario.", B: "Bits de estado que indican el resultado de la última operación (ej. si fue cero, si hubo acarreo, si fue negativo).", C: "La bandera del país de fabricación.", D: "La velocidad del reloj." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las banderas (Zero Flag, Carry Flag, Sign Flag) son esenciales para las estructuras de control condicionales (saltos).",
        unidad: 4, orden: 89, subtema: "4.1 Conjunto de registros", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "Si una resta da como resultado cero, ¿qué bandera se activa?",
        opciones: { A: "Carry Flag (CF)", B: "Zero Flag (ZF)", C: "Sign Flag (SF)", D: "Overflow Flag (OF)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La 'Zero Flag' (ZF) se pone en 1 cuando el resultado de una operación aritmética o lógica es cero.",
        unidad: 4, orden: 90, subtema: "4.1 Conjunto de registros", tituloUnidad: "Recursos del procesador"
    },
    // 4.2 Modos de direccionamiento
    {
        pregunta: "¿Qué es un 'Modo de Direccionamiento'?",
        opciones: { A: "La dirección IP de la computadora.", B: "La forma en que se especifica dónde está el operando (dato) que una instrucción va a utilizar.", C: "El modo de encendido.", D: "Cómo se conectan los cables." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Define si el dato está en la instrucción misma, en un registro o en una dirección de memoria específica.",
        unidad: 4, orden: 91, subtema: "4.2 Modos de direccionamiento", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "En la instrucción `MOV AX, 5`, ¿qué modo de direccionamiento se usa para el segundo operando (5)?",
        opciones: { A: "Directo", B: "Registro", C: "Inmediato", D: "Indirecto" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Inmediato' significa que el valor del dato (5) está codificado directamente dentro de la instrucción misma.",
        unidad: 4, orden: 92, subtema: "4.2 Modos de direccionamiento", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "En la instrucción `MOV AX, BX`, ¿qué modo de direccionamiento se usa?",
        opciones: { A: "Direccionamiento a Registro.", B: "Inmediato.", C: "Directo.", D: "Relativo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Ambos operandos son registros. El dato se mueve de un registro a otro sin acceder a la memoria RAM.",
        unidad: 4, orden: 93, subtema: "4.2 Modos de direccionamiento", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "En la instrucción `MOV AX, [1234]`, ¿qué modo de direccionamiento se usa?",
        opciones: { A: "Inmediato.", B: "Registro.", C: "Directo (o Absoluto).", D: "Implícito." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Se da la dirección de memoria exacta (1234) donde está el dato. La CPU va a esa dirección de RAM para buscar el valor.",
        unidad: 4, orden: 94, subtema: "4.2 Modos de direccionamiento", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué es el 'Direccionamiento Indirecto por Registro' (ej. `MOV AX, [BX]`)?",
        opciones: { A: "Mover el registro BX a AX.", B: "Usar el valor contenido en un registro (BX) como la dirección de memoria donde está el dato real.", C: "Es un error de sintaxis.", D: "Mover el dato a una dirección aleatoria." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Los corchetes `[BX]` indican que BX no es el dato, sino el 'puntero' o la dirección donde está el dato.",
        unidad: 4, orden: 95, subtema: "4.2 Modos de direccionamiento", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "El modo 'Base-más-Índice' (ej. `MOV AX, [BX + SI]`) es muy útil para...",
        opciones: { A: "Sumar dos registros.", B: "Acceder a elementos de un arreglo (array).", C: "Reiniciar la computadora.", D: "Borrar la memoria." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Permite tener una dirección base (el inicio del arreglo en BX) y un índice variable (SI) para recorrer los elementos.",
        unidad: 4, orden: 96, subtema: "4.2 Modos de direccionamiento", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "En el 'Direccionamiento Relativo' (usado en saltos como `JMP`), la dirección destino se calcula...",
        opciones: { A: "Sumando un desplazamiento (offset) al valor actual del Contador de Programa (PC).", B: "Usando una dirección fija.", C: "Preguntándole al usuario.", D: "Usando la pila." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. El salto no dice 'ir a la dirección 1000', sino 'saltar 10 pasos adelante' desde donde estoy ahora.",
        unidad: 4, orden: 97, subtema: "4.2 Modos de direccionamiento", tituloUnidad: "Recursos del procesador"
    },
    // 4.3 Conjunto de Instrucciones
    {
        pregunta: "¿Qué hace una instrucción de 'Transferencia de Datos' como `MOV`?",
        opciones: { A: "Borra el dato origen.", B: "Copia datos de un origen a un destino sin alterar el origen.", C: "Suma los datos.", D: "Mueve físicamente los bits eliminándolos del lugar anterior." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. A pesar del nombre 'Move' (mover), en realidad es una operación de 'Copiar'. El dato original permanece intacto.",
        unidad: 4, orden: 98, subtema: "4.3 Conjunto de Instrucciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Cuál de las siguientes es una 'Instrucción Aritmética'?",
        opciones: { A: "JMP (Jump)", B: "MOV (Move)", C: "ADD (Add)", D: "AND" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `ADD` realiza una suma aritmética. Otras son `SUB` (resta), `MUL` (multiplicación), `DIV` (división).",
        unidad: 4, orden: 99, subtema: "4.3 Conjunto de Instrucciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué hace una instrucción lógica como `AND` o `OR`?",
        opciones: { A: "Realiza la operación lógica bit a bit entre dos operandos.", B: "Suma los operandos.", C: "Mueve datos a memoria.", D: "Salta a otra línea." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `AND AL, BL` aplica la compuerta lógica AND entre cada par de bits de los registros AL y BL.",
        unidad: 4, orden: 100, subtema: "4.3 Conjunto de Instrucciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "Las instrucciones de 'Control del Programa' (como `JMP`, `JE`, `CALL`) sirven para...",
        opciones: { A: "Controlar el brillo de la pantalla.", B: "Alterar el flujo secuencial de ejecución, permitiendo bucles, decisiones (if) y llamadas a subrutinas.", C: "Sumar números grandes.", D: "Guardar datos en disco." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Estas instrucciones modifican el valor del Contador de Programa (PC) para saltar a otra parte del código.",
        unidad: 4, orden: 101, subtema: "4.3 Conjunto de Instrucciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué diferencia hay entre un salto incondicional (`JMP`) y uno condicional (`JE`, `JZ`)?",
        opciones: { A: "No hay diferencia.", B: "`JMP` siempre salta; los condicionales solo saltan si se cumple una condición basada en las Banderas.", C: "`JMP` es más lento.", D: "Los condicionales no usan banderas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `JE` (Jump if Equal) solo salta si la bandera Zero Flag (ZF) está activa (indicando que una comparación anterior fue igual).",
        unidad: 4, orden: 102, subtema: "4.3 Conjunto de Instrucciones", tituloUnidad: "Recursos del procesador"
    },
    // 4.4 Interrupciones
    {
        pregunta: "¿Qué es una 'Interrupción' en un procesador?",
        opciones: { A: "Apagar la computadora.", B: "Una señal que detiene temporalmente la ejecución del programa actual para ejecutar una rutina prioritaria (ISR).", C: "Un error de hardware fatal.", D: "Una pausa para enfriar la CPU." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite a la CPU reaccionar a eventos externos (teclado, red) o internos sin tener que estar revisándolos constantemente.",
        unidad: 4, orden: 103, subtema: "4.4 Interrupciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué es una 'ISR' (Rutina de Servicio de Interrupción)?",
        opciones: { A: "Un virus.", B: "El pequeño programa o código que se ejecuta cuando ocurre una interrupción específica para manejarla.", C: "Un registro de la CPU.", D: "Un tipo de memoria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Cuando ocurre una interrupción, la CPU salta a la dirección de memoria donde está la ISR, ejecuta ese código y luego regresa al programa principal.",
        unidad: 4, orden: 104, subtema: "4.4 Interrupciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una interrupción de Hardware y una de Software?",
        opciones: { A: "Hardware es generada por dispositivos físicos (ej. teclado); Software es generada por una instrucción del programa (ej. `INT 21h`).", B: "Hardware es lenta, Software es rápida.", C: "Hardware es interna, Software es externa.", D: "No hay interrupciones de software." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Las de hardware son asíncronas (pueden pasar en cualquier momento). Las de software son síncronas (programadas para pedir servicios al SO).",
        unidad: 4, orden: 105, subtema: "4.4 Interrupciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué es la 'Tabla de Vectores de Interrupción'?",
        opciones: { A: "Una tabla de Excel.", B: "Una estructura en memoria que almacena las direcciones (punteros) de las rutinas ISR para cada tipo de interrupción.", C: "Un registro de errores.", D: "Una lista de hardware conectado." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Cuando llega la interrupción #5, la CPU busca en la entrada 5 de esta tabla para saber a qué dirección de memoria debe saltar.",
        unidad: 4, orden: 106, subtema: "4.4 Interrupciones", tituloUnidad: "Recursos del procesador"
    },
    {
        pregunta: "¿Qué debe hacer la CPU con el estado actual (registros, PC) antes de atender una interrupción?",
        opciones: { A: "Borrarlos.", B: "Guardarlos (usualmente en la Pila) para poder restaurarlos y continuar el programa original después.", C: "Enviarlos al disco duro.", D: "Ignorarlos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es crítico preservar el estado del programa interrumpido ('contexto') para que, al volver de la interrupción, el programa siga como si nada hubiera pasado.",
        unidad: 4, orden: 107, subtema: "4.4 Interrupciones", tituloUnidad: "Recursos del procesador"
    },
    // --- UNIDAD 5: Generalidades del Lenguaje Ensamblador ---
    // 5.1 Estructura general de un programa de lenguaje ensamblador
    {
        pregunta: "¿Cuáles son los tres segmentos principales en la estructura de un programa ensamblador estándar?",
        opciones: { A: "Inicio, Medio, Fin.", B: "Datos (.data), BSS (.bss) y Texto/Código (.text).", C: "Memoria, CPU, Disco.", D: "Variables, Funciones, Clases." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `.data` para constantes, `.bss` para variables no inicializadas y `.text` para las instrucciones del código.",
        unidad: 5, orden: 108, subtema: "5.1 Estructura general de un programa de lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué propósito tiene la directiva `global _start` (o `global main`)?",
        opciones: { A: "Declarar una variable global.", B: "Hacer visible el símbolo de entrada para que el enlazador (linker) sepa dónde comienza la ejecución.", C: "Iniciar la memoria.", D: "Importar una librería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El punto de entrada debe ser exportado globalmente para que el sistema operativo pueda encontrarlo al cargar el programa.",
        unidad: 5, orden: 109, subtema: "5.1 Estructura general de un programa de lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué contiene típicamente el segmento `.bss`?",
        opciones: { A: "El código ejecutable.", B: "Constantes de cadena.", C: "Variables estáticas reservadas pero no inicializadas (Block Started by Symbol).", D: "Imágenes." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. `.bss` es una optimización; reserva espacio en memoria para variables que no tienen valor inicial en el disco, ahorrando espacio en el archivo ejecutable.",
        unidad: 5, orden: 110, subtema: "5.1 Estructura general de un programa de lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es un 'mnemónico' en la estructura del programa?",
        opciones: { A: "Una etiqueta de memoria.", B: "La representación textual de una instrucción de máquina (ej. `MOV`, `ADD`).", C: "Un comentario.", D: "Una directiva del preprocesador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el nombre legible por humanos para un opcode (código de operación) binario.",
        unidad: 5, orden: 111, subtema: "5.1 Estructura general de un programa de lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "En la sintaxis de Intel (ej. MASM), el destino de una operación se escribe...",
        opciones: { A: "A la derecha (Operación Fuente, Destino).", B: "A la izquierda (Operación Destino, Fuente).", C: "No importa el orden.", D: "Depende de la instrucción." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En sintaxis Intel es `OP Destino, Fuente` (ej. `MOV AX, 5` mueve 5 a AX). En sintaxis AT&T es al revés.",
        unidad: 5, orden: 112, subtema: "5.1 Estructura general de un programa de lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.1.1 Estructura de un programa ejecutable
    {
        pregunta: "¿Qué es el 'Header' (cabecera) de un archivo ejecutable (ej. ELF o PE)?",
        opciones: { A: "El título de la ventana.", B: "Metadatos al inicio del archivo que indican al SO cómo cargar el programa (punto de entrada, tamaño de segmentos, arquitectura).", C: "El primer comentario del código.", D: "La librería principal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sin la cabecera correcta, el sistema operativo no sabe interpretar los bytes del archivo como un programa.",
        unidad: 5, orden: 113, subtema: "5.1.1 Estructura de un programa ejecutable", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué significa que un ejecutable sea 'reubicable' (relocatable)?",
        opciones: { A: "Que se puede mover de carpeta.", B: "Que el código puede cargarse y ejecutarse en diferentes direcciones de memoria, ajustando las direcciones internas dinámicamente.", C: "Que es portátil a otro SO.", D: "Que es de código abierto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es esencial para sistemas modernos donde no se sabe de antemano qué espacio de memoria estará libre.",
        unidad: 5, orden: 114, subtema: "5.1.1 Estructura de un programa ejecutable", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué contiene la 'Tabla de Importaciones' de un ejecutable?",
        opciones: { A: "Una lista de precios.", B: "La lista de funciones externas (de DLLs o librerías compartidas) que el programa necesita para funcionar.", C: "Los nombres de los programadores.", D: "El código fuente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Permite al cargador del SO buscar y conectar las librerías necesarias antes de iniciar el programa.",
        unidad: 5, orden: 115, subtema: "5.1.1 Estructura de un programa ejecutable", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es el formato de archivo ejecutable estándar en Linux?",
        opciones: { A: "PE (Portable Executable).", B: "ELF (Executable and Linkable Format).", C: "Mach-O.", D: ".COM." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. ELF es el estándar en sistemas Unix/Linux. Windows usa PE (.exe).",
        unidad: 5, orden: 116, subtema: "5.1.1 Estructura de un programa ejecutable", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué pasa si el 'Entry Point' en la cabecera apunta a una dirección incorrecta?",
        opciones: { A: "El programa se ejecuta más rápido.", B: "El programa probablemente crasheará inmediatamente (segmentation fault) al intentar ejecutar datos basura.", C: "El SO lo corrige.", D: "Se abre el depurador." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El procesador intentará interpretar lo que encuentre en esa dirección como instrucciones, lo cual suele ser fatal.",
        unidad: 5, orden: 117, subtema: "5.1.1 Estructura de un programa ejecutable", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.1.2 Proceso de depuración (debug)
    {
        pregunta: "¿Qué es un 'Breakpoint' (Punto de interrupción) en depuración?",
        opciones: { A: "Un error en el código.", B: "Un punto marcado por el programador donde la ejecución se pausará para poder inspeccionar el estado (registros, memoria).", C: "El final del programa.", D: "Una instrucción de salto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la herramienta fundamental para detener el tiempo y ver qué está pasando dentro de la CPU.",
        unidad: 5, orden: 118, subtema: "5.1.2 Proceso de depuración (debug)", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué significa ejecutar 'Paso a Paso' (Step Over/Step Into)?",
        opciones: { A: "Ejecutar el programa a máxima velocidad.", B: "Ejecutar una sola instrucción a la vez y volver a pausar, permitiendo ver el efecto exacto de cada línea.", C: "Saltarse instrucciones.", D: "Compilar de nuevo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite rastrear la lógica y encontrar dónde se desvía el comportamiento esperado.",
        unidad: 5, orden: 119, subtema: "5.1.2 Proceso de depuración (debug)", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué muestran los 'Registros' durante la depuración?",
        opciones: { A: "El código fuente.", B: "El estado interno actual de la CPU (valores de contadores, punteros, acumuladores) en ese instante exacto.", C: "El uso de disco.", D: "La temperatura." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En ensamblador, observar cómo cambian los registros (ej. EAX, ESP) es la forma principal de verificar cálculos.",
        unidad: 5, orden: 120, subtema: "5.1.2 Proceso de depuración (debug)", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es un 'Memory Dump' (Volcado de Memoria)?",
        opciones: { A: "Borrar la memoria.", B: "Una visualización hexadecimal del contenido crudo de una región de la memoria RAM.", C: "Un error de pantalla azul.", D: "Guardar el archivo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sirve para ver si las variables o estructuras de datos en memoria contienen los valores correctos.",
        unidad: 5, orden: 121, subtema: "5.1.2 Proceso de depuración (debug)", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué hace la instrucción `INT 3` en arquitectura x86?",
        opciones: { A: "Suma 3.", B: "Genera una interrupción de software específica para el depurador (actúa como un breakpoint por hardware).", C: "Termina el programa.", D: "Imprime en pantalla." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es la instrucción que los depuradores insertan temporalmente en el código para provocar la pausa en un breakpoint.",
        unidad: 5, orden: 122, subtema: "5.1.2 Proceso de depuración (debug)", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.2 Tipos de datos del lenguaje ensamblador
    {
        pregunta: "¿Cuál es la unidad de datos más pequeña direccionable en la mayoría de arquitecturas?",
        opciones: { A: "Bit.", B: "Byte (8 bits).", C: "Word (16 bits).", D: "Dword (32 bits)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Aunque se procesan bits, la memoria se organiza y direcciona por bytes.",
        unidad: 5, orden: 123, subtema: "5.2 Tipos de datos del lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué tamaño tiene un 'WORD' en la arquitectura x86 clásica?",
        opciones: { A: "8 bits.", B: "16 bits (2 bytes).", C: "32 bits.", D: "64 bits." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Por razones históricas, un 'Word' en x86 son 16 bits. Un 'Double Word' (DWORD) son 32 bits.",
        unidad: 5, orden: 124, subtema: "5.2 Tipos de datos del lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo define ensamblador los tipos de datos?",
        opciones: { A: "No tiene tipos, todo son bytes; el tamaño se define por la directiva (DB, DW, DD).", B: "Tiene tipos fuertes como `int`, `float`, `string`.", C: "Solo usa enteros.", D: "El ensamblador adivina el tipo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Ensamblador es 'no tipado'. Solo le importa el tamaño del dato (byte, word, dword). Tú decides si ese byte es una letra o un número.",
        unidad: 5, orden: 125, subtema: "5.2 Tipos de datos del lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué directiva se usa para definir un Byte (8 bits)?",
        opciones: { A: "DW", B: "DD", C: "DB (Define Byte)", D: "DQ" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `DB` reserva 1 byte de memoria.",
        unidad: 5, orden: 126, subtema: "5.2 Tipos de datos del lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es 'Endianness' (Endianidad)?",
        opciones: { A: "El orden en que se almacenan los bytes de un dato multi-byte (ej. Word) en memoria (Little-endian vs Big-endian).", B: "El fin del programa.", C: "Un error de datos.", D: "El tamaño del registro." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Define si el byte menos significativo se guarda en la dirección más baja (Little) o más alta (Big). x86 es Little-endian.",
        unidad: 5, orden: 127, subtema: "5.2 Tipos de datos del lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.3 Variables
    {
        pregunta: "¿Qué es una 'variable' en ensamblador?",
        opciones: { A: "Una etiqueta simbólica asociada a una dirección de memoria reservada.", B: "Un registro.", C: "Un valor que cambia solo.", D: "Una instrucción." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Cuando escribes `num DB 10`, `num` es solo una etiqueta que el ensamblador reemplaza por la dirección de memoria donde está el 10.",
        unidad: 5, orden: 128, subtema: "5.3 Variables", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo se declara una variable no inicializada (solo reserva espacio)?",
        opciones: { A: "Usando `DB 0`.", B: "En la sección `.bss` usando directivas como `RESB` o `?`.", C: "No se puede.", D: "Usando `MOV`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `RESB 1` (en NASM) o `DB ?` (en MASM) reservan espacio sin asignar un valor inicial específico en el archivo.",
        unidad: 5, orden: 129, subtema: "5.3 Variables", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Las variables en ensamblador tienen 'alcance' (scope) como en C?",
        opciones: { A: "Sí, hay variables locales automáticas.", B: "No, por defecto las etiquetas son globales o de archivo; el concepto de 'variable local' se simula manualmente usando la pila (Stack).", C: "Sí, usando llaves `{}`.", D: "Solo dentro de macros." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. No existe el concepto nativo de variable local. Se usan registros (EBP-offset) para simularlas en el stack frame.",
        unidad: 5, orden: 130, subtema: "5.3 Variables", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "Si defines `miVar DW 1234h`, ¿cuántos bytes ocupa en memoria?",
        opciones: { A: "1 byte.", B: "2 bytes.", C: "4 bytes.", D: "8 bytes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `DW` significa Define Word, que son 2 bytes (16 bits).",
        unidad: 5, orden: 131, subtema: "5.3 Variables", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Se puede cambiar el valor de una variable definida en `.data`?",
        opciones: { A: "Sí, es memoria de lectura/escritura.", B: "No, es de solo lectura.", C: "Solo si eres administrador.", D: "Solo una vez." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. A diferencia de `.rodata` (read-only), la sección `.data` es modificable en tiempo de ejecución.",
        unidad: 5, orden: 132, subtema: "5.3 Variables", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.4 Referencias
    {
        pregunta: "¿Qué es una 'referencia' o puntero en ensamblador?",
        opciones: { A: "Una dirección de memoria almacenada en un registro o variable.", B: "Un enlace web.", C: "Una copia del dato.", D: "Un error." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Trabajar con referencias es trabajar directamente con direcciones (offsets) de memoria.",
        unidad: 5, orden: 133, subtema: "5.4 Referencias", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué hace la instrucción `LEA` (Load Effective Address)?",
        opciones: { A: "Carga un dato de memoria.", B: "Calcula una dirección de memoria (referencia) y la guarda en un registro, sin acceder al dato.", C: "Lee un archivo.", D: "Suma dos números." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `LEA EAX, [EBX+4]` guarda la *dirección* calculada en EAX, no el valor que hay en esa dirección.",
        unidad: 5, orden: 134, subtema: "5.4 Referencias", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "Si `EBX` contiene la dirección `0x1000`, ¿qué hace `MOV EAX, [EBX]`?",
        opciones: { A: "Copia `0x1000` en EAX.", B: "Copia el valor almacenado en la memoria en la dirección `0x1000` a EAX (desreferencia).", C: "Mueve EAX a EBX.", D: "Da error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los corchetes `[]` actúan como el operador `*` en C, accediendo al contenido apuntado por la referencia.",
        unidad: 5, orden: 135, subtema: "5.4 Referencias", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué significa pasar un parámetro 'por referencia' en ensamblador?",
        opciones: { A: "Pasar el valor del dato en la pila o registro.", B: "Pasar la dirección de memoria (puntero) del dato, permitiendo que la subrutina modifique el original.", C: "Pasar una copia.", D: "Usar variables globales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se empuja la dirección (`OFFSET variable`) en la pila o se carga en un registro.",
        unidad: 5, orden: 136, subtema: "5.4 Referencias", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es el tamaño de una referencia (puntero) en un sistema de 32 bits?",
        opciones: { A: "2 bytes.", B: "4 bytes (32 bits).", C: "8 bytes.", D: "Depende del dato al que apunta." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una dirección de memoria en arquitectura de 32 bits ocupa siempre 32 bits, sin importar si apunta a un char o a un double.",
        unidad: 5, orden: 137, subtema: "5.4 Referencias", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.5 Arreglos
    {
        pregunta: "¿Cómo se define un arreglo (array) en ensamblador?",
        opciones: { A: "No existen.", B: "Como una secuencia contigua de datos del mismo tipo en memoria (ej. `lista DB 1, 2, 3, 4`).", C: "Usando la palabra clave `ARRAY`.", D: "Con listas enlazadas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un arreglo es simplemente una etiqueta que apunta al primer elemento de una serie de bytes/words consecutivos.",
        unidad: 5, orden: 138, subtema: "5.5 Arreglos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "Si tienes un arreglo de `WORD` (2 bytes) llamado `lista`, ¿dónde está el segundo elemento?",
        opciones: { A: "`lista + 1`", B: "`lista + 2`", C: "`lista + 4`", D: "`lista[1]`" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Como cada elemento ocupa 2 bytes, la dirección del segundo elemento es la base + 2 bytes.",
        unidad: 5, orden: 139, subtema: "5.5 Arreglos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué modo de direccionamiento es ideal para recorrer arreglos?",
        opciones: { A: "Inmediato.", B: "Base más Índice (ej. `MOV EAX, [EBX + ESI]`).", C: "Directo.", D: "Relativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Puedes poner la dirección base del arreglo en un registro (EBX) y usar otro como contador/índice (ESI) para iterar.",
        unidad: 5, orden: 140, subtema: "5.5 Arreglos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo declaras un espacio para un arreglo de 100 bytes no inicializados?",
        opciones: { A: "lista DB 100", B: "lista RESB 100 (o `lista DB 100 DUP(?)`)", C: "lista ARRAY 100", D: "lista DW 100" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `DUP(?)` o `RESB` repite la reserva de espacio 100 veces.",
        unidad: 5, orden: 141, subtema: "5.5 Arreglos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "En ensamblador, ¿hay verificación de límites de arreglo (array bounds checking)?",
        opciones: { A: "Sí, siempre.", B: "No, si accedes fuera del arreglo lees/escribes otra parte de la memoria (posible crash o corrupción).", C: "Solo en modo seguro.", D: "El SO lo impide." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es responsabilidad total del programador. Acceder a `lista[1000]` en un arreglo de 10 es válido para la CPU, pero desastroso para el programa.",
        unidad: 5, orden: 142, subtema: "5.5 Arreglos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.6 Estructuras
    {
        pregunta: "¿Cómo se implementa una 'estructura' (struct) en ensamblador?",
        opciones: { A: "Con la palabra `class`.", B: "No existen nativamente; se definen como bloques de bytes contiguos y se accede a los campos usando desplazamientos (offsets) fijos desde la base.", C: "Es automático.", D: "Usando arreglos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Una `struct {int a; char b;}` son 5 bytes. `a` está en offset 0, `b` en offset 4.",
        unidad: 5, orden: 143, subtema: "5.6 Estructuras", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Para qué sirve la directiva `STRUCT` (en MASM) o `STRUC` (en NASM)?",
        opciones: { A: "Para crear bucles.", B: "Para definir plantillas de estructuras que calculan automáticamente los offsets de los campos para facilitar el acceso.", C: "Para reservar memoria.", D: "Para definir funciones." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a no tener que calcular manualmente que el campo 'edad' está en `[EBX + 12]`.",
        unidad: 5, orden: 144, subtema: "5.6 Estructuras", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo accedes al campo 'edad' (offset 4) de una estructura apuntada por EBX?",
        opciones: { A: "`MOV EAX, [EBX + 4]`", B: "`MOV EAX, edad`", C: "`MOV EAX, [EBX]`", D: "`MOV EAX, EBX.4`" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Se suma el desplazamiento del campo (4) a la dirección base de la estructura (EBX).",
        unidad: 5, orden: 145, subtema: "5.6 Estructuras", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es el 'padding' o alineación en estructuras?",
        opciones: { A: "Relleno de algodón.", B: "Bytes extra insertados entre campos para asegurar que los datos (ej. ints) empiecen en direcciones múltiplos de 4 o 8 (mejorando el rendimiento).", C: "Un error de memoria.", D: "Comentarios en la estructura." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La CPU lee memoria más rápido si los datos están alineados, por lo que a veces una estructura ocupa más que la suma de sus partes.",
        unidad: 5, orden: 146, subtema: "5.6 Estructuras", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Las estructuras en ensamblador pueden tener métodos (funciones) adentro?",
        opciones: { A: "Sí, como en Java.", B: "No, las estructuras son solo datos. Los métodos son código separado que recibe el puntero a la estructura.", C: "Sí, usando `FUNC`.", D: "Solo constructores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El concepto de 'método' es de alto nivel. En bajo nivel, datos y código están separados.",
        unidad: 5, orden: 147, subtema: "5.6 Estructuras", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.7 Definición de nuevos tipos de datos
    {
        pregunta: "¿Qué significa 'definir un nuevo tipo de dato' en ensamblador?",
        opciones: { A: "Crear una clase.", B: "Básicamente es asignar un nombre simbólico a un tamaño o estructura de datos específica para mejorar la legibilidad (ej. `TYPEDEF` en MASM).", C: "Inventar una nueva CPU.", D: "Cambiar el tamaño del byte." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. No crea un tipo real con reglas, solo un alias o plantilla para facilitar la declaración de variables.",
        unidad: 5, orden: 148, subtema: "5.7 Definición de nuevos tipos de datos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Para qué sirve la directiva `EQU` (Equate)?",
        opciones: { A: "Para comparar dos números.", B: "Para definir una constante simbólica (un 'find and replace' del ensamblador). Ej: `MAX EQU 100`.", C: "Para reservar memoria.", D: "Para terminar el programa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite dar nombres significativos a 'números mágicos' en el código.",
        unidad: 5, orden: 149, subtema: "5.7 Definición de nuevos tipos de datos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es la diferencia entre `EQU` y declarar una variable inicializada?",
        opciones: { A: "No hay diferencia.", B: "`EQU` no ocupa memoria (se sustituye al ensamblar); una variable sí ocupa espacio en RAM.", C: "La variable es constante.", D: "`EQU` es más lento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `EQU` es una constante de tiempo de ensamblado. No existe en el ejecutable final como dato, sino como valores inmediatos en las instrucciones.",
        unidad: 5, orden: 150, subtema: "5.7 Definición de nuevos tipos de datos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Se pueden crear tipos de datos 'uniones' en ensamblador?",
        opciones: { A: "No.", B: "Sí, simplemente accediendo a la misma dirección de memoria con diferentes tamaños o etiquetas.", C: "Solo en 64 bits.", D: "Usando `UNION`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Como la memoria es cruda, puedes tratar los mismos 4 bytes como un `DWORD` o como 4 `BYTES` sin restricciones.",
        unidad: 5, orden: 151, subtema: "5.7 Definición de nuevos tipos de datos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "Si defines `PunteroTYP TYPEDEF PTR BYTE`, ¿qué es `PunteroTYP`?",
        opciones: { A: "Un byte.", B: "Un alias para declarar punteros a bytes.", C: "Un arreglo.", D: "Una instrucción." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a documentar que ciertas variables deben tratarse como punteros a texto.",
        unidad: 5, orden: 152, subtema: "5.7 Definición de nuevos tipos de datos", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.8 Macros
    {
        pregunta: "¿Qué es una 'Macro' en ensamblador?",
        opciones: { A: "Una función grande.", B: "Un bloque de código con nombre que se expande (se copia y pega) en cada lugar donde se invoca antes de ensamblarse.", C: "Una subrutina.", D: "Un archivo externo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. A diferencia de una subrutina (que usa `CALL`), la macro inserta el código repetitivamente. Aumenta el tamaño del ejecutable pero es más rápido (sin overhead de llamada).",
        unidad: 5, orden: 153, subtema: "5.8 Macros", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es una ventaja de usar Macros sobre Subrutinas?",
        opciones: { A: "El código es más pequeño.", B: "Son más rápidas de ejecutar porque evitan las instrucciones `CALL` y `RET` y el uso de la pila.", C: "Son más fáciles de depurar.", D: "Pueden ser recursivas infinitamente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son ideales para bloques de código muy pequeños y frecuentes donde el costo del salto (`CALL`) sería significativo.",
        unidad: 5, orden: 154, subtema: "5.8 Macros", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Las macros pueden recibir parámetros?",
        opciones: { A: "No.", B: "Sí, se sustituyen textualmente en el cuerpo de la macro durante la expansión.", C: "Solo números.", D: "Solo registros." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `MiMacro EAX, 5` reemplazará los marcadores de posición en la macro con `EAX` y `5`.",
        unidad: 5, orden: 155, subtema: "5.8 Macros", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué directivas definen una macro (en la mayoría de ensambladores)?",
        opciones: { A: "`MACRO` y `ENDM`", B: "`START` y `FINISH`", C: "`DEF` y `END`", D: "`FUNC` y `ENDF`" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El bloque se encierra entre `Nombre MACRO` y `ENDM`.",
        unidad: 5, orden: 156, subtema: "5.8 Macros", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es un riesgo de usar demasiadas macros?",
        opciones: { A: "El programa se vuelve lento.", B: "'Code Bloat': el tamaño del ejecutable crece desmesuradamente porque el mismo código se copia muchas veces.", C: "El ensamblador falla.", D: "La CPU se calienta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si la macro es grande y se usa mucho, el archivo final será enorme comparado con usar una subrutina.",
        unidad: 5, orden: 157, subtema: "5.8 Macros", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // 5.9 Estructuras de control de alto nivel en lenguaje ensamblador
    {
        pregunta: "¿Cómo se implementa un `IF-ELSE` en ensamblador?",
        opciones: { A: "Con la instrucción `IF`.", B: "Usando una instrucción de comparación (`CMP`) seguida de saltos condicionales (`JE`, `JNE`) y saltos incondicionales (`JMP`) para saltar bloques de código.", C: "Es automático.", D: "No se puede." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El 'alto nivel' es una ilusión. En bajo nivel, todo son comparaciones y 'gotos' (saltos).",
        unidad: 5, orden: 158, subtema: "5.9 Estructuras de control de alto nivel en lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo se implementa un bucle `WHILE`?",
        opciones: { A: "Etiqueta inicio -> Comparar -> Saltar a fin si falso -> Código -> Saltar a inicio.", B: "Instrucción `WHILE`.", C: "Solo con `LOOP`.", D: "No se puede." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Se evalúa la condición al principio. Si falla, salta fuera. Si cumple, ejecuta y salta de vuelta al inicio (JMP).",
        unidad: 5, orden: 159, subtema: "5.9 Estructuras de control de alto nivel en lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo se implementa un bucle `DO-WHILE`?",
        opciones: { A: "Etiqueta inicio -> Código -> Comparar -> Saltar a inicio si verdadero.", B: "Igual que el `WHILE`.", C: "Con `REP`.", D: "Con `FOR`." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Se ejecuta el código primero, y al final se hace la comparación. Si es verdadera, salta de vuelta arriba.",
        unidad: 5, orden: 160, subtema: "5.9 Estructuras de control de alto nivel en lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "Algunos ensambladores (como MASM) ofrecen 'pseudoinstrucciones' como `.IF` y `.WHILE`. ¿Qué hacen?",
        opciones: { A: "Ejecutan código de C.", B: "El ensamblador las traduce automáticamente a la secuencia correspondiente de `CMP` y `JMP` oculta.", C: "Hacen la CPU más inteligente.", D: "Son errores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son macros predefinidas para facilitar la vida del programador, generando el código 'espagueti' de saltos por ti.",
        unidad: 5, orden: 161, subtema: "5.9 Estructuras de control de alto nivel en lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué instrucción especializada existe en x86 para facilitar la implementación de bucles contadores (`FOR`)?",
        opciones: { A: "JMP", B: "LOOP", C: "RET", D: "CALL" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `LOOP etiqueta` decrementa el registro ECX y, si no es cero, salta a la etiqueta. Es un 'for' de decremento en una sola instrucción.",
        unidad: 5, orden: 162, subtema: "5.9 Estructuras de control de alto nivel en lenguaje ensamblador", tituloUnidad: "Generalidades del Lenguaje Ensamblador"
    },
    // --- UNIDAD 6: Entrada y salida de datos ---
    // 6.1 Acceso a Recursos del Sistema
    {
        pregunta: "¿Qué son los 'Recursos del Sistema' en el contexto de E/S?",
        opciones: { A: "El dinero para comprar hardware.", B: "Los componentes hardware y software (Puertos, IRQs, DMA, Memoria) que permiten la comunicación con los periféricos.", C: "La velocidad de internet.", D: "Los archivos en el disco." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Para hablar con un dispositivo (teclado, disco), el procesador necesita usar recursos específicos como direcciones de puertos o líneas de interrupción.",
        unidad: 6, orden: 163, subtema: "6.1 Acceso a Recursos del Sistema", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué es un 'Puerto de E/S' (I/O Port)?",
        opciones: { A: "Un puerto USB físico.", B: "Una dirección de memoria específica (o un espacio de direcciones separado) usada para enviar/recibir comandos y datos a un dispositivo de hardware.", C: "Una conexión de red.", D: "Un puerto HDMI." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. A nivel de ensamblador, un puerto es una 'ventana' numérica (ej. 0x3F8 para el puerto serial) para hablar con el controlador del dispositivo.",
        unidad: 6, orden: 164, subtema: "6.1 Acceso a Recursos del Sistema", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué es una 'IRQ' (Solicitud de Interrupción)?",
        opciones: { A: "Un error fatal.", B: "Una señal de hardware que un dispositivo envía a la CPU para pedir atención inmediata (ej. 'se presionó una tecla').", C: "Un tipo de memoria.", D: "Un protocolo de internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los recursos IRQ permiten que los dispositivos avisen cuando tienen datos listos, evitando que la CPU pierda tiempo preguntando constantemente.",
        unidad: 6, orden: 165, subtema: "6.1 Acceso a Recursos del Sistema", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "En sistemas modernos, el acceso directo a los recursos del sistema está restringido a...",
        opciones: { A: "Cualquier usuario.", B: "El modo kernel (Ring 0) o drivers con privilegios.", C: "Navegadores web.", D: "Juegos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Por seguridad y estabilidad, los Sistemas Operativos modernos impiden que los programas de usuario (Ring 3) toquen el hardware directamente.",
        unidad: 6, orden: 166, subtema: "6.1 Acceso a Recursos del Sistema", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué instrucción x86 se usa típicamente para leer de un puerto de E/S?",
        opciones: { A: "MOV", B: "IN", C: "READ", D: "GET" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La instrucción `IN AL, DX` lee un byte del puerto especificado en DX y lo guarda en AL. Su opuesta es `OUT`.",
        unidad: 6, orden: 167, subtema: "6.1 Acceso a Recursos del Sistema", tituloUnidad: "Entrada y salida de datos"
    },
    // 6.2 Sistema Básico de Entrada y Salida (BIOS)
    {
        pregunta: "¿Qué significa BIOS?",
        opciones: { A: "Basic Input/Output System.", B: "Binary Internal Operating System.", C: "Bus Input Output Service.", D: "Boot Initial Operating Setup." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el firmware de bajo nivel que inicializa el hardware al encender la PC y provee servicios básicos de E/S.",
        unidad: 6, orden: 168, subtema: "6.2 Sistema Básico de Entrada y Salida", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Cuál es la función del POST (Power-On Self-Test) ejecutado por la BIOS?",
        opciones: { A: "Conectarse a Facebook.", B: "Verificar que el hardware crítico (RAM, CPU, Video) funcione correctamente antes de cargar el Sistema Operativo.", C: "Instalar actualizaciones.", D: "Formatear el disco." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el primer diagnóstico. Si falla (ej. no hay RAM), la BIOS suele emitir pitidos de error.",
        unidad: 6, orden: 169, subtema: "6.2 Sistema Básico de Entrada y Salida", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "En la era de MS-DOS, ¿cómo accedían los programas al hardware a través de la BIOS?",
        opciones: { A: "Usando drivers de Windows.", B: "Mediante interrupciones de software (ej. `INT 10h` para video, `INT 13h` para disco).", C: "No podían.", D: "Usando Java." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La BIOS ofrecía una API rudimentaria accesible mediante interrupciones, permitiendo a los programas pintar pixeles o leer sectores de disco.",
        unidad: 6, orden: 170, subtema: "6.2 Sistema Básico de Entrada y Salida", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Dónde se almacena físicamente el código de la BIOS?",
        opciones: { A: "En el disco duro.", B: "En un chip de memoria no volátil (ROM, EEPROM o Flash) en la placa madre.", C: "En la RAM.", D: "En el procesador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Debe ser no volátil para estar disponible inmediatamente al encender la computadora, antes de que funcione cualquier disco.",
        unidad: 6, orden: 171, subtema: "6.2 Sistema Básico de Entrada y Salida", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué ha reemplazado a la BIOS tradicional en las computadoras modernas?",
        opciones: { A: "UEFI (Unified Extensible Firmware Interface).", B: "CMOS.", C: "GPT.", D: "Kernel." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. UEFI es el sucesor moderno, ofreciendo arranque más rápido, interfaz gráfica, soporte para discos grandes y mayor seguridad (Secure Boot).",
        unidad: 6, orden: 172, subtema: "6.2 Sistema Básico de Entrada y Salida", tituloUnidad: "Entrada y salida de datos"
    },
    // 6.2.1 Acceso a dispositivos mediante los recursos del equipo
    {
        pregunta: "¿Qué es el 'E/S mapeada en memoria' (Memory-Mapped I/O)?",
        opciones: { A: "Usar la RAM como disco duro.", B: "Una técnica donde los dispositivos de E/S se asignan a direcciones de memoria normales; leer/escribir en esa dirección 'mágica' comunica con el dispositivo.", C: "Usar instrucciones `IN` y `OUT`.", D: "Mapear el teclado en la pantalla." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. A diferencia de los puertos aislados (`IN`/`OUT`), aquí se usan instrucciones estándar como `MOV`. Es común en tarjetas de video y arquitecturas ARM.",
        unidad: 6, orden: 173, subtema: "6.2.1 Acceso a dispositivos mediante los recursos del equipo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué es un 'Controlador de Dispositivo' (Device Controller) a nivel de hardware?",
        opciones: { A: "El driver de software.", B: "El chip o circuito electrónico que gestiona el dispositivo físico y presenta una interfaz de registros a la CPU.", C: "El cable USB.", D: "El botón de encendido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La CPU habla con el controlador (ej. controlador de disco SATA), y el controlador se encarga de mover los motores y cabezales del disco.",
        unidad: 6, orden: 174, subtema: "6.2.1 Acceso a dispositivos mediante los recursos del equipo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Para qué sirve el 'Registro de Estado' (Status Register) de un dispositivo?",
        opciones: { A: "Para ver si está encendido.", B: "Para que la CPU lea si el dispositivo está ocupado, si hay datos listos o si ocurrió un error.", C: "Para enviar datos.", D: "Para configurar la velocidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es uno de los registros clave en la interfaz hardware. El driver lee este registro para saber qué está pasando.",
        unidad: 6, orden: 175, subtema: "6.2.1 Acceso a dispositivos mediante los recursos del equipo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué es el 'Polling' (Sondeo) en el acceso a recursos?",
        opciones: { A: "Una encuesta a usuarios.", B: "Una técnica donde la CPU pregunta repetidamente al dispositivo ('¿estás listo?') en un bucle hasta que responde.", C: "Usar interrupciones.", D: "Usar DMA." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es ineficiente porque la CPU desperdicia ciclos esperando ('busy waiting'), pero es simple de implementar.",
        unidad: 6, orden: 176, subtema: "6.2.1 Acceso a dispositivos mediante los recursos del equipo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Por qué el DMA (Direct Memory Access) es mejor que el acceso programado por la CPU?",
        opciones: { A: "Porque libera a la CPU de la tarea de mover datos byte por byte entre el dispositivo y la memoria.", B: "Porque es inalámbrico.", C: "Porque usa menos memoria.", D: "Porque no requiere hardware especial." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Un chip DMA dedicado se encarga de la transferencia masiva, y solo avisa a la CPU (interrupción) cuando termina todo el bloque.",
        unidad: 6, orden: 177, subtema: "6.2.1 Acceso a dispositivos mediante los recursos del equipo", tituloUnidad: "Entrada y salida de datos"
    },
    // 6.2.2 Acceso a dispositivos mediante el sistema operativo
    {
        pregunta: "¿Qué es una 'System Call' (Llamada al Sistema)?",
        opciones: { A: "Llamar a soporte técnico.", B: "El mecanismo por el cual un programa de usuario solicita un servicio (como E/S) al núcleo (Kernel) del Sistema Operativo.", C: "Un error de sistema.", D: "Una función de librería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Como el usuario no puede tocar el hardware, le pide al SO 'por favor, escribe en este archivo' usando una syscall.",
        unidad: 6, orden: 178, subtema: "6.2.2 Acceso a dispositivos mediante el sistema operativo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué es la 'Abstracción de Hardware' (HAL)?",
        opciones: { A: "Una capa de software del SO que oculta las diferencias de hardware, permitiendo que los programas funcionen igual en diferentes placas madre.", B: "Un tipo de procesador.", C: "Un virus.", D: "La carcasa de la PC." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Gracias a la HAL, el programador escribe `writeFile()` y no se preocupa si el disco es SSD, HDD o USB.",
        unidad: 6, orden: 179, subtema: "6.2.2 Acceso a dispositivos mediante el sistema operativo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "En sistemas como Linux/Unix, ¿cómo se representan la mayoría de los dispositivos de E/S?",
        opciones: { A: "Como archivos especiales en el directorio `/dev`.", B: "Como iconos.", C: "Como registros.", D: "No se representan." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La filosofía Unix es 'todo es un archivo'. Puedes escribir en la tarjeta de sonido escribiendo en un archivo en `/dev/audio` (metafóricamente).",
        unidad: 6, orden: 180, subtema: "6.2.2 Acceso a dispositivos mediante el sistema operativo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué es la 'E/S Bloqueante' (Blocking I/O)?",
        opciones: { A: "Cuando el teclado se traba.", B: "Cuando el programa se suspende (duerme) y espera hasta que la operación de E/S termine antes de continuar.", C: "Cuando el SO prohíbe el acceso.", D: "Cuando se usa DMA." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el modelo estándar. Si pides leer un archivo, tu código no avanza a la siguiente línea hasta que los datos lleguen.",
        unidad: 6, orden: 181, subtema: "6.2.2 Acceso a dispositivos mediante el sistema operativo", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué ventaja ofrece el uso de APIs del SO (ej. Win32 API, POSIX) sobre el acceso directo?",
        opciones: { A: "Mayor velocidad.", B: "Portabilidad, seguridad y facilidad de uso.", C: "Control total de los registros.", D: "Permite romper el hardware." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Usar `fprintf` (que usa la API del SO) es mucho más seguro y portátil que intentar programar el controlador del disco duro manualmente.",
        unidad: 6, orden: 182, subtema: "6.2.2 Acceso a dispositivos mediante el sistema operativo", tituloUnidad: "Entrada y salida de datos"
    },
    // 6.2.3 Acceso a dispositivos de forma directa
    {
        pregunta: "¿En qué escenario es necesario el 'Acceso Directo' al hardware (Bare Metal)?",
        opciones: { A: "Al escribir un documento en Word.", B: "En el desarrollo de Drivers, Kernels de SO o Sistemas Embebidos (microcontroladores).", C: "Al navegar por internet.", D: "Al hacer una página web." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Cuando no hay sistema operativo (o tú eres el que escribe el SO), debes hablar directamente con los registros del hardware.",
        unidad: 6, orden: 183, subtema: "6.2.3 Acceso a dispositivos de forma directa", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Cuál es el mayor riesgo del acceso directo a dispositivos?",
        opciones: { A: "Es muy lento.", B: "Puede causar inestabilidad en el sistema, conflictos de recursos o daños lógicos si no se hace correctamente.", C: "Es demasiado fácil.", D: "Gasta mucha luz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sin la protección del SO, escribir un valor incorrecto en un puerto de control puede colgar la máquina o corromper datos.",
        unidad: 6, orden: 184, subtema: "6.2.3 Acceso a dispositivos de forma directa", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué implica programar 'Bare Metal'?",
        opciones: { A: "Programar música metal.", B: "Programar directamente sobre el hardware sin la intervención de un Sistema Operativo.", C: "Usar una carcasa de metal.", D: "Programar en la nube." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es común en Arduino o sistemas de tiempo real, donde el código tiene control absoluto de la máquina.",
        unidad: 6, orden: 185, subtema: "6.2.3 Acceso a dispositivos de forma directa", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "¿Qué es una sección crítica en el acceso directo?",
        opciones: { A: "Una parte del código que accede a un recurso compartido (ej. puerto) y no debe ser interrumpida.", B: "Un error crítico.", C: "La parte más difícil.", D: "El inicio del programa." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Al acceder directo al hardware, a menudo hay que deshabilitar interrupciones (`CLI`) para asegurar que la comunicación no se corte a la mitad.",
        unidad: 6, orden: 186, subtema: "6.2.3 Acceso a dispositivos de forma directa", tituloUnidad: "Entrada y salida de datos"
    },
    {
        pregunta: "Para acceder a dispositivos de forma directa en un sistema moderno (Windows/Linux) desde un programa de usuario, se requiere...",
        opciones: { A: "Nada, es libre.", B: "Un driver en modo kernel que actúe como puente.", C: "Permisos de administrador solamente.", D: "Una contraseña." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Incluso como administrador, las instrucciones `IN`/`OUT` están prohibidas en modo usuario. Necesitas un driver que se ejecute en Ring 0 para hacerlo por ti.",
        unidad: 6, orden: 187, subtema: "6.2.3 Acceso a dispositivos de forma directa", tituloUnidad: "Entrada y salida de datos"
    },
    // --- UNIDAD 7: Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador ---
    // 7.1 Uso de las instrucciones en línea (Inline Assembly)
    {
        pregunta: "¿Qué es el 'Inline Assembly' (Ensamblador en línea)?",
        opciones: { A: "Un ensamblador que funciona en el navegador.", B: "La capacidad de incrustar bloques de código ensamblador directamente dentro del código fuente de un lenguaje de alto nivel (como C o C++).", C: "Conectar la computadora a la línea telefónica.", D: "Un manual en línea." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite mezclar C y Asm en el mismo archivo, usando directivas como `__asm` o `asm()`, ideal para optimizaciones pequeñas.",
        unidad: 7, orden: 188, subtema: "7.1 Uso de las instrucciones en línea", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es una ventaja principal del Inline Assembly sobre escribir un módulo .asm separado?",
        opciones: { A: "Es más rápido de compilar.", B: "Permite acceder a las variables de C directamente por su nombre sin necesidad de declaraciones 'extern' complejas.", C: "El código es portable.", D: "No tiene ventajas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El compilador conoce las variables de C, por lo que puedes hacer `MOV EAX, variable_c` directamente dentro del bloque `__asm`.",
        unidad: 7, orden: 189, subtema: "7.1 Uso de las instrucciones en línea", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es una desventaja de usar Inline Assembly?",
        opciones: { A: "Hace que el código sea dependiente de la arquitectura y difícil de portar a otros procesadores.", B: "Es muy lento.", C: "Consume mucha memoria.", D: "No se puede usar con C++." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Si pones código x86 en tu C++, ese código no compilará en un procesador ARM, rompiendo la portabilidad del lenguaje de alto nivel.",
        unidad: 7, orden: 190, subtema: "7.1 Uso de las instrucciones en línea", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "En C/C++, ¿qué palabra clave se usa comúnmente para iniciar un bloque de ensamblador?",
        opciones: { A: "start_asm", B: "code", C: "__asm (o asm)", D: "assembler" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La sintaxis estándar (aunque varía ligeramente entre compiladores como GCC y MSVC) suele ser `__asm { ... }` o `asm( ... );`.",
        unidad: 7, orden: 191, subtema: "7.1 Uso de las instrucciones en línea", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "Al usar Inline Assembly, ¿quién se encarga de optimizar ese código específico?",
        opciones: { A: "El compilador de C.", B: "El programador.", C: "El sistema operativo.", D: "El enlazador." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El compilador suele tratar el bloque `asm` como una 'caja negra' y no lo optimiza. Es responsabilidad total del programador escribir código eficiente.",
        unidad: 7, orden: 192, subtema: "7.1 Uso de las instrucciones en línea", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    // 7.2 Llamado a funciones de ensamblador desde el lenguaje de alto nivel
    {
        pregunta: "¿Qué es la ABI (Application Binary Interface)?",
        opciones: { A: "Un tipo de cable.", B: "El conjunto de reglas que define cómo las estructuras de datos y las funciones interactúan a nivel de código máquina (paso de parámetros, registros, etc.).", C: "Un lenguaje de programación.", D: "El BIOS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Para que C llame a Ensamblador (o viceversa), ambos deben seguir estrictamente la ABI del sistema operativo.",
        unidad: 7, orden: 193, subtema: "7.2 Llamado a funciones de ensamblador", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "Para llamar a una función de ensamblador desde C, la función en ensamblador debe ser declarada como...",
        opciones: { A: "PRIVATE", B: "GLOBAL (o PUBLIC)", C: "STATIC", D: "INTERNAL" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La etiqueta de la función en el archivo `.asm` debe ser visible para el enlazador, por lo que debe declararse como `GLOBAL`.",
        unidad: 7, orden: 194, subtema: "7.2 Llamado a funciones de ensamblador", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "En el código C, ¿cómo se declara una función que está escrita en ensamblador para poder usarla?",
        opciones: { A: "Como `extern`.", B: "Como `internal`.", C: "Como `inline`.", D: "Como `void`." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `extern void miFuncionAsm();` le dice al compilador de C: 'esta función existe, pero está en otro archivo (el .obj del ensamblador)'.",
        unidad: 7, orden: 195, subtema: "7.2 Llamado a funciones de ensamblador", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cuál es el paso final para crear un programa que mezcla archivos .c y .asm?",
        opciones: { A: "Compilar solo el .c.", B: "Ensamblar el .asm y compilar el .c por separado, y luego enlazar (link) los archivos objeto resultantes.", C: "Copiar y pegar el texto.", D: "Renombrar todo a .exe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se generan dos archivos `.obj` (o `.o`) y el Linker los une en un solo ejecutable, resolviendo las direcciones.",
        unidad: 7, orden: 196, subtema: "7.2 Llamado a funciones de ensamblador", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Por qué querrías llamar a una función de ensamblador desde C?",
        opciones: { A: "Para hacer el código más lento.", B: "Para usar instrucciones específicas del procesador (ej. SIMD, SSE) que el compilador no genera, o para optimizar un bucle crítico.", C: "Porque C es muy difícil.", D: "Para ahorrar disco." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se usa para 'puntos calientes' de rendimiento o para acceder a características de hardware (CPUID, registros de control) inaccesibles desde C.",
        unidad: 7, orden: 197, subtema: "7.2 Llamado a funciones de ensamblador", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    // 7.3 Convención de nombres
    {
        pregunta: "¿Qué es la 'decoración de nombres' (Name Mangling)?",
        opciones: { A: "Poner emojis en el código.", B: "La modificación que hacen los compiladores a los nombres de las funciones para incluir información extra (como tipos de parámetros o convención de llamada).", C: "Escribir nombres muy largos.", D: "Usar mayúsculas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda al enlazador a distinguir funciones, especialmente en C++ (sobrecarga). En C es más simple (suele añadir un guión bajo).",
        unidad: 7, orden: 198, subtema: "7.3 Convención de nombres", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "En la convención de C antigua (x86), ¿cómo se decora el nombre de una función `suma`?",
        opciones: { A: "suma", B: "_suma", C: "@suma@4", D: "suma_int_int" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Tradicionalmente, los compiladores de C añadían un guión bajo al inicio. En el ensamblador, debías llamar a `_suma`.",
        unidad: 7, orden: 199, subtema: "7.3 Convención de nombres", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Por qué C++ decora los nombres de forma mucho más compleja que C?",
        opciones: { A: "Para molestar.", B: "Para soportar la sobrecarga de funciones (mismo nombre, diferentes parámetros) y espacios de nombres.", C: "Porque es un lenguaje más antiguo.", D: "Para encriptar el código." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. `void func(int)` y `void func(float)` necesitan símbolos distintos en el archivo objeto. C++ genera nombres como `?func@@YAXH@Z`.",
        unidad: 7, orden: 200, subtema: "7.3 Convención de nombres", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué hace `extern \"C\"` en C++?",
        opciones: { A: "Convierte el código a C.", B: "Desactiva la decoración de nombres de C++ para ese bloque, permitiendo enlazar con código C o Ensamblador estándar.", C: "Importa una librería.", D: "Optimiza el código." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es esencial cuando mezclas C++ y Ensamblador. Fuerza al compilador a usar la convención simple de nombres de C.",
        unidad: 7, orden: 201, subtema: "7.3 Convención de nombres", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "Si el enlazador da error 'Unresolved external symbol _main', ¿qué significa?",
        opciones: { A: "Que el programa no tiene errores.", B: "Que el enlazador busca la etiqueta `_main` (el punto de entrada estándar) y no la encuentra en ningún archivo objeto.", C: "Que hay demasiadas funciones.", D: "Que el disco está lleno." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Probablemente olvidaste declarar `global main` o escribir la función `main`.",
        unidad: 7, orden: 202, subtema: "7.3 Convención de nombres", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    // 7.4 Convención de paso de parámetros
    {
        pregunta: "¿Cómo se pasan los parámetros en la convención `cdecl` (estándar de C en x86)?",
        opciones: { A: "En registros.", B: "En la Pila (Stack), empujados de derecha a izquierda.", C: "En la Pila, de izquierda a derecha.", D: "En memoria global." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En `cdecl`, los argumentos se hacen `PUSH` en orden inverso. Esto facilita funciones con número variable de argumentos como `printf`.",
        unidad: 7, orden: 203, subtema: "7.4 Convención de paso de parámetros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Quién es responsable de limpiar la pila (quitar los argumentos) en la convención `cdecl`?",
        opciones: { A: "La función llamada (Callee).", B: "El sistema operativo.", C: "La función que llama (Caller).", D: "Nadie, se queda llena." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Después de que la función retorna, el código que la llamó debe ajustar el puntero de pila (`ADD ESP, X`) para descartar los argumentos.",
        unidad: 7, orden: 204, subtema: "7.4 Convención de paso de parámetros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo se pasan los parámetros en la convención `fastcall` (o en x64)?",
        opciones: { A: "Todos en la pila.", B: "Los primeros argumentos se pasan en Registros (para velocidad) y el resto en la pila.", C: "Por correo electrónico.", D: "En el disco duro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Pasar datos en registros (ej. RCX, RDX, R8, R9 en Windows x64) es mucho más rápido que acceder a la memoria de la pila.",
        unidad: 7, orden: 205, subtema: "7.4 Convención de paso de parámetros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué es el 'Stack Frame' (Marco de Pila)?",
        opciones: { A: "Un marco para fotos.", B: "La estructura de datos que se crea en la pila para cada llamada a función, conteniendo la dirección de retorno, parámetros y variables locales.", C: "Un error de desbordamiento.", D: "Un registro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se delimita usualmente usando el registro EBP (Base Pointer). Permite a la función saber dónde están sus datos.",
        unidad: 7, orden: 206, subtema: "7.4 Convención de paso de parámetros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "En `stdcall` (usada por la API de Windows), ¿quién limpia la pila?",
        opciones: { A: "La función llamada (Callee), usando `RET N`.", B: "El Caller.", C: "El compilador.", D: "El usuario." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. A diferencia de `cdecl`, en `stdcall` la propia función limpia sus argumentos al retornar, lo que reduce ligeramente el tamaño del código.",
        unidad: 7, orden: 207, subtema: "7.4 Convención de paso de parámetros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    // 7.6 Convención de retorno de valores
    {
        pregunta: "En la mayoría de las convenciones x86/x64, ¿dónde se devuelve un valor entero (como `int` o `char`)?",
        opciones: { A: "En la pila.", B: "En el registro EAX (o RAX).", C: "En el registro EBX.", D: "En una variable global." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El registro acumulador (EAX/RAX) es el estándar universal para devolver resultados simples de funciones.",
        unidad: 7, orden: 208, subtema: "7.6 Convención de retorno de valores", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Dónde se devuelve un valor de punto flotante (`float` o `double`)?",
        opciones: { A: "En EAX.", B: "En la pila.", C: "En el tope de la pila de la FPU (ST0) o en un registro XMM0 (en SSE/x64).", D: "No se pueden devolver." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Los valores flotantes no caben o no se manejan eficientemente en registros generales, usan registros dedicados de punto flotante.",
        unidad: 7, orden: 209, subtema: "7.6 Convención de retorno de valores", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "Si una función devuelve un valor de 64 bits (long long) en un sistema de 32 bits, ¿cómo lo hace?",
        opciones: { A: "Usa el par de registros EDX:EAX.", B: "Solo devuelve los primeros 32 bits.", C: "Da error.", D: "Usa la memoria." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Combina dos registros de 32 bits: la parte alta en EDX y la parte baja en EAX.",
        unidad: 7, orden: 210, subtema: "7.6 Convención de retorno de valores", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué pasa si una función `void` intenta retornar un valor en ensamblador poniendo algo en EAX?",
        opciones: { A: "El programa falla.", B: "C ignorará el valor en EAX.", C: "Se convierte en un error de compilación.", D: "Se imprime en pantalla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El ensamblador puede poner lo que quiera en EAX, pero si el prototipo en C es `void`, el código C simplemente no leerá ese registro después de la llamada.",
        unidad: 7, orden: 211, subtema: "7.6 Convención de retorno de valores", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Se pueden devolver estructuras grandes en registros?",
        opciones: { A: "Sí, siempre.", B: "No, generalmente el 'Caller' pasa un puntero oculto a un búfer donde la función escribe la estructura.", C: "Sí, usando todos los registros disponibles.", D: "No, C no permite devolver estructuras." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si el objeto es grande, no se devuelve por valor en registros. Se usa un truco de 'puntero de retorno' en memoria.",
        unidad: 7, orden: 212, subtema: "7.6 Convención de retorno de valores", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    // 7.7 Uso de registros y preservación
    {
        pregunta: "¿Qué son los registros 'Preservados' (Callee-save o Non-volatile)?",
        opciones: { A: "Registros que nunca se usan.", B: "Registros que la función llamada DEBE guardar y restaurar (si los modifica) para que el llamador los encuentre igual que antes.", C: "Registros que se borran al llamar.", D: "Registros de solo lectura." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ejemplos en x86: EBX, ESI, EDI, EBP. Si tu función en asm los usa, debes hacer `PUSH` al inicio y `POP` al final.",
        unidad: 7, orden: 213, subtema: "7.7 Uso de registros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué son los registros 'Volátiles' (Caller-save)?",
        opciones: { A: "Registros que pueden explotar.", B: "Registros que la función llamada puede modificar libremente sin restaurarlos (ej. EAX, ECX, EDX).", C: "Registros de la pila.", D: "Registros de bandera." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El llamador asume que estos registros cambiarán ('basura') después de la llamada, por lo que no se debe guardar nada importante en ellos antes de llamar.",
        unidad: 7, orden: 214, subtema: "7.7 Uso de registros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Por qué es peligroso modificar el registro ESP (Stack Pointer) sin restaurarlo?",
        opciones: { A: "No pasa nada.", B: "Al ejecutar `RET`, la CPU leerá una dirección de retorno incorrecta de la pila, causando un crash del programa.", C: "Solo afecta a las variables locales.", D: "El programa se vuelve lento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La integridad de la pila es sagrada. Si ESP no apunta a la dirección de retorno correcta al final, el programa salta al vacío.",
        unidad: 7, orden: 215, subtema: "7.7 Uso de registros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "Si tu función en ensamblador usa EBX, ¿qué debes hacer al principio y al final?",
        opciones: { A: "Nada.", B: "`PUSH EBX` al inicio y `POP EBX` al final.", C: "`MOV EBX, 0`.", D: "Usar EAX en su lugar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Como EBX es 'callee-save', tienes la obligación de devolverlo intacto.",
        unidad: 7, orden: 216, subtema: "7.7 Uso de registros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Qué sucede si no respetas la convención de registros?",
        opciones: { A: "El código ensamblador funciona, pero el programa en C que lo llamó puede fallar aleatoriamente (corrupción de variables).", B: "El ensamblador da error de sintaxis.", C: "El compilador de C lo arregla.", D: "Nada, son solo sugerencias." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Son bugs muy difíciles de rastrear. C confía en que EBX no cambiará; si lo cambias, las variables de C almacenadas allí se corrompen.",
        unidad: 7, orden: 217, subtema: "7.7 Uso de registros", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    // 7.8 Ejemplos
    {
        pregunta: "¿Cuál es un ejemplo típico de uso de interfaz C-Ensamblador?",
        opciones: { A: "Escribir un 'hola mundo'.", B: "Implementar una función `memcpy` optimizada usando instrucciones SIMD para mover grandes bloques de memoria rápidamente.", C: "Hacer una ventana de Windows.", D: "Leer un archivo de texto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las funciones de memoria y matemáticas intensivas (criptografía, video) son las candidatas ideales para esta optimización.",
        unidad: 7, orden: 218, subtema: "7.8 Ejemplos", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "En un ejemplo de driver, ¿para qué se usaría ensamblador?",
        opciones: { A: "Para diseñar la interfaz gráfica.", B: "Para ejecutar instrucciones privilegiadas (ej. `LIDT`, `MOV CR0`) que C no puede generar directamente.", C: "Para imprimir logs.", D: "Para conectarse a la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El control directo de registros del sistema (CPU, interrupciones) a menudo requiere ensamblador.",
        unidad: 7, orden: 219, subtema: "7.8 Ejemplos", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "Al optimizar un bucle crítico en ensamblador, ¿qué se busca reducir?",
        opciones: { A: "El número de comentarios.", B: "El número de instrucciones ejecutadas y los accesos a memoria (usando registros).", C: "El tamaño del archivo fuente.", D: "El uso de registros." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mantener los datos en registros y evitar ir a la RAM es la clave de la optimización en bucles.",
        unidad: 7, orden: 220, subtema: "7.8 Ejemplos", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "¿Cómo se ve un 'Wrapper' de C para una función de ensamblador?",
        opciones: { A: "Una función de C que simplemente llama a la función de ensamblador, proporcionando una interfaz amigable y tipos seguros.", B: "Un papel de regalo.", C: "Un error.", D: "Una variable global." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El wrapper oculta los detalles de bajo nivel (y los `extern`) al resto del programa.",
        unidad: 7, orden: 221, subtema: "7.8 Ejemplos", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
    {
        pregunta: "Si quieres sumar dos arreglos usando instrucciones vectoriales (SSE/AVX), ¿dónde escribes ese código?",
        opciones: { A: "En la base de datos.", B: "En una función ensamblador (o intrínseca) que es llamada desde el bucle principal en C.", C: "En HTML.", D: "En el CSS." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El procesamiento vectorial es el ejemplo clásico de potencia del ensamblador integrada en aplicaciones de alto nivel.",
        unidad: 7, orden: 222, subtema: "7.8 Ejemplos", tituloUnidad: "Interfaz Lenguaje de Alto Nivel con Lenguaje Ensamblador"
    },
];