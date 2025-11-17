// ID del curso
export const ID_REDES = "redes-de-computadoras";

// Array de preguntas
export const preguntasRedes = [
    // --- UNIDAD 1: Redes de computadoras ---
    // 1.1. Las redes de computo
    {
        pregunta: "¿Qué es una 'Red de Computadoras'?",
        opciones: { A: "Es una sola computadora muy potente (un mainframe).", B: "Es un conjunto de computadoras (nodos) autónomas conectadas entre sí para compartir recursos.", C: "Es el 'software' (programas) que se usa para navegar por internet.", D: "Es el 'hardware' (el monitor, el teclado) de una computadora." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La clave es 'conjunto' y 'conectadas'. (A) es un nodo individual. (C) es un 'navegador' (software). (D) es 'hardware' periférico.",
        unidad: 1, orden: 1, subtema: "1.1 Las redes de computo", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El término 'nodos' (nodes) en una red se refiere a:",
        opciones: { A: "Solo a las computadoras (PCs).", B: "Cualquier dispositivo conectado a la red (PC, impresora, servidor, router, smartphone).", C: "Solo a los 'cables' que conectan la red.", D: "Solo a los 'routers' y 'switches'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Nodo' es el término genérico para cualquier 'punto' en la red. (A) es incompleto. (C) es el 'medio'. (D) son 'dispositivos de interconexión'.",
        unidad: 1, orden: 2, subtema: "1.1 Las redes de computo", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué es la 'Topología' (Topology) de una red?",
        opciones: { A: "Es la 'velocidad' de la red (ej. 1 Gbps).", B: "Es el 'mapa' o 'arreglo físico' y 'lógico' de cómo están conectados los nodos.", C: "Es el 'tipo' de red (LAN, WAN).", D: "Es el 'protocolo' de la red (TCP/IP)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Topología de 'Estrella', 'Anillo', 'Malla'). (A) es 'Ancho de Banda'. (C) es 'escala'. (D) es 'protocolo'.",
        unidad: 1, orden: 3, subtema: "1.1 Las redes de computo", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué es un 'Protocolo' (Protocol) de red?",
        opciones: { A: "Es el 'hardware' (el router).", B: "Es el 'cableado' (fibra óptica, UTP).", C: "Es el 'conjunto de reglas' (el 'idioma') que los nodos usan para comunicarse.", D: "Es el 'mapa' (Topología)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. HTTP, TCP, IP). (A) es hardware. (B) es el 'medio'. (D) es 'Topología'.",
        unidad: 1, orden: 4, subtema: "1.1 Las redes de computo", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El 'Internet' es el ejemplo más grande de una...",
        opciones: { A: "LAN (Red de Área Local).", B: "MAN (Red de Área Metropolitana).", C: "WAN (Red de Área Amplia).", D: "PAN (Red de Área Personal)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Una 'WAN' (Wide Area Network) cubre un área geográfica extensa (global). (A) es un edificio. (B) es una ciudad. (D) es una persona (Bluetooth).",
        unidad: 1, orden: 5, subtema: "1.1 Las redes de computo", tituloUnidad: "Redes de computadoras"
    },

    // 1.1.1. Conceptos y usos de redes de computadoras
    {
        pregunta: "¿Cuál es el 'uso' o 'propósito' *principal* de una red?",
        opciones: { A: "Hacer que las computadoras sean más lentas.", B: "'Compartir recursos' (archivos, impresoras, internet) y 'facilitar la comunicación' (email, chat).", C: "Aumentar el costo del hardware.", D: "Hacer que el software sea más complejo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 1, orden: 6, subtema: "1.1.1 Conceptos y usos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "Una red 'LAN' (Local Area Network) se usa para:",
        opciones: { A: "Conectar computadoras en un área 'geográfica extensa' (un país).", B: "Conectar computadoras en un área 'geográfica limitada' (una oficina, un edificio, una casa).", C: "Conectar 'países' entre sí (Internet).", D: "Conectar 'ciudades' (Metropolitana)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) son 'WAN'. (D) es 'MAN'.",
        unidad: 1, orden: 7, subtema: "1.1.1 Conceptos y usos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "Una red 'WAN' (Wide Area Network) se usa para:",
        opciones: { A: "Interconectar 'múltiples LANs' (redes locales) a través de 'grandes distancias geográficas'.", B: "Conectar el 'mouse' y el 'teclado' (PAN).", C: "Conectar una 'sola oficina' (LAN).", D: "Conectar una 'ciudad' (MAN)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'PAN'. (C) es 'LAN'. (D) es 'MAN'.",
        unidad: 1, orden: 8, subtema: "1.1.1 Conceptos y usos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "En un modelo 'Cliente-Servidor' (Client-Server)...",
        opciones: { A: "Todos los nodos son 'iguales' (Peer-to-Peer).", B: "Un 'Servidor' (centralizado) 'provee' recursos; un 'Cliente' (PC) 'consume' esos recursos.", C: "El 'Cliente' provee los recursos al 'Servidor'.", D: "No hay 'Servidor'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Peer-to-Peer'. (C) es al revés. (D) es 'Peer-to-Peer'.",
        unidad: 1, orden: 9, subtema: "1.1.1 Conceptos y usos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "En un modelo 'Peer-to-Peer' (P2P) (Red entre pares)...",
        opciones: { A: "Hay un 'Servidor' centralizado que lo controla todo.", B: "Todos los nodos son 'iguales' (peers) y actúan como 'Cliente' y 'Servidor' al mismo tiempo.", C: "El 'Servidor' es el único que consume recursos.", D: "No se comparten recursos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. BitTorrent). (A) y (C) es 'Cliente-Servidor'. (D) es falso.",
        unidad: 1, orden: 10, subtema: "1.1.1 Conceptos y usos", tituloUnidad: "Redes de computadoras"
    },

    // 1.1.2. Características
    {
        pregunta: "¿Qué es el 'Ancho de Banda' (Bandwidth)?",
        opciones: { A: "Es la 'velocidad' (latencia) con la que viaja un paquete.", B: "Es la 'cantidad máxima' de datos (capacidad) que puede transmitirse por un medio (ej. 'bits por segundo').", C: "Es la 'distancia' que cubre la red (LAN/WAN).", D: "Es la 'topología' de la red." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el 'grosor' del 'tubo' (ej. 100 Mbps). (A) es 'Latencia'. (C) es 'escala'. (D) es 'topología'.",
        unidad: 1, orden: 11, subtema: "1.1.2 Características", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué es la 'Latencia' (Latency) o 'Retardo' (Delay)?",
        opciones: { A: "Es la 'cantidad' de datos que caben (Ancho de Banda).", B: "Es el 'tiempo' que tarda un paquete en viajar del 'punto A' al 'punto B'.", C: "Es la 'seguridad' de la red.", D: "Es la 'topología' de la red." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el 'tiempo de respuesta' (ej. 50 ms). (A) es 'Ancho de Banda'. (C) es 'seguridad'. (D) es 'topología'.",
        unidad: 1, orden: 12, subtema: "1.1.2 Características", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "Una red 'Confiable' (Reliable) es aquella que...",
        opciones: { A: "Es muy 'rápida' (Bajo Ancho de Banda).", B: "Es muy 'lenta' (Alta Latencia).", C: "Garantiza la 'entrega' de paquetes (ej. TCP) y maneja 'fallos' (ej. 'routers' alternos).", D: "Es 'barata'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso. (B) es falso. (D) es 'costo'.",
        unidad: 1, orden: 13, subtema: "1.1.2 Características", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "Una red 'Escalable' (Scalable) es aquella que...",
        opciones: { A: "Es muy 'pequeña' (LAN).", B: "Es muy 'lenta'.", C: "Puede 'crecer' (añadir más nodos) fácilmente sin 'degradar' el rendimiento.", D: "Es 'insegura'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'escala', no 'escalabilidad'. (B) y (D) son características negativas.",
        unidad: 1, orden: 14, subtema: "1.1.2 Características", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué es la 'Seguridad' (Security) como característica de red?",
        opciones: { A: "Es la 'velocidad' (Rendimiento).", B: "Es la 'disponibilidad' (Fiabilidad).", C: "Es la 'protección' de los datos contra 'acceso no autorizado' (Confidencialidad) y 'alteración' (Integridad).", D: "Es la 'facilidad' de conexión." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Rendimiento. (B) es Fiabilidad. (D) es Usabilidad.",
        unidad: 1, orden: 15, subtema: "1.1.2 Características", tituloUnidad: "Redes de computadoras"
    },

    // 1.1.3. Arquitectura de protocolos de comunicación
    {
        pregunta: "¿Qué es una 'Arquitectura de Protocolos'?",
        opciones: { A: "Es un solo protocolo (ej. HTTP).", B: "Es la 'estructura' (diseño en 'capas' o 'stack') de cómo 'múltiples protocolos' colaboran.", C: "Es el 'hardware' (router).", D: "Es el 'mapa' (Topología)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. el Modelo OSI, el Modelo TCP/IP). (A) es un *protocolo*. (C) es hardware. (D) es topología.",
        unidad: 1, orden: 16, subtema: "1.1.3 Arquitectura de protocolos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Por qué se usan 'Capas' (Layers) en la arquitectura de protocolos?",
        opciones: { A: "Para hacer la red más 'lenta'.", B: "Para 'reducir la complejidad' (Separación de Intereses) y 'facilitar la estandarización'.", C: "Para 'acoplar' (juntar) todas las funciones en un solo bloque.", D: "Para que solo una empresa pueda crear hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Cada capa resuelve 'un solo problema' (ej. Capa 1: electricidad; Capa 2: direcciones MAC). (A) es falso. (C) es lo opuesto (Baja Cohesión, Alto Acoplamiento). (D) es falso.",
        unidad: 1, orden: 17, subtema: "1.1.3 Arquitectura de protocolos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "En una arquitectura de capas, la 'Capa N' (ej. Transporte) de una máquina se comunica con...",
        opciones: { A: "La 'Capa N-1' (ej. Red) de la *misma* máquina.", B: "La 'Capa N+1' (ej. Sesión) de la *misma* máquina.", C: "La 'Capa N' (ej. Transporte) de la *otra* máquina (comunicación 'peer-to-peer' lógica).", D: "Todas las capas de la otra máquina." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Lógicamente (virtualmente), la Capa 4 habla con la Capa 4. (A) y (B) es la comunicación 'física' (real) *dentro* de la máquina.",
        unidad: 1, orden: 18, subtema: "1.1.3 Arquitectura de protocolos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El 'Modelo TCP/IP' (4 o 5 capas) y el 'Modelo OSI' (7 capas) son ejemplos de:",
        opciones: { A: "Topologías de Red.", B: "Arquitecturas de Protocolos.", C: "Hardware de Red.", D: "Lenguajes de Programación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Estrella/Anillo. (C) es Router/Switch. (D) es Python/Java.",
        unidad: 1, orden: 19, subtema: "1.1.3 Arquitectura de protocolos", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué es el 'Encapsulamiento' (Encapsulation) en una arquitectura de capas?",
        opciones: { A: "Es 'ignorar' las capas inferiores.", B: "Es cuando la 'Capa N' (ej. Transporte) 'envuelve' los datos de la 'Capa N+1' (ej. Aplicación) con su *propio* 'encabezado' (Header).", C: "Es 'desechar' el encabezado (Decapsulamiento).", D: "Es un 'bug' de seguridad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. el 'Segmento' TCP envuelve los 'Datos' HTTP). (A) es falso. (C) es el proceso 'receptor' (Decapsulación). (D) es falso.",
        unidad: 1, orden: 20, subtema: "1.1.3 Arquitectura de protocolos", tituloUnidad: "Redes de computadoras"
    },

    // 1.2. Modelo de referencia OSI
    {
        pregunta: "¿Qué es el 'Modelo OSI' (Open Systems Interconnection)?",
        opciones: { A: "Es el 'protocolo' que usa Internet (TCP/IP).", B: "Es un 'modelo de referencia' (teórico) de 7 capas, creado por la ISO.", C: "Es un 'modelo práctico' (usado en Internet) de 4 capas.", D: "Es un 'hardware' (un router)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el modelo 'académico' (7 capas). (A) y (C) describen el 'Modelo TCP/IP'. (D) es hardware.",
        unidad: 1, orden: 21, subtema: "1.2 Modelo de referencia OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Cuántas capas tiene el Modelo OSI?",
        opciones: { A: "4", B: "5", C: "7", D: "Depende del protocolo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (1. Física, 2. Enlace, 3. Red, 4. Transporte, 5. Sesión, 6. Presentación, 7. Aplicación). (A) y (B) son del Modelo TCP/IP.",
        unidad: 1, orden: 22, subtema: "1.2 Modelo de referencia OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Cuál es la 'Capa 1' (Layer 1) del Modelo OSI?",
        opciones: { A: "Red (Network).", B: "Aplicación (Application).", C: "Física (Physical).", D: "Transporte (Transport)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es la capa más baja (bits, cables, electricidad). (A) es L3. (B) es L7. (D) es L4.",
        unidad: 1, orden: 23, subtema: "1.2 Modelo de referencia OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Cuál es la 'Capa 7' (Layer 7) del Modelo OSI?",
        opciones: { A: "Red (Network).", B: "Aplicación (Application).", C: "Física (Physical).", D: "Transporte (Transport)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la capa más alta (la más cercana al usuario, ej. HTTP). (A) es L3. (C) es L1. (D) es L4.",
        unidad: 1, orden: 24, subtema: "1.2 Modelo de referencia OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El 'Modelo OSI' es un 'modelo de referencia' (teórico), mientras que el 'Modelo TCP/IP' es un 'modelo de...'",
        opciones: { A: "Referencia' (teórico) también.", B: "Implementación' (práctico), ya que es el que *realmente* usa Internet.", C: "Seguridad'.", D: "Hardware'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son incorrectos.",
        unidad: 1, orden: 25, subtema: "1.2 Modelo de referencia OSI", tituloUnidad: "Redes de computadoras"
    },

    // 1.2.1. Estandarización con el Modelo OSI
    {
        pregunta: "¿Cuál fue el objetivo de la 'ISO' al crear el Modelo OSI?",
        opciones: { A: "Crear un 'estándar' (marco de referencia) para que 'fabricantes' (vendors) diferentes pudieran crear 'hardware' y 'software' 'interoperables'.", B: "Reemplazar a 'TCP/IP'.", C: "Hacer las redes más 'rápidas'.", D: "Hacer las redes más 'caras'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Antes de OSI, cada fabricante (IBM, DEC) tenía su propia 'arquitectura propietaria' (cerrada). (B) es falso (TCP/IP ganó). (C) y (D) son falsos.",
        unidad: 1, orden: 26, subtema: "1.2.1 Estandarización con OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿El Modelo OSI (sus protocolos) 'ganó' la 'guerra de protocolos' contra TCP/IP?",
        opciones: { A: "Sí, OSI es el estándar que usa Internet.", B: "No, TCP/IP (el modelo práctico) ganó y es el estándar de Internet; OSI (el modelo teórico) se usa como 'herramienta de enseñanza'.", C: "Empataron.", D: "Ninguno ganó." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso.",
        unidad: 1, orden: 27, subtema: "1.2.1 Estandarización con OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El 'Modelo OSI' es 'prescriptivo' (dice cómo *deberían* ser las capas), mientras que 'TCP/IP' es 'descriptivo' (describe los protocolos que *funcionaron*).",
        opciones: { A: "Verdadero.", B: "Falso, es al revés.", C: "Falso, ambos son prescriptivos.", D: "Falso, ambos son descriptivos." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). OSI (teoría) vs TCP/IP (práctica).",
        unidad: 1, orden: 28, subtema: "1.2.1 Estandarización con OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué significa 'Interoperabilidad' (Interoperability)?",
        opciones: { A: "La 'habilidad' de que sistemas (hardware/software) de 'diferentes fabricantes' (vendors) puedan 'comunicarse' entre sí.", B: "La 'habilidad' de que una red sea 'rápida'.", C: "La 'habilidad' de que una red sea 'segura'.", D: "La 'habilidad' de que una red sea 'barata'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el 'objetivo' de la estandarización. (B), (C) y (D) son otros conceptos.",
        unidad: 1, orden: 29, subtema: "1.2.1 Estandarización con OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "Gracias a la 'estandarización' (OSI/TCP/IP), ¿qué es posible?",
        opciones: { A: "Que una 'tarjeta de red' (L1/L2) de 'Intel' funcione con un 'router' (L3) de 'Cisco' y un 'servidor web' (L7) 'Apache'.", B: "Que solo los productos 'Cisco' funcionen con 'Cisco'.", C: "Que solo los productos 'Intel' funcionen con 'Intel'.", D: "Que las redes no funcionen." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) es el mundo 'propietario' (antes de la estandarización). (D) es falso.",
        unidad: 1, orden: 30, subtema: "1.2.1 Estandarización con OSI", tituloUnidad: "Redes de computadoras"
    },

    // 1.2.2. Descripción de las capas del Modelo OSI
    {
        pregunta: "¿De qué se encarga la 'Capa Física' (L1 - Physical)?",
        opciones: { A: "Del 'direccionamiento lógico' (IP).", B: "De 'transmitir' los 'bits' (0s y 1s) a través del 'medio físico' (cable, WiFi).", C: "Del 'direccionamiento físico' (MAC).", D: "Del 'protocolo' (HTTP, FTP)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es L3 (Red). (C) es L2 (Enlace). (D) es L7 (Aplicación).",
        unidad: 1, orden: 31, subtema: "1.2.2 Descripción de las capas OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿De qué se encarga la 'Capa de Enlace de Datos' (L2 - Data Link)?",
        opciones: { A: "Del 'enrutamiento' (routing) entre redes (IP).", B: "De la 'transmisión de bits' (cable).", C: "Del 'direccionamiento físico' (MAC) y 'control de errores' *dentro* de la misma LAN (Frames).", D: "De la 'conexión de extremo a extremo' (TCP)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es L3 (Red). (B) es L1 (Física). (D) es L4 (Transporte).",
        unidad: 1, orden: 32, subtema: "1.2.2 Descripción de las capas OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿De qué se encarga la 'Capa de Red' (L3 - Network)?",
        opciones: { A: "Del 'enrutamiento' (routing) de 'paquetes' (IP) *entre* diferentes redes (WAN).", B: "Del 'direccionamiento físico' (MAC) (LAN).", C: "De la 'transmisión de bits' (cable).", D: "De la 'conexión de extremo a extremo' (TCP)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es el 'GPS' de Internet. (B) es L2 (Enlace). (C) es L1 (Física). (D) es L4 (Transporte).",
        unidad: 1, orden: 33, subtema: "1.2.2 Descripción de las capas OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿De qué se encarga la 'Capa de Transporte' (L4 - Transport)?",
        opciones: { A: "Del 'enrutamiento' (routing) (IP).", B: "Del 'direccionamiento físico' (MAC).", C: "De la 'conexión de extremo a extremo' (TCP/UDP), 'control de flujo' y 'segmentación'.", D: "De la 'presentación' de datos (formato)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es la 'conexión' (TCP) o 'no conexión' (UDP). (A) es L3 (Red). (B) es L2 (Enlace). (D) es L6 (Presentación).",
        unidad: 1, orden: 34, subtema: "1.2.2 Descripción de las capas OSI", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿De qué se encargan las capas 'Sesión (L5)', 'Presentación (L6)' y 'Aplicación (L7)'?",
        opciones: { A: "Del 'cableado' y 'bits' (L1).", B: "Del 'direccionamiento' (L2/L3).", C: "De la 'conexión' (L4).", D: "L5 (diálogo), L6 (formato/encriptación), L7 (protocolo de usuario, HTTP)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (En TCP/IP, estas 3 capas se 'colapsan' en una sola: 'Aplicación'). (A) es L1. (B) es L2/L3. (C) es L4.",
        unidad: 1, orden: 35, subtema: "1.2.2 Descripción de las capas OSI", tituloUnidad: "Redes de computadoras"
    },

    // 1.3. Organizaciones y Estándares
    {
        pregunta: "¿Por qué existen 'Organizaciones de Estándares' (ej. ISO, IETF)?",
        opciones: { A: "Para 'fomentar' la 'interoperabilidad' (que los productos de todos funcionen entre sí).", B: "Para 'crear' 'hardware propietario' (cerrado).", C: "Para 'reemplazar' a los gobiernos.", D: "Para 'ralentizar' la innovación." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es lo opuesto. (C) y (D) son falsos.",
        unidad: 1, orden: 36, subtema: "1.3 Organizaciones y Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "Un 'Estándar' (Standard) es:",
        opciones: { A: "Un 'documento' (especificación técnica) 'aprobado' por una organización.", B: "Un 'software' (un programa).", C: "Un 'hardware' (un router).", D: "Una 'opinión' de un programador." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son 'implementaciones' del estándar. (D) es irrelevante.",
        unidad: 1, orden: 37, subtema: "1.3 Organizaciones y Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Cuál es la diferencia entre un estándar 'De Jure' (Por Ley) y 'De Facto' (Por Hecho)?",
        opciones: { A: "No hay diferencia.", B: "'De Jure' (ej. OSI) es aprobado por una 'organización formal' (ISO). 'De Facto' (ej. TCP/IP) se vuelve estándar por 'uso popular'.", C: "'De Jure' (ej. TCP/IP) es popular. 'De Facto' (ej. OSI) es formal.", D: "'De Jure' es software; 'De Facto' es hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es falso.",
        unidad: 1, orden: 38, subtema: "1.3 Organizaciones y Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El 'Modelo OSI' es un estándar...",
        opciones: { A: "De Jure (creado por ISO).", B: "De Facto (creado por uso popular).", C: "Propietario (de IBM).", D: "No es un estándar." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es TCP/IP. (C) y (D) son falsos.",
        unidad: 1, orden: 39, subtema: "1.3 Organizaciones y Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El 'Modelo TCP/IP' es un estándar...",
        opciones: { A: "De Jure (creado por ISO).", B: "De Facto (creado por ARPANET/uso popular).", C: "Propietario (de Microsoft).", D: "No es un estándar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es OSI. (C) y (D) son falsos.",
        unidad: 1, orden: 40, subtema: "1.3 Organizaciones y Estándares", tituloUnidad: "Redes de computadoras"
    },

    // 1.3.1. Organizaciones
    {
        pregunta: "¿Qué organización (internacional) creó el 'Modelo OSI' de 7 capas?",
        opciones: { A: "IETF (Internet Engineering Task Force).", B: "ISO (International Organization for Standardization).", C: "IEEE (Institute of Electrical and Electronics Engineers).", D: "W3C (World Wide Web Consortium)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) define TCP/IP (RFCs). (C) define WiFi/Ethernet (LANs). (D) define HTTP/HTML (Web).",
        unidad: 1, orden: 41, subtema: "1.3.1 Organizaciones", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué organización define los 'estándares de Internet' (TCP/IP, HTTP) a través de 'RFCs'?",
        opciones: { A: "IETF (Internet Engineering Task Force).", B: "ISO (International Organization for Standardization).", C: "IEEE (Institute of Electrical and Electronics Engineers).", D: "W3C (World Wide Web Consortium)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) define OSI. (C) define LANs. (D) define Web.",
        unidad: 1, orden: 42, subtema: "1.3.1 Organizaciones", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué organización define los estándares de 'LAN' (ej. 'Ethernet' 802.3 y 'WiFi' 802.11)?",
        opciones: { A: "IETF (Internet Engineering Task Force).", B: "ISO (International Organization for Standardization).", C: "IEEE (Institute of Electrical and Electronics Engineers).", D: "W3C (World Wide Web Consortium)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) define TCP/IP (L3/L4). (B) define OSI. (D) define Web (L7).",
        unidad: 1, orden: 43, subtema: "1.3.1 Organizaciones", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "¿Qué organización define los estándares de la 'World Wide Web' (ej. 'HTML', 'CSS', 'HTTP')?",
        opciones: { A: "IETF (Internet Engineering Task Force).", B: "ISO (International Organization for Standardization).", C: "IEEE (Institute of Electrical and Electronics Engineers).", D: "W3C (World Wide Web Consortium)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) define TCP/IP (aunque IETF e W3C colaboran en HTTP). (B) define OSI. (C) define LANs.",
        unidad: 1, orden: 44, subtema: "1.3.1 Organizaciones", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "La 'UIT-T' (ITU-T) es una organización de estándares (de la ONU) enfocada principalmente en:",
        opciones: { A: "Telecomunicaciones (ej. estándares telefónicos, módems).", B: "Internet (TCP/IP).", C: "Redes Locales (LANs).", D: "La Web (HTML)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es IETF. (C) es IEEE. (D) es W3C.",
        unidad: 1, orden: 45, subtema: "1.3.1 Organizaciones", tituloUnidad: "Redes de computadoras"
    },

    // 1.3.2. Estándares
    {
        pregunta: "El estándar 'IEEE 802.3' define...",
        opciones: { A: "WiFi (Inalámbrico).", B: "Ethernet (Cableado LAN).", C: "TCP (Transporte).", D: "IP (Red)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'IEEE 802.11'. (C) y (D) son del IETF.",
        unidad: 1, orden: 46, subtema: "1.3.2 Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El estándar 'IEEE 802.11' define...",
        opciones: { A: "WiFi (Inalámbrico).", B: "Ethernet (Cableado LAN).", C: "Bluetooth (PAN).", D: "IP (Red)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'IEEE 802.3'. (C) es 'IEEE 802.15'. (D) es del IETF.",
        unidad: 1, orden: 47, subtema: "1.3.2 Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "Los estándares de 'Internet' (TCP/IP) se publican como documentos 'RFC' (Request for Comments).",
        opciones: { A: "Verdadero, y son gestionados por el IETF.", B: "Falso, se publican como 'IEEE 802'.", C: "Falso, se publican como 'ISO'.", D: "Falso, se publican como 'W3C'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es LANs (IEEE). (C) es OSI (ISO). (D) es Web (W3C).",
        unidad: 1, orden: 48, subtema: "1.3.2 Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El estándar 'HTTP' (Hypertext Transfer Protocol) es un estándar de la capa:",
        opciones: { A: "Capa 7 (Aplicación).", B: "Capa 4 (Transporte).", C: "Capa 3 (Red).", D: "Capa 1 (Física)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es TCP. (C) es IP. (D) es Cable.",
        unidad: 1, orden: 49, subtema: "1.3.2 Estándares", tituloUnidad: "Redes de computadoras"
    },
    {
        pregunta: "El estándar 'IP' (Internet Protocol) es un estándar de la capa:",
        opciones: { A: "Capa 7 (Aplicación).", B: "Capa 4 (Transporte).", C: "Capa 3 (Red).", D: "Capa 2 (Enlace)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es HTTP. (B) es TCP. (D) es Ethernet.",
        unidad: 1, orden: 50, subtema: "1.3.2 Estándares", tituloUnidad: "Redes de computadoras"
    },
    // --- UNIDAD 2: Capa física ---

    // 2.1. Conceptos y descripción de capa física del modelo OSI
    {
        pregunta: "¿Cuál es la función principal de la 'Capa Física' (L1) del Modelo OSI?",
        opciones: { A: "Definir la 'ruta' (routing) de los paquetes (IP).", B: "Definir las 'especificaciones' mecánicas, eléctricas y funcionales para 'transmitir bits' (0s y 1s).", C: "Definir el 'direccionamiento' (MAC) en la LAN.", D: "Definir el 'formato' de los datos (encriptación)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Capa Física se encarga del 'medio' (cable, WiFi) y la 'señal' (electricidad, luz). (A) es Capa 3 (Red). (C) es Capa 2 (Enlace). (D) es Capa 6 (Presentación).",
        unidad: 2, orden: 51, subtema: "2.1 Conceptos de capa física", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué tipo de 'PDU' (Unidad de Datos de Protocolo) maneja la Capa Física?",
        opciones: { A: "Paquete (Packet).", B: "Trama (Frame).", C: "Segmento (Segment).", D: "Bit (Bit)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es de Capa 3 (Red). (B) es de Capa 2 (Enlace). (C) es de Capa 4 (Transporte).",
        unidad: 2, orden: 52, subtema: "2.1 Conceptos de capa física", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál de los siguientes *SÍ* es un componente de la Capa Física (L1)?",
        opciones: { A: "Un 'Cable de Red' (ej. UTP) y un 'Hub'.", B: "Un 'Switch' (Conmutador).", C: "Un 'Router' (Enrutador).", D: "El protocolo 'TCP'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El 'Hub' (repetidor) es un dispositivo 'tonto' de Capa 1 (solo repite bits). (B) Un 'Switch' es de Capa 2 (usa MACs). (C) Un 'Router' es de Capa 3 (usa IPs). (D) es Capa 4.",
        unidad: 2, orden: 53, subtema: "2.1 Conceptos de capa física", tituloUnidad: "Capa física"
    },
    {
        pregunta: "La Capa Física se encarga de la 'codificación de línea' (line coding), que es:",
        opciones: { A: "El 'algoritmo' para encriptar los datos.", B: "El 'algoritmo' para comprimir los datos.", C: "La 'forma' en que un 'bit' (ej. '1') se representa como una 'señal' (ej. 'voltaje alto').", D: "La 'dirección IP'." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (Ej. Manchester, NRZ). (A) es Capa 6. (B) es Capa 6. (D) es Capa 3.",
        unidad: 2, orden: 54, subtema: "2.1 Conceptos de capa física", tituloUnidad: "Capa física"
    },
    {
        pregunta: "La Capa Física define *cómo* se transmiten los bits (la señal), pero *no* le importa...",
        opciones: { A: "El 'voltaje' de la señal.", B: "El 'significado' (meaning) de esos bits.", C: "El 'medio' (cable, fibra).", D: "La 'tasa' de bits (velocidad)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Capa Física solo ve '0110...'; no sabe si eso es un 'email' o un 'video'. (A), (C) y (D) *sí* son responsabilidades de la Capa 1.",
        unidad: 2, orden: 55, subtema: "2.1 Conceptos de capa física", tituloUnidad: "Capa física"
    },

    // 2.2. Topologías de Redes de Área Local
    {
        pregunta: "¿Qué es la 'Topología Física' de una LAN?",
        opciones: { A: "Es la 'ruta lógica' que siguen los datos (ej. el 'token' en Anillo).", B: "Es el 'diseño' (layout) 'físico' de cómo están 'conectados' (cableados) los nodos.", C: "Es la 'velocidad' de la red (Ancho de Banda).", D: "Es el 'protocolo' de la red (TCP/IP)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el 'mapa físico'. (A) es la 'Topología Lógica'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 56, subtema: "2.2 Topologías de LAN", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué es la 'Topología Lógica' de una LAN?",
        opciones: { A: "Es el 'diseño' (layout) 'físico' del cableado.", B: "Es la 'ruta' (camino lógico) que siguen los 'datos' (frames) al transmitirse.", C: "Es la 'escala' de la red (LAN/WAN).", D: "Es el 'medio' (cable/fibra)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (Ej. Ethernet Físico en 'Estrella', pero Lógico en 'Bus'). (A) es 'Topología Física'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 57, subtema: "2.2 Topologías de LAN", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la 'Topología Física' *más común* en las LANs 'modernas' (Ethernet)?",
        opciones: { A: "Bus (Bus).", B: "Anillo (Ring).", C: "Estrella (Star) o Estrella Extendida.", D: "Malla (Mesh)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Todos los nodos se conectan a un 'punto central' (un 'Switch'). (A) y (B) son 'antiguas' (legacy). (D) es más común en 'WAN' o 'WiFi'.",
        unidad: 2, orden: 58, subtema: "2.2 Topologías de LAN", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Una 'Topología de Malla' (Mesh) es aquella donde...",
        opciones: { A: "Todos se conectan a un 'punto central' (Estrella).", B: "Todos se conectan a un 'cable central' (Bus).", C: "Cada nodo se conecta a 'múltiples' (a veces todos) los otros nodos (alta redundancia).", D: "Cada nodo se conecta a sus 'dos vecinos' (Anillo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Estrella. (B) es Bus. (D) es Anillo.",
        unidad: 2, orden: 59, subtema: "2.2 Topologías de LAN", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Una topología física de 'Estrella' (Star) (conectada a un 'Switch')... ¿qué 'topología lógica' implementa?",
        opciones: { A: "Implementa una 'topología lógica de Bus'.", B: "Implementa una 'topología lógica de Anillo'.", C: "Implementa una 'topología lógica de Estrella'.", D: "Implementa una 'topología lógica de Malla'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Con un 'Switch' (moderno), la topología física y lógica son 'Estrella' (el Switch crea un 'circuito virtual'). (A) era cierto con un 'Hub' (antiguo).",
        unidad: 2, orden: 60, subtema: "2.2 Topologías de LAN", tituloUnidad: "Capa física"
    },

    // 2.2.1. Bus
    {
        pregunta: "¿Cómo funciona una 'Topología de Bus'?",
        opciones: { A: "Todos los nodos se conectan a un 'punto central' (Switch).", B: "Todos los nodos se conectan (comparten) un *único cable* central (el 'bus').", C: "Cada nodo se conecta a sus 'dos vecinos' (Anillo).", D: "Cada nodo se conecta a 'todos' los demás (Malla)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Estrella'. (C) es 'Anillo'. (D) es 'Malla'.",
        unidad: 2, orden: 61, subtema: "2.2.1 Bus", tituloUnidad: "Capa física"
    },
    {
        pregunta: "En una topología de Bus, ¿qué es una 'colisión' (collision)?",
        opciones: { A: "Cuando dos nodos 'transmiten' al 'mismo tiempo' en el 'medio compartido' (el bus).", B: "Cuando el 'punto central' (Switch) falla.", C: "Cuando el 'anillo' se rompe.", D: "Cuando la red es muy 'rápida'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es el fallo de 'Estrella'. (C) es el fallo de 'Anillo'. (D) es falso.",
        unidad: 2, orden: 62, subtema: "2.2.1 Bus", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué es un 'Terminador' (Terminator) en una topología de Bus?",
        opciones: { A: "Es el 'Switch' central.", B: "Es el 'nodo' principal.", C: "Es una 'resistencia' que se coloca en *ambos extremos* del bus para 'absorber' la señal (evitar rebote).", D: "Es el 'router'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) son incorrectos.",
        unidad: 2, orden: 63, subtema: "2.2.1 Bus", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* de la topología de Bus?",
        opciones: { A: "Usa 'mucho' cable (es cara).", B: "Es 'difícil' de diagnosticar (un fallo en el 'bus' tumba *toda* la red) y sufre de 'colisiones'.", C: "Es muy 'rápida' y 'moderna'.", D: "Es muy 'segura' (nadie puede 'escuchar')." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es la más 'barata' en cable). (C) es falso (es 'lenta' y 'antigua'). (D) es falso (es la 'menos segura', todos 'escuchan').",
        unidad: 2, orden: 64, subtema: "2.2.1 Bus", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué 'método de acceso al medio' (MAC) usa el Bus (Ethernet antiguo 10BASE2)?",
        opciones: { A: "Token Passing (Paso de Testigo).", B: "CSMA/CD (Acceso Múltiple con Detección de Colisiones).", C: "CSMA/CA (Acceso Múltiple con Evasión de Colisiones).", D: "No usa ninguno." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). 'Escucha' (CSMA), 'transmite' y 'detecta colisiones' (CD). (A) es de 'Anillo' (Token Ring). (C) es de 'WiFi'.",
        unidad: 2, orden: 65, subtema: "2.2.1 Bus", tituloUnidad: "Capa física"
    },

    // 2.2.2. Anillo
    {
        pregunta: "¿Cómo funciona una 'Topología de Anillo' (Ring)?",
        opciones: { A: "Todos se conectan a un 'punto central'.", B: "Todos se conectan a un 'cable central'.", C: "Cada nodo se conecta *exactamente* a sus 'dos vecinos' (formando un círculo cerrado).", D: "Cada nodo se conecta a 'todos' los demás." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Estrella'. (B) es 'Bus'. (D) es 'Malla'.",
        unidad: 2, orden: 66, subtema: "2.2.2 Anillo", tituloUnidad: "Capa física"
    },
    {
        pregunta: "En una topología de Anillo, ¿en qué 'dirección' fluyen los datos?",
        opciones: { A: "En 'ambas' direcciones (bidireccional).", B: "En 'una sola' dirección (unidireccional).", C: "Del 'centro' hacia 'afuera'.", D: "De 'afuera' hacia el 'centro'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (en 'Anillo Doble' sí, pero el Anillo simple es (B)). (C) y (D) son 'Estrella'.",
        unidad: 2, orden: 67, subtema: "2.2.2 Anillo", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* de la topología de Anillo?",
        opciones: { A: "Es 'altamente redundante' (si un nodo falla, la red sigue).", B: "Es 'altamente vulnerable' (si *un* nodo o *un* cable falla, *toda* la red se cae).", C: "Usa 'mucho' cable.", D: "Es muy 'rápida'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es lo opuesto). (C) es falso (usa menos que Estrella). (D) es falso (es lenta).",
        unidad: 2, orden: 68, subtema: "2.2.2 Anillo", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué 'método de acceso al medio' (MAC) usa la topología de Anillo (Token Ring)?",
        opciones: { A: "Token Passing (Paso de Testigo).", B: "CSMA/CD (Detección de Colisiones).", C: "CSMA/CA (Evasión de Colisiones).", D: "No usa ninguno." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Un 'testigo' (token) da 'permiso' para hablar (sin colisiones). (B) es de 'Bus'. (C) es de 'WiFi'.",
        unidad: 2, orden: 69, subtema: "2.2.2 Anillo", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué es un 'Anillo Doble' (Dual Ring)?",
        opciones: { A: "Es un 'Bus' con dos cables.", B: "Es una 'Estrella' con dos centros.", C: "Es un 'Anillo' con un 'segundo anillo' (redundante) que (generalmente) transmite en 'dirección opuesta'.", D: "Es un sinónimo de 'Anillo Simple'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. FDDI). Resuelve la 'desventaja' (pregunta 68) del anillo simple. (A), (B) y (D) son falsos.",
        unidad: 2, orden: 70, subtema: "2.2.2 Anillo", tituloUnidad: "Capa física"
    },

    // 2.2.3. Estrella
    {
        pregunta: "¿Cómo funciona una 'Topología de Estrella' (Star)?",
        opciones: { A: "Todos los nodos se conectan a un 'dispositivo central' (Hub o Switch).", B: "Todos los nodos se conectan a un 'cable central' (Bus).", C: "Cada nodo se conecta a sus 'dos vecinos' (Anillo).", D: "Cada nodo se conecta a 'todos' los demás (Malla)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Bus'. (C) es 'Anillo'. (D) es 'Malla'.",
        unidad: 2, orden: 71, subtema: "2.2.3 Estrella", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la 'Topología Física' *más usada* en las LANs modernas?",
        opciones: { A: "Bus", B: "Anillo", C: "Estrella", D: "Malla" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son obsoletos. (D) es para WAN/WiFi.",
        unidad: 2, orden: 72, subtema: "2.2.3 Estrella", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de la topología de Estrella (sobre Bus/Anillo)?",
        opciones: { A: "Usa 'menos' cable.", B: "Es 'robusta' (si un 'cable' o 'nodo' falla, *solo* ese nodo se cae, no la red) y 'fácil' de diagnosticar.", C: "Es 'más barata' (el dispositivo central es gratis).", D: "Es 'más lenta' y 'menos segura'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (usa *más* cable). (C) es falso (el Switch cuesta). (D) es falso (es más rápida y segura, con un Switch).",
        unidad: 2, orden: 73, subtema: "2.2.3 Estrella", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* (punto de fallo) de la topología de Estrella?",
        opciones: { A: "Si un 'nodo' (PC) falla, *toda* la red se cae.", B: "Si el 'dispositivo central' (Hub/Switch) falla, *toda* la red se cae.", C: "Si un 'cable' falla, *toda* la red se cae.", D: "No tiene desventajas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es la ventaja). (C) es falso (solo se cae ese nodo). (D) es falso.",
        unidad: 2, orden: 74, subtema: "2.2.3 Estrella", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Una 'Topología de Estrella Extendida' (Extended Star) es:",
        opciones: { A: "Un 'Anillo'.", B: "Un 'Bus'.", C: "Una 'jerarquía' de Estrellas (ej. un 'Switch' central conectado a 'Switches' secundarios).", D: "Una 'Malla'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el diseño 'jerárquico' (Core, Distribution, Access) de las LANs modernas. (A), (B) y (D) son falsos.",
        unidad: 2, orden: 75, subtema: "2.2.3 Estrella", tituloUnidad: "Capa física"
    },

    // 2.2.4. Inalámbrica
    {
        pregunta: "¿Qué es una 'Topología Inalámbrica' (Wireless)?",
        opciones: { A: "Es una red que usa 'cables' (UTP, Fibra).", B: "Es una red que usa 'ondas de radio' (ej. WiFi, Bluetooth) como 'medio' de transmisión.", C: "Es una 'Topología de Bus'.", D: "Es una 'Topología de Anillo'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'cableada'. (C) y (D) son topologías físicas cableadas.",
        unidad: 2, orden: 76, subtema: "2.2.4 Inalámbrica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Una 'Topología de Infraestructura' (Infrastructure Mode) de WiFi es (físicamente):",
        opciones: { A: "Una 'Topología de Estrella', con un 'Access Point' (AP) como 'punto central'.", B: "Una 'Topología de Bus'.", C: "Una 'Topología de Anillo'.", D: "Una 'Topología Ad-Hoc'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (D) 'Ad-Hoc' es 'Peer-to-Peer' (sin AP). (B) y (C) son cableadas.",
        unidad: 2, orden: 77, subtema: "2.2.4 Inalámbrica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Una 'Topología Ad-Hoc' (Ad-Hoc Mode) de WiFi es:",
        opciones: { A: "Una 'Topología de Estrella' (con AP).", B: "Una 'Topología Peer-to-Peer' (P2P), donde los nodos se conectan 'directamente' (sin AP).", C: "Una 'Topología de Bus'.", D: "Una 'Topología de Anillo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Infraestructura'. (C) y (D) son cableadas.",
        unidad: 2, orden: 78, subtema: "2.2.4 Inalámbrica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Una 'Red de Malla Inalámbrica' (Wireless Mesh Network) es:",
        opciones: { A: "Una 'Estrella' (con un AP).", B: "Una 'topología' donde los 'nodos' (routers) 'colaboran' (se conectan entre sí) para 'extender' la cobertura.", C: "Un 'Bus'.", D: "Un 'Anillo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un tipo de 'Ad-Hoc' (P2P) avanzado. (A), (C) y (D) son incorrectos.",
        unidad: 2, orden: 79, subtema: "2.2.4 Inalámbrica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la 'topología lógica' de una red WiFi (Infraestructura)?",
        opciones: { A: "Lógicamente, es una 'Topología de Bus' (medio compartido, CSMA/CA).", B: "Lógicamente, es una 'Topología de Anillo' (Token).", C: "Lógicamente, es una 'Topología de Estrella' (Switch).", D: "Lógicamente, es una 'Malla'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Aunque 'físicamente' es una 'Estrella' (A), 'lógicamente' (el 'aire') es un 'Bus' (medio compartido) donde 'hay colisiones' (que se 'evitan' con CSMA/CA).",
        unidad: 2, orden: 80, subtema: "2.2.4 Inalámbrica", tituloUnidad: "Capa física"
    },

    // 2.3 Medios de comunicación
    {
        pregunta: "¿Qué es un 'Medio de Comunicación' (Transmission Medium)?",
        opciones: { A: "Es el 'camino físico' (ej. cable) o 'no físico' (ej. aire) por donde viaja la 'señal'.", B: "Es el 'protocolo' (TCP).", C: "Es el 'router' (L3).", D: "Es el 'switch' (L2)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el componente de 'Capa 1'. (B) es L4. (C) es L3. (D) es L2.",
        unidad: 2, orden: 81, subtema: "2.3 Medios de comunicación", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cómo se clasifican los 'Medios de Comunicación'?",
        opciones: { A: "En 'Rápidos' y 'Lentos'.", B: "En 'Caros' y 'Baratos'.", C: "En 'Guiados' (Cables) y 'No Guiados' (Aire/Inalámbricos).", D: "En 'LAN' y 'WAN'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son características. (D) es escala.",
        unidad: 2, orden: 82, subtema: "2.3 Medios de comunicación", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál de los siguientes es un 'Medio Guiado' (Guided)?",
        opciones: { A: "Radio (WiFi).", B: "Microondas (Microwave).", C: "Satélite (Satellite).", D: "Fibra Óptica (Fiber Optic)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son 'No Guiados' (Inalámbricos).",
        unidad: 2, orden: 83, subtema: "2.3 Medios de comunicación", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál de los siguientes es un 'Medio No Guiado' (Unguided)?",
        opciones: { A: "Cable Coaxial.", B: "Cable UTP (Par Trenzado).", C: "Fibra Óptica.", D: "Ondas de Radio (WiFi)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son 'Guiados' (Cables).",
        unidad: 2, orden: 84, subtema: "2.3 Medios de comunicación", tituloUnidad: "Capa física"
    },
    {
        pregunta: "El 'ruido' (noise) y la 'atenuación' (attenuation) son problemas que afectan a:",
        opciones: { A: "Solo a los medios 'Guiados'.", B: "Solo a los medios 'No Guiados'.", C: "A *todos* los medios de comunicación.", D: "A ningún medio de comunicación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La 'atenuación' (pérdida de señal) y el 'ruido' (interferencia) afectan tanto a cables (Guiados) como al aire (No Guiados). (A) y (B) son falsos.",
        unidad: 2, orden: 85, subtema: "2.3 Medios de comunicación", tituloUnidad: "Capa física"
    },

    // 2.3.1 Cable coaxial
    {
        pregunta: "¿Qué es un 'Cable Coaxial'?",
        opciones: { A: "Un cable (Guiado) con un 'núcleo' de cobre central, rodeado por 'aislante' y 'malla' metálica.", B: "Un cable (Guiado) con '8 hilos' (4 pares) trenzados (UTP).", C: "Un cable (Guiado) con un 'núcleo' de vidrio (Fibra Óptica).", D: "Un medio 'No Guiado' (Aire)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es UTP. (C) es Fibra Óptica. (D) es Inalámbrico.",
        unidad: 2, orden: 86, subtema: "2.3.1 Cable coaxial", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es el *uso* más común (actual) del Cable Coaxial?",
        opciones: { A: "Para 'LANs' (Redes de Oficina) (Ethernet).", B: "Para 'Televisión por Cable' (CATV) e 'Internet por Cable' (Cable Modem).", C: "Para 'Telefonía' (ADSL).", D: "Para 'WiFi'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es obsoleto (se usaba en topología de 'Bus' 10BASE2/5). (C) usa 'UTP' (par telefónico). (D) es inalámbrico.",
        unidad: 2, orden: 87, subtema: "2.3.1 Cable coaxial", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la *ventaja* del Cable Coaxial sobre el 'UTP' (Par Trenzado)?",
        opciones: { A: "Es 'más barato' y 'más flexible'.", B: "Es 'inmune' a la interferencia (EMI).", C: "Tiene 'mayor ancho de banda' y es 'más resistente' a la 'interferencia' (EMI) (por la malla).", D: "Es 'más rápido' que la Fibra Óptica." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (es más caro y rígido). (B) es falso (no es inmune, pero sí 'resistente'). (D) es falso.",
        unidad: 2, orden: 88, subtema: "2.3.1 Cable coaxial", tituloUnidad: "Capa física"
    },
    {
        pregunta: "La 'Topología de Bus' (Ethernet antiguo) usaba 'Cable Coaxial'.",
        opciones: { A: "Verdadero.", B: "Falso, usaba Fibra Óptica.", C: "Falso, usaba UTP (Estrella).", D: "Falso, era inalámbrico." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) 'UTP' (Estrella) es el Ethernet 'moderno'. (D) es falso.",
        unidad: 2, orden: 89, subtema: "2.3.1 Cable coaxial", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Los conectores 'BNC' (red antigua) y 'Tipo F' (TV/Cable Modem) se usan en:",
        opciones: { A: "Cable Coaxial.", B: "Cable UTP (RJ-45).", C: "Fibra Óptica (SC/LC).", D: "WiFi (Antena)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son conectores de otros medios.",
        unidad: 2, orden: 90, subtema: "2.3.1 Cable coaxial", tituloUnidad: "Capa física"
    },

    // 2.3.2 Cable UTP y STP
    {
        pregunta: "¿Qué es 'UTP' (Unshielded Twisted Pair)?",
        opciones: { A: "Es 'Cable Coaxial'.", B: "Es 'Fibra Óptica'.", C: "Es 'Par Trenzado No Apantallado' (el cable de red Ethernet común).", D: "Es 'Par Trenzado Apantallado' (con malla)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es Coaxial. (B) es Fibra. (D) es 'STP'.",
        unidad: 2, orden: 91, subtema: "2.3.2 Cable UTP y STP", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Por qué los cables (UTP/STP) están 'Trenzados' (Twisted)?",
        opciones: { A: "Para hacerlos 'más bonitos' (estética).", B: "Para 'reducir' la 'interferencia' (crosstalk) entre los pares.", C: "Para hacerlos 'más baratos'.", D: "Para que sean 'más rígidos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 2, orden: 92, subtema: "2.3.2 Cable UTP y STP", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'UTP' (No Apantallado) y 'STP' (Apantallado)?",
        opciones: { A: "'STP' tiene una 'malla metálica' (pantalla) adicional para 'mayor protección' contra interferencias (EMI).", B: "'UTP' tiene una 'malla metálica' (pantalla).", C: "No hay diferencia.", D: "'STP' es más barato y flexible que 'UTP'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es falso (STP es más caro y rígido).",
        unidad: 2, orden: 93, subtema: "2.3.2 Cable UTP y STP", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué 'conector' usa el cable UTP en las redes Ethernet (LAN)?",
        opciones: { A: "RJ-11 (Telefónico).", B: "RJ-45 (Ethernet).", C: "BNC (Coaxial).", D: "Tipo F (TV)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son de otros medios.",
        unidad: 2, orden: 94, subtema: "2.3.2 Cable UTP y STP", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Un cable UTP 'Categoría 5e' (Cat 5e) o 'Categoría 6' (Cat 6) es...",
        opciones: { A: "Un estándar que define la 'calidad' (velocidad y ancho de banda) del cable UTP.", B: "Un estándar de 'Fibra Óptica'.", C: "Un estándar de 'WiFi'.", D: "Un estándar de 'Cable Coaxial'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. Cat 6 soporta 1 Gbps, Cat 6a soporta 10 Gbps). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 95, subtema: "2.3.2 Cable UTP y STP", tituloUnidad: "Capa física"
    },

    // 2.3.3 Fibra óptica monomodo y multimodo
    {
        pregunta: "¿Qué es la 'Fibra Óptica'?",
        opciones: { A: "Un medio 'Guiado' (cable) que transmite 'pulsos de luz' a través de un 'núcleo de vidrio' o plástico.", B: "Un medio 'Guiado' (cable) que transmite 'electricidad' (Cobre).", C: "Un medio 'No Guiado' (Aire).", D: "Un 'Switch' (Capa 2)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es UTP/Coaxial. (C) es WiFi. (D) es un dispositivo.",
        unidad: 2, orden: 96, subtema: "2.3.3 Fibra óptica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de la 'Fibra Óptica' sobre el 'Cobre' (UTP/Coaxial)?",
        opciones: { A: "Es 'más barata' y 'más fácil' de instalar.", B: "Es 'inmune' a la 'interferencia electromagnética' (EMI), tiene 'mayor ancho de banda' y 'mayor distancia'.", C: "Es 'más flexible' (se puede doblar).", D: "Es 'más lenta' y 'menos segura'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es más cara y frágil). (C) es falso (es frágil). (D) es falso (es más rápida y segura).",
        unidad: 2, orden: 97, subtema: "2.3.3 Fibra óptica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué es la 'Fibra Óptica Multimodo' (Multimode - MMF)?",
        opciones: { A: "Tiene un 'núcleo grueso' (ej. 50 µm) que permite 'múltiples modos' (rayos) de luz. Es 'más barata' y para 'cortas distancias' (ej. LANs).", B: "Tiene un 'núcleo delgado' (ej. 9 µm) que permite 'un solo modo' (rayo) de luz. Es 'más cara' y para 'largas distancias' (ej. WANs).", C: "Es un cable de 'cobre'.", D: "Es 'WiFi'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Monomodo'. (C) y (D) son falsos.",
        unidad: 2, orden: 98, subtema: "2.3.3 Fibra óptica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Qué es la 'Fibra Óptica Monomodo' (Single-mode - SMF)?",
        opciones: { A: "Tiene un 'núcleo grueso' (ej. 50 µm). Es 'más barata' y para 'cortas distancias' (ej. LANs).", B: "Tiene un 'núcleo delgado' (ej. 9 µm) que permite 'un solo modo' (rayo) de luz. Es 'más cara' y para 'largas distancias' (ej. WANs).", C: "Es un cable de 'cobre'.", D: "Es 'WiFi'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Multimodo'. (C) y (D) son falsos.",
        unidad: 2, orden: 99, subtema: "2.3.3 Fibra óptica", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Para conectar dos 'continentes' (cable submarino), ¿qué tipo de fibra se usa?",
        opciones: { A: "Monomodo (Single-mode).", B: "Multimodo (Multi-mode).", C: "Cable Coaxial.", D: "Cable UTP Cat 6." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). 'Monomodo' es para 'distancias largas'. (B) es para 'distancias cortas'. (C) y (D) no tienen el alcance.",
        unidad: 2, orden: 100, subtema: "2.3.3 Fibra óptica", tituloUnidad: "Capa física"
    },

    // 2.3.4 Medios inalámbricos
    {
        pregunta: "Los 'Medios Inalámbricos' (Wireless) son 'No Guiados' (Unguided) y usan...",
        opciones: { A: "Cables de 'cobre'.", B: "Cables de 'fibra óptica'.", C: "El 'espectro electromagnético' (ej. ondas de radio, microondas, infrarrojo).", D: "La 'electricidad' de la pared." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son 'Guiados'. (D) es energía, no datos.",
        unidad: 2, orden: 101, subtema: "2.3.4 Medios inalámbricos", tituloUnidad: "Capa física"
    },
    {
        pregunta: "'WiFi' (IEEE 802.11) es un medio inalámbrico que usa:",
        opciones: { A: "Ondas de Radio (Radio Waves).", B: "Luz Infrarroja (Infrared).", C: "Microondas (Microwaves).", D: "Luz Visible." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es para 'controles remotos' (corta distancia, debe apuntar). (C) es para 'satélite' o 'WAN'. (D) es Li-Fi.",
        unidad: 2, orden: 102, subtema: "2.3.4 Medios inalámbricos", tituloUnidad: "Capa física"
    },
    {
        pregunta: "'Bluetooth' (IEEE 802.15) es un medio inalámbrico para:",
        opciones: { A: "Redes 'WAN' (globales).", B: "Redes 'MAN' (ciudad).", C: "Redes 'LAN' (oficina).", D: "Redes 'PAN' (Personal Area Network) (corta distancia)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (Ej. audífonos, mouse). (A), (B) y (C) son escalas mayores.",
        unidad: 2, orden: 103, subtema: "2.3.4 Medios inalámbricos", tituloUnidad: "Capa física"
    },
    {
        pregunta: "La 'comunicación Satelital' (Satellite) es un medio inalámbrico que usa:",
        opciones: { A: "Ondas de Radio (Banda ISM).", B: "Microondas (Microwaves).", C: "Luz Infrarroja.", D: "Cables submarinos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es WiFi/Bluetooth. (C) es control remoto. (D) es guiado (fibra).",
        unidad: 2, orden: 104, subtema: "2.3.4 Medios inalámbricos", tituloUnidad: "Capa física"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* de los medios inalámbricos (vs. cable)?",
        opciones: { A: "Son 'más caros' de instalar (no requieren cable).", B: "Son 'más rápidos' que la fibra.", C: "Son 'menos seguros' (fáciles de 'interceptar') y 'más susceptibles' a 'interferencia' (ruido).", D: "Son 'inmunes' a la interferencia." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es falso (son más baratos). (B) es falso. (D) es lo opuesto.",
        unidad: 2, orden: 105, subtema: "2.3.4 Medios inalámbricos", tituloUnidad: "Capa física"
    },

    // 2.3.5 Espectro electromagnético
    {
        pregunta: "¿Qué es el 'Espectro Electromagnético'?",
        opciones: { A: "Es el 'rango' de *todas* las 'frecuencias' de radiación electromagnética (desde radio hasta rayos gamma).", B: "Es el 'cable' UTP.", C: "Es la 'fibra óptica'.", D: "Es el 'protocolo' TCP/IP." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 106, subtema: "2.3.5 Espectro electromagnético", tituloUnidad: "Capa física"
    },
    {
        pregunta: "El 'Espectro Electromagnético' (usado para comunicación inalámbrica) es:",
        opciones: { A: "Un recurso 'infinito' y 'gratuito'.", B: "Un recurso 'limitado' (escaso) y 'regulado' (licenciado) por los gobiernos.", C: "Un recurso 'privado' (pertenece a Microsoft).", D: "Un recurso 'cableado'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es limitado). (C) es falso. (D) es falso.",
        unidad: 2, orden: 107, subtema: "2.3.5 Espectro electromagnético", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Las 'bandas' de frecuencia (ej. 2.4 GHz y 5 GHz) usadas por 'WiFi' son:",
        opciones: { A: "Bandas 'Licenciadas' (se paga por usarlas).", B: "Bandas 'No Licenciadas' (ISM - Industriales, Científicas, Médicas).", C: "Bandas 'Militares'.", D: "Bandas de 'Rayos X'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) son para 'Celular' (4G/5G). (C) y (D) son incorrectos.",
        unidad: 2, orden: 108, subtema: "2.3.5 Espectro electromagnético", tituloUnidad: "Capa física"
    },
    {
        pregunta: "A 'mayor frecuencia' (ej. 5 GHz vs 2.4 GHz) en el espectro...",
        opciones: { A: "Mayor 'ancho de banda' (velocidad), pero 'menor alcance' (penetración).", B: "Menor 'ancho de banda' (velocidad), pero 'mayor alcance' (penetración).", C: "No hay cambio en velocidad ni alcance.", D: "La señal se vuelve 'visible' (luz)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'menor frecuencia'. (C) y (D) son falsos.",
        unidad: 2, orden: 109, subtema: "2.3.5 Espectro electromagnético", tituloUnidad: "Capa física"
    },
    {
        pregunta: "Las 'Microondas' (Microwaves) y 'Ondas de Radio' (Radio Waves) son parte de:",
        opciones: { A: "El 'Espectro Electromagnético'.", B: "El 'Cableado Estructurado'.", C: "La 'Fibra Óptica'.", D: "El 'Protocolo TCP/IP'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son medios guiados. (D) es software (L3/L4).",
        unidad: 2, orden: 110, subtema: "2.3.5 Espectro electromagnético", tituloUnidad: "Capa física"
    },
    // --- UNIDAD 3: Capa de enlace del modelo OSI ---

    // 3.1 Técnicas de comunicación
    {
        pregunta: "¿Cuál es la función *principal* de la 'Capa de Enlace de Datos' (L2)?",
        opciones: { A: "Transmitir 'bits' (0s y 1s) por el cable (L1).", B: "Enrutar 'paquetes' (IP) entre redes (L3).", C: "Proporcionar 'direccionamiento físico' (MAC) y 'framing' (tramas) dentro de una LAN.", D: "Manejar la 'conexión' (TCP) de extremo a extremo (L4)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). L2 es el 'cartero local' (MAC). (A) es Capa Física. (B) es Capa de Red. (D) es Capa de Transporte.",
        unidad: 3, orden: 111, subtema: "3.1 Técnicas de comunicación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es 'Framing' (Tramado)?",
        opciones: { A: "El proceso de 'encapsular' los 'paquetes' (L3) con un 'encabezado' (Header) y 'cola' (Trailer) de L2.", B: "El proceso de 'enrutar' los paquetes.", C: "El proceso de 'convertir' bits a señales eléctricas.", D: "El proceso de 'gestionar la sesión' (L5)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La 'Trama' (Frame) es la PDU de L2. (B) es L3. (C) es L1. (D) es L5.",
        unidad: 3, orden: 112, subtema: "3.1 Técnicas de comunicación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es el 'Control de Flujo' (Flow Control) en L2?",
        opciones: { A: "Es 'evitar colisiones' (CSMA/CA).", B: "Es 'detectar colisiones' (CSMA/CD).", C: "Es un mecanismo para 'evitar' que un 'emisor rápido' 'sature' (desborde) a un 'receptor lento'.", D: "Es 'detectar errores' (CRC)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. 'Stop-and-Wait', 'Sliding Window'). (A) y (B) son 'Control de Acceso al Medio'. (D) es 'Control de Errores'.",
        unidad: 3, orden: 113, subtema: "3.1 Técnicas de comunicación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es el 'Control de Errores' (Error Control) en L2?",
        opciones: { A: "Es 'evitar colisiones' (CSMA/CA).", B: "Es 'evitar la saturación' (Control de Flujo).", C: "Es 'detectar' (ej. CRC) y (a veces) 'corregir' los bits dañados durante la transmisión.", D: "Es 'evitar' que un router falle." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Control de Acceso. (B) es Control de Flujo. (D) es L3.",
        unidad: 3, orden: 114, subtema: "3.1 Técnicas de comunicación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "La subcapa 'MAC' (Media Access Control) de L2 se encarga de:",
        opciones: { A: "El 'Control de Flujo' y 'Control de Errores' (Subcapa LLC).", B: "'Quién' (qué nodo) puede 'hablar' (transmitir) en el 'medio compartido' (Bus, WiFi).", C: "El 'enrutamiento' (IP).", D: "La 'señal eléctrica' (Bits)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Ej. CSMA/CD, CSMA/CA, Token Passing). (A) es la subcapa LLC. (C) es L3. (D) es L1.",
        unidad: 3, orden: 115, subtema: "3.1 Técnicas de comunicación", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.2 Conmutación de paquetes
    {
        pregunta: "¿Qué es la 'Conmutación de Paquetes' (Packet Switching)?",
        opciones: { A: "Es crear un 'circuito dedicado' (canal fijo) para una llamada (Conmutación de Circuitos).", B: "Es 'dividir' los mensajes en 'paquetes' (datagramas) que viajan 'independientemente' por la red.", C: "Es usar un 'Hub' (L1).", D: "Es usar un 'Cable Coaxial' (Bus)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el método que usa 'Internet'. (A) es 'Conmutación de Circuitos' (telefonía antigua). (C) y (D) son incorrectos.",
        unidad: 3, orden: 116, subtema: "3.2 Conmutación de paquetes", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es la 'Conmutación de Circuitos' (Circuit Switching)?",
        opciones: { A: "Es 'dividir' el mensaje en 'paquetes' (Packet Switching).", B: "Es 'establecer' un 'canal físico dedicado' (un 'circuito') entre A y B *antes* de transmitir.", C: "Es 'enviar' un 'token' (Anillo).", D: "Es 'detectar colisiones' (Bus)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. la red telefónica antigua). (A) es 'Packet Switching'. (C) y (D) son métodos de acceso.",
        unidad: 3, orden: 117, subtema: "3.2 Conmutación de paquetes", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es la *ventaja* de la 'Conmutación de Paquetes' (Internet) sobre 'Circuitos'?",
        opciones: { A: "Garantiza 'calidad de servicio' (QoS) y 'cero retardo' (jitter).", B: "Es 'más eficiente' (el medio se comparte, no se desperdicia ancho de banda) y 'más robusta' (si un router cae, los paquetes buscan otra ruta).", C: "Es 'más simple' de implementar.", D: "Es 'menos segura'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es la *ventaja* de 'Circuitos'. (C) es falso (es más compleja). (D) es falso.",
        unidad: 3, orden: 118, subtema: "3.2 Conmutación de paquetes", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es la *desventaja* de la 'Conmutación de Paquetes' (Internet)?",
        opciones: { A: "Es 'ineficiente' (desperdicia ancho de banda).", B: "Es 'frágil' (si un router cae, la red se detiene).", C: "*No* garantiza 'Calidad de Servicio' (QoS) (puede haber 'retardo' (delay) y 'jitter').", D: "Es 'más cara'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es el modelo 'Best Effort'. (A) y (B) son *ventajas* (es eficiente y robusta). (D) es falso.",
        unidad: 3, orden: 119, subtema: "3.2 Conmutación de paquetes", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "Un 'Switch' (Conmutador) de LAN (Ethernet) realiza...",
        opciones: { A: "Conmutación de 'Circuitos'.", B: "Conmutación de 'Paquetes' (a nivel de 'Tramas' L2).", C: "Conmutación de 'Mensajes'.", D: "Conmutación de 'Nodos'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Aunque el 'Switching' L2 es más simple (no enruta), sigue siendo una forma de 'Packet Switching' (Store-and-Forward)). (A) es telefonía. (C) es obsoleto.",
        unidad: 3, orden: 120, subtema: "3.2 Conmutación de paquetes", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.3 Tecnologías LAN
    {
        pregunta: "¿Qué es una 'LAN' (Local Area Network)?",
        opciones: { A: "Una red 'global' (WAN).", B: "Una red 'urbana' (MAN).", C: "Una red de 'área limitada' (edificio, campus) (Capa 1 y 2).", D: "Una red 'personal' (PAN)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es WAN. (B) es MAN. (D) es PAN.",
        unidad: 3, orden: 121, subtema: "3.3 Tecnologías LAN", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuáles son las *dos* tecnologías LAN (L1/L2) *dominantes* hoy en día?",
        opciones: { A: "Token Ring y FDDI.", B: "Ethernet (Cableada) y WiFi (Inalámbrica).", C: "ATM y Frame Relay.", D: "Coaxial (Bus) y Anillo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son tecnologías 'obsoletas' (legacy).",
        unidad: 3, orden: 122, subtema: "3.3 Tecnologías LAN", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué 'dispositivo' es el 'corazón' de una LAN moderna (Topología Estrella)?",
        opciones: { A: "El 'Switch' (Conmutador) (L2).", B: "El 'Hub' (Concentrador) (L1).", C: "El 'Router' (Enrutador) (L3).", D: "El 'Módem'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es obsoleto (tonto). (C) es para 'conectar' LANs (Internet). (D) es para 'traducir' señales (WAN).",
        unidad: 3, orden: 123, subtema: "3.3 Tecnologías LAN", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué 'esquema de direccionamiento' se usa *dentro* de una LAN (L2)?",
        opciones: { A: "Direccionamiento 'Lógico' (Direcciones IP).", B: "Direccionamiento 'Físico' (Direcciones MAC).", C: "Direccionamiento 'de Transporte' (Puertos TCP/UDP).", D: "Direccionamiento 'de Aplicación' (URLs)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es L3 (Red). (C) es L4 (Transporte). (D) es L7 (Aplicación).",
        unidad: 3, orden: 124, subtema: "3.3 Tecnologías LAN", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "La 'Trama' (Frame) es la PDU de las tecnologías LAN (Capa 2).",
        opciones: { A: "Verdadero.", B: "Falso, es el 'Bit' (L1).", C: "Falso, es el 'Paquete' (L3).", D: "Falso, es el 'Segmento' (L4)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es L1. (C) es L3. (D) es L4.",
        unidad: 3, orden: 125, subtema: "3.3 Tecnologías LAN", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.3.1 Ethernet
    {
        pregunta: "¿Cuál es el 'estándar' (IEEE) para 'Ethernet'?",
        opciones: { A: "IEEE 802.11 (WiFi).", B: "IEEE 802.3", C: "IEEE 802.15 (Bluetooth).", D: "IEEE 802.5 (Token Ring)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es WiFi. (C) es Bluetooth. (D) es Token Ring.",
        unidad: 3, orden: 126, subtema: "3.3.1 Ethernet", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué 'direccionamiento' usa 'Ethernet'?",
        opciones: { A: "Direcciones 'IP' (L3).", B: "Direcciones 'MAC' (L2).", C: "Puertos 'TCP' (L4).", D: "No usa direcciones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es L3. (C) es L4. (D) es falso.",
        unidad: 3, orden: 127, subtema: "3.3.1 Ethernet", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es una 'Dirección MAC'?",
        opciones: { A: "Una dirección 'lógica' (IP) de 32 bits.", B: "Una dirección 'física' (hardware) de 48 bits, 'única' (quemada de fábrica).", C: "Un 'número de puerto' (TCP).", D: "Una 'URL'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es IP (v4). (C) es Puerto. (D) es L7.",
        unidad: 3, orden: 128, subtema: "3.3.1 Ethernet", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué 'medio' (cable) usa el Ethernet moderno (ej. 1000BASE-T)?",
        opciones: { A: "Cable Coaxial (Bus).", B: "Cable 'UTP' (Par Trenzado) (Estrella).", C: "Fibra Óptica (Anillo).", D: "Aire (WiFi)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es obsoleto (10BASE2). (C) es 1000BASE-FX. (D) es WiFi.",
        unidad: 3, orden: 129, subtema: "3.3.1 Ethernet", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "El Ethernet moderno (con 'Switches') es 'Full-Duplex'. ¿Qué significa?",
        opciones: { A: "Que puede 'enviar' O 'recibir', pero no ambos (Half-Duplex).", B: "Que puede 'enviar' Y 'recibir' al *mismo tiempo* (sin colisiones).", C: "Que usa 'CSMA/CD' (con colisiones).", D: "Que usa 'CSMA/CA' (evita colisiones)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Half-Duplex' (Hubs, Bus). (C) solo se usa en 'Half-Duplex'. (D) es WiFi.",
        unidad: 3, orden: 130, subtema: "3.3.1 Ethernet", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.3.2 Redes inalámbricas
    {
        pregunta: "¿Cuál es el 'estándar' (IEEE) para 'WiFi' (WLAN)?",
        opciones: { A: "IEEE 802.11", B: "IEEE 802.3 (Ethernet).", C: "IEEE 802.15 (Bluetooth).", D: "IEEE 802.5 (Token Ring)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Ethernet. (C) es Bluetooth. (D) es Token Ring.",
        unidad: 3, orden: 131, subtema: "3.3.2 Redes inalámbricas", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué 'medio de acceso' (MAC) usa 'WiFi'?",
        opciones: { A: "CSMA/CD (Detección de Colisiones).", B: "CSMA/CA (Evasión de Colisiones).", C: "Token Passing (Paso de Testigo).", D: "No usa ninguno." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Ethernet (cableado). (C) es Token Ring.",
        unidad: 3, orden: 132, subtema: "3.3.2 Redes inalámbricas", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es un 'SSID' (Service Set Identifier)?",
        opciones: { A: "Es la 'contraseña' (password) de la red WiFi.", B: "Es el 'nombre' público de la red WiFi (ej. 'INFINITUM_1234').", C: "Es la 'dirección MAC' del Access Point.", D: "Es el 'estándar' (802.11n)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Clave WPA2/WPA3'. (C) es 'BSSID'. (D) es el estándar.",
        unidad: 3, orden: 133, subtema: "3.3.2 Redes inalámbricas", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Por qué WiFi (inalámbrico) usa 'CSMA/CA' (Evasión) y no 'CSMA/CD' (Detección)?",
        opciones: { A: "Porque 'CA' es más rápido que 'CD'.", B: "Porque en el 'aire' (inalámbrico), un nodo *no puede* 'detectar' (escuchar) colisiones *mientras* está 'transmitiendo'.", C: "Porque 'CD' es más nuevo que 'CA'.", D: "Porque WiFi no tiene colisiones." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el 'problema del nodo oculto' y la 'incapacidad de escuchar y hablar'. (A) es falso (CA es más lento). (C) es falso. (D) es falso (sí tiene).",
        unidad: 3, orden: 134, subtema: "3.3.2 Redes inalámbricas", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "El 'Modo Infraestructura' (Infrastructure Mode) de WiFi requiere:",
        opciones: { A: "Una conexión 'directa' (P2P) entre computadoras (Ad-Hoc).", B: "Un 'Punto de Acceso' (Access Point - AP) central.", C: "Un 'cable' Ethernet.", D: "Un 'router' (L3)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Modo Ad-Hoc'. (C) es cableado. (D) el AP *puede* estar *dentro* de un router, pero el AP es L2.",
        unidad: 3, orden: 135, subtema: "3.3.2 Redes inalámbricas", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.4 Codificación
    {
        pregunta: "¿Qué es la 'Codificación de Línea' (Line Encoding)?",
        opciones: { A: "Es 'Encriptar' los datos (Seguridad).", B: "Es 'Comprimir' los datos (Eficiencia).", C: "Es 'convertir' 'datos digitales' (bits) en una 'señal digital' (voltaje, luz) para la transmisión.", D: "Es 'Enrutar' (Routing) los datos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es una tarea de 'Capa 1' (Física). (A) es L6. (B) es L6. (D) es L3.",
        unidad: 3, orden: 136, subtema: "3.4 Codificación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es el *propósito* principal de usar esquemas de codificación (ej. Manchester, 4B/5B)?",
        opciones: { A: "Asegurar la 'Sincronización de Reloj' (Clock Synchronization).", B: "Asegurar la 'Seguridad' (Encryption).", C: "Asegurar el 'Enrutamiento' (Routing).", D: "Asegurar el 'Direccionamiento' (MAC)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (Ej. `00000000` (NRZ) pierde el 'reloj'). (B) es L6. (C) es L3. (D) es L2.",
        unidad: 3, orden: 137, subtema: "3.4 Codificación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "Un problema de codificación es el 'Componente DC', que es:",
        opciones: { A: "Una 'corriente directa' (voltaje promedio) sostenida (ej. muchos '1s') que 'calienta' el cable.", B: "Una 'corriente alterna' (AC).", C: "Una 'colisión'.", D: "Un 'error' de bit." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es lo deseable. (C) es L2. (D) es un error.",
        unidad: 3, orden: 138, subtema: "3.4 Codificación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "La 'Tasa de Baudios' (Baud Rate) vs 'Tasa de Bits' (Bit Rate)...",
        opciones: { A: "Son siempre lo mismo.", B: "'Baud Rate' (Símbolos/seg) y 'Bit Rate' (Bits/seg) *no* son lo mismo (ej. Manchester tiene 2x Baud que Bit).", C: "'Baud Rate' es 'L2'; 'Bit Rate' es 'L1'.", D: "'Baud Rate' es 'rápido'; 'Bit Rate' es 'lento'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso (solo es cierto en NRZ). (C) y (D) son falsos.",
        unidad: 3, orden: 139, subtema: "3.4 Codificación", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿'NRZ' es un tipo de 'Codificación de Línea'?",
        opciones: { A: "Sí, es el más simple (ej. '1' = 5V, '0' = 0V).", B: "No, es un 'protocolo' (TCP).", C: "No, es una 'topología' (Estrella).", D: "No, es un 'dispositivo' (Switch)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 140, subtema: "3.4 Codificación", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.4.1 Manchester (Corregido de 3.3.1)
    {
        pregunta: "¿Cómo funciona la 'Codificación Manchester'?",
        opciones: { A: "Usa una 'transición' (voltaje) en el *inicio* del bit para el 'reloj'.", B: "Usa una 'transición' (voltaje) en el *medio* del bit para 'representar' el bit Y el 'reloj'.", C: "Usa '5 bits' para representar '4 bits' (4B/5B).", D: "'1' es voltaje alto; '0' es voltaje bajo (NRZ)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Manchester Diferencial. (C) es 4B/5B. (D) es NRZ.",
        unidad: 3, orden: 141, subtema: "3.4.1 Manchester", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "En la codificación Manchester (IEEE), ¿cómo se representan '0' y '1'?",
        opciones: { A: "'0' = Transición Bajo->Alto; '1' = Transición Alto->Bajo.", B: "'0' = Transición Alto->Bajo; '1' = Transición Bajo->Alto.", C: "'0' = Sin transición; '1' = Con transición.", D: "'0' = 0V; '1' = 5V." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es la convención 'G.E. Thomas' (invertida). (C) es 'NRZI'. (D) es 'NRZ'.",
        unidad: 3, orden: 142, subtema: "3.4.1 Manchester", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de la codificación Manchester?",
        opciones: { A: "Es 'muy eficiente' (usa poco ancho de banda).", B: "Es 'Auto-Sincronizada' (Self-Clocking) (garantiza una transición por bit).", C: "Es 'muy barata'.", D: "Es 'muy rápida'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (es *ineficiente*, 100% overhead). (C) y (D) son falsos.",
        unidad: 3, orden: 143, subtema: "3.4.1 Manchester", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* de la codificación Manchester?",
        opciones: { A: "'Pierde' la sincronización (reloj) fácilmente.", B: "Requiere el 'doble' de 'ancho de banda' (Tasa de Baudios = 2 * Tasa de Bits).", C: "Es 'inmune' al ruido.", D: "Es 'muy compleja'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es lo opuesto (es su ventaja). (C) es falso. (D) es relativo.",
        unidad: 3, orden: 144, subtema: "3.4.1 Manchester", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Dónde se usaba la codificación Manchester?",
        opciones: { A: "En 'Ethernet 10BASE-T' (la versión antigua de UTP).", B: "En 'Fast Ethernet 100BASE-TX' (que usa 4B/5B).", C: "En 'WiFi'.", D: "En 'Fibra Óptica'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) usan codificaciones más eficientes.",
        unidad: 3, orden: 145, subtema: "3.4.1 Manchester", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.4.2 Manchester diferencial (Corregido de 3.3.2)
    {
        pregunta: "¿Cómo funciona la 'Codificación Manchester Diferencial'?",
        opciones: { A: "Igual que Manchester ('0'=Bajo->Alto, '1'=Alto->Bajo).", B: "El 'bit' se define por la 'presencia' (ej. '0') o 'ausencia' (ej. '1') de 'transición' al *inicio* del bit.", C: "El 'bit' se define por el 'voltaje' (Alto/Bajo) (NRZ).", D: "El 'bit' se define por '5 bits' (4B/5B)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Todos los bits *siguen* teniendo la transición en el 'medio' para el 'reloj'). (A) es Manchester. (C) es NRZ. (D) es 4B/5B.",
        unidad: 3, orden: 146, subtema: "3.4.2 Manchester diferencial", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es la *ventaja* de 'Manchester Diferencial' sobre 'Manchester' normal?",
        opciones: { A: "Es 'más rápido'.", B: "Usa 'menos ancho de banda'.", C: "Es 'más fácil' de implementar.", D: "Es 'inmune' a la 'inversión de polaridad' (si los cables están al revés)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). (A) y (B) son falsos (misma ineficiencia). (C) es falso.",
        unidad: 3, orden: 147, subtema: "3.4.2 Manchester diferencial", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Dónde se usaba 'Manchester Diferencial'?",
        opciones: { A: "En 'Token Ring' (IEEE 802.5).", B: "En 'Ethernet' (IEEE 802.3).", C: "En 'WiFi' (IEEE 802.11).", D: "En 'Fibra Óptica' (FDDI)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) usaba Manchester. (C) y (D) usan otros.",
        unidad: 3, orden: 148, subtema: "3.4.2 Manchester diferencial", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "Tanto 'Manchester' como 'Manchester Diferencial' son 'Auto-Sincronizados' (Self-Clocking).",
        opciones: { A: "Verdadero.", B: "Falso.", C: "Solo Manchester.", D: "Solo Manchester Diferencial." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Ambos garantizan una transición en el 'medio' del bit. (B), (C) y (D) son falsos.",
        unidad: 3, orden: 149, subtema: "3.4.2 Manchester diferencial", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "Tanto 'Manchester' como 'Manchester Diferencial' son 'ineficientes' (requieren 2x ancho de banda).",
        opciones: { A: "Verdadero.", B: "Falso.", C: "Solo Manchester.", D: "Solo Manchester Diferencial." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 150, subtema: "3.4.2 Manchester diferencial", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.4.3 4B/5B (Corregido de 3.3.3)
    {
        pregunta: "¿Qué es la codificación '4B/5B'?",
        opciones: { A: "Es 'mapear' 4 bits de 'datos' (payload) a un 'símbolo' de 5 bits.", B: "Es 'mapear' 5 bits de 'datos' a un 'símbolo' de 4 bits (Compresión).", C: "Es 'Manchester'.", D: "Es 'NRZ'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es falso. (C) y (D) son otros esquemas.",
        unidad: 3, orden: 151, subtema: "3.4.3 4B/5B", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es el *propósito* de la codificación '4B/5B'?",
        opciones: { A: "Es 'encriptar' los datos.", B: "Es 'asegurar' que *nunca* haya 'largas secuencias de ceros' (0s).", C: "Es 'reducir' el ancho de banda (Overhead).", D: "Es 'reemplazar' a TCP/IP." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se usa con 'NRZI' (que falla con largos 0s). Los 'símbolos' de 5 bits se eligen para *garantizar* que siempre haya 'transiciones' (1s). (A) es L6. (C) es lo opuesto (añade 20% overhead).",
        unidad: 3, orden: 152, subtema: "3.4.3 4B/5B", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es el 'Overhead' (Ineficiencia) de la codificación 4B/5B?",
        opciones: { A: "0% (es 100% eficiente).", B: "100% (como Manchester).", C: "20% (se añade 1 bit extra por cada 4).", D: "50%." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (1/5 = 0.20). (A) es falso. (B) es Manchester. (D) es falso.",
        unidad: 3, orden: 153, subtema: "3.4.3 4B/5B", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "La codificación '4B/5B' se usa *junto* con...",
        opciones: { A: "NRZI (para la transmisión física).", B: "Manchester (no necesita 4B/5B).", C: "Coaxial (Bus).", D: "WiFi." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). 4B/5B (Capa L2/L1) 'alimenta' a NRZI (Capa L1). (B) es redundante. (C) y (D) son incorrectos.",
        unidad: 3, orden: 154, subtema: "3.4.3 4B/5B", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Dónde se usa la codificación 4B/5B?",
        opciones: { A: "En 'Ethernet 10BASE-T' (Manchester).", B: "En 'Fast Ethernet 100BASE-TX' (junto a MLT-3) y 'FDDI' (junto a NRZI).", C: "En 'WiFi'.", D: "En 'Token Ring'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es Manchester. (C) es DSSS/OFDM. (D) es Manchester Diferencial.",
        unidad: 3, orden: 155, subtema: "3.4.3 4B/5B", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.4.4 NRZ, NRZI (Corregido de 3.3.4)
    {
        pregunta: "¿Qué es la codificación 'NRZ' (Non-Return-to-Zero)?",
        opciones: { A: "'1' = 5V; '0' = 0V (el voltaje *representa* el bit).", B: "'1' = Transición; '0' = Sin Transición (NRZI).", C: "Transición en el 'medio' (Manchester).", D: "4 bits se vuelven 5 bits (4B/5B)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es la forma más 'simple'. (B) es NRZI. (C) es Manchester. (D) es 4B/5B.",
        unidad: 3, orden: 156, subtema: "3.4.4 NRZ, NRZI", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cuál es el *principal problema* de 'NRZ'?",
        opciones: { A: "Es 'demasiado eficiente' (100%).", B: "'Pierde la sincronización' (clock) si hay 'largas secuencias' de '0s' o '1s'.", C: "Es 'inmune' al ruido.", D: "Es 'Auto-Sincronizado'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es una ventaja, no un problema. (C) es falso. (D) es lo opuesto (Manchester es (D)).",
        unidad: 3, orden: 157, subtema: "3.4.4 NRZ, NRZI", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es la codificación 'NRZI' (Non-Return-to-Zero Inverted)?",
        opciones: { A: "'1' = 5V; '0' = 0V (NRZ).", B: "'1' = *Hay Transición*; '0' = *No Hay Transición*.", C: "'0' = *Hay Transición*; '1' = *No Hay Transición*.", D: "Transición en el 'medio' (Manchester)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es NRZ. (C) es la 'versión USB' (invertida). (D) es Manchester.",
        unidad: 3, orden: 158, subtema: "3.4.4 NRZ, NRZI", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "'NRZI' *resuelve* el problema de 'largas secuencias de 1s' (de NRZ), pero *no* resuelve el problema de:",
        opciones: { A: "Largas secuencias de '1s'.", B: "Largas secuencias de '0s'.", C: "El costo.", D: "La velocidad." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). '1111' (NRZI) = Transición, Transición, Transición (OK). '0000' (NRZI) = Sin Transición, Sin Transición, Sin Transición (Pierde el reloj). (A) es falso.",
        unidad: 3, orden: 159, subtema: "3.4.4 NRZ, NRZI", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Cómo se soluciona el problema de 'largos 0s' de 'NRZI'?",
        opciones: { A: "Usando 'Manchester' (que es 100% ineficiente).", B: "Usando '4B/5B' (que *garantiza* que nunca haya 'largos 0s' en los datos de entrada).", C: "No se puede solucionar.", D: "Usando 'NRZ'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la 'combinación' (4B/5B + NRZI) la que funciona. (A), (C) y (D) son incorrectos.",
        unidad: 3, orden: 160, subtema: "3.4.4 NRZ, NRZI", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.5 CSMA/CD
    {
        pregunta: "¿Qué significa 'CSMA/CD'?",
        opciones: { A: "Carrier Sense Multiple Access / Collision *Avoidance* (Evasión).", B: "Carrier Sense Multiple Access / Collision *Detection* (Detección).", C: "Carrier Sense Multiple Access / Collision *Data* (Datos).", D: "Circuit Switching / Circuit Data." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'CSMA/CA' (WiFi). (C) y (D) son incorrectos.",
        unidad: 3, orden: 161, subtema: "3.5 CSMA/CD", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Dónde se usaba 'CSMA/CD'?",
        opciones: { A: "En 'WiFi' (IEEE 802.11).", B: "En 'Ethernet Antiguo' (Topología de Bus / Hubs / Half-Duplex).", C: "En 'Ethernet Moderno' (Switches / Full-Duplex).", D: "En 'Token Ring'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) usa CSMA/CA. (C) *no* necesita CSMA/CD (porque no hay colisiones). (D) usa Token Passing.",
        unidad: 3, orden: 162, subtema: "3.5 CSMA/CD", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "En CSMA/CD, ¿qué es 'Carrier Sense' (Detección de Portadora)?",
        opciones: { A: "Es 'escuchar' (listen) el cable (el 'carrier') *antes* de transmitir, para ver si está 'ocupado'.", B: "Es 'detectar' la colisión *después* de transmitir.", C: "Es 'evitar' la colisión.", D: "Es 'ignorar' el cable y transmitir." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'CD'. (C) es 'CA'. (D) es una mala práctica.",
        unidad: 3, orden: 163, subtema: "3.5 CSMA/CD", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "En CSMA/CD, ¿qué hace un nodo *después* de 'detectar una colisión' (CD)?",
        opciones: { A: "Sigue transmitiendo (ignora la colisión).", B: "Deja de transmitir, envía una señal 'Jam' (atasco), y espera un 'tiempo aleatorio' (Backoff) antes de reintentar.", C: "Espera a recibir el 'Token' (testigo).", D: "Envía un 'RTS/CTS'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es Token Ring. (D) es CSMA/CA.",
        unidad: 3, orden: 164, subtema: "3.5 CSMA/CD", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Por qué CSMA/CD *no* se usa en Ethernet 'Full-Duplex' (con Switches)?",
        opciones: { A: "Porque *sí* se usa.", B: "Porque en Full-Duplex hay 'caminos separados' (uno para enviar, uno para recibir), por lo que las 'colisiones' son *imposibles*.", C: "Porque Full-Duplex es 'más lento'.", D: "Porque Full-Duplex usa CSMA/CA." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso (CA es WiFi).",
        unidad: 3, orden: 165, subtema: "3.5 CSMA/CD", tituloUnidad: "Capa de enlace del modelo OSI"
    },

    // 3.6 CSMA/CA
    {
        pregunta: "¿Qué significa 'CSMA/CA'?",
        opciones: { A: "Carrier Sense Multiple Access / Collision *Avoidance* (Evasión).", B: "Carrier Sense Multiple Access / Collision *Detection* (Detección).", C: "Carrier Sense Multiple Access / Collision *Ack* (Acuse de recibo).", D: "Circuit Switching / Circuit Avoidance." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'CSMA/CD' (Ethernet). (C) y (D) son incorrectos.",
        unidad: 3, orden: 166, subtema: "3.6 CSMA/CA", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Dónde se usa 'CSMA/CA'?",
        opciones: { A: "En 'WiFi' (IEEE 802.11).", B: "En 'Ethernet Antiguo' (Topología de Bus / Hubs).", C: "En 'Ethernet Moderno' (Switches / Full-Duplex).", D: "En 'Token Ring'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) usan CSMA/CD (o ninguno). (D) usa Token Passing.",
        unidad: 3, orden: 167, subtema: "3.6 CSMA/CA", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Por qué 'CSMA/CA' (Evasión) y no 'CSMA/CD' (Detección) en WiFi?",
        opciones: { A: "Porque 'CA' es más rápido que 'CD'.", B: "Porque en el 'aire' (inalámbrico), un nodo *no puede* 'detectar' (escuchar) colisiones *mientras* está 'transmitiendo'.", C: "Porque 'CD' es más nuevo que 'CA'.", D: "Porque WiFi no tiene colisiones." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el 'problema del nodo oculto'. (A) es falso (CA es más lento). (C) es falso. (D) es falso (sí tiene).",
        unidad: 3, orden: 168, subtema: "3.6 CSMA/CA", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es el 'Problema del Nodo Oculto' (Hidden Node Problem) en WiFi?",
        opciones: { A: "Un nodo 'seguro' (encriptado).", B: "Cuando 'Nodo A' y 'Nodo C' pueden 'ver' al 'Access Point' (B), pero *no* pueden 'verse' (escucharse) *entre sí*.", C: "Un nodo 'apagado'.", D: "Un 'router' (L3)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). 'A' 'escucha' (CSMA), oye 'silencio' (no oye a C) y transmite, *colisionando* con 'C' (que hizo lo mismo). (A), (C) y (D) son falsos.",
        unidad: 3, orden: 169, subtema: "3.6 CSMA/CA", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    {
        pregunta: "¿Qué es 'RTS/CTS' (Request to Send / Clear to Send)?",
        opciones: { A: "Es el 'mecanismo' de 'CSMA/CA' (Evasión) para 'reservar' el medio y 'solucionar' el 'Problema del Nodo Oculto'.", B: "Es el 'mecanismo' de 'CSMA/CD' (Detección).", C: "Es el 'mecanismo' de 'Token Ring'.", D: "Es un 'error'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Jam/Backoff'. (C) es 'Token'. (D) es falso.",
        unidad: 3, orden: 170, subtema: "3.6 CSMA/CA", tituloUnidad: "Capa de enlace del modelo OSI"
    },
    // --- UNIDAD 4: Direccionamiento y capas superiores ---

    // 4.1 Direccionamiento IPv4
    {
        pregunta: "¿En qué 'capa' (Layer) del Modelo OSI opera el 'Direccionamiento IPv4'?",
        opciones: { A: "Capa 1 (Física).", B: "Capa 2 (Enlace de Datos).", C: "Capa 3 (Red).", D: "Capa 4 (Transporte)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). IPv4 (Internet Protocol) es el protocolo principal de la Capa de Red. (A) es L1 (bits). (B) es L2 (MAC). (D) es L4 (TCP/UDP).",
        unidad: 4, orden: 171, subtema: "4.1 Direccionamiento IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuál es la 'función' *principal* del 'Direccionamiento IPv4'?",
        opciones: { A: "Definir 'direcciones físicas' (MAC).", B: "Proporcionar 'direccionamiento lógico' (IP) y 'enrutamiento' (routing) *entre* redes.", C: "Garantizar la 'entrega confiable' (TCP).", D: "Garantizar la 'velocidad' (cableado)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es L2. (C) es L4. (D) es L1.",
        unidad: 4, orden: 172, subtema: "4.1 Direccionamiento IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "La PDU (Unidad de Datos de Protocolo) de la Capa 3 (IPv4) se llama:",
        opciones: { A: "Bit.", B: "Trama (Frame).", C: "Paquete (Packet).", D: "Segmento (Segment)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es L1. (B) es L2. (D) es L4.",
        unidad: 4, orden: 173, subtema: "4.1 Direccionamiento IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "IPv4 es un protocolo 'No Orientado a Conexión' (Connectionless) y 'No Confiable' (Unreliable). ¿Qué significa esto?",
        opciones: { A: "Significa que *sí* garantiza la entrega (Confiable).", B: "Significa que 'hace su mejor esfuerzo' (Best Effort) pero *no* garantiza la entrega (deja eso a TCP).", C: "Significa que 'establece un circuito' (Orientado a Conexión).", D: "Significa que es un protocolo 'lento'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'Conmutación de Circuitos'. (D) es falso.",
        unidad: 4, orden: 174, subtema: "4.1 Direccionamiento IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es el 'Enrutamiento' (Routing)?",
        opciones: { A: "Es el 'proceso' (hecho por 'Routers') de 'seleccionar' la 'mejor ruta' (path) para enviar 'paquetes' (IP) a través de la WAN.", B: "Es el 'proceso' (hecho por 'Switches') de enviar 'tramas' (MAC) en la LAN.", C: "Es 'convertir' bits a electricidad.", D: "Es 'gestionar' los puertos (TCP)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Conmutación' (Switching) L2. (C) es L1. (D) es L4.",
        unidad: 4, orden: 175, subtema: "4.1 Direccionamiento IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.1.1 Direcciones IPv4
    {
        pregunta: "¿Cuál es el 'tamaño' (longitud) de una 'Dirección IPv4'?",
        opciones: { A: "8 bits.", B: "32 bits.", C: "48 bits.", D: "128 bits." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es un 'byte'. (C) es una 'Dirección MAC'. (D) es una 'Dirección IPv6'.",
        unidad: 4, orden: 176, subtema: "4.1.1 Direcciones IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuál es la 'notación' estándar (legible por humanos) para una Dirección IPv4?",
        opciones: { A: "Hexadecimal (ej. 00:1A:2B:...).", B: "Decimal Punteado (Dotted Decimal) (ej. 192.168.1.1).", C: "Binario (ej. 11000000...).", D: "URL (ej. http://google.com)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'MAC'. (C) es la 'representación interna'. (D) es L7.",
        unidad: 4, orden: 177, subtema: "4.1.1 Direcciones IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "Una dirección IPv4 se divide en dos partes. ¿Cuáles son?",
        opciones: { A: "Parte 'Pública' y Parte 'Privada'.", B: "Parte 'TCP' y Parte 'UDP'.", C: "Parte 'Net-ID' (ID de Red) y Parte 'Host-ID' (ID de Host).", D: "Parte 'MAC' y Parte 'IP'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es un 'tipo' de IP, no una 'parte'. (B) es L4. (D) es L2/L3.",
        unidad: 4, orden: 178, subtema: "4.1.1 Direcciones IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es la dirección '127.0.0.1'?",
        opciones: { A: "Es la 'dirección de broadcast' (para todos).", B: "Es la 'dirección de red'.", C: "Es la 'dirección de loopback' (localhost) (para probar la red en la *propia* máquina).", D: "Es la 'dirección de Google'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'broadcast' (ej. 192.168.1.255). (B) es 'Net-ID' (ej. 192.168.1.0). (D) es falso.",
        unidad: 4, orden: 179, subtema: "4.1.1 Direcciones IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es una 'Dirección IP Privada' (Private IP)?",
        opciones: { A: "Una dirección 'única' en Internet (Pública).", B: "Una dirección 'no enrutable' en Internet (reservada para uso *interno* en LANs, ej. 192.168.x.x).", C: "Una dirección 'MAC'.", D: "Una dirección 'IPv6'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Pública'. (C) es L2. (D) es IPv6.",
        unidad: 4, orden: 180, subtema: "4.1.1 Direcciones IPv4", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.1.2 Mascaras de Red
    {
        pregunta: "¿Cuál es el 'propósito' de una 'Máscara de Red' (Subnet Mask)?",
        opciones: { A: "Es 'ocultar' (enmascarar) la dirección IP (Seguridad).", B: "Es 'separar' (distinguir) qué parte de la IP es el 'Net-ID' y qué parte es el 'Host-ID'.", C: "Es 'reemplazar' a la dirección IP.", D: "Es 'conectar' a Internet (NAT)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es NAT.",
        unidad: 4, orden: 181, subtema: "4.1.2 Mascaras de Red", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "Una máscara '255.255.255.0' (en binario) es:",
        opciones: { A: "32 ceros (00...00).", B: "32 unos (11...11).", C: "24 'unos' seguidos de 8 'ceros'.", D: "8 'unos' seguidos de 24 'ceros'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (255 = 11111111). (A) es 0.0.0.0. (B) es 255.255.255.255. (D) es 255.0.0.0.",
        unidad: 4, orden: 182, subtema: "4.1.2 Mascaras de Red", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "La máscara '255.255.255.0' también se conoce como notación 'CIDR'...",
        opciones: { A: "/8", B: "/16", C: "/24", D: "/32" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). '/24' significa que los *primeros 24 bits* son '1s' (Net-ID). (A) es 255.0.0.0. (B) es 255.255.0.0. (D) es 255.255.255.255.",
        unidad: 4, orden: 183, subtema: "4.1.2 Mascaras de Red", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cómo 'calcula' un router la 'Dirección de Red'?",
        opciones: { A: "Realiza una operación 'OR' (Lógica) entre la 'IP' y la 'Máscara'.", B: "Realiza una operación 'AND' (Lógica) entre la 'IP' y la 'Máscara'.", C: "Realiza una operación 'XOR' (Lógica) entre la 'IP' y la 'Máscara'.", D: "Solo 'adivina'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A), (C) y (D) son falsos.",
        unidad: 4, orden: 184, subtema: "4.1.2 Mascaras de Red", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "IP: 192.168.10.50. Máscara: 255.255.255.0 (/24). ¿Cuál es la 'Dirección de Red'?",
        opciones: { A: "192.168.10.0", B: "192.168.10.255", C: "192.168.0.0", D: "0.0.0.0" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). El '/24' (255.255.255) 'preserva' los primeros 3 octetos (192.168.10) y el '.0' 'borra' el último (50). (B) es la dirección de 'Broadcast'.",
        unidad: 4, orden: 185, subtema: "4.1.2 Mascaras de Red", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.2 Direccionamiento IPv6
    {
        pregunta: "¿Cuál fue la 'razón principal' para crear 'IPv6'?",
        opciones: { A: "IPv4 era 'muy rápido'.", B: "IPv4 era 'muy seguro'.", C: "El 'agotamiento' (exhaustion) de las direcciones IPv4 (solo ~4 mil millones).", D: "IPv4 era 'muy complejo' de enrutar." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es falso. (B) es falso (IPv6 es más seguro). (D) es falso (IPv6 es más simple de enrutar).",
        unidad: 4, orden: 186, subtema: "4.2 Direccionamiento IPv6", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuál es el 'tamaño' (longitud) de una 'Dirección IPv6'?",
        opciones: { A: "8 bits.", B: "32 bits.", C: "48 bits.", D: "128 bits." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es un byte. (B) es 'IPv4'. (C) es 'MAC'.",
        unidad: 4, orden: 187, subtema: "4.2 Direccionamiento IPv6", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuál es la 'notación' estándar para una Dirección IPv6?",
        opciones: { A: "Decimal Punteado (ej. 192.168.1.1).", B: "Hexadecimal (separado por 'dos puntos' ':').", C: "Binario.", D: "Texto (URL)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Ej. `2001:0db8:85a3:0000:0000:8a2e:0370:7334`). (A) es 'IPv4'. (C) es interno. (D) es L7.",
        unidad: 4, orden: 188, subtema: "4.2 Direccionamiento IPv6", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "En IPv6, ¿qué significa el 'doble dos puntos' (::)?",
        opciones: { A: "Es un 'separador' (como el '.').", B: "Es un 'error' de sintaxis.", C: "Es un 'método de compresión' para 'omitir' (reemplazar) 'grupos consecutivos de ceros'.", D: "Es la 'máscara de red'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. `...:0000:0000:8a2e...` se vuelve `...::8a2e...`). (A), (B) y (D) son falsos.",
        unidad: 4, orden: 189, subtema: "4.2 Direccionamiento IPv6", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "Una *ventaja* clave de IPv6 (además del espacio) es:",
        opciones: { A: "Ya *no* necesita 'NAT' (Network Address Translation).", B: "Ya *no* necesita 'Routers'.", C: "Ya *no* necesita 'TCP'.", D: "Ya *no* necesita 'Cables'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). NAT (la 'traducción' de IP Privada a Pública) es un 'parche' de IPv4 que IPv6 (con su vasto espacio) ya no necesita. (B), (C) y (D) son falsos.",
        unidad: 4, orden: 190, subtema: "4.2 Direccionamiento IPv6", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.3 Protocolos de transporte
    {
        pregunta: "¿En qué 'capa' (Layer) del Modelo OSI operan los 'Protocolos de Transporte'?",
        opciones: { A: "Capa 1 (Física).", B: "Capa 2 (Enlace).", C: "Capa 3 (Red).", D: "Capa 4 (Transporte)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es L1 (bits). (B) es L2 (MAC). (C) es L3 (IP).",
        unidad: 4, orden: 191, subtema: "4.3 Protocolos de transporte", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuál es la 'función' *principal* de la Capa de Transporte?",
        opciones: { A: "El 'enrutamiento' (routing) *entre redes* (L3).", B: "La 'comunicación' (multiplexación) *entre procesos* (Proceso-a-Proceso) (L4).", C: "La 'comunicación' *entre nodos* (MAC) (L2).", D: "La 'comunicación' *entre bits* (L1)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es L3. (C) es L2. (D) es L1.",
        unidad: 4, orden: 192, subtema: "4.3 Protocolos de transporte", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué mecanismo usa la Capa de Transporte para 'Multiplexar' (saber a qué 'servicio' entregar los datos)?",
        opciones: { A: "Direcciones 'MAC'.", B: "Direcciones 'IP'.", C: "Números de 'Puerto' (Port Numbers).", D: "'URLs'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (Ej. Puerto 80=HTTP, Puerto 25=Email). (A) es L2. (B) es L3. (D) es L7.",
        unidad: 4, orden: 193, subtema: "4.3 Protocolos de transporte", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuáles son los *dos* protocolos *principales* de la Capa de Transporte?",
        opciones: { A: "IP e ICMP.", B: "TCP y UDP.", C: "HTTP y FTP.", D: "Ethernet y WiFi." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son L3. (C) son L7. (D) son L1/L2.",
        unidad: 4, orden: 194, subtema: "4.3 Protocolos de transporte", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "La PDU (Unidad de Datos de Protocolo) de la Capa 4 (TCP) se llama:",
        opciones: { A: "Bit (L1).", B: "Trama (Frame) (L2).", C: "Paquete (Packet) (L3).", D: "Segmento (Segment)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (En UDP se le llama 'Datagrama'). (A), (B) y (C) son de capas inferiores.",
        unidad: 4, orden: 195, subtema: "4.3 Protocolos de transporte", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.3.1 TCP
    {
        pregunta: "¿Qué significa 'TCP' (Transmission Control Protocol)?",
        opciones: { A: "Es 'No Orientado a Conexión' y 'No Confiable'.", B: "Es 'Orientado a Conexión' y 'Confiable'.", C: "Es un protocolo de 'Capa 3' (Red).", D: "Es un protocolo de 'Capa 7' (Aplicación)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'UDP'. (C) es 'IP'. (D) es 'HTTP'.",
        unidad: 4, orden: 196, subtema: "4.3.1 TCP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es el 'Handshake de 3 Vías' (Three-Way Handshake) de TCP?",
        opciones: { A: "Es el 'proceso' (SYN, SYN-ACK, ACK) para 'establecer' una 'conexión' (circuito virtual).", B: "Es el 'proceso' para 'terminar' una conexión.", C: "Es el 'proceso' para 'enrutar' un paquete.", D: "Es el 'proceso' para 'asignar' una MAC." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es el 'Handshake de 4 Vías' (FIN). (C) es L3. (D) es L2.",
        unidad: 4, orden: 197, subtema: "4.3.1 TCP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cómo logra TCP la 'confiabilidad' (reliability)?",
        opciones: { A: "Ignorando los errores (UDP).", B: "Usando 'Números de Secuencia' (Sequence Numbers) y 'Acuses de Recibo' (ACKs).", C: "Usando 'Direcciones MAC'.", D: "Usando 'Direcciones IP'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es UDP. (C) es L2. (D) es L3.",
        unidad: 4, orden: 198, subtema: "4.3.1 TCP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es el 'Control de Flujo' (Flow Control) en TCP?",
        opciones: { A: "Es 'evitar colisiones' (CSMA).", B: "Es el 'control de congestión' (evitar saturar la *red*).", C: "Es 'evitar' que el 'emisor' 'sature' al 'receptor' (usando 'Windowing').", D: "Es 'terminar' la conexión." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es L2. (B) es 'Control de Congestión' (otra función de TCP). (D) es falso.",
        unidad: 4, orden: 199, subtema: "4.3.1 TCP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuándo se usa TCP?",
        opciones: { A: "Cuando la 'velocidad' es *más* importante que la 'confiabilidad' (ej. Streaming).", B: "Cuando la 'confiabilidad' (entrega 100% y en orden) es *más* importante que la 'velocidad' (ej. HTTP, Email).", C: "Cuando se usa 'IP'.", D: "Cuando se usa 'Ethernet'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'UDP'. (C) y (D) son irrelevantes.",
        unidad: 4, orden: 200, subtema: "4.3.1 TCP", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.3.2 UDP y SCTP
    {
        pregunta: "¿Qué significa 'UDP' (User Datagram Protocol)?",
        opciones: { A: "Es 'No Orientado a Conexión' y 'No Confiable' ('Best Effort').", B: "Es 'Orientado a Conexión' y 'Confiable' (TCP).", C: "Es un protocolo de 'Capa 3' (Red).", D: "Es un protocolo de 'Capa 7' (Aplicación)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'TCP'. (C) es 'IP'. (D) es 'HTTP'.",
        unidad: 4, orden: 201, subtema: "4.3.2 UDP y SCTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuál es la *ventaja* de 'UDP'?",
        opciones: { A: "Es 'confiable' (asegura la entrega).", B: "Es 'ordenado' (asegura el orden).", C: "Tiene 'Control de Flujo'.", D: "Es 'rápido' y tiene 'bajo overhead' (encabezado pequeño)." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son características de 'TCP', no de UDP.",
        unidad: 4, orden: 202, subtema: "4.3.2 UDP y SCTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cuándo se usa UDP?",
        opciones: { A: "En 'Email' (SMTP) y 'Web' (HTTP) (requieren confiabilidad).", B: "En 'Streaming' (Video), 'Juegos Online' y 'DNS' (requieren velocidad).", C: "Nunca, TCP siempre es mejor.", D: "Para 'transferir archivos' (FTP)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) y (D) usan 'TCP'. (C) es falso.",
        unidad: 4, orden: 203, subtema: "4.3.2 UDP y SCTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "TCP vs UDP: ¿Cuál es la diferencia?",
        opciones: { A: "TCP (Confiable, Lento, Pesado) vs UDP (No Confiable, Rápido, Ligero).", B: "TCP (Rápido, Ligero) vs UDP (Confiable, Lento).", C: "Son lo mismo.", D: "TCP (L3) vs UDP (L4)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es falso (ambos son L4).",
        unidad: 4, orden: 204, subtema: "4.3.2 UDP y SCTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es 'SCTP' (Stream Control Transmission Protocol)?",
        opciones: { A: "Es un sinónimo de 'TCP'.", B: "Es un sinónimo de 'UDP'.", C: "Es un protocolo 'híbrido' (L4) (Confiable como TCP, pero 'orientado a mensajes' como UDP).", D: "Es un protocolo 'L7'." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (Se usa en 'Telefonía IP' (VoIP)). (A) y (B) son falsos. (D) es falso.",
        unidad: 4, orden: 205, subtema: "4.3.2 UDP y SCTP", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.4 Servicios TCP/IP
    {
        pregunta: "Los 'Servicios TCP/IP' (HTTP, FTP, DNS) operan en la 'Capa de...'",
        opciones: { A: "Aplicación (Application) (L7 OSI).", B: "Transporte (L4 OSI).", C: "Red (L3 OSI).", D: "Enlace (L2 OSI)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es TCP/UDP. (C) es IP. (D) es Ethernet.",
        unidad: 4, orden: 206, subtema: "4.4 Servicios TCP/IP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Cómo 'identifica' un 'Servicio TCP/IP' su 'tráfico'?",
        opciones: { A: "Usando 'Direcciones IP' (L3).", B: "Usando 'Direcciones MAC' (L2).", C: "Usando 'Números de Puerto' (L4).", D: "Usando 'Cables Físicos' (L1)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. 80, 443, 21, 22, 25...). (A) es L3. (B) es L2. (D) es L1.",
        unidad: 4, orden: 207, subtema: "4.4 Servicios TCP/IP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "El 'Protocolo' (Servicio) y el 'Puerto' (Port) `80` se asocian con:",
        opciones: { A: "FTP (Transferencia de Archivos).", B: "SMTP (Correo Electrónico).", C: "HTTP (Web).", D: "DNS (Nombres de Dominio)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 21. (B) es 25. (D) es 53.",
        unidad: 4, orden: 208, subtema: "4.4 Servicios TCP/IP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "El 'Protocolo' (Servicio) y el 'Puerto' (Port) `443` se asocian con:",
        opciones: { A: "FTP (Transferencia de Archivos).", B: "SMTP (Correo Electrónico).", C: "HTTP (Web No Seguro).", D: "HTTPS (Web Seguro - HTTP sobre SSL/TLS)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es 21. (B) es 25. (C) es 80.",
        unidad: 4, orden: 209, subtema: "4.4 Servicios TCP/IP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "La 'arquitectura de servicios' de TCP/IP es un modelo...",
        opciones: { A: "Cliente-Servidor (Client-Server).", B: "Peer-to-Peer (P2P).", C: "Anillo (Ring).", D: "Bus (Bus)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es otro modelo (ej. BitTorrent). (C) y (D) son topologías.",
        unidad: 4, orden: 210, subtema: "4.4 Servicios TCP/IP", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.4.1 correo electrónico (Corregido de 4.3.1)
    {
        pregunta: "¿Qué 'protocolo' (servicio) se usa para 'Enviar' correo electrónico (de Cliente a Servidor, y de Servidor a Servidor)?",
        opciones: { A: "POP3", B: "IMAP", C: "SMTP (Simple Mail Transfer Protocol).", D: "HTTP" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) y (B) son para 'Recibir'. (D) es para 'Web'.",
        unidad: 4, orden: 211, subtema: "4.4.1 correo electrónico", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué 'protocolo' (servicio) se usa para 'Recibir' (descargar) correo electrónico (y *borrarlo* del servidor)?",
        opciones: { A: "POP3 (Post Office Protocol 3).", B: "IMAP (Internet Message Access Protocol).", C: "SMTP (Simple Mail Transfer Protocol).", D: "FTP (File Transfer Protocol)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) 'IMAP' lo 'sincroniza' (lo deja en el servidor). (C) es para 'Enviar'. (D) es para 'Archivos'.",
        unidad: 4, orden: 212, subtema: "4.4.1 correo electrónico", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué 'protocolo' (servicio) se usa para 'Recibir' (sincronizar) correo electrónico (y *mantenerlo* en el servidor)?",
        opciones: { A: "POP3 (Post Office Protocol 3).", B: "IMAP (Internet Message Access Protocol).", C: "SMTP (Simple Mail Transfer Protocol).", D: "FTP (File Transfer Protocol)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) 'POP3' lo 'descarga'. (C) es para 'Enviar'. (D) es para 'Archivos'.",
        unidad: 4, orden: 213, subtema: "4.4.1 correo electrónico", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "El 'Puerto' (Port) estándar para 'SMTP' es:",
        opciones: { A: "25", B: "110", C: "143", D: "80" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es POP3. (C) es IMAP. (D) es HTTP.",
        unidad: 4, orden: 214, subtema: "4.4.1 correo electrónico", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "El 'Puerto' (Port) estándar para 'POP3' es:",
        opciones: { A: "25", B: "110", C: "143", D: "80" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es SMTP. (C) es IMAP. (D) es HTTP.",
        unidad: 4, orden: 215, subtema: "4.4.1 correo electrónico", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.4.2 DNS, FTP, HTTP (Corregido de 4.3.2)
    {
        pregunta: "¿Qué 'servicio' es 'DNS' (Domain Name System)?",
        opciones: { A: "Es el 'directorio telefónico' de Internet: 'traduce' 'Nombres de Dominio' (ej. google.com) a 'Direcciones IP' (ej. 142.250.68.78).", B: "Es el 'protocolo' para 'transferir archivos' (FTP).", C: "Es el 'protocolo' para 'ver páginas web' (HTTP).", D: "Es el 'protocolo' para 'enviar correo' (SMTP)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es FTP. (C) es HTTP. (D) es SMTP.",
        unidad: 4, orden: 216, subtema: "4.4.2 DNS, FTP, HTTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué 'protocolo' (servicio) es 'HTTP' (Hypertext Transfer Protocol)?",
        opciones: { A: "Es el 'directorio telefónico' (DNS).", B: "Es el 'protocolo' para 'transferir archivos' (FTP).", C: "Es el 'protocolo' (fundación) de la 'World Wide Web' (WWW).", D: "Es el 'protocolo' para 'enviar correo' (SMTP)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es DNS. (B) es FTP. (D) es SMTP.",
        unidad: 4, orden: 217, subtema: "4.4.2 DNS, FTP, HTTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué 'protocolo' (servicio) es 'FTP' (File Transfer Protocol)?",
        opciones: { A: "Es el 'directorio telefónico' (DNS).", B: "Es el 'protocolo' (obsoleto) para 'transferir archivos' (subir/descargar).", C: "Es el 'protocolo' para 'ver páginas web' (HTTP).", D: "Es el 'protocolo' para 'enviar correo' (SMTP)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es DNS. (C) es HTTP. (D) es SMTP.",
        unidad: 4, orden: 218, subtema: "4.4.2 DNS, FTP, HTTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué 'puerto' (port) usa 'DNS'?",
        opciones: { A: "80 (HTTP).", B: "21 (FTP).", C: "53 (UDP y TCP).", D: "25 (SMTP)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es HTTP. (B) es FTP. (D) es SMTP.",
        unidad: 4, orden: 219, subtema: "4.4.2 DNS, FTP, HTTP", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Por qué 'FTP' (File Transfer Protocol) es 'complejo'?",
        opciones: { A: "Porque usa 'dos conexiones' (puertos): 'Puerto 21' (Control) y 'Puerto 20' (Datos).", B: "Porque usa 'una sola conexión' (como HTTP).", C: "Porque usa 'UDP' (no confiable).", D: "Porque usa 'DNS'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso. (C) es falso (usa TCP). (D) es irrelevante.",
        unidad: 4, orden: 220, subtema: "4.4.2 DNS, FTP, HTTP", tituloUnidad: "Direccionamiento y capas superiores"
    },

    // 4.4.3 Servicios de streaming (Corregido de 4.3.3)
    {
        pregunta: "¿Qué es un 'Servicio de Streaming'?",
        opciones: { A: "Es 'descargar' el archivo *completo* y 'luego' reproducirlo (FTP).", B: "Es 'reproducir' el medio (audio/video) *mientras* se está 'descargando' (en tiempo real).", C: "Es 'enviar' un 'email' (SMTP).", D: "Es 'ver' una 'página web' (HTTP)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es descarga progresiva. (C) es SMTP. (D) es HTTP.",
        unidad: 4, orden: 221, subtema: "4.4.3 Servicios de streaming", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "Para el 'streaming' (ej. juegos, VoIP), ¿qué protocolo de 'Capa 4' (Transporte) se prefiere?",
        opciones: { A: "TCP (Confiable, Lento).", B: "UDP (No Confiable, Rápido).", C: "IP (Capa 3).", D: "Ethernet (Capa 2)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se prefiere 'perder' un paquete (glitch) a 'esperar' (lag) por él (TCP). (A) causa 'lag'. (C) y (D) son capas incorrectas.",
        unidad: 4, orden: 222, subtema: "4.4.3 Servicios de streaming", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es 'RTP' (Real-time Transport Protocol)?",
        opciones: { A: "Es un 'protocolo de Capa 7' (Aplicación) que 'corre sobre' 'UDP' para 'añadir' 'marcas de tiempo' (timestamps) y 'orden' al streaming.", B: "Es un 'protocolo de Capa 4' (Transporte) (TCP).", C: "Es un 'protocolo de Capa 4' (Transporte) (UDP).", D: "Es un 'protocolo de Capa 3' (Red) (IP)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 223, subtema: "4.4.3 Servicios de streaming", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "¿Qué es el 'Buffering' (Búfer) en el streaming?",
        opciones: { A: "Es 'almacenar' (descargar) 'unos segundos' del video *antes* de empezar a reproducir.", B: "Es 'comprimir' el video.", C: "Es 'encriptar' el video.", D: "Es 'ignorar' el video." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Se usa para 'absorber' el 'Jitter' (variación en el retardo). (B) y (C) son otros procesos. (D) es falso.",
        unidad: 4, orden: 224, subtema: "4.4.3 Servicios de streaming", tituloUnidad: "Direccionamiento y capas superiores"
    },
    {
        pregunta: "El 'Streaming Adaptativo' (Adaptive Streaming) (ej. Netflix, HLS, DASH) ...",
        opciones: { A: "Usa 'UDP' y 'RTP' (streaming tradicional).", B: "Usa 'HTTP' (Puerto 80/443) y 'divide' el video en 'trozos' (chunks) de diferentes 'calidades'.", C: "Usa 'FTP' (Puerto 21).", D: "Usa 'SMTP' (Puerto 25)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el 'streaming moderno'. (A) es 'streaming' (VoIP). (C) y (D) son incorrectos.",
        unidad: 4, orden: 225, subtema: "4.4.3 Servicios de streaming", tituloUnidad: "Direccionamiento y capas superiores"
    }
];