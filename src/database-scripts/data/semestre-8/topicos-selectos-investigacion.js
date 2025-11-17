// ID del curso
export const ID_TOPICOS_INVESTIGACION = "topicos-selectos-investigacion";

// Array de preguntas (Comenzando desde la pregunta 1)
export const preguntasTopicosInvestigacion = [
    // --- UNIDAD 1: Proceso de investigación ---

    // 1.1 Las fases del método científico (Tema independiente)
    {
        pregunta: "¿Qué es el Método Científico?",
        opciones: { A: "Un conjunto de creencias personales (Subjetivo).", B: "Un procedimiento sistemático y riguroso para adquirir conocimiento basado en la observación y la experimentación.", C: "Una técnica de marketing.", D: "Un conjunto de reglas de código de software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Método Científico busca la objetividad y la replicabilidad del conocimiento.",
        unidad: 1, orden: 1, subtema: "1.1 Las fases del método científico", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Cuál es la primera fase del Método Científico?",
        opciones: { A: "Formulación de leyes.", B: "Observación y Formulación de Preguntas/Problemas.", C: "Conclusión final.", D: "Publicación del artículo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El proceso inicia al detectar un fenómeno interesante o un problema que requiere explicación.",
        unidad: 1, orden: 2, subtema: "1.1 Las fases del método científico", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "La Hipótesis (tercera fase) se define como:",
        opciones: { A: "La prueba experimental final.", B: "Una respuesta tentativa y contrastable (falsable) al problema planteado (una suposición educada).", C: "La observación inicial.", D: "La recolección de datos en bruto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Hipótesis guía el diseño del experimento y debe poder ser refutada o confirmada.",
        unidad: 1, orden: 3, subtema: "1.1 Las fases del método científico", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Qué fase del Método Científico implica comparar los resultados obtenidos con la Hipótesis inicial?",
        opciones: { A: "Diseño experimental (Previo).", B: "Análisis de Resultados y Conclusiones.", C: "Observación (Inicial).", D: "Publicación ciega." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Se evalúa si los datos soportan o refutan la Hipótesis para extraer conocimiento.",
        unidad: 1, orden: 4, subtema: "1.1 Las fases del método científico", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "La replicabilidad de los experimentos es una característica fundamental del Método Científico porque...",
        opciones: { A: "Impide la publicación.", B: "Asegura la fiabilidad y validez del conocimiento generado (otros científicos deben obtener los mismos resultados).", C: "Limita la investigación.", D: "Depende de la creencia personal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La replicabilidad garantiza que los hallazgos no fueron producto del azar o del sesgo.",
        unidad: 1, orden: 5, subtema: "1.1 Las fases del método científico", tituloUnidad: "Proceso de investigación"
    },

    // 1.2 La formulación del protocolo de investigación (Tema independiente)
    {
        pregunta: "¿Qué es un Protocolo de Investigación?",
        opciones: { A: "El artículo científico final.", B: "Un documento detallado que describe la planeación (objetivos, metodología, recursos, ética) de un proyecto de investigación antes de su ejecución.", C: "Una lista de preguntas informales.", D: "La conclusión final del trabajo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Sirve como guía y marco de referencia para la ejecución del estudio.",
        unidad: 1, orden: 6, subtema: "1.2 La formulación del protocolo de investigación", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "El Protocolo debe incluir la sección de...",
        opciones: { A: "Ganancias financieras del investigador.", B: "Marco Teórico (Revisión de la literatura y estado del arte).", C: "El código fuente completo.", D: "Opiniones personales sin soporte." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Marco Teórico justifica la investigación mostrando las brechas (gaps) de conocimiento existentes.",
        unidad: 1, orden: 7, subtema: "1.2 La formulación del protocolo de investigación", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Cuál es el propósito principal de formular un Protocolo?",
        opciones: { A: "Impedir la investigación.", B: "Asegurar la validez, rigor metodológico y viabilidad del estudio antes de gastar recursos.", C: "Hacer el trabajo más largo (Burocracia).", D: "Limitar la creatividad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un protocolo bien hecho reduce el riesgo de errores costosos durante la ejecución.",
        unidad: 1, orden: 8, subtema: "1.2 La formulación del protocolo de investigación", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "La sección de Metodología en el Protocolo debe especificar...",
        opciones: { A: "Solo la conclusión deseada.", B: "El diseño experimental (variables, muestras, instrumentos de medición) y los procedimientos de análisis estadístico.", C: "Las opiniones subjetivas.", D: "La fecha de la siguiente publicación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La metodología es la hoja de ruta que garantiza que los datos recolectados respondan a la Hipótesis.",
        unidad: 1, orden: 9, subtema: "1.2 La formulación del protocolo de investigación", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Qué apartado del Protocolo es esencial si la investigación involucra seres humanos?",
        opciones: { A: "La lista de libros.", B: "Consideraciones Éticas (Consentimiento informado, Privacidad, Manejo de riesgos).", C: "La velocidad de cómputo.", D: "El diseño de la portada." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La revisión de Comités de Ética garantiza el cumplimiento de principios fundamentales.",
        unidad: 1, orden: 10, subtema: "1.2 La formulación del protocolo de investigación", tituloUnidad: "Proceso de investigación"
    },

    // 1.3 Calidad y ética en las publicaciones científicas (Tema independiente)
    {
        pregunta: "¿Qué es el Peer Review (Revisión por Pares) en publicaciones?",
        opciones: { A: "La publicación directa sin filtro.", B: "Un proceso de evaluación crítica por expertos (pares) en el mismo campo para determinar la calidad, rigor y relevancia del manuscrito.", C: "Una entrevista con el autor.", D: "La medición de la velocidad de la revista." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el mecanismo principal para garantizar la calidad y credibilidad del conocimiento científico.",
        unidad: 1, orden: 11, subtema: "1.3 Calidad y ética en las publicaciones científicas", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Cuál es el principio ético violado por el Plagio?",
        opciones: { A: "La honestidad científica al presentar ideas de otros como propias (Atribución correcta).", B: "La replicabilidad del experimento.", C: "La financianción del proyecto.", D: "La redacción clara." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El plagio socava la confianza en el autor y en el proceso científico.",
        unidad: 1, orden: 12, subtema: "1.3 Calidad y ética en las publicaciones científicas", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "La Falsificación o Fabricación de Datos se considera la violación ética más grave porque...",
        opciones: { A: "Solo afecta el diseño de la portada.", B: "Distorsiona la verdad científica, engaña a la comunidad y puede llevar a decisiones erróneas o peligrosas.", C: "Es difícil de detectar (Falso).", D: "No afecta el Peer Review." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Comprometer la integridad de la ciencia misma y tiene consecuencias reales (mala calidad).",
        unidad: 1, orden: 13, subtema: "1.3 Calidad y ética en las publicaciones científicas", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Qué debe garantizar una revista de alta calidad en cuanto al acceso a los datos del estudio?",
        opciones: { A: "La prohibición total de acceso.", B: "La Transparencia y Disponibilidad de los datos en bruto (Open Data) para permitir la replicabilidad.", C: "La eliminación de datos después de la publicación.", D: "La protección absoluta del autor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La apertura de datos es una tendencia de calidad que aumenta la confianza y el uso secundario de la información.",
        unidad: 1, orden: 14, subtema: "1.3 Calidad y ética en las publicaciones científicas", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "El Conflicto de Intereses (ej. financiamiento de la investigación por una empresa que se beneficia de los resultados) debe ser...",
        opciones: { A: "Ocultado para no sesgar la revisión.", B: "Declarado por el autor de forma transparente en el manuscrito.", C: "Ignorado si el autor es famoso.", D: "Eliminado de la lista de autores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La declaración de conflictos no es mala en sí misma, pero su ocultamiento es una falta grave de ética.",
        unidad: 1, orden: 15, subtema: "1.3 Calidad y ética en las publicaciones científicas", tituloUnidad: "Proceso de investigación"
    },

    // 1.4 Reglas básicas de redacción de documentos científicos/técnicos (Tema independiente)
    {
        pregunta: "¿Qué estructura general sigue la mayoría de documentos científicos y técnicos?",
        opciones: { A: "Novela romántica (Narrativa libre).", B: "IMRAD (Introducción, Métodos, Resultados y Discusión).", C: "Ensayo filosófico (Sin datos).", D: "Lista aleatoria de ideas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). IMRAD es la estructura estándar que asegura el rigor y la claridad en la comunicación científica.",
        unidad: 1, orden: 16, subtema: "1.4 Reglas básicas de redacción de documentos científicos/técnicos", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "La sección de Introducción en un documento científico debe...",
        opciones: { A: "Describir todos los resultados en detalle.", B: "Establecer el contexto, justificar la investigación (Brecha de conocimiento) y presentar los Objetivos/Hipótesis.", C: "Presentar tablas y gráficas complejas.", D: "Ser la sección más corta (Falso)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La introducción responde al Porqué y al Qué se investigó.",
        unidad: 1, orden: 17, subtema: "1.4 Reglas básicas de redacción de documentos científicos/técnicos", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Qué característica del lenguaje es fundamental en la redacción científica?",
        opciones: { A: "La ambigüedad y subjetividad.", B: "La Claridad, Precisión y Objetividad (Evitar adjetivos excesivos o juicios de valor).", C: "El uso de jerga informal.", D: "La omisión de detalles metodológicos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El lenguaje debe ser un vehículo transparente para los datos y las conclusiones.",
        unidad: 1, orden: 18, subtema: "1.4 Reglas básicas de redacción de documentos científicos/técnicos", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "La Regla de Oro para el uso de Tablas y Figuras es...",
        opciones: { A: "Poner solo las figuras más bonitas.", B: "Deben ser Auto-explicativas (Entendibles sin necesidad de leer el texto completo).", C: "Ser ignoradas en el texto.", D: "Usar la menor cantidad posible de leyendas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Títulos, leyendas y unidades deben ser completas para que el lector pueda interpretar la evidencia rápidamente.",
        unidad: 1, orden: 19, subtema: "1.4 Reglas básicas de redacción de documentos científicos/técnicos", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Cuál es el propósito del Resumen (Abstract) en un documento?",
        opciones: { A: "Ser más largo que la discusión.", B: "Proporcionar una descripción concisa (máx. 250 palabras) del objetivo, métodos, resultados clave y conclusión para que el lector decida si lee el resto.", C: "Ocultar los resultados importantes.", D: "Ser escrito solo después de la introducción." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Resumen es la carta de presentación de la investigación y se escribe al final del trabajo.",
        unidad: 1, orden: 20, subtema: "1.4 Reglas básicas de redacción de documentos científicos/técnicos", tituloUnidad: "Proceso de investigación"
    },

    // 1.5 Fuentes de información para la investigación científica (Tema independiente)
    {
        pregunta: "¿Qué criterio debe priorizar un investigador al seleccionar fuentes de información?",
        opciones: { A: "La facilidad de encontrarlas en Google.", B: "La Fiabilidad, Validez y Relevancia académica (Fuentes primarias y arbitradas).", C: "El diseño de la página web (Estética).", D: "Que el autor sea amigo del investigador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las fuentes deben haber pasado por un filtro de calidad (Peer Review) para ser confiables.",
        unidad: 1, orden: 21, subtema: "1.5 Fuentes de información para la investigación científica", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Cuál es el propósito de la Revisión de Literatura al usar estas fuentes?",
        opciones: { A: "Demostrar que el investigador es el único experto.", B: "Establecer el estado del arte, identificar la brecha de conocimiento (gap) y justificar la necesidad del estudio.", C: "Copiar ideas sin citar.", D: "Evitar la experimentación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La revisión es el fundamento de la Introducción y la Metodología.",
        unidad: 1, orden: 22, subtema: "1.5 Fuentes de información para la investigación científica", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Qué distingue a una Fuente Primaria de una Secundaria?",
        opciones: { A: "La Fuente Secundaria es más antigua.", B: "La Fuente Primaria presenta datos originales (Artículos, Tesis); la Secundaria analiza o resume esos datos (Libros de texto, Revisiones).", C: "La Fuente Primaria es siempre un libro.", D: "La Fuente Secundaria es más fiable." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La investigación suele priorizar fuentes primarias para trabajar con la evidencia directa.",
        unidad: 1, orden: 23, subtema: "1.5 Fuentes de información para la investigación científica", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "¿Cuál es el riesgo principal de utilizar fuentes de información no arbitradas (no revisadas por pares)?",
        opciones: { A: "Son demasiado largas.", B: "La calidad, validez y rigor metodológico del trabajo no están garantizados (Bajo control de calidad).", C: "El acceso es muy caro.", D: "La replicabilidad es fácil." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La falta de revisión por pares aumenta la probabilidad de errores, sesgos o conclusiones sin soporte.",
        unidad: 1, orden: 24, subtema: "1.5 Fuentes de información para la investigación científica", tituloUnidad: "Proceso de investigación"
    },
    {
        pregunta: "La Vigencia de la fuente es crítica en campos de rápido cambio como la Ingeniería de Software porque...",
        opciones: { A: "Las ideas antiguas son siempre mejores.", B: "Los datos y tecnologías obsoletos pueden llevar a Hipótesis irrelevantes o falsas (El estado del arte cambia rápidamente).", C: "El costo es mayor.", D: "La replicabilidad es imposible." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). En áreas tecnológicas, es vital basar el estudio en los avances más recientes.",
        unidad: 1, orden: 25, subtema: "1.5 Fuentes de información para la investigación científica", tituloUnidad: "Proceso de investigación"
    },

    // 1.5.1 Artículos científicos (Tema independiente)
    {
        pregunta: "¿Cuál es la principal función de un Artículo Científico Arbitrado?",
        opciones: { A: "Ser la principal fuente de entretenimiento.", B: "Comunicar hallazgos originales, metodología y conclusiones validadas por pares (Peer-reviewed).", C: "Servir solo como libro de texto.", D: "Publicar opiniones subjetivas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Son la forma más rigurosa y actualizada de comunicación del conocimiento científico de vanguardia.",
        unidad: 1, orden: 26, subtema: "1.5.1 Artículos científicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "La calidad de un Artículo Científico se mide por...",
        opciones: { A: "Su tamaño en páginas.", B: "El rigor metodológico, la validez interna/externa y el número de citas recibidas (Factor de Impacto de la revista).", C: "El color de la portada.", D: "La velocidad de descarga." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las citas y el Factor de Impacto indican la relevancia del trabajo en la comunidad.",
        unidad: 1, orden: 27, subtema: "1.5.1 Artículos científicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "¿Qué sección de un Artículo es la más crítica para evaluar su replicabilidad?",
        opciones: { A: "El Resumen (Abstract).", B: "La sección de Métodos (Debe detallar los procedimientos con suficiente precisión).", C: "Las Referencias.", D: "La Discusión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Sin una descripción clara y completa de la Metodología, el experimento no puede ser replicado.",
        unidad: 1, orden: 28, subtema: "1.5.1 Artículos científicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Los Artículos científicos se consideran la Fuente Primaria más importante porque...",
        opciones: { A: "Son fáciles de leer.", B: "Contienen la evidencia directa y original del estudio, revisada por la comunidad científica.", C: "Son siempre gratuitos.", D: "Contienen solo teorías antiguas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Son el estándar de oro para la investigación de vanguardia.",
        unidad: 1, orden: 29, subtema: "1.5.1 Artículos científicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Una característica de los Artículos de Revisión (Review Articles) es...",
        opciones: { A: "Presentar datos experimentales nuevos (Falso).", B: "Sintetizar y analizar hallazgos de múltiples estudios primarios para establecer el estado del arte en un tema.", C: "Ser siempre la primera fuente a consultar.", D: "Estar libres de sesgo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Ayudan al investigador a entender rápidamente la trayectoria de un campo (Fuente Secundaria de alto valor).",
        unidad: 1, orden: 30, subtema: "1.5.1 Artículos científicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },

    // 1.5.2 Reportes técnicos (Tema independiente)
    {
        pregunta: "¿Qué es un Reporte Técnico?",
        opciones: { A: "Un artículo científico arbitrado.", B: "Un documento detallado que describe los procedimientos, resultados y recomendaciones de un trabajo de ingeniería o desarrollo aplicado (ej. Reporte de un proyecto de software).", C: "Una novela científica.", D: "Un registro de asistencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). A diferencia del artículo, el Reporte Técnico suele estar orientado a la aplicación y a una audiencia interna o específica.",
        unidad: 1, orden: 31, subtema: "1.5.2 Reportes técnicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Una característica clave del Reporte Técnico es su énfasis en...",
        opciones: { A: "El desarrollo de teoría pura (Artículos).", B: "Los detalles prácticos y los procedimientos de implementación o experimentación aplicada.", C: "La facilidad de lectura para el público general.", D: "El uso de lenguaje ambiguo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Son fuentes útiles para entender la ingeniería detrás de un producto o proceso.",
        unidad: 1, orden: 32, subtema: "1.5.2 Reportes técnicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "¿Cuál es una desventaja de usar Reportes Técnicos como fuente primaria de conocimiento general?",
        opciones: { A: "Son demasiado cortos.", B: "A menudo no pasan por un riguroso proceso de Peer Review independiente (Calidad variable).", C: "Contienen muchas referencias.", D: "Son fáciles de encontrar en bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Su propósito es comunicar un proyecto interno, no necesariamente contribuir a la teoría académica.",
        unidad: 1, orden: 33, subtema: "1.5.2 Reportes técnicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Los Reportes Técnicos publicados por gobiernos o grandes corporaciones (ej. IEEE Standards) se consideran fuentes...",
        opciones: { A: "Subjetivas y sin valor.", B: "Fuentes útiles para estándares, datos y mejores prácticas (Aunque no siempre Primarias).", C: "Novelas científicas.", D: "Artículos arbitrados (Falso)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Su relevancia radica en la autoridad de la institución que los emite y su aplicabilidad práctica.",
        unidad: 1, orden: 34, subtema: "1.5.2 Reportes técnicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Un ejemplo de Reporte Técnico en Ingeniería de Software sería...",
        opciones: { A: "Una novela sobre programación.", B: "Un documento detallado de Especificación de Requerimientos (SRS) o un Reporte de Pruebas de Seguridad.", C: "Una revista de moda.", D: "Una biografía de un científico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Ambos documentan la ingeniería detallada y la implementación de soluciones.",
        unidad: 1, orden: 35, subtema: "1.5.2 Reportes técnicos", tituloUnidad: "Fuentes de información para la investigación científica"
    },

    // 1.5.3 Tesis de posgrado (Tema independiente)
    {
        pregunta: "¿Qué es una Tesis de Posgrado (Maestría o Doctorado)?",
        opciones: { A: "Un libro de texto resumido.", B: "Un documento formal que presenta los resultados de una investigación original realizada bajo supervisión académica.", C: "Una colección de artículos sin conexión.", D: "Un reporte anual de ventas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Tesis es un requisito de grado que demuestra la capacidad del estudiante para investigar.",
        unidad: 1, orden: 36, subtema: "1.5.3 Tesis de posgrado", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Las Tesis de Posgrado se consideran Fuentes Primarias porque...",
        opciones: { A: "Son muy populares.", B: "Contienen datos, análisis y conclusiones originales del autor, no publicados previamente en otro formato formal.", C: "Son siempre más cortas que un artículo.", D: "No requieren citas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Una Tesis es la prueba de una investigación nueva y profunda.",
        unidad: 1, orden: 37, subtema: "1.5.3 Tesis de posgrado", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Una Ventaja de usar Tesis es que...",
        opciones: { A: "Son más fáciles de encontrar que los libros.", B: "Ofrecen un nivel de detalle metodológico mucho mayor (más detallado que un artículo) sobre el proceso de investigación.", C: "Su calidad es siempre superior a todo lo demás.", D: "Están libres de errores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El espacio permitido en una Tesis para la metodología es invaluable para entender la replicabilidad.",
        unidad: 1, orden: 38, subtema: "1.5.3 Tesis de posgrado", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Una Desventaja de usar Tesis es que...",
        opciones: { A: "Son más antiguas.", B: "El proceso de revisión por pares (Jurado interno) no es tan riguroso o generalizado como en revistas de alto impacto.", C: "Son demasiado cortas.", D: "No contienen datos originales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La revisión es local, no externa, por lo que la calidad debe evaluarse con cautela.",
        unidad: 1, orden: 39, subtema: "1.5.3 Tesis de posgrado", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Las Tesis se publican típicamente en...",
        opciones: { A: "Revistas de moda.", B: "Repositorios institucionales (Tesis Doctorales/de Maestría) en formato digital (Acceso Abierto).", C: "Libros de texto comerciales.", D: "Bases de datos de entretenimiento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los repositorios universitarios son la principal fuente para encontrar este tipo de documentos.",
        unidad: 1, orden: 40, subtema: "1.5.3 Tesis de posgrado", tituloUnidad: "Fuentes de información para la investigación científica"
    },

    // 1.5.4 Libros (Tema independiente)
    {
        pregunta: "Los Libros Académicos suelen ser Fuentes Secundarias porque...",
        opciones: { A: "Presentan datos originales y nuevos (Falso).", B: "Sintetizan y explican teorías, conceptos y hallazgos ya establecidos y publicados en artículos primarios.", C: "Son más cortos que los artículos.", D: "No tienen autor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Son excelentes para introducir un tema, pero no para el estado del arte de vanguardia.",
        unidad: 1, orden: 41, subtema: "1.5.4 Libros", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Una Ventaja clave de utilizar Libros Académicos es que...",
        opciones: { A: "Son la fuente más rápida de datos nuevos (Artículos).", B: "Proveen un Marco Teórico amplio, contextualizado y fácil de entender para un principiante en el tema.", C: "Son siempre de acceso abierto.", D: "Contienen solo fórmulas matemáticas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Están diseñados para la enseñanza y la comprensión estructurada de conceptos.",
        unidad: 1, orden: 42, subtema: "1.5.4 Libros", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Una Desventaja de usar Libros en investigación tecnológica es...",
        opciones: { A: "Son muy cortos.", B: "La larga duración del proceso de publicación hace que la información sea a menudo obsoleta o no actualizada.", C: "Están sujetos a Peer Review riguroso.", D: "No se pueden citar." },
        respuesta_respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los avances rápidos en TI superan el ciclo de vida de un libro de texto.",
        unidad: 1, orden: 43, subtema: "1.5.4 Libros", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "¿Qué tipo de Libro se considera una Fuente Primaria (o Híbrida)?",
        opciones: { A: "Un libro de texto introductorio.", B: "Monografías o Libros editados que publican capítulos con datos o teorías originales de investigación reciente.", C: "Una novela histórica.", D: "Un manual de uso de software." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Los capítulos originales en libros editados sí pueden contener investigación primaria, aunque el libro entero no lo sea.",
        unidad: 1, orden: 44, subtema: "1.5.4 Libros", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Los Libros son particularmente útiles para la sección de...",
        opciones: { A: "Resultados (Artículos Primarios).", B: "Marco Teórico y Metodología General (Conceptos fundamentales y definiciones estándar).", C: "La Discusión de datos nuevos.", D: "El Resumen (Abstract)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Proporcionan la base conceptual sólida necesaria para el estudio.",
        unidad: 1, orden: 45, subtema: "1.5.4 Libros", tituloUnidad: "Fuentes de información para la investigación científica"
    },

    // 1.5.5 Bases de datos de revistas (Tema independiente)
    {
        pregunta: "¿Qué es una Base de Datos de Revistas (Journal Database) para la investigación?",
        opciones: { A: "Un buscador de videos de entretenimiento.", B: "Un sistema organizado que almacena, indexa y permite buscar y recuperar artículos científicos de múltiples revistas académicas.", C: "Un repositorio de código fuente.", D: "Un buscador general de internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Ejemplos incluyen Scopus, Web of Science, IEEE Xplore, ACM Digital Library, etc.",
        unidad: 1, orden: 46, subtema: "1.5.5 Bases de datos de revistas", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "¿Cuál es la principal Ventaja de usar Bases de Datos en la revisión de literatura?",
        opciones: { A: "Garantizan que el artículo es fácil de leer.", B: "Permiten la búsqueda exhaustiva y sistemática de evidencia de alta calidad (Peer-reviewed) que no se encuentra en buscadores generales.", C: "Contienen solo libros antiguos.", D: "Son siempre de acceso abierto (Falso)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las Bases de Datos son el motor de la investigación seria, garantizando el acceso a fuentes confiables.",
        unidad: 1, orden: 47, subtema: "1.5.5 Bases de datos de revistas", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "La Métrica del Factor de Impacto (Journal Impact Factor - JIF) de una revista se encuentra típicamente en las bases de datos y sirve para...",
        opciones: { A: "Medir la velocidad de publicación.", B: "Evaluar la influencia y calidad promedio de los artículos publicados en esa revista.", C: "Contar el número de páginas por número.", D: "Determinar la calidad del autor individual." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El JIF es un criterio importante para seleccionar revistas de alta calidad para citar o publicar.",
        unidad: 1, orden: 48, subtema: "1.5.5 Bases de datos de revistas", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "¿Qué es el Acceso Abierto (Open Access) en el contexto de revistas científicas?",
        opciones: { A: "La prohibición de publicar.", B: "Modelos de publicación que permiten el acceso gratuito e inmediato al texto completo del artículo sin barreras de pago.", C: "El uso de revistas pirata.", D: "La publicación solo en papel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Acceso Abierto busca democratizar el conocimiento científico, pero a menudo requiere el pago de tasas de procesamiento al autor.",
        unidad: 1, orden: 49, subtema: "1.5.5 Bases de datos de revistas", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    {
        pregunta: "Un sistema de Bases de Datos avanzado permite la...",
        opciones: { A: "Búsqueda solo por título.", B: "Búsqueda por palabras clave, autor, afiliación, fecha, y filtros por calidad o índice de citación.", C: "Eliminación de revistas por gusto.", D: "Medición del peso del artículo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La capacidad de filtrado es crucial para realizar revisiones sistemáticas y selectivas.",
        unidad: 1, orden: 50, subtema: "1.5.5 Bases de datos de revistas", tituloUnidad: "Fuentes de información para la investigación científica"
    },
    // --- UNIDAD 2: Diseño de la investigación ---

    // 2.1 Enfoque del diseño de la investigación (Tema independiente)
    {
        pregunta: "¿Qué es el Diseño de la Investigación?",
        opciones: { A: "La recopilación aleatoria de datos.", B: "El plan o estrategia conceptual que guía el proceso de recolección, análisis e interpretación de datos para responder a la pregunta de investigación.", C: "La publicación final del artículo.", D: "La formulación de la Hipótesis (Solo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El diseño asegura la coherencia entre el problema y los métodos de solución.",
        unidad: 2, orden: 51, subtema: "2.1 Enfoque del diseño de la investigación", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "¿Qué distingue un Enfoque Cuantitativo en el diseño?",
        opciones: { A: "Se enfoca en la profundidad y el significado (Cualitativo).", B: "Utiliza la recolección y análisis de datos numéricos (medición) para establecer patrones, relaciones y generalizaciones.", C: "No utiliza la Hipótesis.", D: "Es siempre exploratorio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El enfoque Cuantitativo busca la objetividad y la inferencia estadística.",
        unidad: 2, orden: 52, subtema: "2.1 Enfoque del diseño de la investigación", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "¿Qué distingue un Enfoque Cualitativo en el diseño?",
        opciones: { A: "Utiliza el análisis estadístico de números (Cuantitativo).", B: "Busca comprender los fenómenos en profundidad a través de datos no numéricos (texto, entrevistas, observación) para entender significados y contexto.", C: "Requiere muestras muy grandes.", D: "Se enfoca solo en causa-efecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El enfoque Cualitativo se centra en el detalle, la riqueza y la comprensión de la perspectiva del participante.",
        unidad: 2, orden: 53, subtema: "2.1 Enfoque del diseño de la investigación", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "Un diseño Experimental (el más riguroso) se caracteriza por...",
        opciones: { A: "La observación no participante.", B: "La manipulación intencional de una variable independiente y el control de variables extrañas para establecer relaciones de causa-efecto.", C: "Solo la revisión de literatura.", D: "El uso exclusivo de entrevistas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La manipulación y el control son los elementos que permiten inferir la causalidad.",
        unidad: 2, orden: 54, subtema: "2.1 Enfoque del diseño de la investigación", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "El diseño Mixto (Mixed Methods) combina los enfoques Cuantitativo y Cualitativo para...",
        opciones: { A: "Aislar los datos.", B: "Triangular los resultados, aumentar la profundidad de la comprensión y dar una visión más completa del fenómeno.", C: "Duplicar el trabajo sin beneficio.", D: "Reducir la muestra a una persona." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La combinación permite medir (cuantitativo) y entender (cualitativo) un problema complejo.",
        unidad: 2, orden: 55, subtema: "2.1 Enfoque del diseño de la investigación", tituloUnidad: "Diseño de la investigación"
    },

    // 2.2 Identificación del entorno (Tema independiente)
    {
        pregunta: "¿Qué es el Entorno de Investigación?",
        opciones: { A: "El lugar de publicación final.", B: "El contexto físico, social y temporal donde se ejecuta el estudio (ej. laboratorio, entorno natural, un país específico).", C: "La lista de referencias.", D: "El código fuente del software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Definir el entorno es vital para entender la validez externa y la aplicabilidad de los resultados.",
        unidad: 2, orden: 56, subtema: "2.2 Identificación del entorno", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "¿Cuál es el propósito de identificar el entorno en el diseño?",
        opciones: { A: "Asegurar la máxima artificialidad.", B: "Aumentar la validez ecológica (el grado en que los resultados reflejan situaciones reales) al adecuar la metodología al contexto.", C: "Limitar la muestra a un solo sujeto.", D: "Ignorar la generalización." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Un estudio realizado en un entorno artificial puede tener baja validez ecológica.",
        unidad: 2, orden: 57, subtema: "2.2 Identificación del entorno", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "Los estudios de campo (Field Studies) se caracterizan por realizarse en...",
        opciones: { A: "Un laboratorio controlado (Experimental).", B: "El entorno natural de los participantes (trabajo, casa, escuela) para observar el comportamiento sin alteración.", C: "Una biblioteca sin interacción.", D: "Un escenario virtual (Simulado)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los estudios de campo maximizan la validez ecológica pero dificultan el control de variables.",
        unidad: 2, orden: 58, subtema: "2.2 Identificación del entorno", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "Los estudios en laboratorio (Lab Studies) se caracterizan por realizarse en...",
        opciones: { A: "El entorno natural del participante (Campo).", B: "Un entorno artificial y altamente controlado para aislar y manipular variables con alta precisión.", C: "El entorno de la empresa rival.", D: "Un entorno no observado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Maximizan la validez interna (causa-efecto) pero pueden reducir la validez ecológica.",
        unidad: 2, orden: 59, subtema: "2.2 Identificación del entorno", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "En Ingeniería de Software, el entorno de investigación aplicada debe ser...",
        opciones: { A: "Lo más desconocido posible.", B: "Representativo del contexto de uso real o de la industria para que las soluciones sean relevantes.", C: "El más caro de construir.", D: "Aislado del todo de la realidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La relevancia práctica es una prioridad en la investigación aplicada en TI.",
        unidad: 2, orden: 60, subtema: "2.2 Identificación del entorno", tituloUnidad: "Diseño de la investigación"
    },

    // 2.2.1 Determinación de la población (Tema independiente)
    {
        pregunta: "¿Qué es la Población en el diseño de investigación?",
        opciones: { A: "El número de artículos publicados.", B: "El conjunto total de casos (personas, objetos, documentos, sistemas, etc.) que comparten características y sobre el cual se desean generalizar los resultados.", C: "Una parte pequeña del estudio (Muestra).", D: "El código fuente del sistema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La población es el universo al que se aplicarán las conclusiones.",
        unidad: 2, orden: 61, subtema: "2.2.1 Determinación de la población", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "La Población Objetivo debe ser...",
        opciones: { A: "Vaga y ambigua.", B: "Definida de manera clara y precisa (criterios de inclusión/exclusión) para garantizar la validez externa.", C: "Fácil de medir con una sola pregunta.", D: "Ignorada si el diseño es cualitativo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Una mala definición de la población limita la generalización de los hallazgos.",
        unidad: 2, orden: 62, subtema: "2.2.1 Determinación de la población", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "En Investigación Aplicada en Software, la población puede incluir...",
        opciones: { A: "Solo personas sin conexión con la industria.", B: "Desarrolladores senior, proyectos Ágiles específicos, o documentos de requisitos de una empresa en particular.", C: "Animales de laboratorio.", D: "Clientes que nunca usan el software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La población no siempre son personas; puede ser cualquier entidad relevante para el estudio.",
        unidad: 2, orden: 63, subtema: "2.2.1 Determinación de la población", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "Una Población Finita (ej. todos los estudiantes de una clase) es aquella que...",
        opciones: { A: "Nunca puede ser medida.", B: "Tiene un número limitado y conocido de elementos (Contable).", C: "Es infinitamente grande.", D: "Solo existe en la teoría." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Una población infinita es aquella cuyo tamaño no se puede contar (ej. todos los posibles resultados de un lanzamiento de moneda).",
        unidad: 2, orden: 64, subtema: "2.2.1 Determinación de la población", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "La validez externa (generalización) de los resultados depende directamente de...",
        opciones: { A: "Ignorar la población.", B: "Qué tan bien la muestra sea representativa de la Población Objetivo definida.", C: "El código fuente del software.", D: "El color del informe técnico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Si la muestra no refleja la población, las conclusiones serán limitadas.",
        unidad: 2, orden: 65, subtema: "2.2.1 Determinación de la población", tituloUnidad: "Identificación del entorno"
    },

    // 2.2.2 Definir el tamaño de las muestras (Tema independiente)
    {
        pregunta: "¿Qué es la Muestra en el diseño de investigación?",
        opciones: { A: "La población total (Falso).", B: "Un subconjunto representativo seleccionado de la Población Objetivo para realizar el estudio y poder inferir resultados a la población.", C: "El instrumento de medición.", D: "El análisis final de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Se trabaja con una muestra por razones de costo, tiempo y logística.",
        unidad: 2, orden: 66, subtema: "2.2.2 Definir el tamaño de las muestras", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "¿Cuál es el objetivo de definir el tamaño de la muestra en investigación cuantitativa?",
        opciones: { A: "Asegurar que el tamaño sea mínimo para ahorrar costos.", B: "Garantizar el poder estadístico y la representatividad para que las inferencias a la población sean fiables (Confianza y Error máximo).", C: "Ignorar la población total.", D: "Medir solo datos cualitativos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un cálculo de muestra mal hecho puede invalidar las conclusiones estadísticas.",
        unidad: 2, orden: 67, subtema: "2.2.2 Definir el tamaño de las muestras", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "Los criterios clave para calcular el tamaño de una muestra en estudios cuantitativos son...",
        opciones: { A: "La facilidad de acceso a los sujetos.", B: "El Nivel de Confianza, el Margen de Error permitido y la Varianza (p) estimada de la población.", C: "La cantidad de código a analizar.", D: "El número de autores en el proyecto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Estos factores determinan la fórmula estadística para el tamaño mínimo necesario.",
        unidad: 2, orden: 68, subtema: "2.2.2 Definir el tamaño de las muestras", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "En investigación Cualitativa, el tamaño de la muestra se determina a menudo por...",
        opciones: { A: "Fórmulas estadísticas rígidas (Cuantitativo).", B: "El criterio de Saturación Teórica (Saturation), donde no surgen nuevos temas o ideas de los datos.", C: "El margen de error del 5%.", D: "La cantidad de dinero invertido inicialmente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). En la investigación cualitativa, la profundidad es más importante que la generalización estadística.",
        unidad: 2, orden: 69, subtema: "2.2.2 Definir el tamaño de las muestras", tituloUnidad: "Identificación del entorno"
    },
    {
        pregunta: "¿Qué es el Muestreo Probabilístico?",
        opciones: { A: "La selección de sujetos por conveniencia (No probabilístico).", B: "La selección de la muestra donde todos los elementos de la población tienen una probabilidad conocida y no nula de ser seleccionados (aleatorio).", C: "El muestreo limitado a expertos.", D: "El estudio de un solo caso profundo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el método preferido para la generalización estadística porque evita el sesgo de selección.",
        unidad: 2, orden: 70, subtema: "2.2.2 Definir el tamaño de las muestras", tituloUnidad: "Identificación del entorno"
    },

    // 2.3 Identificación de los instrumentos de medición (Tema independiente)
    {
        pregunta: "¿Qué es un Instrumento de Medición?",
        opciones: { A: "El análisis final de datos.", B: "El recurso o mecanismo (cuestionario, protocolo, código, sensor, prueba estandarizada) que se utiliza para recolectar y registrar datos de las variables de interés.", C: "La población total (Falso).", D: "La Hipótesis de investigación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El instrumento debe ser válido y fiable para garantizar la calidad de los datos.",
        unidad: 2, orden: 71, subtema: "2.3 Identificación de los instrumentos de medición", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "La Fiabilidad (Reliability) de un instrumento se refiere a...",
        opciones: { A: "Si mide lo que debe medir (Validez).", B: "La capacidad del instrumento de producir resultados consistentes y estables a lo largo del tiempo o entre diferentes observadores.", C: "El costo de adquisición.", D: "La velocidad de recolección de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un instrumento fiable es aquel que minimiza el error de medición aleatorio.",
        unidad: 2, orden: 72, subtema: "2.3 Identificación de los instrumentos de medición", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "La Validez (Validity) de un instrumento se refiere a...",
        opciones: { A: "La capacidad de ser consistente (Fiabilidad).", B: "El grado en que el instrumento mide realmente el constructo o variable teórica que se pretende medir.", C: "El número de ítems en un cuestionario.", D: "El tamaño de la muestra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un instrumento puede ser fiable (consistente) pero no válido (medir algo equivocado).",
        unidad: 2, orden: 73, subtema: "2.3 Identificación de los instrumentos de medición", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "Los instrumentos para investigación cualitativa (ej. guías de entrevista) se enfocan en...",
        opciones: { A: "Medir frecuencias con escalas Likert.", B: "Obtener información profunda y detallada sobre la experiencia, percepción y significado desde la perspectiva del participante.", C: "La generalización estadística.", D: "El control absoluto de variables." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Buscan la riqueza y el contexto en lugar de la medición precisa.",
        unidad: 2, orden: 74, subtema: "2.3 Identificación de los instrumentos de medición", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "Un ejemplo de instrumento para investigación cuantitativa sería...",
        opciones: { A: "Una entrevista semi-estructurada.", B: "Un cuestionario estandarizado con escalas de respuesta cerrada, o un sensor de biometría que mide datos numéricos.", C: "La observación no participante abierta.", D: "Un análisis de documentos cualitativos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El instrumento debe generar datos discretos o continuos para el análisis estadístico.",
        unidad: 2, orden: 75, subtema: "2.3 Identificación de los instrumentos de medición", tituloUnidad: "Diseño de la investigación"
    },

    // 2.3.1 instrumentos para investigación simulada (Tema independiente)
    {
        pregunta: "¿Qué es la Investigación Simulada?",
        opciones: { A: "El estudio en el entorno natural (Campo).", B: "El estudio realizado en un entorno artificial y controlado (laboratorio o ambiente virtual) que imita las condiciones reales.", C: "El estudio de casos históricos.", D: "La revisión de literatura existente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Permite el máximo control de variables extrañas a costo de la validez ecológica.",
        unidad: 2, orden: 76, subtema: "2.3.1 instrumentos para investigación simulada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "Los instrumentos para Investigación Simulada deben ser capaces de...",
        opciones: { A: "Registrar el entorno natural.", B: "Medir el comportamiento del participante o del sistema con alta precisión y en condiciones estandarizadas (ej. sensores, software de logging).", C: "Ignorar las variables controladas.", D: "Adaptarse completamente al gusto del participante." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La simulación depende de la medición rigurosa en el entorno aislado.",
        unidad: 2, orden: 77, subtema: "2.3.1 instrumentos para investigación simulada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "En Investigación Simulada sobre Interacción Humano-Computadora, un instrumento clave es...",
        opciones: { A: "La entrevista no estructurada en el hogar (Aplicada).", B: "El Eye-Tracker (Seguimiento Ocular) o el Software de Grabación de Pantalla (Screen Recorder) para medir la atención y la navegación.", C: "La observación abierta en el lugar de trabajo.", D: "El cuestionario final de opinión personal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos instrumentos biométricos o de registro automático proporcionan datos de alto rigor en un entorno controlado.",
        unidad: 2, orden: 78, subtema: "2.3.1 instrumentos para investigación simulada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "Un simulador de software o hardware utilizado en un laboratorio se considera un...",
        opciones: { A: "Instrumento cualitativo.", B: "Instrumento de Manipulación y Medición dentro de la Investigación Simulada.", C: "Muestra de población.", D: "Resultado final del estudio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El simulador es el medio para aplicar la variable independiente y registrar el efecto.",
        unidad: 2, orden: 79, subtema: "2.3.1 instrumentos para investigación simulada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "¿Por qué es esencial la calibración de los instrumentos en Investigación Simulada?",
        opciones: { A: "Para aumentar el costo.", B: "Garantizar la precisión y fiabilidad de las mediciones, especialmente con equipos sensibles (biométricos, de tiempo).", C: "Adaptar el instrumento a la subjetividad del participante.", D: "Hacer la prueba más larga." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La falta de calibración puede introducir errores sistemáticos graves.",
        unidad: 2, orden: 80, subtema: "2.3.1 instrumentos para investigación simulada", tituloUnidad: "Identificación de los instrumentos de medición"
    },

    // 2.3.2 instrumentos para investigación aplicada (Tema independiente)
    {
        pregunta: "¿Qué es la Investigación Aplicada?",
        opciones: { A: "El estudio de fenómenos puros (teoría base).", B: "El estudio orientado a resolver un problema práctico o del mundo real con aplicación inmediata (ej. mejorar un proceso de una empresa).", C: "El estudio en un laboratorio controlado (Simulada).", D: "El estudio solo teórico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Busca la utilidad y la solución a problemas definidos por la industria o sociedad.",
        unidad: 2, orden: 81, subtema: "2.3.2 instrumentos para investigación aplicada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "Los instrumentos para Investigación Aplicada deben ser capaces de...",
        opciones: { A: "Medir en entornos artificiales con sensores biométricos.", B: "Operar en entornos naturales y capturar la complejidad del comportamiento en la vida real (ej. observación participante, entrevistas de campo).", C: "Ignorar el contexto social.", D: "Garantizar el control total de todas las variables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La validez ecológica es una prioridad, por lo que los instrumentos deben ser menos intrusivos.",
        unidad: 2, orden: 82, subtema: "2.3.2 instrumentos para investigación aplicada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "En Investigación Aplicada, un instrumento común para evaluar el impacto en la industria es...",
        opciones: { A: "El Eye-Tracker (Simulada).", B: "El Análisis de Documentos de la Empresa (logs, métricas de rendimiento, documentos de proceso) o el Estudio de Caso profundo.", C: "El cuestionario fisiológico.", D: "La medición de la temperatura del laboratorio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El análisis de artefactos reales y el contexto narrativo son fundamentales para la aplicación.",
        unidad: 2, orden: 83, subtema: "2.3.2 instrumentos para investigación aplicada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "La validación de los instrumentos en Investigación Aplicada a menudo incluye...",
        opciones: { A: "Solo el juicio del diseñador.", B: "La participación de Expertos de la Industria o Usuarios Finales en el proceso de prueba piloto para validar la relevancia del contenido.", C: "La prueba con sujetos sin relación con el contexto.", D: "El uso de fórmulas matemáticas complejas sin justificación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La validación de contenido por expertos prácticos asegura que el instrumento sea útil para resolver el problema aplicado.",
        unidad: 2, orden: 84, subtema: "2.3.2 instrumentos para investigación aplicada", tituloUnidad: "Identificación de los instrumentos de medición"
    },
    {
        pregunta: "¿Qué tipo de instrumento es más común en Investigación Aplicada para el análisis de causas y efectos en proyectos?",
        opciones: { A: "El Eye-Tracker.", B: "Diagramas de Causa y Efecto (Espina de Pescado), Análisis de Raíz o Mapas Conceptuales elaborados con datos de campo.", C: "Sensores biométricos.", D: "Cuestionarios muy rígidos sin opción de comentario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos instrumentos cualitativos y analíticos ayudan a estructurar problemas complejos del mundo real.",
        unidad: 2, orden: 85, subtema: "2.3.2 instrumentos para investigación aplicada", tituloUnidad: "Identificación de los instrumentos de medición"
    },

    // 2.4 Validación del instrumento de instrumento (Tema independiente)
    {
        pregunta: "¿Qué es la Validación de un Instrumento de Medición?",
        opciones: { A: "El proceso de diseñar el instrumento desde cero.", B: "El proceso sistemático para evaluar si el instrumento es válido (mide lo que debe) y fiable (consistente) antes de la recolección de datos principal.", C: "La eliminación de ítems sin justificación.", D: "La recolección de datos en bruto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La validación es una etapa crítica que asegura la calidad de la evidencia científica.",
        unidad: 2, orden: 86, subtema: "2.4 Validación del instrumento de instrumento", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "La Prueba Piloto (Pilot Test) es una estrategia de validación que consiste en...",
        opciones: { A: "Probar con la muestra total (Falso).", B: "Aplicar el instrumento y el protocolo de investigación a una pequeña muestra (no incluida en la muestra final) para identificar errores o ambigüedades.", C: "Pedir solo la opinión del asesor.", D: "Publicar los resultados preliminares." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La prueba piloto ayuda a refinar el instrumento y la logística antes del estudio principal.",
        unidad: 2, orden: 87, subtema: "2.4 Validación del instrumento de instrumento", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "La Validez de Contenido (Content Validity) se evalúa pidiendo a...",
        opciones: { A: "Sujetos aleatorios que respondan el instrumento.", B: "Jueces o Expertos en el tema que evalúen si los ítems del instrumento cubren adecuadamente y son relevantes para la variable medida.", C: "Un software que analice el código.", D: "El investigador principal que lo apruebe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Asegura que el instrumento incluya los aspectos esenciales del constructo teórico.",
        unidad: 2, orden: 88, subtema: "2.4 Validación del instrumento de instrumento", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "El Cálculo del Alfa de Cronbach (Cronbach's Alpha) se utiliza para evaluar la...",
        opciones: { A: "Validez de Contenido.", B: "Fiabilidad o Consistencia Interna de un instrumento de medición (cuestionario) con múltiples ítems (mide qué tan bien los ítems se relacionan entre sí).", C: "Validez de Criterio.", D: "Validez Externa." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el método estadístico estándar para evaluar si una escala psicométrica es internamente consistente.",
        unidad: 2, orden: 89, subtema: "2.4 Validación del instrumento de instrumento", tituloUnidad: "Diseño de la investigación"
    },
    {
        pregunta: "Un instrumento válido debe ser...",
        opciones: { A: "Fiable pero no necesariamente válido (Falso).", B: "Tanto Válido como Fiable (Es el estándar de oro para la investigación rigurosa).", C: "Fácil de diseñar sin prueba piloto.", D: "Basado solo en la opinión del experto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La validez sin fiabilidad es imprecisa; la fiabilidad sin validez es precisa pero irrelevante.",
        unidad: 2, orden: 90, subtema: "2.4 Validación del instrumento de instrumento", tituloUnidad: "Diseño de la investigación"
    },
    // --- UNIDAD 3: Recopilación e Interpretación de datos ---

    // 3.1 Técnicas de recopilación de datos (Tema independiente)
    {
        pregunta: "¿Qué son las Técnicas de Recopilación de Datos?",
        opciones: { A: "La eliminación de datos irrelevantes.", B: "Los métodos y procedimientos (observación, encuestas, entrevistas, pruebas) utilizados para obtener información de la muestra de acuerdo con el diseño.", C: "El análisis estadístico final.", D: "El diseño del instrumento de medición (Solo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La elección de la técnica depende del enfoque (cuantitativo o cualitativo) y del instrumento diseñado.",
        unidad: 3, orden: 91, subtema: "3.1 Técnicas de recopilación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "¿Qué Técnica es propia del Enfoque Cuantitativo y utiliza cuestionarios estandarizados?",
        opciones: { A: "Observación participante (Cualitativo).", B: "Encuesta (Survey) con muestreo probabilístico.", C: "Entrevista en profundidad (Cualitativo).", D: "Estudio de Caso (Cualitativo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La encuesta permite recopilar datos numéricos de muestras grandes para la generalización estadística.",
        unidad: 3, orden: 92, subtema: "3.1 Técnicas de recopilación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "¿Qué Técnica es propia del Enfoque Cualitativo y busca entender la experiencia y el contexto en detalle?",
        opciones: { A: "Experimentación controlada (Cuantitativo).", B: "Entrevista semi-estructurada y Observación participante.", C: "Análisis de regresión (Cuantitativo).", D: "Medición biométrica con sensores (Cuantitativo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estas técnicas generan datos narrativos y descriptivos que requieren análisis de contenido.",
        unidad: 3, orden: 93, subtema: "3.1 Técnicas de recopilación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "La Técnica de Observación sistemática en investigación es...",
        opciones: { A: "Una mirada casual a la muestra.", B: "El registro estructurado y objetivo de comportamientos o eventos en un entorno definido (utilizando guías o listas de cotejo).", C: "La recolección de datos subjetivos.", D: "La manipulación de una variable independiente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La sistematización es necesaria para garantizar la fiabilidad y evitar el sesgo del observador.",
        unidad: 3, orden: 94, subtema: "3.1 Técnicas de recopilación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "¿Qué Técnica de Recopilación es la más adecuada para establecer causalidad (causa-efecto)?",
        opciones: { A: "Entrevista en profundidad (Cualitativo).", B: "Estudio correlacional (No causal).", C: "Experimentación Controlada (Cuantitativo).", D: "Revisión documental." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La experimentación es la única técnica que permite la inferencia causal debido al control y manipulación de variables.",
        unidad: 3, orden: 95, subtema: "3.1 Técnicas de recopilación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },

    // 3.2 Aplicación del instrumento de medición de datos (Tema independiente)
    {
        pregunta: "¿Qué implica la Aplicación del Instrumento de Medición?",
        opciones: { A: "El diseño del instrumento y su validación (Previo).", B: "La implementación estandarizada del instrumento en la muestra seleccionada para obtener datos fiables y válidos.", C: "El análisis de datos en bruto.", D: "La presentación de gráficas simples." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la fase de recolección de datos propiamente dicha, donde se ejecuta el protocolo.",
        unidad: 3, orden: 96, subtema: "3.2 Aplicación del instrumento de medición de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "El uso de un Protocolo de Investigación durante la aplicación es esencial para...",
        opciones: { A: "Permitir la improvisación del investigador.", B: "Garantizar la Estandarización y la Consistencia en la aplicación del instrumento a todos los sujetos (minimizar el sesgo del investigador).", C: "Aumentar el costo del estudio.", D: "Reducir la muestra de participantes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La consistencia en la aplicación aumenta la fiabilidad de los datos recogidos.",
        unidad: 3, orden: 97, subtema: "3.2 Aplicación del instrumento de medición de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "En Investigación Cualitativa, la aplicación del instrumento (ej. entrevista) es...",
        opciones: { A: "Rígida y estructurada (Cuantitativo).", B: "Flexible y adaptativa, permitiendo al investigador ajustar preguntas y explorar temas emergentes (pero dentro de un marco).", C: "Totalmente aleatoria.", D: "Ignorada después de la validación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La flexibilidad es necesaria para capturar la profundidad y el contexto del participante.",
        unidad: 3, orden: 98, subtema: "3.2 Aplicación del instrumento de medición de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "El Sesgo del Experimentador (Bias) ocurre durante la aplicación cuando...",
        opciones: { A: "El participante es sincero.", B: "El investigador influye (consciente o inconscientemente) en las respuestas o el comportamiento del participante para confirmar la Hipótesis.", C: "El instrumento es perfecto.", D: "Se utiliza un protocolo rígido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El cegamiento (Blinding) del investigador es una estrategia para reducir este sesgo en experimentos.",
        unidad: 3, orden: 99, subtema: "3.2 Aplicación del instrumento de medición de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "En la aplicación de instrumentos, el manejo ético de los datos implica...",
        opciones: { A: "Publicar los nombres de los participantes.", B: "Garantizar el Consentimiento Informado, la Anonimidad y la Confidencialidad de la información recolectada.", C: "Vender los datos a terceros.", D: "Eliminar los datos antes del análisis." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La ética es fundamental en la recolección de datos que involucran seres humanos.",
        unidad: 3, orden: 100, subtema: "3.2 Aplicación del instrumento de medición de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },

    // 3.3 Presentación de datos (Tema independiente)
    {
        pregunta: "¿Cuál es el propósito de la Presentación de Datos?",
        opciones: { A: "Ocultar los resultados importantes.", B: "Comunicar los resultados de la investigación de manera clara, concisa y visual a la audiencia (científica o técnica).", C: "Realizar el análisis estadístico detallado (Análisis).", D: "Recopilar más datos de la muestra." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Una buena presentación facilita la comprensión y la evaluación de la evidencia.",
        unidad: 3, orden: 101, subtema: "3.3 Presentación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "¿Qué elementos visuales son comúnmente utilizados para la presentación de datos cuantitativos?",
        opciones: { A: "Citas narrativas extensas (Cualitativo).", B: "Gráficos de Barras, Gráficos de Líneas, Gráficos de Dispersión y Tablas de Frecuencias.", C: "Mapas conceptuales.", D: "Diagramas de flujo de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos elementos transforman los números en patrones visibles.",
        unidad: 3, orden: 102, subtema: "3.3 Presentación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "La regla de oro para los Gráficos y Tablas es que deben ser...",
        opciones: { A: "Complejos para demostrar rigor.", B: "Auto-explicativos (Completos con títulos, leyendas, ejes etiquetados y unidades) para ser entendidos sin el texto.", C: "Escritos solo por el investigador principal.", D: "Eliminados en la discusión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La claridad y la precisión son esenciales para la credibilidad científica.",
        unidad: 3, orden: 103, subtema: "3.3 Presentación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "Para la Presentación de Datos Cualitativos, se utilizan elementos como...",
        opciones: { A: "Gráficos de dispersión de números.", B: "Extractos Narrativos de Entrevistas, Tablas de Códigos y Frecuencias Temáticas, y Modelos Conceptuales/Mapas Mentales.", C: "Análisis de regresión.", D: "Medición del Alfa de Cronbach." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La presentación debe mostrar la riqueza y la estructura del análisis de contenido o discurso.",
        unidad: 3, orden: 104, subtema: "3.3 Presentación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "La Presentación de Datos debe ser selectiva y focalizada en...",
        opciones: { A: "Incluir todos los datos en bruto sin filtrar.", B: "Mostrar solo los datos que directamente soportan o refutan la Hipótesis y los Objetivos de la Investigación.", C: "Incluir datos irrelevantes para confundir.", D: "Ignorar la Hipótesis inicial." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Presentar datos irrelevantes distrae al lector y diluye la fuerza de la evidencia.",
        unidad: 3, orden: 105, subtema: "3.3 Presentación de datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },

    // 3.4 Análisis cualitativo y cuantitativo de los datos (Tema independiente)
    {
        pregunta: "¿Qué implica el Análisis Cuantitativo de Datos?",
        opciones: { A: "Interpretar el significado de un texto narrativo.", B: "Utilizar técnicas estadísticas (descriptivas e inferenciales) para procesar los datos numéricos y probar las Hipótesis.", C: "Recopilar datos cualitativos en profundidad.", D: "Redactar el informe final." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Busca establecer relaciones, diferencias y generalizaciones con un nivel de confianza definido.",
        unidad: 3, orden: 106, subtema: "3.4 Análisis cualitativo y cuantitativo de los datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "¿Qué implica el Análisis Cualitativo de Datos?",
        opciones: { A: "Utilizar modelos de regresión lineal.", B: "Organizar, categorizar e interpretar datos no numéricos (texto, audio, video) para identificar temas, patrones y significados profundos.", C: "Calcular el margen de error estadístico.", D: "Diseñar la interfaz gráfica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Busca la profundidad y el contexto, usando técnicas como la codificación y el análisis temático.",
        unidad: 3, orden: 107, subtema: "3.4 Análisis cualitativo y cuantitativo de los datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "Un Análisis Descriptivo (ej. media, mediana, moda) sirve para...",
        opciones: { A: "Generalizar a toda la población (Inferencial).", B: "Resumir y organizar las principales características de la muestra (ej. cuántos, dónde, cuándo).", C: "Establecer causalidad directa.", D: "Codificar textos narrativos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el primer paso en el análisis cuantitativo, proporcionando un panorama de los datos.",
        unidad: 3, orden: 108, subtema: "3.4 Análisis cualitativo y cuantitativo de los datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "Un Análisis Inferencial (ej. Prueba t, ANOVA) sirve para...",
        opciones: { A: "Resumir los datos de la muestra (Descriptivo).", B: "Generalizar los resultados de la muestra a la Población Objetivo y probar Hipótesis de diferencia o relación.", C: "Identificar temas cualitativos.", D: "Eliminar los datos atípicos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Permite concluir si una diferencia observada es real o producto del azar (significancia estadística).",
        unidad: 3, orden: 109, subtema: "3.4 Análisis cualitativo y cuantitativo de los datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "La Codificación Abierta (Open Coding) es una técnica clave en el análisis cualitativo para...",
        opciones: { A: "Calcular la media de los datos.", B: "Etiquetar y categorizar los datos narrativos (textos, transcripciones) en conceptos y temas emergentes.", C: "Establecer el margen de error.", D: "Medir la frecuencia de una variable numérica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es el proceso inicial de descomponer el texto en unidades analizables para crear teoría (Grounded Theory).",
        unidad: 3, orden: 110, subtema: "3.4 Análisis cualitativo y cuantitativo de los datos", tituloUnidad: "Recopilación e Interpretación de datos"
    },

    // 3.5 Software para el análisis de los datos. (Tema independiente)
    {
        pregunta: "¿Qué tipo de Software se utiliza comúnmente para el Análisis Cuantitativo?",
        opciones: { A: "Software para análisis de texto narrativo (Cualitativo).", B: "Paquetes Estadísticos (SPSS, R, Python libraries, Stata) y Hojas de Cálculo (Excel).", C: "Software de Diseño Gráfico.", D: "Procesadores de Texto simples." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos paquetes permiten realizar cálculos complejos, modelos de regresión y pruebas de Hipótesis con rigor.",
        unidad: 3, orden: 111, subtema: "3.5 Software para el análisis de los datos.", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "¿Qué tipo de Software se utiliza comúnmente para el Análisis Cualitativo?",
        opciones: { A: "Paquetes Estadísticos (Cuantitativo).", B: "Software CAQDAS (Computer Assisted Qualitative Data Analysis Software) como NVivo o ATLAS.ti.", C: "Hojas de Cálculo (Cuantitativo).", D: "Lenguajes de Programación orientados a hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Estos programas ayudan a organizar, codificar, relacionar y visualizar datos textuales y multimedia generados en entrevistas o grupos focales.",
        unidad: 3, orden: 112, subtema: "3.5 Software para el análisis de los datos.", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "El uso de Software para el análisis de datos en investigación...",
        opciones: { A: "Reemplaza la necesidad de rigor metodológico.", B: "Aumenta la eficiencia, la precisión y la capacidad de manejar grandes volúmenes de datos (Big Data), pero no reemplaza la interpretación humana.", C: "Introduce sesgos automáticamente.", D: "Es solo necesario en estudios pequeños." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La decisión de qué análisis realizar y cómo interpretarlo sigue siendo del investigador.",
        unidad: 3, orden: 113, subtema: "3.5 Software para el análisis de los datos.", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "En Ingeniería de Software, el uso de Software de Gestión de Bases de Datos (ej. SQL) se considera útil para...",
        opciones: { A: "Análisis de texto narrativo.", B: "Organizar, limpiar y estructurar los datos cuantitativos antes de ser exportados al paquete estadístico.", C: "Diseño de gráficos finales.", D: "Cálculo de medias y medianas (Solo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La limpieza y organización de datos (Data Wrangling) es un paso crítico previo al análisis estadístico.",
        unidad: 3, orden: 114, subtema: "3.5 Software para el análisis de los datos.", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "La elección del Software de análisis depende principalmente de...",
        opciones: { A: "El costo del software (Solo).", B: "El Tipo de Datos (numéricos o textuales) y la Complejidad del Análisis requerido (descriptivo simple vs modelado avanzado).", C: "El color de la interfaz.", D: "La cantidad de errores de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Debe ser capaz de ejecutar los procedimientos metodológicos definidos en el Protocolo.",
        unidad: 3, orden: 115, subtema: "3.5 Software para el análisis de los datos.", tituloUnidad: "Recopilación e Interpretación de datos"
    },

    // 3.6 Interpretación de los resultados (Tema independiente)
    {
        pregunta: "¿Qué es la Interpretación de los Resultados?",
        opciones: { A: "El cálculo estadístico de los datos (Análisis).", B: "El proceso de dar sentido a los hallazgos del análisis, comparándolos con el Marco Teórico y respondiendo a la pregunta de investigación.", C: "La recolección de datos en bruto.", D: "La publicación directa sin discusión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el paso que transforma los datos procesados en conocimiento significativo.",
        unidad: 3, orden: 116, subtema: "3.6 Interpretación de los resultados", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "En la Interpretación, se evalúa si los hallazgos...",
        opciones: { A: "Fueron fáciles de calcular.", B: "Soportan o refutan la Hipótesis inicial, y se explica por qué ocurrió el resultado.", C: "Contradicen siempre la literatura existente.", D: "Fueron recopilados aleatoriamente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La investigación es útil tanto si confirma como si niega una Hipótesis previa.",
        unidad: 3, orden: 117, subtema: "3.6 Interpretación de los resultados", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "La Discusión (Discussion) es la sección del informe donde la interpretación...",
        opciones: { A: "Presenta datos en bruto.", B: "Compara los resultados obtenidos con la Literatura existente (Marco Teórico) para posicionar la contribución del estudio.", C: "Describe la metodología utilizada.", D: "Solo lista las referencias." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La discusión establece el diálogo entre el nuevo conocimiento y el conocimiento previo.",
        unidad: 3, orden: 118, subtema: "3.6 Interpretación de los resultados", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "Las Limitaciones (Limitations) del Estudio deben ser discutidas en la Interpretación para...",
        opciones: { A: "Aumentar el interés del lector.", B: "Ser Honesto y Transparente sobre los factores que pudieron afectar la validez o la generalización de los hallazgos.", C: "Demostrar que el diseño fue perfecto.", D: "Ignorar futuras investigaciones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La honestidad sobre las limitaciones es un signo de rigor científico.",
        unidad: 3, orden: 119, subtema: "3.6 Interpretación de los resultados", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    {
        pregunta: "La Interpretación de los Resultados debe concluir con...",
        opciones: { A: "Una nueva Hipótesis para el mismo estudio.", B: "Las Conclusiones Finales, que resumen las contribuciones del estudio y sugieren Futuras Líneas de Investigación.", C: "La eliminación de la metodología.", D: "El análisis de datos en bruto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las conclusiones cierran el ciclo del Método Científico y abren el paso al nuevo conocimiento.",
        unidad: 3, orden: 120, subtema: "3.6 Interpretación de los resultados", tituloUnidad: "Recopilación e Interpretación de datos"
    },
    // --- UNIDAD 4: Redacción y presentación de reporte de investigación ---

    // 4.1 Partes de un reporte científico. (Tema independiente)
    {
        pregunta: "¿Qué sección de un reporte científico tiene como objetivo justificar la investigación y establecer el estado del arte?",
        opciones: { A: "Resultados.", B: "Introducción.", C: "Apéndices.", D: "Referencias." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Introducción presenta el problema, revisa la literatura clave y define la hipótesis y los objetivos del estudio.",
        unidad: 4, orden: 121, subtema: "4.1 Partes de un reporte científico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "La sección de Metodología de un reporte científico responde a la pregunta:",
        opciones: { A: "¿Qué se encontró?", B: "¿Cómo se realizó el estudio?", C: "¿Por qué es importante?", D: "¿Cuál es el resumen?" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Metodología describe el diseño, la población, los instrumentos y los procedimientos para permitir la replicabilidad.",
        unidad: 4, orden: 122, subtema: "4.1 Partes de un reporte científico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "La sección de Discusión en un reporte científico tiene como objetivo principal:",
        opciones: { A: "Presentar las gráficas sin interpretación.", B: "Interpretar los resultados, compararlos con el marco teórico y explicar las implicaciones y limitaciones del estudio.", C: "Enumerar las referencias bibliográficas.", D: "Detallar el protocolo de la prueba piloto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Discusión es donde se transforma el análisis de datos en conocimiento y se posiciona la contribución del estudio.",
        unidad: 4, orden: 123, subtema: "4.1 Partes de un reporte científico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "La parte del reporte que debe ser concisa, auto-contenida y escrita al final, resumiendo todo el trabajo, es:",
        opciones: { A: "El Resumen (Abstract).", B: "La Conclusión.", C: "El Título.", D: "El Apéndice." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El Resumen es crucial para que el lector decida si vale la pena leer el artículo completo.",
        unidad: 4, orden: 124, subtema: "4.1 Partes de un reporte científico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Las Referencias Bibliográficas son una parte esencial del reporte porque:",
        opciones: { A: "Muestran la longitud del estudio.", B: "Reconocen el trabajo de otros (Ética) y permiten al lector verificar la evidencia y el marco teórico (Transparencia).", C: "Solo sirven para el factor de impacto.", D: "Sustituyen la sección de Resultados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La correcta citación es un principio ético y de calidad que soporta el rigor del estudio.",
        unidad: 4, orden: 125, subtema: "4.1 Partes de un reporte científico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },

    // 4.2 Estructura del artículo de investigación científica (Tema independiente)
    {
        pregunta: "¿Cuál es el acrónimo que define la estructura estándar de un artículo de investigación?",
        opciones: { A: "FODA (SWOT).", B: "IMRAD (Introducción, Métodos, Resultados, Discusión).", C: "SUS (System Usability Scale).", D: "PDCA (Plan-Do-Check-Act)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). IMRAD es el formato aceptado globalmente para la comunicación eficiente y estandarizada de la investigación científica.",
        unidad: 4, orden: 126, subtema: "4.2 Estructura del artículo de investigación científica", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "En la estructura IMRAD, ¿dónde se presenta la descripción de la muestra y los instrumentos de medición?",
        opciones: { A: "Introducción.", B: "Métodos.", C: "Resultados.", D: "Discusión." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La sección de Métodos detalla Cómo se hizo el estudio, incluyendo el diseño, los participantes y la recolección de datos.",
        unidad: 4, orden: 127, subtema: "4.2 Estructura del artículo de investigación científica", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "La sección de Resultados en el IMRAD debe centrarse en:",
        opciones: { A: "La interpretación y la comparación con la literatura (Discusión).", B: "La presentación objetiva de los hallazgos (tablas, gráficas, datos descriptivos) sin emitir juicios de valor.", C: "Las referencias futuras.", D: "La justificación del problema (Introducción)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La sección de Resultados es para reportar los datos analizados; la Interpretación y el Significado se reservan para la Discusión.",
        unidad: 4, orden: 128, subtema: "4.2 Estructura del artículo de investigación científica", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "¿Qué diferencia clave existe entre la sección de Resultados y la sección de Discusión en el IMRAD?",
        opciones: { A: "Resultados (Teoría); Discusión (Datos).", B: "Resultados (Datos 'crudos' y Análisis Descriptivo); Discusión (Interpretación, Implicaciones y Limitaciones).", C: "Resultados (Conclusiones); Discusión (Métodos).", D: "No hay ninguna diferencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Discusión es el 'cerebro' del artículo donde se argumenta sobre el significado de lo encontrado en los Resultados.",
        unidad: 4, orden: 129, subtema: "4.2 Estructura del artículo de investigación científica", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Las Limitaciones del Estudio y las Sugerencias para Futuras Investigaciones se presentan típicamente en la sección de:",
        opciones: { A: "Métodos.", B: "Discusión/Conclusiones.", C: "Resultados.", D: "Abstract." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las limitaciones y las proyecciones futuras son parte de la evaluación crítica y el cierre del estudio.",
        unidad: 4, orden: 130, subtema: "4.2 Estructura del artículo de investigación científica", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },

    // 4.3 Formato de referencias bibliográficas (Tema independiente)
    {
        pregunta: "¿Qué es un Formato de Referencias Bibliográficas?",
        opciones: { A: "Un estilo de diseño gráfico para la portada.", B: "Un conjunto de reglas estandarizadas para citar las fuentes utilizadas en un documento (ej. APA, IEEE, MLA).", C: "Un programa de software (Falso).", D: "La lista de autores del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La estandarización es esencial para la credibilidad y la facilidad de verificación de la fuente por parte del lector.",
        unidad: 4, orden: 131, subtema: "4.3 Formato de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de utilizar un Formato de Referencias estandarizado?",
        opciones: { A: "Ocultar las fuentes consultadas.", B: "Garantizar la uniformidad, la transparencia y el reconocimiento ético del trabajo de otros (evitar plagio).", C: "Hacer el trabajo más largo.", D: "Depende del gusto personal del autor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El formato elegido es un requisito ético y de rigor académico.",
        unidad: 4, orden: 132, subtema: "4.3 Formato de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "El Formato IEEE (Institute of Electrical and Electronics Engineers) es común en:",
        opciones: { A: "Psicología y Ciencias Sociales.", B: "Ingeniería, Ciencias de la Computación y Electrónica.", C: "Literatura y Humanidades.", D: "Medicina y Biología." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). IEEE es el formato estándar para reportes técnicos, conferencias y artículos en el área de TI e Ingeniería.",
        unidad: 4, orden: 133, subtema: "4.3 Formato de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "¿Qué componente de una cita es el más importante para la Ética y la Lógica del argumento?",
        opciones: { A: "El número de página.", B: "La cita en el texto (llamada a la fuente justo después de la idea utilizada).", C: "La fecha de publicación.", D: "La editorial del libro." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La cita en el texto establece inmediatamente dónde termina la idea del autor y comienza la idea referenciada.",
        unidad: 4, orden: 134, subtema: "4.3 Formato de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "La lista de Referencias al final del documento debe estar organizada:",
        opciones: { A: "Alfabéticamente por título de la fuente.", B: "Según el formato de estilo elegido (ej. Alfabéticamente por autor en APA, o Numéricamente por orden de aparición en IEEE).", C: "Por orden de importancia subjetiva.", D: "Por el color de la fuente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La organización (orden) es parte de la estandarización que exige el formato de referencias.",
        unidad: 4, orden: 135, subtema: "4.3 Formato de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },

    // 4.4 Software administrador de referencias bibliográficas (Tema independiente)
    {
        pregunta: "¿Qué es un Software Administrador de Referencias Bibliográficas?",
        opciones: { A: "Un editor de texto (Word).", B: "Una herramienta (ej. Mendeley, Zotero, EndNote) que automatiza la gestión, inserción y formateo de citas y referencias bibliográficas.", C: "Un programa de análisis estadístico.", D: "Un gestor de código fuente (Git)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos programas son esenciales para la investigación moderna, ya que aseguran el cumplimiento del formato y ahorran tiempo al investigador.",
        unidad: 4, orden: 136, subtema: "4.4 Software administrador de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de usar un administrador de referencias?",
        opciones: { A: "Permite el plagio sin ser detectado (Falso).", B: "Facilita el cambio rápido y preciso entre diferentes estilos de citación (ej. de APA a IEEE) con un solo clic.", C: "Mejora la calidad del diseño experimental.", D: "Reemplaza la necesidad de hacer una revisión de literatura." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La capacidad de reformatear el documento rápidamente es crucial al enviar a diferentes revistas o conferencias.",
        unidad: 4, orden: 137, subtema: "4.4 Software administrador de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Estos programas funcionan típicamente integrándose con:",
        opciones: { A: "Sensores biométricos.", B: "Editores de texto (Word, LaTeX) y navegadores web (para capturar la información de la fuente).", C: "Máquinas de impresión 3D.", D: "El hardware de la computadora." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La integración permite insertar la cita directamente en el texto mientras se escribe y generar la lista de referencias automáticamente al final.",
        unidad: 4, orden: 138, subtema: "4.4 Software administrador de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "¿Qué función cumple la biblioteca personal de un administrador de referencias?",
        opciones: { A: "Almacenar datos en bruto.", B: "Organizar y almacenar los metadatos (autor, título, año, revista, etc.) y a menudo el PDF del artículo para consulta futura.", C: "Ejecutar el análisis estadístico.", D: "Publicar el artículo en Acceso Abierto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Centraliza las fuentes y facilita la gestión de grandes volúmenes de literatura.",
        unidad: 4, orden: 139, subtema: "4.4 Software administrador de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "¿Por qué es importante verificar los metadatos capturados automáticamente por el software?",
        opciones: { A: "Para hacer la cita más larga.", B: "Para corregir errores de tipografía o formato incorrecto (ej. mayúsculas, nombres de autor) antes de generar las referencias finales.", C: "Para eliminar autores.", D: "Para cambiar el orden de las referencias." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Ningún software es perfecto; la revisión manual es necesaria para garantizar la precisión y el rigor de la citación.",
        unidad: 4, orden: 140, subtema: "4.4 Software administrador de referencias bibliográficas", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },

    // 4.5 Póster y presentaciones orales (Tema independiente)
    {
        pregunta: "¿Cuál es el objetivo principal de una Presentación Oral en un evento académico?",
        opciones: { A: "Reemplazar el artículo escrito (Falso).", B: "Comunicar los hallazgos clave de la investigación de manera concisa y atractiva, promoviendo el debate y la interacción con la audiencia.", C: "Ocultar la metodología.", D: "Distribuir el código fuente completo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La presentación es un medio para difundir la investigación y recibir retroalimentación rápida.",
        unidad: 4, orden: 141, subtema: "4.5 Póster y presentaciones orales", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Un Póster Científico se caracteriza por su énfasis en:",
        opciones: { A: "Texto denso y largo.", B: "Contenido visual (gráficos, diagramas, tablas) y texto conciso para comunicar la información esencial rápidamente.", C: "Solo la sección de referencias.", D: "El detalle metodológico excesivo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Póster debe ser atractivo y permitir que el lector lo asimile en pocos minutos (presentación 'visual').",
        unidad: 4, orden: 142, subtema: "4.5 Póster y presentaciones orales", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "¿Qué rol juega la sección de Resultados en una Presentación Oral?",
        opciones: { A: "Ser la parte más larga y detallada.", B: "Centrarse solo en los resultados más relevantes (clave) que soporten la conclusión y presentarlos de forma gráfica y simple.", C: "Omitir los datos cuantitativos.", D: "Ignorar la hipótesis." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El tiempo limitado obliga a filtrar y priorizar la evidencia más impactante.",
        unidad: 4, orden: 143, subtema: "4.5 Póster y presentaciones orales", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Una Presentación Oral efectiva debe tener como objetivo primario:",
        opciones: { A: "Leer todo el texto de las diapositivas.", B: "Contar una historia clara y coherente, manteniendo la atención de la audiencia y destacando la contribución.", C: "Terminar antes de tiempo.", D: "Utilizar muchos colores y fuentes diferentes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El ponente es el narrador; las diapositivas son solo apoyo visual, no el guion.",
        unidad: 4, orden: 144, subtema: "4.5 Póster y presentaciones orales", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Durante una sesión de Póster, el investigador debe:",
        opciones: { A: "Estar ausente.", B: "Estar presente junto al póster para responder preguntas, explicar la investigación e interactuar directamente con los interesados.", C: "Ignorar a los visitantes.", D: "Solo repartir copias del artículo completo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La interacción directa es el valor agregado de la presentación en formato Póster.",
        unidad: 4, orden: 145, subtema: "4.5 Póster y presentaciones orales", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },

    // 4.6 Estructura de una presentación en evento académico. (Tema independiente)
    {
        pregunta: "¿Cuál es la estructura mínima esencial para las diapositivas de una presentación académica?",
        opciones: { A: "Solo Título y Conclusiones.", B: "Título/Autores, Introducción/Problema, Metodología, Resultados Clave, Conclusiones y Futuro Trabajo.", C: "Solo Resultados y Referencias.", D: "Metodología, Código Fuente y Anexos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Esta estructura refleja el IMRAD y cubre los puntos esenciales del proceso de investigación.",
        unidad: 4, orden: 146, subtema: "4.6 Estructura de una presentación en evento académico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Las diapositivas de Introducción en la presentación deben enfocarse en:",
        opciones: { A: "La discusión de las limitaciones.", B: "El Problema, la Justificación (Por qué es relevante) y la Hipótesis de manera muy concisa.", C: "El detalle de cada tabla estadística.", D: "La lista completa de referencias." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La audiencia necesita entender el 'Porqué' antes de que le muestres el 'Qué' y el 'Cómo'.",
        unidad: 4, orden: 147, subtema: "4.6 Estructura de una presentación en evento académico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "La regla de diseño 'Menos es Más' (minimalismo) es crucial para las diapositivas porque:",
        opciones: { A: "Asegura el uso de texto denso.", B: "Evita la sobrecarga cognitiva, facilita la asimilación del mensaje y dirige la atención al ponente, no al texto.", C: "Permite usar muchas animaciones.", D: "Reduce el número de resultados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Una diapositiva debe contener ideas clave, no párrafos completos.",
        unidad: 4, orden: 148, subtema: "4.6 Estructura de una presentación en evento académico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "El tiempo asignado a la sección de Resultados y Discusión en una presentación de 15 minutos debe ser:",
        opciones: { A: "El 10% del tiempo total.", B: "La mayor parte del tiempo (alrededor del 50-60%) ya que es el núcleo de la contribución.", C: "Solo 1 minuto.", D: "Igual que el tiempo asignado al título." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El foco de la presentación debe estar en lo que se encontró y lo que significa, no en el contexto (Introducción) o el futuro (Conclusiones).",
        unidad: 4, orden: 149, subtema: "4.6 Estructura de una presentación en evento académico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    },
    {
        pregunta: "Una buena Presentación Oral finaliza con:",
        opciones: { A: "Una lista de errores de código.", B: "Un resumen de las Contribuciones y una diapositiva clara de Agradecimientos (con datos de contacto y líneas futuras).", C: "La lectura del Abstract.", D: "Una disculpa por la metodología." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La última diapositiva debe dejar un mensaje claro y facilitar el contacto para futuras colaboraciones.",
        unidad: 4, orden: 150, subtema: "4.6 Estructura de una presentación en evento académico.", tituloUnidad: "Redacción y presentación de reporte de investigación"
    }
];