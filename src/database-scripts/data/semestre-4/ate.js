// ID del curso
export const ID_ATE = "ate";

// Array de preguntas
export const preguntasTecnologiasEmergentes = [
    // --- UNIDAD 1: Análisis de Tecnologías Emergentes ---
    // 1.1 Conceptualización y contextualización de tecnologías emergentes
    {
        pregunta: "¿Qué es una 'tecnología emergente'?",
        opciones: { A: "Una tecnología que ya no se usa.", B: "Una tecnología teórica que no se puede aplicar.", C: "Una tecnología en sus primeras etapas de desarrollo, con potencial de impacto significativo.", D: "Una tecnología que es muy cara." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Se definen por su novedad y potencial de impacto. (A) es una tecnología obsoleta. (B) es incorrecto, ya que las T.E. sí tienen aplicación práctica, aunque sea inicial. (D) el costo no es la característica principal, aunque puede ser una barrera.",
        unidad: 1, orden: 1, subtema: "1.1 Conceptualización y contextualización de tecnologías emergentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál NO es una característica típica de una tecnología emergente?",
        opciones: { A: "Crecimiento rápido.", B: "Alto nivel de incertidumbre.", C: "Coherencia (ya está estandarizada).", D: "Impacto disruptivo potencial." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La *falta* de coherencia y estándares es lo habitual al inicio. (A), (B) y (D) son características definitorias de una tecnología emergente (crecimiento, incertidumbre e impacto).",
        unidad: 1, orden: 2, subtema: "1.1 Conceptualización y contextualización de tecnologías emergentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué modelo gráfico se usa comúnmente para visualizar la madurez y adopción de tecnologías emergentes?",
        opciones: { A: "El Diagrama de Venn.", B: "El 'Hype Cycle' (Ciclo de sobreexpectación) de Gartner.", C: "La Jerarquía de Chomsky.", D: "El Modelo O.S.I." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el modelo estándar de Gartner para este fin. (A) se usa para teoría de conjuntos. (C) es para lenguajes formales. (D) es un modelo de capas para redes de comunicación.",
        unidad: 1, orden: 3, subtema: "1.1 Conceptualización y contextualización de tecnologías emergentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué significa que una tecnología emergente tenga un 'impacto disruptivo'?",
        opciones: { A: "Que es difícil de usar.", B: "Que reemplaza a una tecnología o modelo de negocio existente, creando un nuevo mercado.", C: "Que solo mejora ligeramente un producto existente.", D: "Que es muy costosa de implementar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La disrupción crea un nuevo mercado. (A) y (D) se refieren al costo o dificultad, no al impacto de mercado. (C) describe una innovación 'evolutiva' o 'sustentable', no disruptiva.",
        unidad: 1, orden: 4, subtema: "1.1 Conceptualización y contextualización de tecnologías emergentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "En el 'Hype Cycle', ¿qué fase sigue al 'Pico de expectativas infladas'?",
        opciones: { A: "El 'Abismo de la desilusión'.", B: "La 'Rampa de consolidación'.", C: "El 'Lanzamiento' (Trigger).", D: "La 'Meseta de productividad'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Tras la euforia del 'pico', la realidad de los problemas de implementación lleva a esta fase. (C) es la primera fase, (B) es la 'Rampa de Iluminación' que viene después del abismo y (D) es la fase final de madurez.",
        unidad: 1, orden: 5, subtema: "1.1 Conceptualización y contextualización de tecnologías emergentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 1.2.1 Sensores
    {
        pregunta: "¿Cuál es la función principal de un 'sensor' en un sistema tecnológico?",
        opciones: { A: "Procesar datos usando algoritmos complejos.", B: "Almacenar grandes volúmenes de información.", C: "Convertir una magnitud física (ej. luz, temperatura) en una señal eléctrica (datos).", D: "Ejecutar una acción física (ej. mover un motor)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Un sensor 'siente' el mundo físico y lo traduce a datos. (A) es la función de un procesador. (B) es de una memoria. (D) es la función de un 'actuador', lo opuesto a un sensor.",
        unidad: 1, orden: 6, subtema: "1.2.1 Sensores", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de un sensor de 'movimiento'?",
        opciones: { A: "Un LED.", B: "Un acelerómetro.", C: "Una antena WiFi.", D: "Un disco duro." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Mide la aceleración y la vibración. (A) es un actuador (emite luz). (C) es un transceptor de red. (D) es un dispositivo de almacenamiento.",
        unidad: 1, orden: 7, subtema: "1.2.1 Sensores", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre un sensor 'analógico' y uno 'digital'?",
        opciones: { A: "Los analógicos son más nuevos.", B: "Los digitales no necesitan electricidad.", C: "Los analógicos dan una señal continua (voltaje variable), los digitales dan una señal discreta (0s y 1s).", D: "Los analógicos miden temperatura, los digitales miden luz." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Analógico es un rango continuo, digital es un valor discreto. (A) es falso, los analógicos son más antiguos. (B) es falso, ambos necesitan energía. (D) ambos tipos pueden medir ambas cosas, no es la diferencia.",
        unidad: 1, orden: 8, subtema: "1.2.1 Sensores", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "En el contexto de IoT, ¿qué dispositivo es lo opuesto a un sensor?",
        opciones: { A: "Un microprocesador.", B: "Un 'actuador'.", C: "Una base de datos.", D: "Un protocolo de red." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El sensor 'lee' del mundo (entrada), el actuador 'actúa' sobre el mundo (salida), como un motor. (A) procesa los datos. (C) almacena los datos. (D) es el medio de comunicación.",
        unidad: 1, orden: 9, subtema: "1.2.1 Sensores", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es la 'fusión de sensores' (sensor fusion)?",
        opciones: { A: "Cuando dos sensores se sobrecalientan y se funden.", B: "El proceso de combinar datos de múltiples sensores para obtener información más precisa o fiable.", C: "Usar solo un sensor para muchas tareas.", D: "Convertir un sensor analógico en digital." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Combina datos (ej. acelerómetro + giroscopio) para mayor precisión. (A) es una falla literal. (C) es lo opuesto. (D) es una conversión (ADC), no una fusión.",
        unidad: 1, orden: 10, subtema: "1.2.1 Sensores", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 1.2.2 Datos
    {
        pregunta: "En el contexto de tecnologías emergentes, ¿por qué se dice que los datos son 'el nuevo petróleo'?",
        opciones: { A: "Porque son caros de almacenar.", B: "Porque son un recurso crudo que, una vez procesado (analizado), genera un inmenso valor.", C: "Porque contaminan.", D: "Porque solo las grandes empresas los tienen." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La analogía se refiere a que los datos crudos (petróleo) deben ser procesados (refinados) para generar valor (gasolina/información). (A) y (D) pueden ser ciertos, pero no explican la analogía. (C) es irrelevante.",
        unidad: 1, orden: 11, subtema: "1.2.2 Datos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué término describe datos que están organizados en un formato fijo, como en una tabla de base de datos SQL?",
        opciones: { A: "Datos no estructurados.", B: "Datos semi-estructurados (ej. JSON).", C: "Datos estructurados.", D: "Datos oscuros (Dark data)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Tienen un esquema fijo (filas/columnas). (A) no tiene formato (ej. video). (B) tiene formato (ej. JSON), pero no es rígido. (D) son datos recopilados pero no utilizados.",
        unidad: 1, orden: 12, subtema: "1.2.2 Datos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de 'datos no estructurados'?",
        opciones: { A: "Una hoja de cálculo de Excel.", B: "Un archivo de audio (podcast) o un video.", C: "Una tabla de usuarios en una base de datos.", D: "Un archivo XML." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El audio o video no tienen un esquema de base de datos. (A) y (C) son datos estructurados. (D) es un dato semi-estructurado.",
        unidad: 1, orden: 13, subtema: "1.2.2 Datos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Las 'Tres V's' (o más) del 'Big Data' se refieren a:",
        opciones: { A: "Video, Voz y Vínculos.", B: "Volumen, Velocidad y Variedad.", C: "Verdad, Valentía y Victoria.", D: "Voltaje, Vatios y Vibración." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son los 3 pilares originales que definen el Big Data (gran cantidad, alta velocidad de llegada y múltiples formatos). (A), (C) y (D) son incorrectos.",
        unidad: 1, orden: 14, subtema: "1.2.2 Datos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es la 'Dataficación' (Datafication)?",
        opciones: { A: "El proceso de borrar datos.", B: "El proceso de transformar aspectos de la vida o del mundo en datos cuantificables.", C: "El proceso de encriptar datos.", D: "El proceso de vender datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es cuantificar aspectos de la vida (ej. 'likes', 'pasos', 'clics'). (A) y (C) son operaciones sobre datos, no el concepto. (D) es la monetización, una consecuencia de la dataficación.",
        unidad: 1, orden: 15, subtema: "1.2.2 Datos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 1.2.3 Redes y protocolos de comunicación
    {
        pregunta: "En comunicación, ¿qué es un 'protocolo'?",
        opciones: { A: "Un dispositivo físico de red (como un router).", B: "El cableado.", C: "Un conjunto de reglas y estándares que definen cómo se comunican los dispositivos.", D: "La velocidad de la conexión." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el 'idioma' o conjunto de reglas para la comunicación. (A) es hardware (un router). (B) es el medio físico. (D) es una característica de la conexión, no la regla.",
        unidad: 1, orden: 16, subtema: "1.2.3 Redes y protocolos de comunicación", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál de los siguientes es un protocolo ligero, popular en IoT, que utiliza un modelo de 'publicación/suscripción'?",
        opciones: { A: "HTTP (Hypertext Transfer Protocol)", B: "FTP (File Transfer Protocol)", C: "MQTT (Message Queuing Telemetry Transport)", D: "SMTP (Simple Mail Transfer Protocol)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). MQTT es el estándar de facto para IoT por ser ligero y usar pub/sub. (A), (B) y (D) son protocolos de aplicación de Internet/Web (request-response) y son más 'pesados' (verbose).",
        unidad: 1, orden: 17, subtema: "1.2.3 Redes y protocolos de comunicación", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Por qué el protocolo HTTP tradicional no siempre es ideal para dispositivos IoT (como sensores a batería)?",
        opciones: { A: "Porque HTTP no es seguro.", B: "Porque HTTP es demasiado 'pesado' (verbose) y consume mucha energía y ancho de banda.", C: "Porque HTTP solo transfiere texto.", D: "Porque HTTP es demasiado nuevo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). HTTP (request-response) tiene cabeceras grandes y consume más batería. (A) es falso (HTTPS es seguro). (C) es falso (puede transferir binarios). (D) es falso, es muy antiguo.",
        unidad: 1, orden: 18, subtema: "1.2.3 Redes y protocolos de comunicación", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué tipo de red permite que los dispositivos se conecten directamente entre sí (peer-to-peer) sin un punto central, retransmitiendo mensajes para otros?",
        opciones: { A: "Red en estrella (Star network).", B: "Red en malla (Mesh network).", C: "Red en bus (Bus network).", D: "Red de cliente-servidor." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). En una red en malla (mesh), los nodos colaboran para extender el alcance. (A) requiere un 'hub' central. (C) es una topología física lineal. (D) es un modelo de software, no de topología de red.",
        unidad: 1, orden: 19, subtema: "1.2.3 Redes y protocolos de comunicación", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué significa el término 'LPWAN'?",
        opciones: { A: "Red de Área Local de Alta Potencia.", B: "Protocolo de Acceso a Redes Personales.", C: "Red de Área Amplia y Baja Potencia (Low-Power Wide-Area Network).", D: "Red Privada de Alto Ancho de Banda." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Son redes (ej. LoRaWAN, Sigfox) para IoT que priorizan largo alcance y bajo consumo. (A), (B) y (D) son acrónimos incorrectos.",
        unidad: 1, orden: 20, subtema: "1.2.3 Redes y protocolos de comunicación", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 1.2.4 Dispositivos de cómputo y embebidos para sistemas inteligentes
    {
        pregunta: "¿Qué es un 'sistema embebido' (embedded system)?",
        opciones: { A: "Un software que se descarga de internet.", B: "Un sistema de computadora (hardware y software) diseñado para una función específica dentro de un sistema más grande.", C: "Un supercomputador en la nube.", D: "Un lenguaje de programación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una computadora dedicada (ej. en un microondas). (A) es solo software. (C) es cómputo a gran escala (Cloud). (D) es una herramienta para crear software.",
        unidad: 1, orden: 21, subtema: "1.2.4 Dispositivos de cómputo y embebidos para sistemas inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre un 'microprocesador' (MPU) y un 'microcontrolador' (MCU)?",
        opciones: { A: "El MPU es más lento que el MCU.", B: "El MPU es un cerebro (CPU), mientras que el MCU es un sistema completo en un chip (CPU, RAM, E/S).", C: "Solo los MPUs se usan en PCs.", D: "Los MCUs no se pueden programar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un MCU (ej. Arduino) es un 'System on a Chip'. Un MPU (ej. Intel Core i7) solo es la CPU y necesita componentes externos. (A) es falso, el MPU es más rápido. (D) es falso.",
        unidad: 1, orden: 22, subtema: "1.2.4 Dispositivos de cómputo y embebidos para sistemas inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es el 'Edge Computing' (Cómputo en el borde)?",
        opciones: { A: "Procesar toda la información exclusivamente en la nube (Cloud).", B: "Procesar los datos localmente en el dispositivo (o cerca de él) en lugar de enviarlos a la nube.", C: "Un estilo de programación visual.", D: "Usar computadoras con bordes afilados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'borde' (edge) es el dispositivo local; se procesa allí para reducir latencia. (A) es lo opuesto (Cloud Computing). (C) y (D) son irrelevantes.",
        unidad: 1, orden: 23, subtema: "1.2.4 Dispositivos de cómputo y embebidos para sistemas inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Plataformas como Arduino y Raspberry Pi son populares para prototipar. ¿Cuál es su principal diferencia de enfoque?",
        opciones: { A: "No hay diferencia, son idénticas.", B: "Arduino (MCU) es ideal para controlar hardware (motores, LEDs), Raspberry Pi (SBC/MPU) es una mini-computadora que corre un SO (Linux).", C: "Arduino es para la nube, Raspberry Pi es para el borde (Edge).", D: "Raspberry Pi es un sensor, Arduino es un actuador." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Arduino (MCU) es para control de hardware en tiempo real. R-Pi (SBC/MPU) es una computadora para tareas complejas. (A) es falso. (C) es incorrecto. (D) es una categorización errónea.",
        unidad: 1, orden: 24, subtema: "1.2.4 Dispositivos de cómputo y embebidos para sistemas inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es una 'TPU' (Tensor Processing Unit)?",
        opciones: { A: "Un protocolo de red para IoT.", B: "Un sensor de temperatura de alta precisión.", C: "Un tipo de memoria RAM.", D: "Hardware especializado (ASIC) diseñado por Google para acelerar cargas de trabajo de Machine Learning (IA)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). Es un Acelerador de Hardware (ASIC) para IA, optimizado para 'tensores'. (A) es un protocolo. (B) es un sensor. (C) es un componente de memoria.",
        unidad: 1, orden: 25, subtema: "1.2.4 Dispositivos de cómputo y embebidos para sistemas inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // --- UNIDAD 2: (Continuación de Tecnologías Emergentes) ---
    // 2.1 Aprendizaje automático
    {
        pregunta: "¿Qué es el 'Aprendizaje Automático' (Machine Learning)?",
        opciones: { A: "Un programa que solo sigue instrucciones explícitas.", B: "La habilidad de una máquina de aprender de los datos sin ser programada explícitamente para cada tarea.", C: "Un tipo de hardware (CPU) especializado.", D: "El proceso de almacenar datos en la nube." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un subcampo de la IA donde los algoritmos 'aprenden' patrones a partir de datos. (A) es la programación tradicional. (C) es hardware. (D) es Cloud Computing.",
        unidad: 2, orden: 26, subtema: "2.1 Aprendizaje automático", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es el 'Aprendizaje Supervisado'?",
        opciones: { A: "El algoritmo aprende sin intervención humana.", B: "El algoritmo aprende usando datos que han sido 'etiquetados' con la respuesta correcta.", C: "El algoritmo aprende encontrando patrones en datos no etiquetados.", D: "El algoritmo aprende mediante prueba y error (recompensas)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se usan 'datos etiquetados' (ej. fotos de 'perro' y 'gato'). (A) es una definición general. (C) es Aprendizaje No Supervisado. (D) es Aprendizaje por Refuerzo.",
        unidad: 2, orden: 27, subtema: "2.1 Aprendizaje automático", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es el objetivo del 'Aprendizaje No Supervisado'?",
        opciones: { A: "Predecir un valor numérico (regresión).", B: "Clasificar datos en categorías predefinidas.", C: "Encontrar estructuras o patrones ocultos en datos no etiquetados (ej. 'clustering').", D: "Tomar la mejor decisión para maximizar una recompensa." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Su tarea principal es 'agrupar' (clustering) o encontrar asociaciones. (A) y (B) son tareas de aprendizaje supervisado. (D) es aprendizaje por refuerzo.",
        unidad: 2, orden: 28, subtema: "2.1 Aprendizaje automático", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es el 'Deep Learning' (Aprendizaje Profundo)?",
        opciones: { A: "Cualquier tipo de aprendizaje automático.", B: "Un subcampo del Machine Learning que usa 'Redes Neuronales' con múltiples capas.", C: "Un método para almacenar datos en bases profundas.", D: "Aprendizaje que solo usa datos etiquetados (supervisado)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es la técnica detrás del reconocimiento avanzado de imágenes y lenguaje. (A) es demasiado general. (C) es incorrecto. (D) el Deep Learning puede ser supervisado, no supervisado o por refuerzo.",
        unidad: 2, orden: 29, subtema: "2.1 Aprendizaje automático", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Un filtro de 'spam' (correo no deseado) es un ejemplo clásico de:",
        opciones: { A: "Clasificación (Aprendizaje Supervisado).", B: "Agrupamiento (Aprendizaje No Supervisado).", C: "Aprendizaje por Refuerzo.", D: "Visión Computacional." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El algoritmo aprende de correos etiquetados como 'spam' o 'no spam' para 'clasificar' los nuevos correos. (B) buscaría grupos de correos similares sin saber qué es spam. (C) se usaría si el algoritmo recibiera 'recompensas'.",
        unidad: 2, orden: 30, subtema: "2.1 Aprendizaje automático", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.2 Datos masivos
    {
        pregunta: "¿Qué es 'Big Data' (Datos Masivos)?",
        opciones: { A: "Cualquier base de datos con más de 1000 registros.", B: "Datos que solo existen en la nube.", C: "Datos que, por su Volumen, Velocidad o Variedad, no pueden ser gestionados por sistemas tradicionales.", D: "Un sinónimo de Inteligencia Artificial." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Se define por las '3 V's' (Volumen, Velocidad, Variedad) que desbordan el software convencional. (A) es una escala muy pequeña. (B) y (D) son conceptos diferentes.",
        unidad: 2, orden: 31, subtema: "2.2 Datos masivos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Además de Volumen, Velocidad y Variedad (las 3 V's), ¿qué otra 'V' se considera crucial en Big Data?",
        opciones: { A: "Vatios (energía).", B: "Virtualización.", C: "Valor (que los datos generen valor).", D: "Vínculos (hipervínculos)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El objetivo no es solo almacenar datos, sino extraer 'Valor' de ellos. (A), (B) y (D) no son consideradas V's estándar del Big Data (aunque 'Veracidad' sí lo es).",
        unidad: 2, orden: 32, subtema: "2.2 Datos masivos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué tipo de bases de datos son comunes para gestionar Big Data debido a su flexibilidad y escalabilidad horizontal?",
        opciones: { A: "NoSQL (ej. MongoDB, Cassandra).", B: "SQL (ej. MySQL, PostgreSQL).", C: "Bases de datos de escritorio (ej. Microsoft Access).", D: "Archivos de texto (TXT)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Las BBDD NoSQL ('Not Only SQL') están diseñadas para datos no estructurados y escalado masivo. (B) son BBDD relacionales, menos flexibles para gran variedad. (C) y (D) no son escalables.",
        unidad: 2, orden: 33, subtema: "2.2 Datos masivos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es 'Apache Hadoop'?",
        opciones: { A: "Un lenguaje de programación para IA.", B: "Un sistema operativo para la nube.", C: "Un framework de software para procesar grandes conjuntos de datos de forma distribuida.", D: "Una base de datos NoSQL." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Hadoop (con HDFS y MapReduce) fue el framework pionero para procesar Big Data en clústeres. (A) y (B) son incorrectos. (D) Hadoop no es la BBDD, sino el framework que la gestiona (ej. HBase).",
        unidad: 2, orden: 34, subtema: "2.2 Datos masivos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "El procesamiento de 'streaming' (datos en tiempo real) se refiere a la 'V' de:",
        opciones: { A: "Volumen.", B: "Variedad.", C: "Veracidad.", D: "Velocidad." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). La 'Velocidad' se refiere a la alta tasa con que los datos son generados y deben ser procesados, a menudo en tiempo real (streaming). (A) es la cantidad. (B) los tipos. (C) la confianza.",
        unidad: 2, orden: 35, subtema: "2.2 Datos masivos", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.3 Ambientes inteligentes
    {
        pregunta: "¿Qué es un 'Ambiente Inteligente' (Smart Environment)?",
        opciones: { A: "Un cuarto pintado con colores relajantes.", B: "Un espacio físico (hogar, ciudad) que usa sensores, actuadores e IA para percibir y responder a las necesidades humanas.", C: "Un sistema operativo para computadoras.", D: "Un videojuego de simulación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un espacio físico 'contextualizado' y sensible. (A), (C) y (D) son irrelevantes.",
        unidad: 2, orden: 36, subtema: "2.3 Ambientes inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Una 'Smart Home' (Casa Inteligente) que ajusta la luz y temperatura automáticamente cuando llegas, es un ejemplo de:",
        opciones: { A: "Realidad Virtual.", B: "Computación en la nube.", C: "Ambiente Inteligente.", D: "Cómputo móvil." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El ambiente (casa) usa sensores (GPS, presencia) y actuadores (luces, termostato) para responder. (A), (B) y (D) son tecnologías que puede usar, pero el concepto es (C).",
        unidad: 2, orden: 37, subtema: "2.3 Ambientes inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es la 'Computación Ubicua' (o Pervasiva)?",
        opciones: { A: "El concepto de 'computadoras en todas partes', integradas invisiblemente en el entorno.", B: "Usar la computadora solo en la oficina.", C: "Un tipo de supercomputadora.", D: "Una red social." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es la idea (propuesta por Mark Weiser) de que la tecnología 'desaparece' en el entorno. Es la base de los ambientes inteligentes. (B) es lo opuesto. (C) y (D) son incorrectos.",
        unidad: 2, orden: 38, subtema: "2.3 Ambientes inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "La capacidad de un ambiente inteligente para saber quién eres, dónde estás y qué estás haciendo, se llama:",
        opciones: { A: "Eficiencia energética.", B: "Conciencia del Contexto (Context-Awareness).", C: "Procesamiento de Big Data.", D: "Cómputo en la nube." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La 'Conciencia del Contexto' (identidad, ubicación, tiempo, actividad) es la clave para que el ambiente pueda tomar decisiones relevantes e 'inteligentes'.",
        unidad: 2, orden: 39, subtema: "2.3 Ambientes inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es la tecnología base que permite a los ambientes inteligentes 'sentir' el entorno?",
        opciones: { A: "Bases de datos SQL.", B: "Redes 5G.", C: "El Internet de las Cosas (IoT) y los sensores.", D: "Algoritmos de ordenamiento." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Los sensores (IoT) son los 'sentidos' del ambiente (temperatura, luz, movimiento) y los actuadores son las 'manos'. (B) es la red, (A) y (D) son software no relacionado.",
        unidad: 2, orden: 40, subtema: "2.3 Ambientes inteligentes", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.4 Cómputo móvil y vestible
    {
        pregunta: "¿Qué es el 'Cómputo Vestible' (Wearable Computing)?",
        opciones: { A: "Llevar una laptop en una mochila.", B: "Dispositivos computacionales diseñados para ser usados *sobre* o *incorporados* en el cuerpo humano.", C: "Software que se ejecuta en un servidor.", D: "Una funda decorativa para el smartphone." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La clave es que el dispositivo es parte de la vestimenta o un accesorio (ej. smartwatch, gafas). (A) es cómputo 'portable', no 'vestible'. (C) y (D) son incorrectos.",
        unidad: 2, orden: 41, subtema: "2.4 Cómputo móvil y vestible", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es una de las principales restricciones de diseño en el cómputo móvil y vestible?",
        opciones: { A: "La falta de potencia de procesamiento.", B: "El consumo de energía y la duración de la batería.", C: "La dificultad para conectarse a WiFi.", D: "La falta de interés de los usuarios." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Dado su pequeño tamaño, la batería es el recurso más escaso y su gestión es crítica. (A) es cada vez menor. (C) no es la principal restricción.",
        unidad: 2, orden: 42, subtema: "2.4 Cómputo móvil y vestible", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Un 'Smartwatch' (reloj inteligente) es un ejemplo de:",
        opciones: { A: "Realidad Virtual.", B: "Cómputo vestible (Wearable).", C: "Supercomputadora.", D: "Sistema embebido de un coche." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un dispositivo computacional diseñado para ser usado en la muñeca. (A), (C) y (D) son categorías incorrectas.",
        unidad: 2, orden: 43, subtema: "2.4 Cómputo móvil y vestible", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "En la Interacción Humano-Computadora (HCI) de los 'wearables', ¿qué es 'glanceability' (visualización rápida)?",
        opciones: { A: "La capacidad de la pantalla de brillar mucho.", B: "La capacidad de un dispositivo de ser usado por 10 horas.", C: "La capacidad de obtener información de un dispositivo con una mirada muy breve (1-2 segundos).", D: "Un tipo de sensor de movimiento." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). La información en un wearable debe ser 'glanceable' (visible de un vistazo), ya que el usuario no le dedicará atención prolongada, como sí lo haría con un móvil.",
        unidad: 2, orden: 44, subtema: "2.4 Cómputo móvil y vestible", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre Cómputo Móvil (ej. smartphone) y Cómputo Vestible (ej. smartwatch)?",
        opciones: { A: "Los móviles no tienen sensores, los wearables sí.", B: "Los wearables son para interacción continua/pasiva; los móviles para interacción activa/enfocada.", C: "Los wearables no se conectan a internet.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Un wearable está 'siempre puesto' (pasivo), mientras que un móvil se saca 'a propósito' (activo). (A) es falso, los móviles tienen muchos sensores. (C) es falso.",
        unidad: 2, orden: 45, subtema: "2.4 Cómputo móvil y vestible", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.5 Cómputo en la nube
    {
        pregunta: "¿Qué es el 'Cómputo en la Nube' (Cloud Computing)?",
        opciones: { A: "Almacenar archivos en una computadora personal.", B: "La entrega de servicios de cómputo (servidores, almacenamiento, IA) a través de Internet.", C: "Un tipo de red WiFi.", D: "El pronóstico del clima." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un modelo de 'pago por uso' para recursos de cómputo bajo demanda. (A) es almacenamiento local. (C) y (D) son irrelevantes.",
        unidad: 2, orden: 46, subtema: "2.5 Cómputo en la nube", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué significa 'SaaS' (Software as a Service)?",
        opciones: { A: "Proveer al usuario de hardware (VMs) en la nube.", B: "Proveer una plataforma (SO, BBDD) para que el usuario desarrolle.", C: "Proveer una aplicación de software completa que el usuario consume (ej. Gmail, Netflix).", D: "Un estándar de seguridad." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es el software listo para usar. (A) es IaaS (Infraestructura). (B) es PaaS (Plataforma).",
        unidad: 2, orden: 47, subtema: "2.5 Cómputo en la nube", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Cuando contratas una máquina virtual (VM) en la nube para instalar tu propio SO y aplicaciones, estás usando:",
        opciones: { A: "IaaS (Infrastructure as a Service)", B: "PaaS (Platform as a Service)", C: "SaaS (Software as a Service)", D: "Edge Computing" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Estás rentando la 'Infraestructura' (servidor virtual). (B) sería rentar la BBDD o el entorno de desarrollo. (C) sería rentar la app final.",
        unidad: 2, orden: 48, subtema: "2.5 Cómputo en la nube", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué significa 'PaaS' (Platform as a Service)?",
        opciones: { A: "Rentar máquinas virtuales.", B: "Rentar una aplicación final como Gmail.", C: "Rentar un entorno de desarrollo y ejecución (SO, BBDD, servidor web) sin gestionar el hardware subyacente.", D: "Un protocolo de red." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). PaaS (ej. Heroku, Google App Engine) te permite desplegar tu código sin preocuparte por los servidores. (A) es IaaS. (B) es SaaS.",
        unidad: 2, orden: 49, subtema: "2.5 Cómputo en la nube", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de la 'elasticidad' en la nube?",
        opciones: { A: "Que los cables de red son flexibles.", B: "La capacidad de escalar automáticamente los recursos (hacia arriba o abajo) según la demanda.", C: "Que es más barato.", D: "Que es más seguro." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La elasticidad permite (ej. a Netflix) manejar picos de demanda (viernes en la noche) sin pagar por esos servidores el lunes en la mañana. (C) y (D) son ventajas, pero no definen la elasticidad.",
        unidad: 2, orden: 50, subtema: "2.5 Cómputo en la nube", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.6 Internet de las cosas
    {
        pregunta: "¿Qué es el 'Internet de las Cosas' (IoT)?",
        opciones: { A: "Una red social para objetos.", B: "La red de dispositivos físicos (cosas) con sensores, software y conectividad para intercambiar datos por Internet.", C: "Un sinónimo de WiFi.", D: "Comprar cosas por internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es interconectar objetos cotidianos (refrigeradores, focos, coches) a Internet. (A) es una analogía. (C) es una tecnología de red. (D) es E-commerce.",
        unidad: 2, orden: 51, subtema: "2.6 Internet de las cosas", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es considerado el mayor desafío o riesgo del IoT?",
        opciones: { A: "El costo de los dispositivos.", B: "La seguridad y la privacidad, debido a la gran cantidad de dispositivos conectados.", C: "La falta de velocidad de Internet.", D: "Que los dispositivos son feos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Cada dispositivo IoT es un punto potencial de ataque o espionaje si no se asegura correctamente. (A) y (C) son desafíos técnicos, pero la seguridad es el mayor riesgo.",
        unidad: 2, orden: 52, subtema: "2.6 Internet de las cosas", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cómo se relaciona el IoT con el 'Big Data'?",
        opciones: { A: "No tienen relación.", B: "Los millones de dispositivos IoT *generan* el enorme volumen y velocidad de datos (Big Data) que debe ser analizado.", C: "IoT es una forma de almacenar Big Data.", D: "Big Data es el protocolo que usa IoT." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). IoT es una de las principales fuentes de generación de Big Data (datos de sensores). (A), (C) y (D) son incorrectos.",
        unidad: 2, orden: 53, subtema: "2.6 Internet de las cosas", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Un termostato inteligente (como Nest) que se conecta a Internet para ser controlado remotamente, es un ejemplo de:",
        opciones: { A: "Un dispositivo IoT.", B: "Un microprocesador.", C: "Un protocolo de red.", D: "Realidad Virtual." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es una 'cosa' (termostato) conectada a Internet para intercambiar datos y ser controlada. (B), (C) y (D) son conceptos distintos.",
        unidad: 2, orden: 54, subtema: "2.6 Internet de las cosas", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué es 'IIoT' (Industrial Internet of Things)?",
        opciones: { A: "IoT para uso personal en casa.", B: "La aplicación de IoT en entornos industriales (fábricas, logística) para optimizar procesos.", C: "Un protocolo de seguridad.", D: "IoT que no usa internet." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el IoT aplicado a la industria (Industria 4.0), enfocado en eficiencia y mantenimiento predictivo. (A) es IoT de consumo. (C) y (D) son incorrectos.",
        unidad: 2, orden: 55, subtema: "2.6 Internet de las cosas", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.7 Realidad Virtual
    {
        pregunta: "¿Qué es la 'Realidad Virtual' (VR)?",
        opciones: { A: "Proyectar imágenes sobre el mundo real.", B: "Una tecnología que crea una experiencia de inmersión total, reemplazando el mundo real por uno digital.", C: "Un videojuego en un monitor estándar.", D: "Un sensor de movimiento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La VR 'engaña' a los sentidos para hacerte sentir que estás en otro lugar. (A) es Realidad Aumentada (AR). (C) no es inmersivo.",
        unidad: 2, orden: 56, subtema: "2.7 Realidad Virtual", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué hardware es esencial para la experiencia de Realidad Virtual inmersiva?",
        opciones: { A: "Un mouse y un teclado.", B: "Un 'Head-Mounted Display' (HMD) o visor/gafas de VR.", C: "Un proyector.", D: "Un smartphone." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El HMD (ej. Oculus Rift, HTC Vive) es el dispositivo que bloquea la visión del mundo real y muestra el mundo virtual. (D) puede usarse, pero (B) es el componente esencial.",
        unidad: 2, orden: 57, subtema: "2.7 Realidad Virtual", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "El término 'inmersión' en VR se refiere a:",
        opciones: { A: "Mojar el dispositivo.", B: "La sensación psicológica de 'estar presente' dentro del ambiente virtual.", C: "La alta resolución de la pantalla.", D: "El precio del dispositivo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La 'inmersión' (o 'presencia') es el objetivo de la VR: hacer que el usuario sienta que realmente está allí. (C) ayuda, pero no es la definición.",
        unidad: 2, orden: 58, subtema: "2.7 Realidad Virtual", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es uno de los principales desafíos de la VR que causa malestar físico (mareos) en algunos usuarios?",
        opciones: { A: "El bajo brillo de la pantalla.", B: "El 'Motion Sickness' (Cinetosis), causado por la desconexión entre el movimiento visual y el oído interno.", C: "El exceso de cables.", D: "El sonido de baja calidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Ocurre cuando los ojos (en la VR) dicen 'me estoy moviendo' pero el cuerpo (oído interno) dice 'estoy quieto', causando mareo. (A), (C) y (D) son problemas técnicos, pero no causan mareo.",
        unidad: 2, orden: 59, subtema: "2.7 Realidad Virtual", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Las simulaciones de entrenamiento (ej. cirugía, vuelo, emergencias) son un uso importante de la VR porque:",
        opciones: { A: "Son más divertidas que los juegos.", B: "Permiten practicar en un entorno seguro y repetible sin riesgo real.", C: "Son la única aplicación posible.", D: "Funcionan sin electricidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La VR permite simular escenarios peligrosos o costosos (ej. un incendio) de forma segura. (A) es subjetivo. (C) es falso. (D) es falso.",
        unidad: 2, orden: 60, subtema: "2.7 Realidad Virtual", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.8 Realidad aumentada
    {
        pregunta: "¿Qué es la 'Realidad Aumentada' (AR)?",
        opciones: { A: "Reemplazar totalmente el mundo real por uno virtual.", B: "Superponer información digital (imágenes, texto) sobre la vista del mundo real.", C: "Una versión mejorada de Internet.", D: "Un tipo de sensor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La AR 'aumenta' la realidad, no la reemplaza. (A) es la definición de Realidad Virtual (VR). (C) y (D) son incorrectos.",
        unidad: 2, orden: 61, subtema: "2.8 Realidad aumentada", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia clave entre Realidad Aumentada (AR) y Realidad Virtual (VR)?",
        opciones: { A: "No hay diferencia.", B: "La VR usa gafas, la AR no.", C: "La VR te sumerge y reemplaza la realidad; la AR superpone datos sobre tu realidad existente.", D: "La AR es para juegos, la VR para trabajo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). VR (Virtual) = Reemplaza. AR (Aumentada) = Complementa. (B) es falso (ej. HoloLens son gafas de AR). (D) es falso, ambos tienen ambos usos.",
        unidad: 2, orden: 62, subtema: "2.8 Realidad aumentada", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "El juego 'Pokémon GO', donde ves a los personajes en el mundo real a través de tu móvil, es un ejemplo de:",
        opciones: { A: "Realidad Aumentada (AR).", B: "Realidad Virtual (VR).", C: "Internet de las Cosas (IoT).", D: "Big Data." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Superpone una imagen digital (Pokémon) sobre la vista del mundo real (capturada por la cámara). (B) requeriría un visor que bloquee el mundo.",
        unidad: 2, orden: 63, subtema: "2.8 Realidad aumentada", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "Una aplicación de AR que reconoce un código QR o una imagen específica (un 'marcador') para mostrar un modelo 3D, se llama:",
        opciones: { A: "AR basada en ubicación.", B: "AR sin marcadores (Markerless AR).", C: "AR basada en marcadores (Marker-based AR).", D: "Realidad Virtual." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La AR 'basada en marcadores' necesita una imagen o patrón visual específico para 'anclar' el contenido digital. (B) usa el reconocimiento del entorno (SLAM).",
        unidad: 2, orden: 64, subtema: "2.8 Realidad aumentada", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "La tecnología que permite a la AR 'sin marcadores' (markerless) entender la geometría del espacio (pisos, paredes) se llama:",
        opciones: { A: "GPS.", B: "SLAM (Simultaneous Localization and Mapping).", C: "MQTT.", D: "HTML." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). SLAM es el algoritmo que permite al dispositivo (ej. móvil) construir un mapa del entorno y rastrear su propia posición dentro de él, permitiendo 'colocar' objetos 3D.",
        unidad: 2, orden: 65, subtema: "2.8 Realidad aumentada", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    // 2.9 Visión computacional
    {
        pregunta: "¿Qué es la 'Visión Computacional' (Computer Vision)?",
        opciones: { A: "Un campo de la IA que busca que las computadoras 'vean' e interpreten el mundo visual (imágenes y videos).", B: "Un monitor con alta resolución.", C: "Un tipo de gafas de Realidad Virtual.", D: "Un programa para editar fotos (como Photoshop)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es el campo que busca replicar la visión humana en las máquinas. (B) y (C) son hardware. (D) es una herramienta, no la ciencia en sí.",
        unidad: 2, orden: 66, subtema: "2.9 Visión computacional", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "El 'Reconocimiento Facial' (identificar una cara) es una aplicación de:",
        opciones: { A: "Big Data.", B: "Computación en la nube.", C: "Visión Computacional.", D: "Internet de las Cosas." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es una tarea clásica de la Visión Computacional, que a menudo usa Deep Learning. (A), (B) y (D) son tecnologías relacionadas pero no la disciplina en sí.",
        unidad: 2, orden: 67, subtema: "2.9 Visión computacional", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Clasificación de Imagen' y 'Detección de Objetos'?",
        opciones: { A: "No hay diferencia.", B: "Clasificación dice 'qué hay' (ej. 'gato'); Detección dice 'qué hay y dónde' (ej. 'gato' en este recuadro).", C: "Clasificación es para fotos, Detección es para videos.", D: "Clasificación la hacen humanos, Detección la hacen máquinas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Clasificación asigna una etiqueta a toda la imagen. Detección de Objetos localiza (con un 'bounding box') múltiples objetos dentro de la imagen.",
        unidad: 2, orden: 68, subtema: "2.9 Visión computacional", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué tecnología de Aprendizaje Automático revolucionó la Visión Computacional y ahora domina sus tareas?",
        opciones: { A: "Bases de datos SQL.", B: "Redes Neuronales Convolucionales (CNN) - (Deep Learning).", C: "Algoritmos de ordenamiento.", D: "Sistemas Expertos (IA tradicional)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las CNNs son un tipo de arquitectura de Deep Learning específicamente diseñada para procesar datos en forma de cuadrícula (como las imágenes), superando a todos los métodos anteriores.",
        unidad: 2, orden: 69, subtema: "2.9 Visión computacional", tituloUnidad: "Análisis de Tecnologías EmergENTES"
    },
    {
        pregunta: "En los coches autónomos, la Visión Computacional se usa principalmente para:",
        opciones: { A: "Poner música.", B: "Detectar carriles, peatones, señales de tráfico y otros vehículos.", C: "Calcular la ruta más rápida (GPS).", D: "Conectarse a la nube." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La VC es el 'ojo' del coche autónomo, permitiéndole entender su entorno inmediato. (A) es entretenimiento. (C) es tarea del GPS/mapas. (D) es conectividad.",
        unidad: 2, orden: 70, subtema: "2.9 Visión computacional", tituloUnidad: "Análisis de Tecnologías Emergentes"
    },
    
];