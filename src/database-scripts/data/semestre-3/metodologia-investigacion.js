// ID del curso
export const ID_METODOLOGIA_INVESTIGACION = "metodologia-investigacion";

// Array de preguntas
export const preguntasMetodologiaInvestigacion = [
    // --- UNIDAD 1: Introducción a la investigación científica ---
    // 1.1. Introducción y tipos de conocimiento
    {
        pregunta: "¿Qué es el 'conocimiento empírico'?",
        opciones: { A: "El que se adquiere a través de la experiencia y los sentidos.", B: "El que se adquiere únicamente leyendo libros.", C: "El que se basa en la fe.", D: "El que se obtiene por razonamiento lógico." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El conocimiento empírico es el que se obtiene a través de la observación directa y la experiencia personal en el mundo.",
        unidad: 1, orden: 1, subtema: "1.1. Introducción y tipos de conocimiento", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es el 'conocimiento científico'?",
        opciones: { A: "Una opinión personal bien fundamentada.", B: "Un conjunto de hechos que son absolutamente verdaderos e inmutables.", C: "Un conocimiento sistemático, verificable y objetivo obtenido a través del método científico.", D: "El conocimiento que se tiene por intuición." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El conocimiento científico se caracteriza por ser racional, sistemático, objetivo y verificable, y se obtiene siguiendo los pasos del método científico.",
        unidad: 1, orden: 2, subtema: "1.1. Introducción y tipos de conocimiento", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "La principal diferencia entre el conocimiento empírico y el científico es que el científico es...",
        opciones: { A: "Más antiguo.", B: "Innecesario.", C: "Sistemático, metódico y busca explicaciones universales.", D: "Basado en la experiencia personal y es subjetivo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Mientras el conocimiento empírico es útil pero desorganizado y subjetivo, el científico es riguroso, sigue un método y busca leyes generales.",
        unidad: 1, orden: 3, subtema: "1.1. Introducción y tipos de conocimiento", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es el 'conocimiento intuitivo'?",
        opciones: { A: "El conocimiento obtenido tras un largo estudio.", B: "El conocimiento que se adquiere de una autoridad.", C: "Un entendimiento o percepción directa de la verdad, sin un razonamiento consciente.", D: "El único tipo de conocimiento válido." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es un 'presentimiento' o 'corazonada' que aparece sin un proceso lógico aparente, aunque a menudo se basa en experiencias previas procesadas inconscientemente.",
        unidad: 1, orden: 4, subtema: "1.1. Introducción y tipos de conocimiento", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Cuál es el propósito de la investigación científica?",
        opciones: { A: "Solo para obtener un título académico.", B: "Generar nuevo conocimiento, validar el existente y encontrar soluciones a problemas.", C: "Demostrar que las ideas antiguas son incorrectas.", D: "Complicar las cosas simples." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La investigación es el motor del progreso, ya que busca entender el mundo (ciencia básica) o resolver problemas (ciencia aplicada).",
        unidad: 1, orden: 5, subtema: "1.1. Introducción y tipos de conocimiento", tituloUnidad: "Introducción a la investigación científica"
    },
    // 1.2. Ciencia, método y metodología
    {
        pregunta: "¿Qué es la 'Ciencia'?",
        opciones: { A: "Un conjunto de verdades absolutas e inmutables.", B: "Un cuerpo de conocimiento sistemático y organizado obtenido a través del método científico.", C: "Una opinión compartida por muchos.", D: "El uso de computadoras." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La ciencia es tanto el proceso (método) como el producto (conocimiento) de la investigación rigurosa del mundo.",
        unidad: 1, orden: 6, subtema: "1.2. Ciencia, método y metodología", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es un 'Método'?",
        opciones: { A: "El resultado final de la investigación.", B: "Una serie de pasos ordenados y sistemáticos para alcanzar un objetivo.", C: "La teoría detrás de la investigación.", D: "Una herramienta de laboratorio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un método es el 'cómo', el procedimiento o las 'recetas' que se siguen para realizar una tarea o investigación.",
        unidad: 1, orden: 7, subtema: "1.2. Ciencia, método y metodología", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es la 'Metodología'?",
        opciones: { A: "Es exactamente lo mismo que un 'método'.", B: "La lista de materiales usados.", C: "El estudio teórico y el análisis de los métodos que se aplican en una disciplina.", D: "La conclusión del estudio." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La metodología es el 'estudio del método'. Es la justificación teórica de *por qué* se elige un método específico para una investigación.",
        unidad: 1, orden: 8, subtema: "1.2. Ciencia, método y metodología", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "La diferencia clave entre método y metodología es:",
        opciones: { A: "El método son los pasos; la metodología es la justificación de por qué esos pasos son los correctos.", B: "El método es teórico; la metodología es práctica.", C: "No hay diferencia real.", D: "El método es para ciencia aplicada; la metodología para ciencia básica." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El método es el 'qué hacer' (la técnica), la metodología es el 'por qué hacerlo así' (la ciencia del método).",
        unidad: 1, orden: 9, subtema: "1.2. Ciencia, método y metodología", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Por qué es crucial la metodología en la ciencia?",
        opciones: { A: "Porque garantiza que los resultados serán 100% verdaderos.", B: "Porque asegura que la investigación sea válida, confiable y que pueda ser replicada por otros.", C: "Porque hace que el reporte se vea más largo y profesional.", D: "Porque es una tradición antigua." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La metodología es lo que da validez científica a un estudio. Sin una metodología clara, los resultados no son confiables.",
        unidad: 1, orden: 10, subtema: "1.2. Ciencia, método y metodología", tituloUnidad: "Introducción a la investigación científica"
    },
    // 1.3. El método científico y sus características
    {
        pregunta: "¿Cuál es el primer paso del método científico?",
        opciones: { A: "Conclusión", B: "Experimentación", C: "Observación y planteamiento del problema", D: "Publicación" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Todo proceso científico se origina al observar un fenómeno o identificar un problema que necesita una explicación.",
        unidad: 1, orden: 11, subtema: "1.3. El método científico y sus características", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es una 'hipótesis'?",
        opciones: { A: "Una ley científica comprobada.", B: "La conclusión final del estudio.", C: "Una explicación o predicción tentativa y comprobable sobre un fenómeno.", D: "Un hecho." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La hipótesis es una 'suposición informada' que el investigador intentará probar (o refutar) mediante la experimentación.",
        unidad: 1, orden: 12, subtema: "1.3. El método científico y sus características", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "La característica 'objetivo' del método científico significa que...",
        opciones: { A: "Se basa en opiniones personales y sesgos.", B: "Se basa en hechos medibles y evidencia, libre de prejuicios.", C: "Es muy difícil de entender.", D: "Siempre llega a la verdad absoluta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La objetividad requiere que los hallazgos se basen en la evidencia y no en los deseos o creencias del investigador.",
        unidad: 1, orden: 13, subtema: "1.3. El método científico y sus características", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "La característica 'sistemático' del método científico significa que...",
        opciones: { A: "Se hace de forma aleatoria.", B: "Sigue una serie de pasos lógicos y ordenados.", C: "Solo se aplica a sistemas de computadoras.", D: "Es muy rápido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Sistemático' implica que el método sigue un proceso definido (Observación, Hipótesis, Experimentación, etc.) y no saltos al azar.",
        unidad: 1, orden: 14, subtema: "1.3. El método científico y sus características", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué significa que el conocimiento científico es 'falsable' (según Karl Popper)?",
        opciones: { A: "Que es falso.", B: "Que no es importante.", C: "Que debe ser posible diseñar un experimento que *pueda* demostrar que es falso.", D: "Que solo se aplica a la física." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La falsabilidad es clave: una teoría es científica solo si se expone al riesgo de ser refutada. Las ideas que 'no se pueden probar falsas' no son científicas.",
        unidad: 1, orden: 15, subtema: "1.3. El método científico y sus características", tituloUnidad: "Introducción a la investigación científica"
    },
    // 1.3.1. Enfoque de la investigación cuantitativa, cualitativa y mixta
    {
        pregunta: "¿Cuál es el objetivo del enfoque 'cuantitativo'?",
        opciones: { A: "Explorar significados profundos y experiencias.", B: "Probar hipótesis, medir variables y analizar datos numéricos usando estadística.", C: "Entrevistar a personas.", D: "Observar un fenómeno sin medirlo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El enfoque cuantitativo se centra en la 'cantidad'. Usa números y estadísticas para encontrar patrones y probar teorías.",
        unidad: 1, orden: 16, subtema: "1.3.1. Enfoque de la investigación cuantitativa, cualitativa y mixta", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Cuál es el objetivo del enfoque 'cualitativo'?",
        opciones: { A: "Medir variables con precisión.", B: "Generalizar resultados a una gran población.", C: "Comprender el 'por qué' y el 'cómo' de un fenómeno, explorando significados y contextos.", D: "Usar encuestas a gran escala." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El enfoque cualitativo se centra en la 'cualidad'. Usa métodos como entrevistas o análisis de texto para entender la profundidad de un problema.",
        unidad: 1, orden: 17, subtema: "1.3.1. Enfoque de la investigación cuantitativa, cualitativa y mixta", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué tipo de datos utiliza principalmente la investigación cualitativa?",
        opciones: { A: "Números y porcentajes.", B: "Resultados de experimentos de laboratorio.", C: "Texto (entrevistas), imágenes, observaciones de comportamiento.", D: "Estadísticas." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La investigación cualitativa recolecta datos no numéricos, buscando riqueza y profundidad en la información.",
        unidad: 1, orden: 18, subtema: "1.3.1. Enfoque de la investigación cuantitativa, cualitativa y mixta", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es un 'enfoque mixto'?",
        opciones: { A: "Una investigación que no está segura de su enfoque.", B: "Una investigación que falló.", C: "La integración de métodos cuantitativos y cualitativos en un mismo estudio.", D: "Una investigación puramente teórica." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El enfoque mixto busca obtener una comprensión más completa combinando la generalidad de los números (cuantitativo) con la profundidad del significado (cualitativo).",
        unidad: 1, orden: 19, subtema: "1.3.1. Enfoque de la investigación cuantitativa, cualitativa y mixta", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "Un investigador aplica una encuesta (cuantitativo) y luego hace entrevistas a fondo (cualitativo). Está usando un enfoque...",
        opciones: { A: "Mixto", B: "Cuantitativo puro", C: "Cualitativo puro", D: "Inválido" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Al combinar ambos tipos de recolección de datos, el investigador está empleando un enfoque mixto para fortalecer su estudio.",
        unidad: 1, orden: 20, subtema: "1.3.1. Enfoque de la investigación cuantitativa, cualitativa y mixta", tituloUnidad: "Introducción a la investigación científica"
    },
    // 1.4. Tipos de métodos (deductivo, inductivo, sintético y analítico)
    {
        pregunta: "¿Qué es el 'método deductivo'?",
        opciones: { A: "Va de lo específico a lo general.", B: "Va de lo general (una teoría o premisa) a lo específico (una conclusión).", C: "Se basa en unir partes.", D: "Se basa en separar partes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El razonamiento deductivo parte de una ley o teoría general y la aplica a un caso particular para ver si se cumple.",
        unidad: 1, orden: 21, subtema: "1.4. Tipos de métodos (deductivo, inductivo, sintético y analítico)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es el 'método inductivo'?",
        opciones: { A: "Va de lo general a lo específico.", B: "Va de observaciones específicas y particulares para construir una teoría general.", C: "Es lo mismo que el método deductivo.", D: "Separa un todo en sus partes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El razonamiento inductivo observa múltiples casos específicos (ej. 'este cisne es blanco', 'este otro es blanco') para proponer una regla general ('todos los cisnes son blancos').",
        unidad: 1, orden: 22, subtema: "1.4. Tipos de métodos (deductivo, inductivo, sintético y analítico)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "La investigación cualitativa suele estar más asociada con el método...",
        opciones: { A: "Deductivo", B: "Inductivo", C: "Hipotético", D: "Experimental" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La investigación cualitativa a menudo usa la inducción, observando casos específicos para *generar* una nueva teoría o comprensión.",
        unidad: 1, orden: 23, subtema: "1.4. Tipos de métodos (deductivo, inductivo, sintético y analítico)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué hace el 'método analítico'?",
        opciones: { A: "Junta las partes para formar un todo.", B: "Descompone un problema (el 'todo') en sus partes constituyentes para estudiarlas por separado.", C: "Va de lo general a lo específico.", D: "Va de lo específico a lo general." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. 'Análisis' significa 'descomponer'. Este método es fundamental para entender problemas complejos al estudiar sus componentes.",
        unidad: 1, orden: 24, subtema: "1.4. Tipos de métodos (deductivo, inductivo, sintético y analítico)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué hace el 'método sintético'?",
        opciones: { A: "Descompone un todo en sus partes.", B: "Es lo mismo que el método deductivo.", C: "Combina elementos o partes separadas para formar un 'todo' coherente.", D: "Es lo mismo que el método analítico." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. 'Síntesis' significa 'componer'. Es el proceso opuesto al análisis; busca integrar la información para tener una visión de conjunto.",
        unidad: 1, orden: 25, subtema: "1.4. Tipos de métodos (deductivo, inductivo, sintético y analítico)", tituloUnidad: "Introducción a la investigación científica"
    },
    // 1.5. Alcance de la investigación (exploratorio, descriptivo, correlacional y explicativo)
    {
        pregunta: "¿Qué es una investigación de alcance 'exploratorio'?",
        opciones: { A: "Busca probar una hipótesis muy específica.", B: "Se realiza cuando el tema ha sido poco estudiado y se busca tener una primera aproximación.", C: "Busca explicar las causas de un fenómeno.", D: "Mide la relación entre dos variables." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El alcance exploratorio es el punto de partida, usado para 'explorar' un terreno nuevo o poco conocido.",
        unidad: 1, orden: 26, subtema: "1.5. Alcance de la investigación (exploratorio, descriptivo, correlacional y explicativo)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es una investigación de alcance 'descriptivo'?",
        opciones: { A: "Busca encontrar las causas.", B: "Busca medir y especificar las propiedades y características de un fenómeno o grupo.", C: "Es el primer paso en un tema nuevo.", D: "Busca predecir qué pasará." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Su objetivo es 'describir' cómo es algo. Un censo, que mide cuántas personas viven en un lugar, es un estudio descriptivo.",
        unidad: 1, orden: 27, subtema: "1.5. Alcance de la investigación (exploratorio, descriptivo, correlacional y explicativo)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es una investigación de alcance 'correlacional'?",
        opciones: { A: "Busca explicar por qué dos variables están relacionadas.", B: "Solo describe una variable.", C: "Busca saber si dos o más variables están relacionadas (si una cambia, la otra también) y qué tan fuerte es esa relación.", D: "Es lo mismo que 'exploratorio'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Correlación' no implica 'causa'. Solo nos dice si dos variables (ej. 'horas de estudio' y 'calificación') se mueven juntas.",
        unidad: 1, orden: 28, subtema: "1.5. Alcance de la investigación (exploratorio, descriptivo, correlacional y explicativo)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es una investigación de alcance 'explicativo'?",
        opciones: { A: "Es el nivel más superficial de investigación.", B: "Solo busca describir un fenómeno.", C: "Busca determinar las *causas* de un fenómeno (contestar el 'por qué').", D: "Solo explora un tema nuevo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es el nivel más profundo. Un estudio explicativo busca entender las relaciones de causa y efecto. (Ej. *Por qué* fumar *causa* cáncer).",
        unidad: 1, orden: 29, subtema: "1.5. Alcance de la investigación (exploratorio, descriptivo, correlacional y explicativo)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "Un estudio que busca saber si 'el número de horas de sueño' está relacionado con 'el promedio escolar' es de alcance...",
        opciones: { A: "Exploratorio", B: "Descriptivo", C: "Correlacional", D: "Explicativo" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El estudio no busca *causar* falta de sueño, solo *medir* si las dos variables (horas de sueño y promedio) se relacionan.",
        unidad: 1, orden: 30, subtema: "1.5. Alcance de la investigación (exploratorio, descriptivo, correlacional y explicativo)", tituloUnidad: "Introducción a la investigación científica"
    },
    // 1.6. Tipos de investigación (básica y aplicada)
    {
        pregunta: "¿Qué es la 'investigación básica' (o pura)?",
        opciones: { A: "Una investigación muy fácil de hacer.", B: "Investigación que busca resolver un problema práctico e inmediato.", C: "Investigación que busca generar nuevo conocimiento y teorías, sin un fin práctico inmediato.", D: "Una investigación que se aplica a un producto." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Su motivación es la 'curiosidad' y el deseo de 'entender' cómo funciona el universo. (Ej. Estudiar un nuevo tipo de partícula).",
        unidad: 1, orden: 31, subtema: "1.6. Tipos de investigación (básica y aplicada)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es la 'investigación aplicada'?",
        opciones: { A: "Investigación que busca generar teorías universales.", B: "Investigación que no tiene un propósito claro.", C: "Investigación diseñada para resolver un problema práctico y específico.", D: "Una investigación que aún no se ha hecho." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Su motivación es 'resolver' algo. (Ej. Crear una vacuna, desarrollar un algoritmo de software más eficiente).",
        unidad: 1, orden: 32, subtema: "1.6. Tipos de investigación (básica y aplicada)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "Un estudio para encontrar un nuevo material que haga las baterías de celular más eficientes es investigación...",
        opciones: { A: "Básica", B: "Aplicada", C: "Histórica", D: "Exploratoria" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Tiene un objetivo práctico y comercial directo: mejorar un producto existente.",
        unidad: 1, orden: 33, subtema: "1.6. Tipos de investigación (básica y aplicada)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "Un estudio sobre el comportamiento de los agujeros negros es investigación...",
        opciones: { A: "Básica", B: "Aplicada", C: "Mixta", D: "Descriptiva" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Busca expandir el conocimiento fundamental de la física, sin una aplicación práctica inmediata en mente.",
        unidad: 1, orden: 34, subtema: "1.6. Tipos de investigación (básica y aplicada)", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Cuál es la relación entre la investigación básica y la aplicada?",
        opciones: { A: "No tienen relación.", B: "La investigación aplicada a menudo utiliza el conocimiento generado por la básica para crear soluciones.", C: "Son opuestas y compiten.", D: "La básica es obsoleta, solo importa la aplicada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La investigación básica (ej. descubrir la electricidad) sienta las bases teóricas que la aplicada (ej. inventar la bombilla) utiliza después.",
        unidad: 1, orden: 35, subtema: "1.6. Tipos de investigación (básica y aplicada)", tituloUnidad: "Introducción a la investigación científica"
    },
    // 1.7. Características y elementos del protocolo de investigación
    {
        pregunta: "¿Qué es un 'protocolo de investigación'?",
        opciones: { A: "El artículo final publicado.", B: "Las conclusiones del estudio.", C: "Un documento que detalla el plan completo de la investigación *antes* de realizarla.", D: "Un resumen de la investigación." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el 'mapa' o 'plano' del proyecto. Define qué se va a hacer, por qué, cómo, cuándo y dónde.",
        unidad: 1, orden: 36, subtema: "1.7. Características y elementos del protocolo de investigación", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un elemento esencial de un protocolo de investigación?",
        opciones: { A: "Planteamiento del problema", B: "Marco Teórico", C: "Metodología", D: "Resultados finales y conclusiones" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. Los resultados y conclusiones se obtienen *después* de hacer la investigación. El protocolo es el *plan* (antes de).",
        unidad: 1, orden: 37, subtema: "1.7. Características y elementos del protocolo de investigación", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es el 'planteamiento del problema' en un protocolo?",
        opciones: { A: "La solución al problema.", B: "La parte que define qué se va a investigar, por qué es un problema y cuáles son sus límites.", C: "El cronograma.", D: "El presupuesto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la sección fundamental que establece el 'qué' y el 'por qué' de la investigación.",
        unidad: 1, orden: 38, subtema: "1.7. Características y elementos del protocolo de investigación", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué es la 'Justificación' en un protocolo?",
        opciones: { A: "La hipótesis.", B: "La sección que explica *por qué* la investigación es importante y *para qué* servirá.", C: "El diseño experimental.", D: "La lista de referencias." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La justificación defiende la relevancia del estudio (social, teórica, práctica) y convence al lector de que vale la pena hacerlo.",
        unidad: 1, orden: 39, subtema: "1.7. Características y elementos del protocolo de investigación", tituloUnidad: "Introducción a la investigación científica"
    },
    {
        pregunta: "¿Qué describe la sección de 'Metodología' en un protocolo?",
        opciones: { A: "Las teorías existentes sobre el tema.", B: "El 'cómo' se va a realizar la investigación (diseño, población, instrumentos, análisis).", C: "La historia del problema.", D: "Las preguntas de investigación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el plan de acción detallado. Describe la 'receta' que se seguirá para recolectar y analizar los datos.",
        unidad: 1, orden: 40, subtema: "1.7. Características y elementos del protocolo de investigación", tituloUnidad: "Introducción a la investigación científica"
    },
    // --- UNIDAD 2: Planteamiento de un problema de investigación ---
    // 2.1. Fundamentos e ideas de una Investigación
    {
        pregunta: "¿De dónde surgen principalmente las 'ideas' para una investigación?",
        opciones: { A: "Únicamente de los libros de texto.", B: "De la inspiración divina.", C: "De experiencias, observación de problemas, lectura de otros estudios o necesidad de la industria.", D: "De un sueño." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Las ideas de investigación son 'oportunidades' que surgen de la observación del mundo real, la revisión de literatura existente o problemas prácticos.",
        unidad: 2, orden: 41, subtema: "2.1. Fundamentos e ideas de una Investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Cuál es el primer paso después de tener una 'idea' de investigación?",
        opciones: { A: "Comenzar a recolectar datos inmediatamente.", B: "Escribir las conclusiones.", C: "Revisar la literatura para ver qué se sabe ya del tema y si la idea es viable.", D: "Publicar la idea." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una idea inicial es vaga. La revisión de la literatura (Estado del Arte) es fundamental para afinarla, enfocarla y asegurarse de que no se ha hecho ya.",
        unidad: 2, orden: 42, subtema: "2.1. Fundamentos e ideas de una Investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Un buen fundamento para una investigación en ingeniería de software sería...",
        opciones: { A: "Un presentimiento de que un algoritmo es lento.", B: "La observación de que los programadores de una empresa cometen el mismo error repetidamente.", C: "Querer usar una tecnología nueva solo porque es popular.", D: "Una opinión personal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Esta es una observación de un problema real y medible, que puede fundamentar una investigación sobre usabilidad, capacitación o diseño de herramientas.",
        unidad: 2, orden: 43, subtema: "2.1. Fundamentos e ideas de una Investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué significa que una idea de investigación debe ser 'novedosa'?",
        opciones: { A: "Que nadie en el mundo la haya pensado jamás.", B: "Que debe usar la tecnología más cara del mercado.", C: "Que aporta una nueva perspectiva, un nuevo método o estudia un problema no resuelto.", D: "Que es muy difícil." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La novedad no significa 'totalmente original', sino que contribuye con algo nuevo (un 'gap' de conocimiento) a lo que ya se sabe.",
        unidad: 2, orden: 44, subtema: "2.1. Fundamentos e ideas de una Investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué es la 'viabilidad' de una idea de investigación?",
        opciones: { A: "Qué tan popular es la idea.", B: "Si la idea es 100% original.", C: "La evaluación realista de si se tienen los recursos (tiempo, dinero, habilidades, acceso) para hacer el estudio.", D: "La importancia teórica del tema." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una idea puede ser brillante, pero si es 'inviable' (ej. 'curar el cáncer en 6 meses'), no puede ser un proyecto de investigación.",
        unidad: 2, orden: 45, subtema: "2.1. Fundamentos e ideas de una Investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.2. Elección del tema
    {
        pregunta: "¿Qué es la 'elección del tema'?",
        opciones: { A: "El proceso de definir el área general de interés para la investigación.", B: "La hipótesis final.", C: "La conclusión del estudio.", D: "El título exacto del protocolo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el primer filtro. La 'idea' (ej. 'los programadores se estresan') se convierte en un 'tema' (ej. 'Impacto de la metodología Scrum en el estrés del programador').",
        unidad: 2, orden: 46, subtema: "2.2. Elección del tema", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué es 'delimitar' un tema de investigación?",
        opciones: { A: "Hacerlo lo más amplio posible.", B: "Enfocar el tema a un aspecto específico, un contexto particular y un tiempo definido.", C: "Elegir un tema que nadie más haya estudiado.", D: "Escribir el título." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Estudiar el software' es muy amplio. 'Estudiar el impacto de Python en la productividad de estudiantes de 3er semestre en 2025' está delimitado.",
        unidad: 2, orden: 47, subtema: "2.2. Elección del tema", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Un error común al elegir un tema es...",
        opciones: { A: "Elegir un tema relevante y viable.", B: "Elegir un tema demasiado amplio que no se puede cubrir en el tiempo disponible.", C: "Elegir un tema basado en la literatura existente.", D: "Delimitar el tema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Querer 'analizar el impacto de la IA en el mundo' es un tema de libro, no de un protocolo. Es crucial delimitar a algo manejable.",
        unidad: 2, orden: 48, subtema: "2.2. Elección del tema", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Cuál de los siguientes es un tema MEJOR delimitado para un ingeniero en software?",
        opciones: { A: "La historia de la computación.", B: "Análisis de la eficiencia del algoritmo Quicksort vs. Mergesort en arreglos de gran tamaño.", C: "El futuro de la Inteligencia Artificial.", D: "Las redes sociales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Este tema está enfocado (dos algoritmos), tiene variables medibles (eficiencia, tamaño) y es específico del área de ingeniería.",
        unidad: 2, orden: 49, subtema: "2.2. Elección del tema", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Por qué es importante el 'interés personal' al elegir un tema?",
        opciones: { A: "No es importante, solo importa la objetividad.", B: "Porque la investigación es un proceso largo y la motivación es crucial para completarlo.", C: "Porque solo debes investigar lo que ya sabes.", D: "Para que sea más fácil." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El interés genuino en el tema es un factor clave para mantener la perseverancia y la 'honestidad académica' mencionada en la competencia.",
        unidad: 2, orden: 50, subtema: "2.2. Elección del tema", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.2.1. Estado del arte
    {
        pregunta: "¿Qué es el 'Estado del Arte'?",
        opciones: { A: "Un museo de tecnología.", B: "El resumen de tu propia investigación.", C: "Una revisión de la literatura más reciente y relevante sobre lo que ya se sabe del tema.", D: "El título de la investigación." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la 'foto' de la frontera del conocimiento actual. Responde a la pregunta: ¿Qué es lo último que se ha investigado sobre esto?",
        unidad: 2, orden: 51, subtema: "2.2.1. Estado del arte", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Cuál es el propósito de realizar el 'Estado del Arte'?",
        opciones: { A: "Para copiar ideas de otros autores.", B: "Para identificar 'gaps' (vacíos) en el conocimiento que tu investigación pueda llenar.", C: "Para demostrar que sabes más que otros autores.", D: "Solo para alargar el protocolo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El estado del arte te permite decir: 'Esto se sabe, esto se sabe, pero *esto* (tu 'gap') no se ha estudiado, y mi investigación lo cubrirá'.",
        unidad: 2, orden: 52, subtema: "2.2.1. Estado del arte", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "La diferencia entre 'Estado del Arte' y 'Marco Teórico' es que...",
        opciones: { A: "Son exactamente lo mismo.", B: "El Estado del Arte son las investigaciones; el Marco Teórico son las teorías y conceptos.", C: "El Estado del Arte es más largo.", D: "El Marco Teórico no es necesario." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El Estado del Arte son los *papers* y estudios (qué se hizo). El Marco Teórico son los *conceptos* y modelos que usarás para explicar tu tema.",
        unidad: 2, orden: 53, subtema: "2.2.1. Estado del arte", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué tipo de fuentes se usan principalmente para un 'Estado del Arte' en ingeniería?",
        opciones: { A: "Blogs y videos de YouTube.", B: "Periódicos y revistas de opinión.", C: "Artículos de conferencia (proceedings) y revistas científicas (journals) de los últimos años.", D: "Libros de texto antiguos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. En tecnología, el conocimiento avanza muy rápido, por lo que las publicaciones arbitradas (peer-reviewed) y recientes (ej. IEEE, ACM) son cruciales.",
        unidad: 2, orden: 54, subtema: "2.2.1. Estado del arte", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué es un 'gap' o vacío de investigación?",
        opciones: { A: "Un error en un estudio previo.", B: "Una pregunta que los estudios anteriores no han respondido o han respondido mal.", C: "Un tema que no le importa a nadie.", D: "El espacio entre párrafos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El objetivo del Estado del Arte es encontrar ese 'hueco' en el conocimiento que tu investigación se propone llenar.",
        unidad: 2, orden: 55, subtema: "2.2.1. Estado del arte", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.3. Planteamiento del problema de investigación
    {
        pregunta: "¿Qué es el 'Planteamiento del Problema'?",
        opciones: { A: "La sección que describe la solución detallada.", B: "La sección que describe la situación actual (síntomas), sus causas probables y el pronóstico (qué pasa si no se hace nada).", C: "La hipótesis.", D: "El resumen del estudio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la 'escena del crimen'. Describe qué está mal (el problema), por qué está mal (causas) y qué se propone (control al pronóstico).",
        unidad: 2, orden: 56, subtema: "2.3. Planteamiento del problema de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "El planteamiento del problema debe ir de...",
        opciones: { A: "Lo específico (tu solución) a lo general (el contexto).", B: "Lo general (el contexto del problema) a lo específico (tu pregunta de investigación).", C: "El pasado al futuro.", D: "Lo teórico a lo práctico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se usa una estructura de 'embudo': se presenta el área general, se enfoca en el problema específico y se termina con la pregunta concreta.",
        unidad: 2, orden: 57, subtema: "2.3. Planteamiento del problema de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Un buen planteamiento del problema debe ser...",
        opciones: { A: "Largo, vago y difícil de entender.", B: "Claro, conciso y delimitado.", C: "Un misterio para el lector.", D: "Igual a la justificación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El lector debe entender perfectamente *qué* se va a estudiar y *por qué* es un problema, sin ambigüedades.",
        unidad: 2, orden: 58, subtema: "2.3. Planteamiento del problema de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué elemento NO forma parte del planteamiento del problema?",
        opciones: { A: "Objetivos", B: "Preguntas de investigación", C: "Antecedentes", D: "Análisis detallado de los resultados" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Los resultados se obtienen *después* de la investigación. El planteamiento es la *propuesta* de lo que se va a hacer.",
        unidad: 2, orden: 59, subtema: "2.3. Planteamiento del problema de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué es el 'control al pronóstico' en el planteamiento del problema?",
        opciones: { A: "Predecir el clima.", B: "La hipótesis.", C: "La presentación de tu propuesta como la solución que controlará el 'pronóstico' negativo (lo que pasaría si no se hace nada).", D: "La sección de metodología." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. El planteamiento dice 'Síntomas: esto está mal. Causas: por esto. Pronóstico: si sigue así, pasará esto. Control al pronóstico: mi investigación propone esto para solucionarlo'.",
        unidad: 2, orden: 60, subtema: "2.3. Planteamiento del problema de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.3.1. Antecedentes del problema a tema del estudio
    {
        pregunta: "¿Qué son los 'Antecedentes' de un problema?",
        opciones: { A: "Son lo mismo que el Estado del Arte.", B: "La historia y el contexto que llevaron a que el problema exista tal como es hoy.", C: "Las opiniones personales del investigador.", D: "Las conclusiones futuras." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los antecedentes narran la evolución del problema, dando contexto al lector sobre por qué es un problema relevante actualmente.",
        unidad: 2, orden: 61, subtema: "2.3.1. Antecedentes del problema a tema del estudio", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "La diferencia entre Antecedentes y Estado del Arte es que...",
        opciones: { A: "Los Antecedentes cuentan la historia del *problema*; el Estado del Arte cuenta la historia de las *investigaciones* sobre el problema.", B: "Son lo mismo.", C: "Los Antecedentes son más largos.", D: "El Estado del Arte es menos importante." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Los antecedentes establecen el contexto histórico del problema, mientras que el estado del arte revisa la literatura científica reciente sobre él.",
        unidad: 2, orden: 62, subtema: "2.3.1. Antecedentes del problema a tema del estudio", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "En un estudio sobre 'Ciberseguridad en México', los antecedentes incluirían...",
        opciones: { A: "Los resultados del estudio.", B: "El crecimiento del acceso a internet en México y los primeros casos de 'hacking' reportados.", C: "La definición de 'Ciberseguridad' solamente.", D: "La biografía del investigador." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los antecedentes explicarían cómo la digitalización del país (contexto) llevó a la aparición del problema (ciberataques).",
        unidad: 2, orden: 63, subtema: "2.3.1. Antecedentes del problema a tema del estudio", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Cuál es el propósito de incluir los antecedentes?",
        opciones: { A: "Demostrar que el problema es nuevo y nunca ha pasado.", B: "Rellenar espacio en el protocolo.", C: "Justificar la relevancia del problema mostrando su evolución e impacto a lo largo del tiempo.", D: "Copiar de otros trabajos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Al mostrar la historia del problema, se demuestra que no es una ocurrencia aislada, sino un tema relevante que merece ser estudiado.",
        unidad: 2, orden: 64, subtema: "2.3.1. Antecedentes del problema a tema del estudio", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué tipo de fuentes se usan para los antecedentes?",
        opciones: { A: "Solo artículos científicos muy recientes.", B: "Fuentes históricas, reportes gubernamentales, libros y artículos que describan la evolución del problema.", C: "Solo opiniones de expertos.", D: "Únicamente la experiencia personal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. A diferencia del Estado del Arte (muy reciente), los antecedentes pueden usar fuentes más antiguas para construir el contexto histórico.",
        unidad: 2, orden: 65, subtema: "2.3.1. Antecedentes del problema a tema del estudio", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.3.2. Objetivos generales y específicos
    {
        pregunta: "¿Qué es el 'Objetivo General'?",
        opciones: { A: "La lista de tareas a realizar.", B: "La meta principal, el 'qué' se busca lograr al final de la investigación.", C: "La pregunta de investigación.", D: "Una descripción vaga del tema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El objetivo general es la meta final y de más alto nivel. Debe ser claro, conciso y alcanzable.",
        unidad: 2, orden: 66, subtema: "2.3.2. Objetivos generales y específicos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué son los 'Objetivos Específicos'?",
        opciones: { A: "Son lo mismo que el objetivo general.", B: "Son las metas secundarias que ayudan a la justificación.", C: "Los pasos lógicos y medibles que se deben cumplir para alcanzar el objetivo general.", D: "Tareas administrativas." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Son el desglose del objetivo general. La suma de los objetivos específicos debe ser igual al logro del objetivo general.",
        unidad: 2, orden: 67, subtema: "2.3.2. Objetivos generales y específicos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Con qué tipo de verbo deben comenzar los objetivos?",
        opciones: { A: "Verbos en pasado (ej. 'se analizó').", B: "Verbos en infinitivo (ej. 'Analizar', 'Diseñar', 'Evaluar').", C: "Sustantivos (ej. 'Análisis de...').", D: "Verbos subjetivos (ej. 'Creer', 'Sentir')." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los objetivos indican acciones a realizar, por lo que se redactan con verbos en infinitivo que denoten una acción medible.",
        unidad: 2, orden: 68, subtema: "2.3.2. Objetivos generales y específicos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Obj. General: 'Evaluar la usabilidad de un sitio web'. ¿Cuál sería un buen objetivo específico?",
        opciones: { A: "Hacer el sitio web más bonito.", B: "Medir el tiempo promedio que tardan los usuarios en completar una tarea de compra.", C: "Entender la usabilidad.", D: "Mejorar la usabilidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un paso específico ('Medir el tiempo'), medible (se puede cronometrar) y contribuye al objetivo general ('Evaluar la usabilidad').",
        unidad: 2, orden: 69, subtema: "2.3.2. Objetivos generales y específicos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Cuál es un error común al redactar objetivos?",
        opciones: { A: "Confundir objetivos con actividades o tareas (ej. 'Hacer una encuesta').", B: "Usar verbos en infinitivo.", C: "Alinearlos con la pregunta de investigación.", D: "Ser específico y medible." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. 'Hacer una encuesta' es una *actividad* (parte de la metodología). El *objetivo* es 'Identificar la percepción de los usuarios...' (lo que logras con la encuesta).",
        unidad: 2, orden: 70, subtema: "2.3.2. Objetivos generales y específicos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.3.3. Preguntas de investigación
    {
        pregunta: "¿Qué es la 'Pregunta de Investigación'?",
        opciones: { A: "Es lo mismo que el objetivo general.", B: "La pregunta que se le hace a los participantes.", C: "La pregunta central que el estudio busca responder.", D: "Una pregunta que ya tiene respuesta." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la formulación del problema en forma de pregunta. Debe ser clara, precisa y guiar toda la investigación.",
        unidad: 2, orden: 71, subtema: "2.3.3. Preguntas de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Cuál es la relación entre el Objetivo General y la Pregunta de Investigación?",
        opciones: { A: "No tienen relación.", B: "Son opuestos.", C: "Están directamente relacionados; el objetivo es la meta (con verbo) y la pregunta es la duda (con interrogación).", D: "La pregunta es más importante que el objetivo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Ej: Pregunta: '¿Cuál es el impacto...?'. Objetivo: 'Determinar el impacto...'. Son dos caras de la misma moneda.",
        unidad: 2, orden: 72, subtema: "2.3.3. Preguntas de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Una buena pregunta de investigación debe ser...",
        opciones: { A: "Muy amplia (ej. ¿Qué es el software?).", B: "Respondible con un 'sí' o un 'no'.", C: "Específica, clara, investigable y relevante.", D: "Filosófica e imposible de responder." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Debe estar delimitada (específica), entendible (clara), se deben poder recolectar datos para responderla (investigable) y debe importar (relevante).",
        unidad: 2, orden: 73, subtema: "2.3.3. Preguntas de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Cuál de estas es la MEJOR pregunta de investigación?",
        opciones: { A: "¿Es bueno programar?", B: "¿Por qué existe el software?", C: "¿Cómo afecta el uso de la metodología 'Pair Programming' en la calidad del código en estudiantes de 3er semestre?", D: "¿Qué es Python?" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es específica (Pair Programming, calidad de código), delimitada (estudiantes 3er semestre) e investigable (se pueden medir las variables).",
        unidad: 2, orden: 74, subtema: "2.3.3. Preguntas de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Las 'preguntas de investigación' específicas (sub-preguntas) deben estar alineadas con...",
        opciones: { A: "La justificación.", B: "Los objetivos específicos.", C: "El presupuesto.", D: "El cronograma." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Así como los objetivos específicos desglosan el objetivo general, las sub-preguntas desglosan la pregunta central.",
        unidad: 2, orden: 75, subtema: "2.3.3. Preguntas de investigación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.3.4. Variables
    {
        pregunta: "¿Qué es una 'variable' en investigación?",
        opciones: { A: "Una constante matemática.", B: "Una propiedad o característica de un objeto o persona que puede tomar diferentes valores.", C: "La pregunta de investigación.", D: "Un error en el estudio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se llama 'variable' porque 'varía'. Ejemplos: 'edad' (varía de 18, 19, 20...), 'calificación' (varía de 0 a 100), 'método de estudio' (varía: A o B).",
        unidad: 2, orden: 76, subtema: "2.3.4. Variables", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "En un estudio sobre el efecto del 'número de horas de estudio' en la 'calificación', ¿cuál es la variable independiente?",
        opciones: { A: "La calificación.", B: "El número de horas de estudio.", C: "El profesor.", D: "No hay variable independiente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La variable independiente (X) es la que el investigador 'manipula' o mide para ver su efecto; es la 'causa'.",
        unidad: 2, orden: 77, subtema: "2.3.4. Variables", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "En un estudio sobre el efecto del 'número de horas de estudio' en la 'calificación', ¿cuál es la variable dependiente?",
        opciones: { A: "La calificación.", B: "El número de horas de estudio.", C: "El estudiante.", D: "La escuela." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La variable dependiente (Y) es la que se mide para ver si cambió; es el 'efecto' que 'depende' de la variable independiente.",
        unidad: 2, orden: 78, subtema: "2.3.4. Variables", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "La 'edad' (medida en años: 18, 19, 20...) es un ejemplo de variable...",
        opciones: { A: "Cualitativa (nominal)", B: "Cualitativa (ordinal)", C: "Cuantitativa (continua)", D: "Cuantitativa (discreta)" },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Es cuantitativa (numérica) y discreta (solo toma valores enteros, no puedes tener 18.5 años en este contexto). Si se midiera con precisión (ej. 18.57 años) sería continua.",
        unidad: 2, orden: 79, subtema: "2.3.4. Variables", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "El 'nivel socioeconómico' (medido como 'Bajo', 'Medio', 'Alto') es un ejemplo de variable...",
        opciones: { A: "Cualitativa (ordinal)", B: "Cualitativa (nominal)", C: "Cuantitativa (continua)", D: "Cuantitativa (discreta)" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es cualitativa (no numérica) y 'ordinal' porque las categorías ('Bajo', 'Medio', 'Alto') tienen un orden jerárquico.",
        unidad: 2, orden: 80, subtema: "2.3.4. Variables", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.3.5. Hipótesis: definición, características y tipos
    {
        pregunta: "¿Qué es una 'hipótesis'?",
        opciones: { A: "Una verdad comprobada.", B: "Una respuesta tentativa a la pregunta de investigación, que se someterá a prueba.", C: "La pregunta de investigación.", D: "El resultado del estudio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La hipótesis es una suposición informada que relaciona variables. (Ej. 'A *mayor* número de horas de estudio, *mayor* será la calificación').",
        unidad: 2, orden: 81, subtema: "2.3.5. Hipótesis: definición, características y tipos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Una característica clave de una hipótesis científica es que debe ser...",
        opciones: { A: "Comprobable (testeable).", B: "Imposible de medir.", C: "Muy general y vaga.", D: "Una opinión personal." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Una hipótesis debe poderse someter a prueba empírica para ver si es refutada o (temporalmente) aceptada.",
        unidad: 2, orden: 82, subtema: "2.3.5. Hipótesis: definición, características y tipos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué es la 'hipótesis nula' (H₀)?",
        opciones: { A: "La hipótesis que el investigador quiere probar.", B: "La hipótesis que afirma que *no* existe relación entre las variables.", C: "Una hipótesis que está mal escrita.", D: "La hipótesis alternativa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La H₀ es la hipótesis de 'no efecto' o 'no diferencia' (Ej. 'Las horas de estudio *no* afectan la calificación'). La estadística busca *refutar* la H₀.",
        unidad: 2, orden: 83, subtema: "2.3.5. Hipótesis: definición, características y tipos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "¿Qué es la 'hipótesis de investigación' o 'alternativa' (H₁)?",
        opciones: { A: "La hipótesis que afirma que no hay relación.", B: "La suposición del investigador; la que afirma que *sí* hay una relación o diferencia.", C: "Una hipótesis que no es importante.", D: "La hipótesis nula." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La H₁ es la que el investigador realmente cree (Ej. 'Las horas de estudio *sí* afectan la calificación').",
        unidad: 2, orden: 84, subtema: "2.3.5. Hipótesis: definición, características y tipos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "La hipótesis: 'El uso del nuevo algoritmo A *reducirá* el tiempo de procesamiento' es de tipo...",
        opciones: { A: "Correlacional", B: "Descriptiva", C: "Nula", D: "Explicativa/Causal" },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Esta hipótesis postula una relación de causa (algoritmo A) y efecto (reducirá el tiempo), lo que la hace explicativa o causal.",
        unidad: 2, orden: 85, subtema: "2.3.5. Hipótesis: definición, características y tipos", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // 2.3.6. Justificación
    {
        pregunta: "¿Qué es la 'Justificación' de una investigación?",
        opciones: { A: "Es lo mismo que los antecedentes.", B: "Es la sección que explica *por qué* la investigación es importante y *para qué* servirá.", C: "El cronograma de actividades.", D: "La hipótesis." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La justificación responde a la pregunta '¿Y qué?'. Defiende la relevancia y el impacto potencial del estudio.",
        unidad: 2, orden: 86, subtema: "2.3.6. Justificación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Hablar del 'impacto social' (ej. 'esta investigación ayudará a mejorar la educación') es parte de la justificación...",
        opciones: { A: "Teórica", B: "Práctica (o social)", C: "Metodológica", D: "Económica" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La justificación práctica o social explica quiénes se beneficiarán de los resultados en el mundo real.",
        unidad: 2, orden: 87, subtema: "2.3.6. Justificación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Decir que tu estudio 'llenará un vacío en la teoría X' es una justificación de tipo...",
        opciones: { A: "Teórica", B: "Práctica", C: "Personal", D: "Social" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La justificación teórica se enfoca en cómo tu estudio contribuirá al cuerpo de conocimiento y al avance de la disciplina.",
        unidad: 2, orden: 88, subtema: "2.3.6. Justificación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Decir que tu estudio 'creará un nuevo algoritmo más eficiente' es una justificación de tipo...",
        opciones: { A: "Teórica", B: "Práctica (o tecnológica)", C: "Social", D: "Histórica" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En ingeniería, una justificación práctica (o tecnológica) es muy común: el estudio servirá para construir una solución tangible a un problema.",
        unidad: 2, orden: 89, subtema: "2.3.6. Justificación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    {
        pregunta: "Decir que tu estudio 'propondrá un nuevo método para medir la usabilidad' es una justificación de tipo...",
        opciones: { A: "Teórica", B: "Práctica", C: "Metodológica", D: "Económica" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La justificación metodológica se da cuando el estudio no solo investiga un tema, sino que propone una *nueva forma de investigar* (un nuevo método o instrumento).",
        unidad: 2, orden: 90, subtema: "2.3.6. Justificación", tituloUnidad: "Planteamiento de un problema de investigación"
    },
    // --- UNIDAD 3: Marcos de referencia de la investigación ---
    // 3.1 Marco conceptual
    {
        pregunta: "¿Qué es el 'Marco Conceptual'?",
        opciones: { A: "El resumen de la investigación.", B: "La definición precisa de los conceptos y términos clave que se utilizarán en el estudio.", C: "El contexto geográfico del estudio.", D: "Las teorías principales del tema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un 'glosario' conceptual. Define cómo el investigador entenderá y usará términos clave (ej. qué significa 'usabilidad' *en este estudio*).",
        unidad: 3, orden: 91, subtema: "3.1 Marco conceptual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "¿Por qué es importante el Marco Conceptual?",
        opciones: { A: "Para hacer el documento más largo.", B: "Para asegurar que el investigador y el lector entiendan los términos de la misma manera, evitando ambigüedades.", C: "Es lo mismo que el marco teórico.", D: "Para listar todas las variables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Evita confusiones. Si tu estudio es sobre 'IA', el marco conceptual debe definir si te refieres a 'machine learning', 'deep learning' o 'IA generativa'.",
        unidad: 3, orden: 92, subtema: "3.1 Marco conceptual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "En un estudio sobre 'Programación Verde', el marco conceptual debería definir...",
        opciones: { A: "La historia de la programación.", B: "Qué se entiende por 'eficiencia energética', 'software bloat' y 'huella de carbono del software'.", C: "El nombre del programador.", D: "Las conclusiones del estudio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Define los pilares conceptuales del estudio para que todos sepan exactamente qué se está midiendo y discutiendo.",
        unidad: 3, orden: 93, subtema: "3.1 Marco conceptual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "¿De dónde se obtienen las definiciones para el marco conceptual?",
        opciones: { A: "De la opinión personal del investigador.", B: "De Wikipedia únicamente.", C: "De autores, teorías y estudios previos (citándolos debidamente).", D: "Del diccionario común." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Las definiciones deben tener sustento académico. El investigador 'adopta' definiciones de otros autores o construye la suya basándose en la literatura.",
        unidad: 3, orden: 94, subtema: "3.1 Marco conceptual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "La diferencia entre Marco Conceptual y Marco Teórico es que...",
        opciones: { A: "Son lo mismo.", B: "El conceptual define términos clave; el teórico explica las teorías y modelos que relacionan esos términos.", C: "El conceptual es más largo que el teórico.", D: "El conceptual es práctico y el teórico es filosófico." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El M. Conceptual es un 'diccionario'. El M. Teórico es el 'mapa' que muestra cómo esos conceptos interactúan según una teoría.",
        unidad: 3, orden: 95, subtema: "3.1 Marco conceptual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    // 3.2 Marco contextual
    {
        pregunta: "¿Qué es el 'Marco Contextual' (o marco de referencia)?",
        opciones: { A: "La lista de conceptos clave.", B: "La descripción del lugar, tiempo y circunstancias en las que se realizará la investigación.", C: "La teoría principal del estudio.", D: "Los resultados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El marco contextual 'sitúa' la investigación. Responde a las preguntas ¿Dónde? ¿Cuándo? ¿Bajo qué condiciones?",
        unidad: 3, orden: 96, subtema: "3.2 Marco contextual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "En un estudio sobre la 'usabilidad de su plataforma' en la UABC, ¿qué incluiría el marco contextual?",
        opciones: { A: "La historia de la UABC, la carrera de Ing. en Software, y las características de los estudiantes (ej. semestre, edad).", B: "La definición de 'usabilidad'.", C: "La teoría de la usabilidad de Nielsen.", D: "Los resultados de las pruebas." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El contexto describe la población y el entorno específico donde se aplicará el estudio, lo cual es crucial para entender los resultados.",
        unidad: 3, orden: 97, subtema: "3.2 Marco contextual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "¿Por qué es importante el Marco Contextual?",
        opciones: { A: "Para hacer el estudio más largo.", B: "No es importante, la ciencia es universal.", C: "Porque los resultados de un estudio pueden no ser generalizables a otros contextos.", D: "Para definir las variables." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un estudio en una universidad pública en México (contexto) puede dar resultados diferentes a uno en una empresa privada en Alemania.",
        unidad: 3, orden: 98, subtema: "3.2 Marco contextual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "El marco contextual ayuda a...",
        opciones: { A: "Definir la hipótesis.", B: "Interpretar los resultados, entendiendo las limitaciones del entorno donde se obtuvieron.", C: "Elegir el color de la portada.", D: "Formular la teoría." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a entender *por qué* se obtuvieron ciertos resultados en *ese* lugar y tiempo específicos.",
        unidad: 3, orden: 99, subtema: "3.2 Marco contextual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "Un estudio sobre 'teletrabajo' en 2021. El marco contextual *debe* mencionar...",
        opciones: { A: "La historia del trabajo en 1980.", B: "La pandemia de COVID-19.", C: "La definición de 'teletrabajo'.", D: "Las teorías de la motivación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La pandemia es el contexto temporal y social crucial que forzó la adopción masiva del teletrabajo, y no incluirlo invalidaría el análisis.",
        unidad: 3, orden: 100, subtema: "3.2 Marco contextual", tituloUnidad: "Marcos de referencia de la investigación"
    },
    // 3.3 Marco teórico
    {
        pregunta: "¿Qué es el 'Marco Teórico'?",
        opciones: { A: "La sección que describe el lugar del estudio.", B: "La sección que define los conceptos clave.", C: "La 'columna vertebral' del estudio; presenta las teorías y modelos que explican el problema.", D: "La hipótesis." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El marco teórico presenta el 'lente' con el que se mirará el problema, basándose en el conocimiento científico (teorías) ya existente.",
        unidad: 3, orden: 101, subtema: "3.3 Marco teórico", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "¿Cuál es la función principal del Marco Teórico?",
        opciones: { A: "Demostrar que el investigador ha leído mucho.", B: "Servir de base para formular la hipótesis y analizar los resultados.", C: "Listar todas las definiciones posibles.", D: "Presentar el cronograma." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. No puedes formular una hipótesis en el vacío. El marco teórico te dice 'La teoría X dice que A causa B', por lo tanto, tu hipótesis puede ser 'A causará B en este contexto'.",
        unidad: 3, orden: 102, subtema: "3.3 Marco teórico", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "En un estudio sobre 'por qué los usuarios adoptan una nueva app', el marco teórico podría usar...",
        opciones: { A: "El Modelo de Aceptación Tecnológica (TAM).", B: "La definición de 'app'.", C: "La historia de la UABC.", D: "El número de usuarios." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. TAM es una teoría establecida que explica *por qué* (causas) las personas deciden usar (o no) una tecnología, basándose en la 'utilidad percibida' y 'facilidad de uso'.",
        unidad: 3, orden: 103, subtema: "3.3 Marco teórico", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "El Marco Teórico, el Conceptual y el Estado del Arte...",
        opciones: { A: "Son lo mismo, se usan indistintamente.", B: "Son secciones separadas; el Estado del Arte revisa *investigaciones*, el Teórico las *teorías* y el Conceptual los *términos*.", C: "El único importante es el Teórico.", D: "El único importante es el Estado del Arte." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Aunque están relacionados y se basan en la revisión de literatura, cada uno cumple una función específica en el protocolo.",
        unidad: 3, orden: 104, subtema: "3.3 Marco teórico", tituloUnidad: "Marcos de referencia de la investigación"
    },
    {
        pregunta: "Construir un marco teórico implica...",
        opciones: { A: "Inventar una nueva teoría desde cero.", B: "Copiar y pegar resúmenes de libros.", C: "Analizar, sintetizar e integrar las teorías existentes que son relevantes para el problema.", D: "Solo definir las variables." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. No es solo un 'collage'. Es un análisis crítico de la literatura para construir el fundamento teórico que sostendrá tu investigación.",
        unidad: 3, orden: 105, subtema: "3.3 Marco teórico", tituloUnidad: "Marcos de referencia de la investigación"
    },
    // --- UNIDAD 4: Método de Investigación ---
    // 4.1 Diseño metodológico
    {
        pregunta: "¿Qué es el 'Diseño Metodológico'?",
        opciones: { A: "El marco teórico.", B: "La estrategia o plan detallado para recolectar y analizar los datos, con el fin de responder a la pregunta de investigación.", C: "Los resultados del estudio.", D: "La justificación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el 'cómo' se va a hacer. Incluye el tipo de estudio, la población, los instrumentos y el plan de análisis.",
        unidad: 4, orden: 106, subtema: "4.1 Diseño metodológico", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es un diseño 'experimental'?",
        opciones: { A: "Un diseño donde solo se observan los fenómenos tal como ocurren.", B: "Un diseño donde el investigador *manipula* intencionalmente una variable independiente para medir su efecto.", C: "Un diseño donde se entrevista a personas.", D: "Un estudio teórico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El experimento es la clave del enfoque cuantitativo. (Ej. Grupo A usa el software nuevo, Grupo B usa el viejo, y se miden los resultados).",
        unidad: 4, orden: 107, subtema: "4.1 Diseño metodológico", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es un diseño 'no experimental' (o 'ex post facto')?",
        opciones: { A: "Un estudio donde el investigador manipula variables.", B: "Un estudio donde los fenómenos se observan en su ambiente natural, sin manipulación.", C: "Un estudio que no tiene método.", D: "Un estudio que siempre es cualitativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El investigador no controla las variables, solo 'observa lo que ya pasó' (ex post facto). (Ej. Una encuesta sobre hábitos de estudio).",
        unidad: 4, orden: 108, subtema: "4.1 Diseño metodológico", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Un 'Estudio de Caso' (Case Study) es un diseño que...",
        opciones: { A: "Analiza a miles de personas.", B: "Manipula variables en un laboratorio.", C: "Estudia a profundidad un solo caso o un grupo pequeño (una persona, una empresa, un proyecto).", D: "Prueba una hipótesis estadística." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es un método cualitativo común para obtener una comprensión muy profunda y contextualizada de un fenómeno específico.",
        unidad: 4, orden: 109, subtema: "4.1 Diseño metodológico", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Un diseño 'transversal' (cross-sectional) mide los datos...",
        opciones: { A: "A lo largo de 10 años.", B: "En un solo momento en el tiempo.", C: "Antes y después de un experimento.", D: "De forma experimental." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una 'fotografía' del momento. (Ej. Una encuesta de opinión aplicada *hoy*).",
        unidad: 4, orden: 110, subtema: "4.1 Diseño metodológico", tituloUnidad: "Método de Investigación"
    },
    // 4.1.1. Operacionalización de hipótesis y variables
    {
        pregunta: "¿Qué es la 'operacionalización' de una variable?",
        opciones: { A: "Es lo mismo que el concepto.", B: "El proceso de convertir un concepto abstracto (ej. 'usabilidad') en algo medible (ej. 'número de clics').", C: "La hipótesis.", D: "El análisis estadístico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es 'bajar' un concepto del mundo teórico al mundo real y medible. Es definir las 'operaciones' para medirlo.",
        unidad: 4, orden: 111, subtema: "4.1.1. Operacionalización de hipótesis y variables", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Cómo 'operacionalizarías' la variable 'rendimiento académico'?",
        opciones: { A: "Preguntando si el alumno 'se siente bien'.", B: "Midiéndola a través del 'promedio de calificaciones' (un indicador numérico).", C: "Observando si el alumno parece inteligente.", D: "El rendimiento no se puede medir." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'promedio' es el indicador observable y medible que representa el concepto abstracto de 'rendimiento'.",
        unidad: 4, orden: 112, subtema: "4.1.1. Operacionalización de hipótesis y variables", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "La operacionalización es crucial para el diseño de...",
        opciones: { A: "El marco teórico.", B: "Los instrumentos de recolección (ej. las preguntas de una encuesta).", C: "Las conclusiones.", D: "La justificación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. No puedes diseñar un instrumento si no sabes *qué* vas a medir. La operacionalización te dice los 'ítems' o 'indicadores' que debes incluir.",
        unidad: 4, orden: 113, subtema: "4.1.1. Operacionalización de hipótesis y variables", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Variable: 'Eficacia de un algoritmo'. ¿Cuál es un indicador operacional?",
        opciones: { A: "Qué tan 'bueno' es.", B: "El nombre del programador.", C: "El 'tiempo de ejecución' en milisegundos y el 'uso de memoria' en MB.", D: "El lenguaje en que está escrito." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. 'Tiempo de ejecución' y 'uso de memoria' son métricas concretas, medibles y observables que definen la 'eficacia'.",
        unidad: 4, orden: 114, subtema: "4.1.1. Operacionalización de hipótesis y variables", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Una hipótesis se operacionaliza al...",
        opciones: { A: "Definir cómo se medirá cada una de las variables que la componen.", B: "Convertirla en una pregunta.", C: "Escribirla en el protocolo.", D: "Probarla estadísticamente." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Operacionalizar la hipótesis 'A afecta a B' significa operacionalizar 'A' y operacionalizar 'B' para poder medir la relación.",
        unidad: 4, orden: 115, subtema: "4.1.1. Operacionalización de hipótesis y variables", tituloUnidad: "Método de Investigación"
    },
    // 4.1.2. Métodos de recolección de Información
    {
        pregunta: "¿Qué es una 'encuesta'?",
        opciones: { A: "Una entrevista larga.", B: "Un método cuantitativo que usa un cuestionario estandarizado para recolectar datos de una muestra.", C: "Un experimento.", D: "Una observación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La encuesta es un instrumento clave del método cuantitativo para obtener datos de muchas personas de forma rápida.",
        unidad: 4, orden: 116, subtema: "4.1.2. Métodos de recolección de Información", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es una 'entrevista a profundidad'?",
        opciones: { A: "Una encuesta larga.", B: "Un método cualitativo donde el investigador tiene una conversación abierta para explorar las ideas y experiencias del participante.", C: "Un cuestionario.", D: "Una forma de medir variables numéricas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un método cualitativo clave que busca el 'por qué' y el 'cómo', obteniendo datos ricos en forma de texto (narrativa).",
        unidad: 4, orden: 117, subtema: "4.1.2. Métodos de recolección de Información", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es la 'observación participante'?",
        opciones: { A: "Ver un video de un experimento.", B: "Un método cualitativo donde el investigador se sumerge en el contexto y participa en las actividades del grupo que estudia.", C: "Enviar una encuesta.", D: "Una simulación por computadora." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un método (común en antropología) para entender una cultura o grupo 'desde adentro', observando y participando.",
        unidad: 4, orden: 118, subtema: "4.1.2. Métodos de recolección de Información", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "En ingeniería de software, un método de recolección común para medir la usabilidad es...",
        opciones: { A: "Una encuesta de opinión política.", B: "Una prueba de usabilidad (observar a un usuario realizando tareas).", C: "Un análisis de sangre.", D: "Un estudio histórico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La prueba de usabilidad es un método de observación directa (cuantitativo y cualitativo) específico del área.",
        unidad: 4, orden: 119, subtema: "4.1.2. Métodos de recolección de Información", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es un 'instrumento' de recolección de datos?",
        opciones: { A: "La herramienta específica usada (el cuestionario, la guía de entrevista, la hoja de observación).", B: "La computadora.", C: "El método.", D: "El investigador." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'método' es la encuesta, el 'instrumento' es el cuestionario (el papel o formulario web).",
        unidad: 4, orden: 120, subtema: "4.1.2. Métodos de recolección de Información", tituloUnidad: "Método de Investigación"
    },
    // 4.1.3. Población y tipos de muestra
    {
        pregunta: "¿Qué es la 'población' (o universo) en una investigación?",
        opciones: { A: "Solo las personas de un país.", B: "El subconjunto que se estudia.", C: "El conjunto completo de *todos* los individuos, objetos o eventos que comparten las características de estudio.", D: "Los resultados." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el 'todo'. (Ej. *Todos* los estudiantes de la UABC).",
        unidad: 4, orden: 121, subtema: "4.1.3. Población y tipos de muestra", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es una 'muestra'?",
        opciones: { A: "Es lo mismo que la población.", B: "Un subconjunto de la población que se selecciona para el estudio.", C: "Todos los individuos.", D: "Una prueba de laboratorio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Como es imposible estudiar a *toda* la población (ej. todos los estudiantes), se toma una 'muestra' (ej. 300 estudiantes).",
        unidad: 4, orden: 122, subtema: "4.1.3. Población y tipos de muestra", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es el 'muestreo probabilístico' (aleatorio)?",
        opciones: { A: "Elegir a los participantes 'a dedo' (por conveniencia).", B: "Un método donde *todos* los miembros de la población tienen una probabilidad conocida de ser seleccionados.", C: "Elegir solo a los expertos.", D: "No usar muestra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el método más riguroso (ej. 'Muestreo Aleatorio Simple'), ya que permite generalizar los resultados de la muestra a la población.",
        unidad: 4, orden: 123, subtema: "4.1.3. Población y tipos de muestra", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es el 'muestreo no probabilístico' (por conveniencia)?",
        opciones: { A: "Elegir la muestra al azar.", B: "El método más riguroso.", C: "Un método donde la selección se basa en la facilidad de acceso o el juicio del investigador (ej. encuestar a tus amigos).", D: "Estudiar a toda la población." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es más fácil y barato, pero sus resultados *no se pueden* generalizar estadísticamente a toda la población.",
        unidad: 4, orden: 124, subtema: "4.1.3. Población y tipos de muestra", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Si tu población son 'todos los ingenieros de software en México' y encuestas solo a tus compañeros de clase, ¿qué tipo de muestreo usaste?",
        opciones: { A: "Probabilístico (Aleatorio Simple)", B: "Probabilístico (Estratificado)", C: "No probabilístico (Por conveniencia)", D: "Un censo (toda la población)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Usaste la muestra más fácil de acceder, pero no representa a *todos* los ingenieros de México.",
        unidad: 4, orden: 125, subtema: "4.1.3. Población y tipos de muestra", tituloUnidad: "Método de Investigación"
    },
    // 4.1.4. Análisis de datos
    {
        pregunta: "En un estudio cuantitativo, ¿qué es el 'análisis de datos'?",
        opciones: { A: "Leer las entrevistas.", B: "El proceso de aplicar técnicas estadísticas a los datos numéricos para describir resultados y probar hipótesis.", C: "Escribir las conclusiones.", D: "Recolectar los datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la fase donde 'los números hablan', usando herramientas como promedios, porcentajes, correlaciones o pruebas t.",
        unidad: 4, orden: 126, subtema: "4.1.4. Análisis de datos", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "En un estudio cualitativo, ¿qué es el 'análisis de datos'?",
        opciones: { A: "Calcular el promedio.", B: "El proceso de identificar temas, patrones y categorías en los datos textuales (entrevistas, observaciones).", C: "Hacer gráficas de barras.", D: "Probar una hipótesis nula." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un proceso de 'codificación' y 'categorización' para encontrar el significado profundo en las palabras de los participantes.",
        unidad: 4, orden: 127, subtema: "4.1.4. Análisis de datos", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es la 'estadística descriptiva'?",
        opciones: { A: "Probar si una hipótesis es verdadera.", B: "Técnicas para resumir y describir las características de un conjunto de datos (ej. media, mediana, moda).", C: "Predecir el futuro.", D: "El análisis cualitativo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La estadística descriptiva 'describe' los datos (ej. 'El promedio de edad fue 20').",
        unidad: 4, orden: 128, subtema: "4.1.4. Análisis de datos", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es la 'estadística inferencial'?",
        opciones: { A: "Describir los datos.", B: "Técnicas para hacer inferencias (conclusiones) sobre una población, basándose en los datos de una muestra.", C: "El análisis de texto.", D: "Calcular el promedio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La estadística inferencial 'infiere' si lo que se vio en la muestra es aplicable a la población (ej. '¿Es esta diferencia estadísticamente significativa?').",
        unidad: 4, orden: 129, subtema: "4.1.4. Análisis de datos", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Una 'prueba t' (t-test) o 'ANOVA' son ejemplos de...",
        opciones: { A: "Estadística descriptiva", B: "Análisis cualitativo", C: "Recolección de datos", D: "Estadística inferencial" },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Son pruebas de hipótesis que ayudan a determinar si las diferencias encontradas entre grupos (ej. grupo experimental vs. control) son reales o solo por azar.",
        unidad: 4, orden: 130, subtema: "4.1.4. Análisis de datos", tituloUnidad: "Método de Investigación"
    },
    // 4.2. Interpretación de resultados
    {
        pregunta: "¿Qué es la 'interpretación de resultados'?",
        opciones: { A: "Presentar los datos crudos (los números).", B: "Explicar *qué significan* los resultados del análisis en el contexto de la pregunta de investigación.", C: "La hipótesis.", D: "La recolección de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la 'traducción' de los números o categorías a una respuesta clara. (Ej. 'El promedio fue 8' -> 'Esto significa que el grupo A rindió mejor').",
        unidad: 4, orden: 131, subtema: "4.2. Interpretación de resultados", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "La interpretación debe conectar los resultados con...",
        opciones: { A: "Solo la opinión personal del investigador.", B: "La hipótesis y el marco teórico.", C: "Solo con la metodología.", D: "Solo con los antecedentes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La interpretación discute: ¿Se aceptó o rechazó la hipótesis? ¿Cómo se comparan estos resultados con lo que decía la teoría (marco teórico)?",
        unidad: 4, orden: 132, subtema: "4.2. Interpretación de resultados", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Si la hipótesis (H₁) decía 'A > B' y los resultados muestran 'A < B', ¿qué se interpreta?",
        opciones: { A: "Se ignoran los resultados y se dice que la hipótesis fue correcta.", B: "Se interpreta que la hipótesis de investigación fue refutada por los datos.", C: "Se cambian los datos para que coincidan.", D: "El estudio no es válido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La 'honestidad académica' (mencionada en tu PUA) exige que se reporten e interpreten los resultados tal como son, incluso si refutan la hipótesis.",
        unidad: 4, orden: 133, subtema: "4.2. Interpretación de resultados", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué es 'discutir las limitaciones' del estudio?",
        opciones: { A: "Decir que el estudio no sirvió.", B: "Reconocer honestamente las debilidades (ej. 'la muestra fue pequeña', 'solo se hizo en la UABC').", C: "Criticar a otros autores.", D: "No es necesario hacerlo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una parte clave de la interpretación. Muestra rigor científico al reconocer hasta dónde se pueden generalizar los resultados.",
        unidad: 4, orden: 134, subtema: "4.2. Interpretación de resultados", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "La interpretación de resultados es lo mismo que la 'discusión'.",
        opciones: { A: "Verdadero, la sección de 'Discusión' es donde se interpretan los hallazgos.", B: "Falso, la 'Discusión' es antes del análisis.", C: "Falso, la 'Interpretación' es solo de números.", D: "Verdadero, pero solo en estudios cualitativos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. En un reporte, la sección de 'Resultados' muestra los datos y la de 'Discusión' (o 'Interpretación') explica qué significan.",
        unidad: 4, orden: 135, subtema: "4.2. Interpretación de resultados", tituloUnidad: "Método de Investigación"
    },
    // 4.3. Conclusiones de un reporte de investigación
    {
        pregunta: "¿Qué son las 'Conclusiones'?",
        opciones: { A: "Un resumen detallado de todo el trabajo.", B: "El marco teórico.", C: "Una respuesta directa y final a la pregunta de investigación, basada en los resultados.", D: "La introducción." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Las conclusiones son la respuesta final. Si la pregunta fue '¿Afecta A a B?', la conclusión es 'Sí, A afecta a B' (o 'No, no afecta').",
        unidad: 4, orden: 136, subtema: "4.3. Conclusiones de un reporte de investigación", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Una buena conclusión debe...",
        opciones: { A: "Ser breve, directa y basarse *únicamente* en la evidencia presentada en el estudio.", B: "Introducir nuevas teorías e ideas que no se discutieron antes.", C: "Ser muy larga y repetir todos los datos.", D: "Terminar con una opinión personal subjetiva." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La conclusión no debe ir más allá de lo que los datos demostraron. Debe ser un cierre lógico y contundente.",
        unidad: 4, orden: 137, subtema: "4.3. Conclusiones de un reporte de investigación", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Qué más se suele incluir en la sección de Conclusiones?",
        opciones: { A: "El análisis estadístico detallado.", B: "El estado del arte.", C: "Las limitaciones del estudio y las recomendaciones para 'futuras investigaciones'.", D: "La hipótesis nula." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Además de responder la pregunta, se resumen las limitaciones y, muy importante, se sugieren nuevas preguntas que surgieron (futuras líneas de investigación).",
        unidad: 4, orden: 138, subtema: "4.3. Conclusiones de un reporte de investigación", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Resultados' y 'Conclusiones'?",
        opciones: { A: "Ninguna, son lo mismo.", B: "Los Resultados 'muestran' los datos (ej. 'El grupo A tuvo 90'); las Conclusiones 'interpretan' el significado (ej. 'El método A es mejor').", C: "Los Resultados son cualitativos; las Conclusiones cuantitativas.", D: "Los Resultados son el plan; las Conclusiones son la hipótesis." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Los Resultados son el 'qué' se encontró (objetivo, descriptivo). Las Conclusiones son el 'qué significa' (subjetivo, interpretativo, basado en los resultados).",
        unidad: 4, orden: 139, subtema: "4.3. Conclusiones de un reporte de investigación", tituloUnidad: "Método de Investigación"
    },
    {
        pregunta: "Las conclusiones deben estar alineadas con...",
        opciones: { A: "Lo que el investigador *quería* encontrar.", B: "La pregunta de investigación y los objetivos planteados al inicio.", C: "Un marco teórico diferente al usado.", D: "Nuevos datos no presentados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La conclusión es el cierre del 'ciclo'. Debe responder directamente a la pregunta que se hizo en el Planteamiento del Problema.",
        unidad: 4, orden: 140, subtema: "4.3. Conclusiones de un reporte de investigación", tituloUnidad: "Método de Investigación"
    },
];

