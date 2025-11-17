// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_VALIDACION_VERIFICACION_SOFTWARE = "validacion-verificacion-soft";

// --- 🤖 PREGUNTAS DE ADMINISTRACIÓN DE SISTEMAS OPERATIVOS ---
export const preguntasValidacionVerificacionSoftware = [
    // --- UNIDAD 1: Fundamentos de la verificación y validación de software ---
    // 1.1. Terminología y fundamentos de la V&V
    {
        pregunta: "¿Cuál es la diferencia fundamental entre 'Verificación' y 'Validación' según Boehm?",
        opciones: { A: "Son sinónimos.", B: "Verificación: ¿Estamos construyendo el producto correctamente? Validación: ¿Estamos construyendo el producto correcto?", C: "Verificación es manual, Validación es automática.", D: "Verificación es al final, Validación es al principio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Verificación revisa si el software cumple sus especificaciones. Validación revisa si el software realmente satisface las necesidades del usuario.",
        unidad: 1, orden: 1, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es un 'defecto' (defect) en software?",
        opciones: { A: "Un error humano.", B: "Una imperfección o deficiencia en un producto de trabajo (código, documento) que no cumple con los requisitos o especificaciones.", C: "Una falla del sistema en producción.", D: "Un usuario enojado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El defecto es la manifestación estática del error en el código o documento. Si se ejecuta, puede causar una 'falla' (failure).",
        unidad: 1, orden: 2, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de V&V?",
        opciones: { A: "Castigar a los programadores.", B: "Asegurar que el software sea de alta calidad, cumpla con los requisitos y sea fiable para el usuario.", C: "Escribir más documentación.", D: "Aumentar el costo del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. V&V son procesos de control de calidad diseñados para detectar y corregir defectos lo antes posible.",
        unidad: 1, orden: 3, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es un 'Falso Positivo' en pruebas?",
        opciones: { A: "Cuando una prueba dice que hay un error, pero el software en realidad funciona bien.", B: "Cuando una prueba dice que todo está bien, pero hay un error.", C: "Un error de compilación.", D: "Una prueba exitosa." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Ocurre cuando el caso de prueba o la herramienta de análisis reporta un defecto inexistente.",
        unidad: 1, orden: 4, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué significa 'SQA'?",
        opciones: { A: "Software Quality Assurance (Aseguramiento de la Calidad del Software).", B: "System Quality Analysis.", C: "Simple Question Answer.", D: "Standard Quality Agreement." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. SQA es el conjunto de actividades planificadas y sistemáticas (incluyendo V&V) para asegurar que los procesos y productos cumplen con los requisitos.",
        unidad: 1, orden: 5, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    // 1.2. Objetivos y limitaciones de V&V
    {
        pregunta: "Uno de los objetivos de V&V es la 'detección temprana de defectos'. ¿Por qué?",
        opciones: { A: "Porque es más divertido.", B: "Porque corregir un defecto en etapas tempranas (requisitos, diseño) es exponencialmente más barato que corregirlo en producción.", C: "Porque los programadores tienen más tiempo.", D: "No es un objetivo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La curva de costo de corrección de errores muestra que un error encontrado en producción puede costar 100 veces más que en el diseño.",
        unidad: 1, orden: 6, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Es posible realizar pruebas exhaustivas (probar todas las combinaciones posibles) en un software complejo?",
        opciones: { A: "Sí, siempre se debe hacer.", B: "No, es imposible debido a la explosión combinatoria de entradas y caminos; por eso se usan técnicas para seleccionar los mejores casos de prueba.", C: "Sí, con computadoras rápidas.", D: "Solo en software pequeño." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una limitación clave de V&V es que 'las pruebas pueden demostrar la presencia de defectos, pero no su ausencia' (Dijkstra).",
        unidad: 1, orden: 7, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "Un objetivo de la Validación es garantizar la 'trazabilidad'. ¿Qué significa?",
        opciones: { A: "Dibujar líneas.", B: "Poder rastrear cada requisito del usuario hasta los casos de prueba y código que lo implementan y verifican.", C: "Saber quién escribió el código.", D: "Medir el tiempo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Asegura que no se olvide ningún requisito y que no se desarrolle código innecesario ('gold plating').",
        unidad: 1, orden: 8, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué limitación tiene la 'Prueba de Caja Negra'?",
        opciones: { A: "No ve el código interno, por lo que no puede asegurar que todas las rutas del código se ejecuten o detectar código muerto.", B: "Es muy difícil.", C: "Requiere saber programar.", D: "No encuentra errores de usuario." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Al probar solo la interfaz/funcionalidad, errores lógicos internos o ineficiencias pueden pasar desapercibidos si no afectan la salida visible.",
        unidad: 1, orden: 9, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Cuál es el objetivo de V&V respecto a los riesgos?",
        opciones: { A: "Ignorarlos.", B: "Identificar y mitigar los riesgos de falla del software antes de que afecten al usuario final.", C: "Aumentar los riesgos.", D: "Documentar los riesgos después de que ocurran." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. V&V es una actividad de gestión de riesgos técnicos.",
        unidad: 1, orden: 10, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    // 1.3. Métricas y mediciones para la V&V
    {
        pregunta: "¿Qué mide la métrica de 'Densidad de Defectos'?",
        opciones: { A: "El peso del software.", B: "El número de defectos encontrados dividido por el tamaño del software (ej. defectos por cada 1000 líneas de código o KLOC).", C: "Cuántos programadores hay.", D: "La velocidad de la CPU." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una métrica clave para estimar la calidad del código y predecir cuántos errores quedan por encontrar.",
        unidad: 1, orden: 11, subtema: "1.3. Métricas y mediciones para la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es la 'Cobertura de Código' (Code Coverage)?",
        opciones: { A: "Una manta para la computadora.", B: "El porcentaje de código fuente que ha sido ejecutado por los casos de prueba.", C: "El número de comentarios.", D: "El tamaño del archivo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Indica qué tan exhaustivas son las pruebas. 100% de cobertura no garantiza 0 errores, pero baja cobertura garantiza pruebas insuficientes.",
        unidad: 1, orden: 12, subtema: "1.3. Métricas y mediciones para la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué indica una métrica de 'Tiempo Medio Entre Fallas' (MTBF)?",
        opciones: { A: "Qué tan rápido se arreglan los errores.", B: "La confiabilidad del sistema; el tiempo promedio que el sistema funciona correctamente antes de fallar.", C: "El tiempo de desarrollo.", D: "La duración de las pruebas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una métrica crítica en sistemas de alta disponibilidad.",
        unidad: 1, orden: 13, subtema: "1.3. Métricas y mediciones para la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué mide la 'Eficacia de Eliminación de Defectos' (DRE)?",
        opciones: { A: "Cuántos virus se eliminaron.", B: "El porcentaje de defectos encontrados y arreglados antes de la entrega al cliente, respecto al total de defectos (incluyendo los que encontró el cliente).", C: "La velocidad de tipeo.", D: "El costo de las pruebas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Mide la calidad del proceso de pruebas. Un DRE alto significa que el equipo de QA está encontrando la mayoría de los bugs.",
        unidad: 1, orden: 14, subtema: "1.3. Métricas y mediciones para la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Por qué es importante medir el 'Esfuerzo de Pruebas' (horas-hombre)?",
        opciones: { A: "Para pagar sueldos.", B: "Para estimar costos futuros y evaluar si se está dedicando suficiente tiempo a V&V en relación con el desarrollo.", C: "Para castigar a los lentos.", D: "No es importante." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda en la planificación y gestión del proyecto.",
        unidad: 1, orden: 15, subtema: "1.3. Métricas y mediciones para la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    // 1.4. Participación de V&V en diferentes puntos del ciclo de vida
    {
        pregunta: "¿Cuándo debe comenzar el proceso de V&V?",
        opciones: { A: "Cuando se termina de escribir el código.", B: "Justo antes de entregar al cliente.", C: "Desde el inicio del proyecto (fase de requisitos) y continuar durante todo el ciclo de vida.", D: "Cuando el cliente se queja." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'V&V no es una fase, es una actividad continua'. Se pueden verificar requisitos antes de escribir una sola línea de código.",
        unidad: 1, orden: 16, subtema: "1.4. Participación de V&V en diferentes puntos del ciclo de vida", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "En la fase de 'Requisitos', ¿qué hace V&V?",
        opciones: { A: "Nada.", B: "Ejecuta el código.", C: "Revisa (verifica) que los requisitos sean claros, completos, consistentes y testables (prueba estática).", D: "Diseña la base de datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Detectar ambigüedades aquí ahorra muchísimo retrabajo.",
        unidad: 1, orden: 17, subtema: "1.4. Participación de V&V en diferentes puntos del ciclo de vida", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "En el modelo en 'V' de desarrollo, ¿qué nivel de prueba corresponde a la fase de 'Diseño Arquitectónico'?",
        opciones: { A: "Pruebas Unitarias.", B: "Pruebas de Integración.", C: "Pruebas de Aceptación.", D: "Pruebas de Sistema." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El diseño arquitectónico define cómo se comunican los módulos; las pruebas de integración verifican esas comunicaciones.",
        unidad: 1, orden: 18, subtema: "1.4. Participación de V&V en diferentes puntos del ciclo de vida", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es la 'Prueba de Regresión' durante el mantenimiento?",
        opciones: { A: "Volver al pasado.", B: "Volver a ejecutar pruebas anteriores para asegurar que los nuevos cambios o correcciones no han roto funcionalidades que ya servían.", C: "Probar solo lo nuevo.", D: "Borrar el código viejo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es vital para mantener la estabilidad del software a largo plazo.",
        unidad: 1, orden: 19, subtema: "1.4. Participación de V&V en diferentes puntos del ciclo de vida", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "En la fase de 'Diseño', V&V se realiza principalmente mediante...",
        opciones: { A: "Ejecución de código.", B: "Revisiones técnicas formales, inspecciones y recorridos (walkthroughs) de los diagramas y modelos.", C: "Pruebas de usuario.", D: "Encuestas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son técnicas estáticas de verificación.",
        unidad: 1, orden: 20, subtema: "1.4. Participación de V&V en diferentes puntos del ciclo de vida", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    // 1.6. Estándares y modelos de procesos para V&V
    {
        pregunta: "¿Qué establece el estándar IEEE 1012?",
        opciones: { A: "Cómo programar en Java.", B: "El estándar para la Verificación y Validación de Sistemas, Software y Hardware, definiendo procesos según la integridad del sistema.", C: "El formato de los documentos.", D: "Reglas de redes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el estándar de referencia principal para V&V.",
        unidad: 1, orden: 21, subtema: "1.6. Estándares y modelos de procesos para V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué son los 'Niveles de Integridad' en IEEE 1012?",
        opciones: { A: "Niveles de honestidad.", B: "Una clasificación (ej. 1 a 4) que determina qué tan críticas son las consecuencias de una falla (desde 'inconveniencia' hasta 'pérdida de vidas') y, por tanto, cuánto rigor de V&V se requiere.", C: "Niveles de dificultad del juego.", D: "Versiones del software." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un software de avión (Nivel 4) requiere muchas más actividades de V&V que un juego (Nivel 1).",
        unidad: 1, orden: 22, subtema: "1.6. Estándares y modelos de procesos para V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es la 'Independencia' en V&V según los estándares?",
        opciones: { A: "Trabajar solo.", B: "Que las actividades de V&V sean realizadas por personas u organizaciones distintas a las que desarrollaron el software (IV&V), para garantizar objetividad.", C: "No depender de la electricidad.", D: "Usar software libre." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El desarrollador tiene un sesgo natural hacia su propio código. Un verificador independiente encuentra más errores.",
        unidad: 1, orden: 23, subtema: "1.6. Estándares y modelos de procesos para V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "El estándar ISO/IEC 12207 (procesos del ciclo de vida) define a V&V como...",
        opciones: { A: "Procesos de soporte.", B: "Procesos primarios.", C: "Actividades opcionales.", D: "Tareas administrativas." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Son procesos de soporte que ayudan a asegurar el éxito de los procesos primarios (desarrollo, mantenimiento).",
        unidad: 1, orden: 24, subtema: "1.6. Estándares y modelos de procesos para V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué recomendación hace V&V para los requerimientos de software?",
        opciones: { A: "Que sean ambiguos.", B: "Que cada requisito tenga un identificador único para permitir la trazabilidad y sea verificable (testable).", C: "Que sean pocos.", D: "Que se escriban al final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si un requisito no es testable (ej. 'el sistema debe ser rápido'), V&V no puede hacer su trabajo.",
        unidad: 1, orden: 25, subtema: "1.6. Estándares y modelos de procesos para V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    // 1.8. V&V en otros modelos de procesos
    {
        pregunta: "En CMMI (Capability Maturity Model Integration), V&V son...",
        opciones: { A: "Áreas de Proceso (Process Areas) específicas en el Nivel de Madurez 3.", B: "No existen.", C: "Son parte de la gestión de proyectos.", D: "Son opcionales." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. CMMI distingue formalmente entre VER (Verificación) y VAL (Validación) como áreas clave para mejorar la madurez.",
        unidad: 1, orden: 26, subtema: "1.8. V&V en otros modelos de procesos", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Cómo se aborda V&V en Scrum (Ágil)?",
        opciones: { A: "Se deja para el final del proyecto.", B: "Se integra en cada Sprint; 'Done' (Terminado) implica que el código ha sido probado y verificado.", C: "Lo hace un equipo externo meses después.", D: "No se hace." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Agile promueve 'Shift Left' (probar temprano) y la integración continua. Las pruebas son parte de la definición de 'Hecho'.",
        unidad: 1, orden: 27, subtema: "1.8. V&V en otros modelos de procesos", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es TDD (Test Driven Development) en el contexto ágil?",
        opciones: { A: "Desarrollo lento.", B: "Una técnica donde se escriben las pruebas (validación/verificación) *antes* de escribir el código.", C: "Probar todo al final.", D: "Contratar testers." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. TDD fusiona el diseño y la verificación en un ciclo continuo (Red-Green-Refactor).",
        unidad: 1, orden: 28, subtema: "1.8. V&V en otros modelos de procesos", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "El estándar ISO/IEC 29110 está dirigido a...",
        opciones: { A: "Empresas gigantes como Google.", B: "Pequeñas Entidades (VSEs) con pocos recursos, ofreciendo perfiles de V&V simplificados pero efectivos.", C: "Gobiernos.", D: "Fabricantes de hardware." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Reconoce que las pequeñas empresas necesitan procesos de V&V más ligeros que los estándares militares o IEEE completos.",
        unidad: 1, orden: 29, subtema: "1.8. V&V en otros modelos de procesos", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "En metodologías ágiles, ¿quién es responsable de la calidad (V&V)?",
        opciones: { A: "Solo el tester.", B: "El Scrum Master.", C: "Todo el equipo de desarrollo.", D: "El cliente." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La calidad es una responsabilidad compartida, no una fase aislada al final.",
        unidad: 1, orden: 30, subtema: "1.8. V&V en otros modelos de procesos", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    // Preguntas extra sobre conceptos generales (para completar 40)
    {
        pregunta: "¿Qué es una 'Prueba de Aceptación de Usuario' (UAT)?",
        opciones: { A: "Una prueba técnica.", B: "Una actividad de Validación final donde el usuario real prueba el sistema para decidir si lo acepta.", C: "Una prueba unitaria.", D: "Una revisión de código." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la validación definitiva.",
        unidad: 1, orden: 31, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es una 'Prueba Alfa'?",
        opciones: { A: "La primera letra griega.", B: "Pruebas realizadas por el usuario en el entorno del desarrollador (controlado).", C: "Pruebas realizadas por el usuario en su propio entorno.", D: "Pruebas unitarias." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ocurre antes de la Beta.",
        unidad: 1, orden: 32, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es una 'Prueba Beta'?",
        opciones: { A: "Pruebas realizadas por usuarios reales en sus propios entornos (sin control del desarrollador) antes del lanzamiento oficial.", B: "Pruebas internas.", C: "Pruebas de diseño.", D: "Pruebas de hardware." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es validación externa.",
        unidad: 1, orden: 33, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es una 'Prueba de Humo' (Smoke Test)?",
        opciones: { A: "Quemar la computadora.", B: "Una prueba rápida y superficial para verificar que las funciones críticas funcionan y que el programa no 'se incendia' (falla catastróficamente) al arrancar.", C: "Una prueba exhaustiva.", D: "Una prueba de rendimiento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se hace antes de aceptar una nueva versión (build) para pruebas profundas.",
        unidad: 1, orden: 34, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es la 'Verificación Estática'?",
        opciones: { A: "Ejecutar el código.", B: "Analizar el software sin ejecutarlo (revisiones, análisis estático).", C: "Usar electricidad estática.", D: "Probar en una sola PC." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son técnicas como inspecciones o walkthroughs.",
        unidad: 1, orden: 35, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es la 'Verificación Dinámica'?",
        opciones: { A: "Correr rápido.", B: "Ejecutar el software con entradas específicas y verificar las salidas (Testing).", C: "Leer el código.", D: "Dibujar diagramas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Implica la ejecución real del programa.",
        unidad: 1, orden: 36, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "La 'Paradoja del Pesticida' en pruebas dice que...",
        opciones: { A: "Hay que usar insecticida.", B: "Si repites las mismas pruebas una y otra vez, eventualmente dejarán de encontrar nuevos defectos.", C: "Las pruebas matan todos los bugs.", D: "Los bugs se vuelven inmunes." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es necesario actualizar y variar los casos de prueba regularmente.",
        unidad: 1, orden: 37, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "El principio de 'Agrupamiento de Defectos' (Defect Clustering) establece que...",
        opciones: { A: "Los defectos están en todas partes por igual.", B: "Un pequeño número de módulos contiene la mayoría de los defectos (Principio de Pareto 80/20).", C: "Los defectos se juntan por color.", D: "No se pueden encontrar defectos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. V&V debe enfocarse en las áreas de riesgo.",
        unidad: 1, orden: 38, subtema: "1.2. Objetivos y limitaciones de V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué es un 'Oráculo de prueba'?",
        opciones: { A: "Una persona que adivina el futuro.", B: "La fuente de la verdad (ej. especificación, otro sistema, cálculo manual) que se usa para determinar si el resultado de una prueba es correcto o no.", C: "Una base de datos.", D: "Un tipo de software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sin un oráculo, no sabes si el resultado es un bug o una feature.",
        unidad: 1, orden: 39, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    {
        pregunta: "¿Qué significa que una prueba sea 'reproducible'?",
        opciones: { A: "Que se puede copiar.", B: "Que si ejecutas la misma prueba bajo las mismas condiciones, obtienes el mismo resultado.", C: "Que es fácil de hacer.", D: "Que es automática." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si un defecto no es reproducible, es muy difícil de arreglar.",
        unidad: 1, orden: 40, subtema: "1.1. Terminología y fundamentos de la V&V", tituloUnidad: "Fundamentos de la verificación y validación de software"
    },
    // --- UNIDAD 2: Técnicas de verificación y validación ---
    // 2.1 Técnicas de verificación: pruebas estáticas
    {
        pregunta: "¿Qué caracteriza a las 'Pruebas Estáticas'?",
        opciones: { A: "Requieren ejecutar el programa.", B: "Implican la revisión y análisis de los artefactos de software (código, diseño, requisitos) *sin* ejecutar el código.", C: "Son pruebas de electricidad.", D: "Se hacen solo en papel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son técnicas de 'Verificación'. Buscan defectos en la estructura o documentación antes de que el código se ejecute.",
        unidad: 2, orden: 41, subtema: "2.1 Técnicas de verificación: pruebas estáticas", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Cuál es una ventaja clave de las pruebas estáticas sobre las dinámicas?",
        opciones: { A: "Son más divertidas.", B: "Pueden encontrar defectos directamente (la causa), en lugar de solo fallas (el síntoma), y lo hacen mucho antes en el ciclo de vida.", C: "No requieren humanos.", D: "Encuentran errores de tiempo de ejecución." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una revisión puede detectar un requisito ambiguo antes de que se escriba una sola línea de código, ahorrando costos enormes.",
        unidad: 2, orden: 42, subtema: "2.1 Técnicas de verificación: pruebas estáticas", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.1.1 Inspecciones
    {
        pregunta: "¿Qué es una 'Inspección' formal (ej. Inspección de Fagan)?",
        opciones: { A: "Una lectura rápida.", B: "Un proceso riguroso y formal de revisión por pares con roles definidos (moderador, lector, escriba) y métricas de entrada/salida.", C: "El jefe mirando tu pantalla.", D: "Una auditoría financiera." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es la técnica estática más formal y efectiva. Requiere preparación previa y reuniones estructuradas.",
        unidad: 2, orden: 43, subtema: "2.1.1 Inspecciones: de diseño, de código", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "En una inspección de código, ¿cuál es el rol del 'Moderador'?",
        opciones: { A: "Escribir el código.", B: "Liderar la inspección, planificar la reunión y asegurar que se sigan las reglas y se mantenga un ambiente profesional.", C: "Tomar notas.", D: "Leer el código en voz alta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El moderador garantiza que la inspección se centre en encontrar defectos y no en atacar al autor.",
        unidad: 2, orden: 44, subtema: "2.1.1 Inspecciones: de diseño, de código", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.1.3 Walkthroughs
    {
        pregunta: "¿Qué es un 'Walkthrough' (Recorrido o Caminata)?",
        opciones: { A: "Salir a caminar.", B: "Una revisión informal donde el autor del documento/código guía a sus compañeros a través de él para recibir retroalimentación.", C: "Una inspección formal.", D: "Una prueba automática." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. A diferencia de la inspección, el 'Walkthrough' es liderado por el autor y suele ser más educativo o para unificar criterios.",
        unidad: 2, orden: 45, subtema: "2.1.3 “Walkthroughs”", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Cuál es la diferencia principal entre Inspección y Walkthrough?",
        opciones: { A: "No hay diferencia.", B: "La Inspección es liderada por un moderador neutral y es formal; el Walkthrough es liderado por el autor y es informal.", C: "El Walkthrough es más estricto.", D: "La Inspección no usa documentos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La formalidad y quién dirige la sesión son las diferencias clave.",
        unidad: 2, orden: 46, subtema: "2.1.3 “Walkthroughs”", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.1.4 Desk-checking, Checklists
    {
        pregunta: "¿Qué es el 'Desk-checking' (Revisión de escritorio)?",
        opciones: { A: "Limpiar el escritorio.", B: "Una revisión individual donde el programador lee su propio código o simula su ejecución manualmente antes de probarlo.", C: "Una prueba de grupo.", D: "Una prueba de hardware." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la forma más básica de verificación: 'yo reviso mi propio trabajo'.",
        unidad: 2, orden: 47, subtema: "2.1.4 “Desk-checking”, “Checklists”", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Para qué sirven las 'Checklists' (Listas de comprobación) en las revisiones?",
        opciones: { A: "Para comprar comida.", B: "Para asegurar que los revisores no olviden verificar errores comunes o estándares específicos (ej. '¿Se cierran todas las conexiones a la BD?').", C: "Para calificar al programador.", D: "Son innecesarias." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sistematizan la revisión y aseguran que se cubran los puntos críticos de calidad.",
        unidad: 2, orden: 48, subtema: "2.1.4 “Desk-checking”, “Checklists”", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.1.5 Auditorías
    {
        pregunta: "¿Qué es una 'Auditoría' de software?",
        opciones: { A: "Una evaluación independiente para determinar si los productos y procesos cumplen con las regulaciones, estándares o planes contractuales.", B: "Una reunión de equipo.", C: "Una prueba de usuario.", D: "Una inspección de código." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Las auditorías se enfocan en el *cumplimiento* (compliance) y suelen ser realizadas por externos.",
        unidad: 2, orden: 49, subtema: "2.1.5 Auditorías", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.2 Técnicas de validación: pruebas dinámicas
    {
        pregunta: "¿Qué caracteriza a las 'Pruebas Dinámicas'?",
        opciones: { A: "No requieren código.", B: "Implican la ejecución del software con entradas específicas para comparar los resultados reales con los esperados.", C: "Son teóricas.", D: "Son estáticas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son lo que comúnmente llamamos 'Testing'. Requieren que el código funcione.",
        unidad: 2, orden: 50, subtema: "2.2 Técnicas de validación: pruebas dinámicas", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.2.1 Pruebas de caja negra
    {
        pregunta: "¿Qué son las 'Pruebas de Caja Negra' (Black Box)?",
        opciones: { A: "Pruebas donde se examina el código fuente.", B: "Pruebas funcionales donde el tester NO conoce la estructura interna del código; se centra en entradas y salidas.", C: "Pruebas de hardware.", D: "Pruebas nocturnas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se trata al sistema como una 'caja negra': no importa cómo funciona por dentro, solo si responde correctamente a los estímulos.",
        unidad: 2, orden: 51, subtema: "2.2.1 Pruebas de caja negra", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué técnica de diseño de casos de prueba es de Caja Negra?",
        opciones: { A: "Cobertura de sentencias.", B: "Partición de Equivalencia.", C: "Cobertura de caminos.", D: "Análisis de flujo de control." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La Partición de Equivalencia divide las entradas en grupos válidos/inválidos sin mirar el código, asumiendo que el sistema trata a todos los miembros del grupo igual.",
        unidad: 2, orden: 52, subtema: "2.2.1 Pruebas de caja negra", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es el 'Análisis de Valores Límite' (Boundary Value Analysis)?",
        opciones: { A: "Una técnica de caja negra que prueba los extremos de los rangos de entrada (ej. si el rango es 1-100, probar 0, 1, 100, 101).", B: "Probar valores al azar.", C: "Probar el centro del rango.", D: "Una técnica de caja blanca." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Los errores suelen acumularse en los límites (off-by-one errors), por lo que es una técnica muy efectiva.",
        unidad: 2, orden: 53, subtema: "2.2.1 Pruebas de caja negra", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.2.2 Pruebas de caja blanca
    {
        pregunta: "¿Qué son las 'Pruebas de Caja Blanca' (White Box o Glass Box)?",
        opciones: { A: "Pruebas de interfaz.", B: "Pruebas estructurales donde el tester SÍ conoce y examina la lógica interna y el código fuente.", C: "Pruebas sin documentación.", D: "Pruebas de usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se diseñan los casos de prueba basándose en el código (ej. para asegurar que se entre a un 'if').",
        unidad: 2, orden: 54, subtema: "2.2.2 Pruebas de caja blanca", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la 'Cobertura de Sentencias' (Statement Coverage)?",
        opciones: { A: "Asegurar que cada línea de código se ejecute al menos una vez.", B: "Leer el código.", C: "Probar todas las entradas posibles.", D: "Cubrir la pantalla." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es la métrica más básica de caja blanca: ¿mis pruebas tocaron todas las instrucciones?",
        unidad: 2, orden: 55, subtema: "2.2.2 Pruebas de caja blanca", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la 'Complejidad Ciclomática' de McCabe?",
        opciones: { A: "Un número que indica cuántos bugs hay.", B: "Una métrica de software que mide la complejidad lógica del código; indica el número de caminos independientes que se deben probar.", C: "El tiempo que tarda el programa.", D: "El número de clases." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si la complejidad es 5, necesitas al menos 5 casos de prueba para cubrir todos los caminos base.",
        unidad: 2, orden: 56, subtema: "2.2.2 Pruebas de caja blanca", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.2.3 Pruebas unitarias
    {
        pregunta: "¿Qué es una 'Prueba Unitaria'?",
        opciones: { A: "Probar todo el sistema junto.", B: "Probar la unidad más pequeña de código (ej. una función o método) de forma aislada.", C: "Una prueba manual.", D: "Probar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Aísla la lógica de una función para verificar que haga lo que debe hacer, usualmente usando 'mocks' para dependencias.",
        unidad: 2, orden: 57, subtema: "2.2.3 Pruebas unitarias", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Quién suele escribir las Pruebas Unitarias?",
        opciones: { A: "El cliente.", B: "El desarrollador que escribió el código.", C: "El gerente.", D: "Un auditor externo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son pruebas de 'caja blanca' de bajo nivel que forman parte del proceso de desarrollo.",
        unidad: 2, orden: 58, subtema: "2.2.3 Pruebas unitarias", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.2.4 Pruebas de integración
    {
        pregunta: "¿Cuál es el objetivo de las 'Pruebas de Integración'?",
        opciones: { A: "Probar funciones individuales.", B: "Verificar que los módulos o componentes funcionen correctamente cuando se combinan e interactúan entre sí.", C: "Probar la interfaz gráfica.", D: "Instalar el software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Buscan errores en las interfaces o en el flujo de datos entre módulos (ej. un módulo espera 'int' y el otro envía 'float').",
        unidad: 2, orden: 59, subtema: "2.2.4 Pruebas de integración", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la integración 'Big Bang'?",
        opciones: { A: "Una explosión.", B: "Combinar todos los módulos a la vez y probar todo el sistema de golpe.", C: "Integrar poco a poco.", D: "Probar primero el hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es arriesgado porque si falla, es difícil saber cuál interacción causó el problema. Se prefiere la integración incremental.",
        unidad: 2, orden: 60, subtema: "2.2.4 Pruebas de integración", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la integración 'Top-Down'?",
        opciones: { A: "Empezar probando los módulos de nivel superior y usar 'stubs' (simuladores) para los módulos inferiores aún no integrados.", B: "Empezar desde la base de datos.", C: "Probar todo junto.", D: "Empezar por los módulos más pequeños." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Permite ver una versión funcional básica del sistema pronto, aunque le falten detalles internos.",
        unidad: 2, orden: 61, subtema: "2.2.4 Pruebas de integración", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la integración 'Bottom-Up'?",
        opciones: { A: "Empezar probando los módulos de bajo nivel (drivers, utilerías) y usar 'drivers' de prueba para invocarlos, subiendo en la jerarquía.", B: "Empezar por la interfaz gráfica.", C: "Usar stubs.", D: "No probar nada." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Asegura que los cimientos sean sólidos antes de construir la lógica compleja encima.",
        unidad: 2, orden: 62, subtema: "2.2.4 Pruebas de integración", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la integración 'Sandwich' o Híbrida?",
        opciones: { A: "Comer mientras pruebas.", B: "Combinar Top-Down y Bottom-Up simultáneamente para aprovechar las ventajas de ambos.", C: "No integrar.", D: "Probar solo el medio." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se prueban las capas de interfaz y las de infraestructura en paralelo y se encuentran en la capa de lógica de negocio.",
        unidad: 2, orden: 63, subtema: "2.2.4 Pruebas de integración", tituloUnidad: "Técnicas de verificación y validación"
    },
    // 2.3 Trazabilidad
    {
        pregunta: "¿Qué es la 'Matriz de Trazabilidad' de requisitos (RTM)?",
        opciones: { A: "Una película.", B: "Un documento (tabla) que mapea y rastrea los requisitos del usuario con los casos de prueba que los verifican.", C: "El código fuente.", D: "El plan de proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la herramienta principal para asegurar que *todos* los requisitos han sido probados (cobertura de requisitos).",
        unidad: 2, orden: 64, subtema: "2.3 Trazabilidad", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "Si un requisito no tiene ningún caso de prueba asociado en la Matriz de Trazabilidad, significa que...",
        opciones: { A: "El requisito está completo.", B: "Hay una brecha en la cobertura de pruebas (el requisito no ha sido validado).", C: "El requisito es opcional.", D: "La matriz está llena." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La matriz ayuda a detectar estos 'huecos' antes de liberar el producto.",
        unidad: 2, orden: 65, subtema: "2.3 Trazabilidad", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la trazabilidad 'hacia adelante' (Forward Traceability)?",
        opciones: { A: "Mirar al futuro.", B: "Rastrear un requisito desde su definición hasta el diseño, código y pruebas (asegurar que se construya lo pedido).", C: "Rastrear del código al requisito.", D: "Rastrear errores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Asegura que cada requerimiento tenga su 'hijo' en el diseño y en el test.",
        unidad: 2, orden: 66, subtema: "2.3 Trazabilidad", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la trazabilidad 'hacia atrás' (Backward Traceability)?",
        opciones: { A: "Rastrear desde el código o pruebas hacia los requisitos.", B: "Rastrear requisitos al diseño.", C: "Borrar el historial.", D: "Mirar al pasado." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a evitar el 'Gold Plating' (hacer cosas que nadie pidió). Si hay código que no apunta a ningún requisito, es sospechoso.",
        unidad: 2, orden: 67, subtema: "2.3 Trazabilidad", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Cómo ayuda la trazabilidad en el 'Análisis de Impacto'?",
        opciones: { A: "No ayuda.", B: "Si un requisito cambia, la matriz muestra instantáneamente qué módulos de código y qué casos de prueba deben ser modificados.", C: "Calcula el costo.", D: "Mide la velocidad." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es vital para el mantenimiento. Sin trazabilidad, cambiar un requisito es jugar a la ruleta rusa con el sistema.",
        unidad: 2, orden: 68, subtema: "2.3 Trazabilidad", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "La validación a través de las fases de desarrollo implica...",
        opciones: { A: "Validar solo al final.", B: "Revisar artefactos intermedios (diseños, prototipos) con el cliente durante todo el ciclo para asegurar que se está cumpliendo su visión.", C: "Usar herramientas automáticas.", D: "No hablar con el cliente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Evita la sorpresa desagradable al final del proyecto donde el cliente dice 'esto no es lo que quería'.",
        unidad: 2, orden: 69, subtema: "2.3.3 Validación a través de las fases de desarrollo", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es un 'Stub' en pruebas de integración?",
        opciones: { A: "Un trozo de código temporal que simula el comportamiento de un módulo inferior (llamado) que aún no existe.", B: "Un driver.", C: "Un error.", D: "Una base de datos." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Usado en Top-Down. Si A llama a B, pero B no existe, creas un 'Stub' de B que solo devuelve 'OK' para poder probar A.",
        unidad: 2, orden: 70, subtema: "2.2.4 Pruebas de integración", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es un 'Driver' de prueba (Test Driver) en integración?",
        opciones: { A: "Un conductor.", B: "Un programa auxiliar que simula al módulo superior (llamador) para invocar y pasar datos al módulo que se quiere probar.", C: "Un Stub.", D: "El hardware." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Usado en Bottom-Up. Si quieres probar B, pero A (quien lo llama) no existe, creas un Driver que llame a B.",
        unidad: 2, orden: 71, subtema: "2.2.4 Pruebas de integración", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "En la metodología 'V-Model', las Pruebas de Aceptación se validan contra...",
        opciones: { A: "El diseño detallado.", B: "El código.", C: "Los Requisitos de Usuario.", D: "La arquitectura." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El lado izquierdo de la V baja (Requisitos -> Arquitectura -> Diseño) y el derecho sube (Unitarias -> Integración -> Sistema -> Aceptación). Aceptación cierra el ciclo con Requisitos.",
        unidad: 2, orden: 72, subtema: "2.3.3 Validación a través de las fases de desarrollo", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es una prueba 'Ad-hoc'?",
        opciones: { A: "Una prueba planificada.", B: "Una prueba informal e improvisada sin documentación ni plan, basada en la intuición del tester ('Monkey testing').", C: "Una prueba unitaria.", D: "Una inspección." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Útil para encontrar errores raros, pero no es reproducible ni mide cobertura.",
        unidad: 2, orden: 73, subtema: "2.2 Técnicas de validación: pruebas dinámicas", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la prueba de 'Caja Gris'?",
        opciones: { A: "Una mezcla donde se tiene conocimiento parcial de la estructura interna (ej. base de datos) para diseñar pruebas funcionales más efectivas.", B: "Caja negra.", C: "Caja blanca.", D: "No existe." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Combina lo mejor de ambos mundos.",
        unidad: 2, orden: 74, subtema: "2.2 Técnicas de validación: pruebas dinámicas", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es la 'Trazabilidad Horizontal'?",
        opciones: { A: "Rastrear requisitos entre diferentes versiones.", B: "Rastrear desde el requisito hasta el código.", C: "No existe.", D: "Rastrear errores." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (A diferencia de la vertical que baja por las fases).",
        unidad: 2, orden: 75, subtema: "2.3 Trazabilidad", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es una prueba de 'ruta crítica' (Critical Path)?",
        opciones: { A: "Probar las funciones más importantes o usadas frecuentemente del sistema.", B: "Probar los errores.", C: "Probar la instalación.", D: "Probar el diseño." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Priorizar lo que el usuario usa el 80% del tiempo.",
        unidad: 2, orden: 76, subtema: "2.2.1 Pruebas de caja negra", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es una 'Prueba de Sanidad' (Sanity Check)?",
        opciones: { A: "Probar si el tester está loco.", B: "Una prueba rápida después de un cambio para verificar que la funcionalidad específica modificada funciona y no rompió nada obvio (subconjunto de Regresión).", C: "Una prueba de humo.", D: "Una prueba unitaria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es más profunda que la de Humo, pero enfocada en un área.",
        unidad: 2, orden: 77, subtema: "2.2 Técnicas de validación: pruebas dinámicas", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué técnica de caja blanca asegura que cada decisión (True/False) en el código haya sido evaluada?",
        opciones: { A: "Cobertura de sentencias.", B: "Cobertura de ramas (Branch Coverage).", C: "Prueba de estrés.", D: "Prueba de volumen." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es más fuerte que la cobertura de sentencias, porque obliga a probar el `else` aunque no esté escrito.",
        unidad: 2, orden: 78, subtema: "2.2.2 Pruebas de caja blanca", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es el 'Testing Exhaustivo'?",
        opciones: { A: "Probar todas las combinaciones posibles de entradas y precondiciones.", B: "Probar mucho.", C: "Probar cansado.", D: "Probar solo lo importante." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Teóricamente ideal, pero prácticamente imposible en sistemas no triviales.",
        unidad: 2, orden: 79, subtema: "2.2 Técnicas de validación: pruebas dinámicas", tituloUnidad: "Técnicas de verificación y validación"
    },
    {
        pregunta: "¿Qué es una 'Auditoría de Configuración'?",
        opciones: { A: "Verificar que el hardware esté bien.", B: "Verificar que todos los elementos de configuración (código, docs, manuales) estén presentes, con la versión correcta y en su lugar antes de la entrega.", C: "Auditar las cuentas.", D: "Revisar el diseño." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Parte fundamental de la Gestión de Configuración y V&V.",
        unidad: 2, orden: 80, subtema: "2.1.5 Auditorías", tituloUnidad: "Técnicas de verificación y validación"
    },
    // --- UNIDAD 3: Implementación de pruebas de software ---
    // 3.1. Desarrollo guiado por pruebas (TDD)
    {
        pregunta: "¿Cuál es el ciclo básico de TDD (Test Driven Development)?",
        opciones: { A: "Diseñar, Codificar, Probar.", B: "Rojo (Escribir prueba que falla), Verde (Escribir código mínimo para pasar), Refactorizar.", C: "Probar, Documentar, Codificar.", D: "Escribir todo el código y luego las pruebas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. TDD exige escribir la prueba *antes* que el código de producción. Primero falla (Rojo), luego pasa (Verde), luego se mejora (Refactor).",
        unidad: 3, orden: 81, subtema: "3.1. Desarrollo guiado por pruebas", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cuál es un beneficio principal de aplicar TDD?",
        opciones: { A: "Se escribe más código.", B: "Genera un diseño de software más limpio, modular y con alta cobertura de pruebas automáticamente.", C: "Es más rápido al principio.", D: "Elimina la necesidad de QA." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al escribir la prueba primero, te obligas a diseñar interfaces testables y desacopladas.",
        unidad: 3, orden: 82, subtema: "3.1. Desarrollo guiado por pruebas", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "En TDD, ¿qué significa la fase de 'Refactorización'?",
        opciones: { A: "Borrar el código.", B: "Mejorar la estructura interna del código sin cambiar su comportamiento externo (y sin romper las pruebas que ya pasan).", C: "Escribir nuevas pruebas.", D: "Cambiar la funcionalidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el momento de limpiar el 'código sucio' que escribiste solo para poner la prueba en verde.",
        unidad: 3, orden: 83, subtema: "3.1. Desarrollo guiado por pruebas", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "Una regla de oro en TDD es:",
        opciones: { A: "Nunca escribir una línea de código de producción a menos que sea para hacer pasar una prueba que falló.", B: "Escribir todas las pruebas al final.", C: "Las pruebas deben ser manuales.", D: "TDD es solo para Java." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Esto garantiza que no haya código 'zombie' o innecesario en el sistema.",
        unidad: 3, orden: 84, subtema: "3.1. Desarrollo guiado por pruebas", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué tipo de pruebas se escriben principalmente en TDD?",
        opciones: { A: "Pruebas de estrés.", B: "Pruebas Unitarias.", C: "Pruebas manuales.", D: "Pruebas de aceptación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. TDD se enfoca en unidades pequeñas de código (funciones/métodos).",
        unidad: 3, orden: 85, subtema: "3.1. Desarrollo guiado por pruebas", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.2. Manejo de excepciones
    {
        pregunta: "¿Qué objetivo tienen las pruebas de 'Manejo de Excepciones'?",
        opciones: { A: "Verificar que el sistema no haga nada.", B: "Asegurar que el software responda adecuadamente (sin crashear) ante condiciones de error o entradas inválidas.", C: "Probar el camino feliz.", D: "Medir la velocidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se fuerza al sistema a fallar para ver si atrapa (catch) el error correctamente.",
        unidad: 3, orden: 86, subtema: "3.2. Manejo de excepciones", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "Un caso de prueba para manejo de excepciones sería:",
        opciones: { A: "Ingresar datos correctos.", B: "Intentar dividir por cero o acceder a un archivo que no existe.", C: "Iniciar sesión correctamente.", D: "Hacer clic en 'Guardar'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son escenarios que disparan errores en tiempo de ejecución.",
        unidad: 3, orden: 87, subtema: "3.2. Manejo de excepciones", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una prueba de 'Recuperación' de fallos?",
        opciones: { A: "Verificar si el sistema puede reanudar operaciones y restaurar datos después de una falla crítica (ej. caída de red).", B: "Recuperar la contraseña.", C: "Reiniciar la PC.", D: "Volver a instalar el software." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Evalúa la resiliencia del software ante excepciones graves.",
        unidad: 3, orden: 88, subtema: "3.2. Manejo de excepciones", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "En pruebas unitarias (ej. JUnit), ¿cómo se verifica una excepción?",
        opciones: { A: "Con un `try-catch` en el código de prueba o una aserción específica (`assertThrows`).", B: "Viendo si el test se pone rojo.", C: "Imprimiendo el error.", D: "No se puede." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La prueba *pasa* (éxito) solo si el código lanza la excepción esperada.",
        unidad: 3, orden: 89, subtema: "3.2. Manejo de excepciones", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Por qué es crítico probar bloques `catch` vacíos?",
        opciones: { A: "No es importante.", B: "Porque 'tragarse' una excepción sin reportarla oculta errores graves y hace imposible la depuración.", C: "Porque ahorra memoria.", D: "Porque es más rápido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un bloque catch vacío es una mala práctica ('code smell') que debe ser detectada y probada.",
        unidad: 3, orden: 90, subtema: "3.2. Manejo de excepciones", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.3. Análisis de cobertura y pruebas basadas en estructura
    {
        pregunta: "¿Qué indica la 'Cobertura de Caminos' (Path Coverage)?",
        opciones: { A: "Que se han probado todas las rutas posibles de ejecución a través del código.", B: "Que se probaron todas las líneas.", C: "Que se probaron todas las funciones.", D: "Que el código es corto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es la métrica más fuerte de cobertura estructural, asegurando que cada combinación lógica ha sido ejecutada.",
        unidad: 3, orden: 91, subtema: "3.3. Análisis de cobertura y pruebas basadas en estructura", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es la 'Cobertura de Condición'?",
        opciones: { A: "Probar que cada condición booleana (true/false) dentro de una decisión ha sido evaluada en ambos valores.", B: "Probar solo los 'if'.", C: "Probar las variables.", D: "Probar condiciones de clima." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. En `if (A && B)`, prueba A=true, A=false, B=true, B=false.",
        unidad: 3, orden: 92, subtema: "3.3. Análisis de cobertura y pruebas basadas en estructura", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "Si logras 100% de cobertura de código, ¿significa que el software no tiene defectos?",
        opciones: { A: "Sí, es perfecto.", B: "No, solo significa que ejecutaste todo el código, pero podrías haber olvidado probar casos lógicos o requisitos no implementados.", C: "Sí, si las pruebas son verdes.", D: "Depende del lenguaje." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La cobertura mide completitud de ejecución, no corrección lógica ni cumplimiento de requisitos.",
        unidad: 3, orden: 93, subtema: "3.3. Análisis de cobertura y pruebas basadas en estructura", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué herramienta se usa para medir la cobertura?",
        opciones: { A: "Un debugger.", B: "Herramientas de 'Code Coverage' (ej. JaCoCo, Istanbul, Coverage.py).", C: "Un compilador.", D: "Un editor de texto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Estas herramientas instrumentan el código para contar qué líneas se ejecutan durante los tests.",
        unidad: 3, orden: 94, subtema: "3.3. Análisis de cobertura y pruebas basadas en estructura", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cuál es la diferencia entre Cobertura de Sentencia y Cobertura de Rama?",
        opciones: { A: "Son lo mismo.", B: "Sentencia: ejecutar cada línea. Rama: ejecutar cada resultado (verdadero/falso) de cada decisión (if/while).", C: "Rama es más fácil.", D: "Sentencia es mejor." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La cobertura de rama garantiza que se probaron los caminos 'else' aunque estén vacíos, la de sentencia no.",
        unidad: 3, orden: 95, subtema: "3.3. Análisis de cobertura y pruebas basadas en estructura", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.4. Desarrollo de casos de prueba basados en escenarios
    {
        pregunta: "¿Qué es un 'Escenario' de prueba?",
        opciones: { A: "Un script de película.", B: "Una historia hipotética que describe una interacción completa del usuario con el sistema para lograr un objetivo (End-to-End).", C: "Una prueba unitaria.", D: "Un error." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los escenarios (a menudo basados en Casos de Uso) prueban flujos completos de negocio.",
        unidad: 3, orden: 96, subtema: "3.4. Desarrollo de casos de prueba basados en escenarios", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es un 'Flujo Alternativo' en un escenario?",
        opciones: { A: "El camino feliz.", B: "Caminos donde algo sale mal o el usuario toma una decisión diferente (ej. tarjeta rechazada, cancelar operación).", C: "Un flujo de electricidad.", D: "Otra aplicación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los escenarios deben cubrir el flujo principal (éxito) y los flujos alternativos/excepcionales.",
        unidad: 3, orden: 97, subtema: "3.4. Desarrollo de casos de prueba basados en escenarios", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "Al diseñar pruebas basadas en escenarios, ¿en qué te basas principalmente?",
        opciones: { A: "En el código fuente.", B: "En las Historias de Usuario o Requisitos Funcionales.", C: "En la base de datos.", D: "En la intuición." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una técnica de caja negra orientada al negocio.",
        unidad: 3, orden: 98, subtema: "3.4. Desarrollo de casos de prueba basados en escenarios", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cuál es la ventaja de las pruebas basadas en escenarios?",
        opciones: { A: "Encuentran errores de sintaxis.", B: "Verifican que el sistema funcione como un todo coherente desde la perspectiva del usuario real.", C: "Son muy rápidas.", D: "Son fáciles de automatizar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Validan el flujo de trabajo completo, no solo funciones aisladas.",
        unidad: 3, orden: 99, subtema: "3.4. Desarrollo de casos de prueba basados en escenarios", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué técnica ayuda a identificar escenarios de prueba?",
        opciones: { A: "Diagramas de Casos de Uso.", B: "Diagramas de Clases.", C: "Diagramas de Despliegue.", D: "Diagramas de Red." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los casos de uso describen las interacciones actor-sistema, que son la base de los escenarios.",
        unidad: 3, orden: 100, subtema: "3.4. Desarrollo de casos de prueba basados en escenarios", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.5. Pruebas basadas en perfiles operativos
    {
        pregunta: "¿Qué es un 'Perfil Operativo' (Operational Profile)?",
        opciones: { A: "El perfil de Facebook del usuario.", B: "Una estimación cuantitativa de cómo se usará el sistema (qué funciones se usan más frecuentemente y por quién).", C: "El manual de operaciones.", D: "Un login." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Define la probabilidad de uso de cada funcionalidad en el mundo real.",
        unidad: 3, orden: 101, subtema: "3.5. Pruebas basadas en perfiles operativos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cuál es el objetivo de probar basado en perfiles operativos?",
        opciones: { A: "Probar todo por igual.", B: "Maximizar la confiabilidad del sistema enfocando los esfuerzos de prueba en las funciones más utilizadas.", C: "Probar solo lo que no se usa.", D: "Ahorrar dinero." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si el 90% de los usuarios usa la función A y solo el 1% la función B, debes probar A mucho más exhaustivamente.",
        unidad: 3, orden: 102, subtema: "3.5. Pruebas basadas en perfiles operativos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cómo se construye un perfil operativo?",
        opciones: { A: "Adivinando.", B: "Recolectando datos de uso de sistemas previos, encuestas a usuarios o análisis de logs.", C: "Preguntándole al programador.", D: "Usando datos aleatorios." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se basa en datos empíricos sobre el comportamiento esperado del usuario.",
        unidad: 3, orden: 103, subtema: "3.5. Pruebas basadas en perfiles operativos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "Esta técnica es fundamental para la ingeniería de...",
        opciones: { A: "Requisitos.", B: "Confiabilidad de Software (SRE).", C: "Hardware.", D: "Redes." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Para garantizar 'Reliability', debes asegurar que las fallas ocurran raramente en operaciones frecuentes.",
        unidad: 3, orden: 104, subtema: "3.5. Pruebas basadas en perfiles operativos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "Si una función crítica pero raramente usada falla, ¿cómo afecta al perfil operativo?",
        opciones: { A: "No importa.", B: "Aunque tenga baja frecuencia en el perfil, si es crítica (ej. alarma de incendio), debe tener prioridad especial de prueba (Safety Critical).", C: "Se ignora.", D: "Se prueba al final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El perfil operativo se combina con el análisis de riesgo/criticidad.",
        unidad: 3, orden: 105, subtema: "3.5. Pruebas basadas en perfiles operativos", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.6. Pruebas de sistema y aceptación
    {
        pregunta: "¿Qué evalúan las 'Pruebas de Sistema'?",
        opciones: { A: "Módulos individuales.", B: "El sistema completo e integrado para verificar que cumple con todos los requisitos (funcionales y no funcionales).", C: "El código fuente.", D: "La base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la prueba 'caja negra' final realizada por el equipo de desarrollo/QA antes de entregar al cliente.",
        unidad: 3, orden: 106, subtema: "3.6. Pruebas de sistema y aceptación", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿En qué entorno se deben realizar las Pruebas de Sistema?",
        opciones: { A: "En la máquina del desarrollador.", B: "En un entorno lo más parecido posible al entorno de producción real.", C: "En cualquier computadora.", D: "En papel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Para evitar el 'en mi máquina funciona', el entorno de Staging/QA debe replicar producción.",
        unidad: 3, orden: 107, subtema: "3.6. Pruebas de sistema y aceptación", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Quién realiza principalmente las 'Pruebas de Aceptación' (UAT)?",
        opciones: { A: "Los desarrolladores.", B: "El cliente o los usuarios finales.", C: "El servidor.", D: "El gerente de ventas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la validación final donde el cliente decide si el software está listo para ser usado ('aceptado').",
        unidad: 3, orden: 108, subtema: "3.6. Pruebas de sistema y aceptación", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué criterio se usa para finalizar las pruebas de aceptación?",
        opciones: { A: "Cuando se acaba el tiempo.", B: "Criterios de Aceptación definidos previamente en el contrato o historias de usuario.", C: "Cuando el usuario se cansa.", D: "Cuando no hay errores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La aceptación es contractual. Si cumple los criterios acordados, se firma la entrega.",
        unidad: 3, orden: 109, subtema: "3.6. Pruebas de sistema y aceptación", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cuál es la diferencia entre Prueba de Sistema y de Aceptación?",
        opciones: { A: "No hay.", B: "Sistema es técnica (verificación del equipo); Aceptación es de negocio (validación del cliente).", C: "Sistema es manual, Aceptación automática.", D: "Sistema es al principio, Aceptación al final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sistema busca defectos; Aceptación busca confianza y cumplimiento de necesidades.",
        unidad: 3, orden: 110, subtema: "3.6. Pruebas de sistema y aceptación", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.7. Pruebas a través de atributos de calidad
    {
        pregunta: "¿Qué tipo de requisitos prueban los 'Atributos de Calidad'?",
        opciones: { A: "Requisitos Funcionales.", B: "Requisitos No Funcionales (NFRs).", C: "Requisitos de usuario.", D: "Requisitos legales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Prueban el 'cómo' funciona el sistema (rápido, seguro, fiable) en lugar del 'qué' hace.",
        unidad: 3, orden: 111, subtema: "3.7. Pruebas a través de atributos de calidad", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué evalúa una prueba de 'Seguridad'?",
        opciones: { A: "La velocidad.", B: "La vulnerabilidad del sistema ante accesos no autorizados, ataques y protección de datos.", C: "La facilidad de uso.", D: "La instalación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Incluye pruebas de penetración (pen-testing), autenticación y encriptación.",
        unidad: 3, orden: 112, subtema: "3.7. Pruebas a través de atributos de calidad", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué evalúa una prueba de 'Portabilidad'?",
        opciones: { A: "Si la laptop pesa mucho.", B: "La facilidad con la que el software puede ser transferido de un entorno (hardware/SO) a otro.", C: "La velocidad de descarga.", D: "El idioma." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ej. Probar si la app corre en Android, iOS y Web.",
        unidad: 3, orden: 113, subtema: "3.7. Pruebas a través de atributos de calidad", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una prueba de 'Mantenibilidad'?",
        opciones: { A: "Verificar qué tan fácil es modificar, corregir o mejorar el código del sistema.", B: "Verificar si el sistema se mantiene encendido.", C: "Verificar el costo.", D: "Verificar la documentación." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Usa métricas de código (complejidad, acoplamiento) para asegurar que el software no sea 'desechable'.",
        unidad: 3, orden: 114, subtema: "3.7. Pruebas a través de atributos de calidad", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una prueba de 'Fiabilidad' (Reliability)?",
        opciones: { A: "Probar si el sistema es honesto.", B: "Medir la capacidad del sistema para realizar sus funciones requeridas bajo condiciones establecidas por un tiempo específico (sin fallar).", C: "Probar la interfaz.", D: "Probar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se relaciona con el MTBF (Mean Time Between Failures).",
        unidad: 3, orden: 115, subtema: "3.7. Pruebas a través de atributos de calidad", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.8. Pruebas de regresión
    {
        pregunta: "¿Cuándo se deben ejecutar las 'Pruebas de Regresión'?",
        opciones: { A: "Solo al final del proyecto.", B: "Cada vez que se modifica el código o el entorno (para asegurar que no se rompieron cosas que ya funcionaban).", C: "Nunca.", D: "Solo cuando hay errores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Regresión significa 'volver atrás'. Verificamos que no hemos retrocedido en calidad.",
        unidad: 3, orden: 116, subtema: "3.8. Pruebas de regresión", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cuál es el candidato ideal para la 'Automatización' de pruebas?",
        opciones: { A: "Pruebas que se hacen una sola vez.", B: "Pruebas de usabilidad manual.", C: "Pruebas de regresión repetitivas.", D: "Pruebas exploratorias." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Como la regresión debe correrse muchas veces (en cada build), automatizarla ahorra muchísimo tiempo y error humano.",
        unidad: 3, orden: 117, subtema: "3.8. Pruebas de regresión", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es la selección de casos de prueba de regresión?",
        opciones: { A: "Ejecutar todas las pruebas siempre.", B: "Seleccionar un subconjunto de pruebas relevante a los módulos que cambiaron para ahorrar tiempo.", C: "No ejecutar ninguna.", D: "Elegir al azar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si el sistema es enorme, correr *todo* puede tardar días. Se prioriza lo afectado.",
        unidad: 3, orden: 118, subtema: "3.8. Pruebas de regresión", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué diferencia hay entre Retesting y Regresión?",
        opciones: { A: "Son lo mismo.", B: "Retesting: probar un bug específico para ver si se arregló. Regresión: probar todo lo demás para ver si el arreglo rompió algo.", C: "Retesting es automático.", D: "Regresión es manual." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Primero haces retest del defecto, luego regresión del sistema.",
        unidad: 3, orden: 119, subtema: "3.8. Pruebas de regresión", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "El riesgo principal de no hacer pruebas de regresión es...",
        opciones: { A: "El efecto 'Efecto Onda' (Ripple Effect) o daños colaterales no detectados.", B: "Perder tiempo.", C: "Gastar dinero.", D: "Aburrir a los testers." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Arreglar un bug en el módulo A suele romper algo inesperado en el módulo B.",
        unidad: 3, orden: 120, subtema: "3.8. Pruebas de regresión", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.9. Herramientas de prueba y automatización
    {
        pregunta: "¿Qué es un 'Framework de pruebas' (ej. JUnit, NUnit, PyTest)?",
        opciones: { A: "Un manual.", B: "Un conjunto de herramientas y librerías que facilitan la escritura, ejecución y reporte de pruebas automatizadas.", C: "Un lenguaje de programación.", D: "Un servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Proveen la estructura para hacer aserciones (`assertEquals`) y correr suites de pruebas.",
        unidad: 3, orden: 121, subtema: "3.9. Herramientas de prueba y automatización", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué herramienta se usa comúnmente para automatizar pruebas de interfaz web (navegador)?",
        opciones: { A: "Selenium.", B: "Excel.", C: "Photoshop.", D: "Word." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Selenium permite escribir scripts que controlan el navegador (clics, escritura) automáticamente.",
        unidad: 3, orden: 122, subtema: "3.9. Herramientas de prueba y automatización", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es la Integración Continua (CI) en relación a las pruebas?",
        opciones: { A: "Unirse al equipo.", B: "Una práctica donde el código se integra frecuentemente y las herramientas ejecutan pruebas automatizadas en cada 'commit' para detectar errores al instante.", C: "Integrar hardware.", D: "No probar nada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Herramientas como Jenkins o GitHub Actions corren los tests automáticamente.",
        unidad: 3, orden: 123, subtema: "3.9. Herramientas de prueba y automatización", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cuál es una desventaja de la automatización de pruebas?",
        opciones: { A: "Son muy rápidas.", B: "El costo inicial de desarrollo y mantenimiento de los scripts de prueba.", C: "Son aburridas.", D: "No encuentran errores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El código de prueba también es código; si la aplicación cambia, los scripts se rompen y hay que mantenerlos.",
        unidad: 3, orden: 124, subtema: "3.9. Herramientas de prueba y automatización", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una herramienta de 'Gestión de Pruebas' (ej. TestRail, Jira)?",
        opciones: { A: "Donde se programa.", B: "Software para almacenar casos de prueba, planificar ejecuciones y rastrear resultados y defectos.", C: "Un compilador.", D: "Un chat." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ayudan a organizar el esfuerzo de QA.",
        unidad: 3, orden: 125, subtema: "3.9. Herramientas de prueba y automatización", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.10. Pruebas de interfaz de usuario: aspectos físicos
    {
        pregunta: "¿Qué evalúan las pruebas de 'Interfaz de Usuario' (UI Testing) en aspectos físicos?",
        opciones: { A: "La velocidad del disco.", B: "La disposición (layout), colores, fuentes, alineación y que los controles (botones, inputs) funcionen correctamente visualmente.", C: "La lógica de negocio.", D: "El código backend." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Verifica que la 'piel' del software se vea y comporte como se diseñó.",
        unidad: 3, orden: 126, subtema: "3.10. Pruebas de interfaz de usuario: aspectos físicos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una prueba de 'Responsividad' (Responsive)?",
        opciones: { A: "Si el sistema responde rápido.", B: "Verificar que la interfaz se adapte correctamente a diferentes tamaños de pantalla (móvil, tablet, escritorio).", C: "Si el usuario es responsable.", D: "Si hay internet." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un aspecto físico crítico hoy en día.",
        unidad: 3, orden: 127, subtema: "3.10. Pruebas de interfaz de usuario: aspectos físicos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una prueba de 'Accesibilidad' (a11y)?",
        opciones: { A: "Si se puede acceder al sistema.", B: "Verificar que el software pueda ser usado por personas con discapacidades (ej. contraste de colores, lectores de pantalla).", C: "Si es gratis.", D: "Si tiene contraseña." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Verifica el cumplimiento de estándares como WCAG (físico/visual/auditivo).",
        unidad: 3, orden: 128, subtema: "3.10. Pruebas de interfaz de usuario: aspectos físicos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es la 'Consistencia' en la interfaz?",
        opciones: { A: "Que sea dura.", B: "Que los botones, fuentes y estilos sean uniformes en todas las pantallas de la aplicación.", C: "Que no falle.", D: "Que sea rápida." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una UI inconsistente confunde al usuario.",
        unidad: 3, orden: 129, subtema: "3.10. Pruebas de interfaz de usuario: aspectos físicos", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una prueba 'Cross-Browser'?",
        opciones: { A: "Cruzar los dedos.", B: "Verificar que la interfaz web se vea y funcione igual en diferentes navegadores (Chrome, Firefox, Safari, Edge).", C: "Probar sin internet.", D: "Probar en el servidor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Diferentes motores de renderizado pueden romper el aspecto físico de la UI.",
        unidad: 3, orden: 130, subtema: "3.10. Pruebas de interfaz de usuario: aspectos físicos", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.11. Pruebas de usabilidad: percepción del usuario
    {
        pregunta: "¿Cuál es el objetivo de las 'Pruebas de Usabilidad'?",
        opciones: { A: "Ver si el código compila.", B: "Evaluar qué tan fácil, eficiente y satisfactorio es para el usuario utilizar el sistema.", C: "Ver si los colores son bonitos.", D: "Encontrar bugs de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se centra en la Experiencia de Usuario (UX), no en la corrección técnica.",
        unidad: 3, orden: 131, subtema: "3.11. Pruebas de usabilidad: percepción del usuario", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué métrica mide la 'Facilidad de Aprendizaje' (Learnability)?",
        opciones: { A: "Cuántos errores hay.", B: "Cuánto tiempo le toma a un usuario nuevo realizar una tarea básica exitosamente.", C: "El tamaño del manual.", D: "La velocidad de descarga." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un sistema intuitivo tiene una curva de aprendizaje rápida.",
        unidad: 3, orden: 132, subtema: "3.11. Pruebas de usabilidad: percepción del usuario", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una 'Prueba A/B' en usabilidad?",
        opciones: { A: "Probar el abecedario.", B: "Mostrar dos versiones diferentes de una interfaz a grupos de usuarios para ver cuál funciona mejor (percepción/eficiencia).", C: "Probar el backend.", D: "Una prueba alfa y beta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un experimento controlado para optimizar la UX basándose en datos reales.",
        unidad: 3, orden: 133, subtema: "3.11. Pruebas de usabilidad: percepción del usuario", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es la 'Eficiencia' en usabilidad?",
        opciones: { A: "Que el programa cargue rápido.", B: "La cantidad de esfuerzo (clics, pasos) requeridos para completar una tarea una vez que el usuario ya sabe usar el sistema.", C: "Ahorrar batería.", D: "Que no tenga errores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un sistema usable permite hacer las cosas con el mínimo esfuerzo.",
        unidad: 3, orden: 134, subtema: "3.11. Pruebas de usabilidad: percepción del usuario", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Cómo se recolectan datos en una prueba de usabilidad?",
        opciones: { A: "Viendo logs del servidor.", B: "Observando a usuarios reales interactuar con el sistema, pensando en voz alta (think-aloud), y mediante cuestionarios de satisfacción.", C: "Ejecutando scripts.", D: "Leyendo el código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La observación cualitativa es clave para entender la frustración o confusión del usuario.",
        unidad: 3, orden: 135, subtema: "3.11. Pruebas de usabilidad: percepción del usuario", tituloUnidad: "Implementación de pruebas de software"
    },
    // 3.12. Pruebas de rendimiento
    {
        pregunta: "¿Qué es una 'Prueba de Carga' (Load Testing)?",
        opciones: { A: "Cargar la batería.", B: "Verificar el comportamiento del sistema bajo una carga de trabajo esperada (ej. 1000 usuarios simultáneos).", C: "Verificar si se instala bien.", D: "Probar hasta que explote." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Verifica que el sistema soporte el tráfico normal previsto.",
        unidad: 3, orden: 136, subtema: "3.12. Pruebas de rendimiento", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una 'Prueba de Estrés' (Stress Testing)?",
        opciones: { A: "Poner nervioso al programador.", B: "Someter al sistema a cargas extremas (superiores a las esperadas) para encontrar su punto de ruptura y ver si se recupera.", C: "Probar la carga normal.", D: "Probar la seguridad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El objetivo es romper el sistema para ver sus límites y robustez.",
        unidad: 3, orden: 137, subtema: "3.12. Pruebas de rendimiento", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es la 'Latencia' en pruebas de rendimiento?",
        opciones: { A: "El ancho de banda.", B: "El tiempo que tarda el sistema en responder a una petición (tiempo de respuesta).", C: "La cantidad de usuarios.", D: "El uso de CPU." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un rendimiento pobre suele ser una latencia alta (el sistema se siente lento).",
        unidad: 3, orden: 138, subtema: "3.12. Pruebas de rendimiento", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una 'Prueba de Escalabilidad'?",
        opciones: { A: "Subir escaleras.", B: "Verificar si el sistema puede manejar un aumento de carga proporcionalmente al agregarle más recursos (ej. más RAM o servidores).", C: "Probar la instalación.", D: "Probar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Mide si el software está diseñado para crecer.",
        unidad: 3, orden: 139, subtema: "3.12. Pruebas de rendimiento", tituloUnidad: "Implementación de pruebas de software"
    },
    {
        pregunta: "¿Qué es una 'Prueba de Estabilidad' (Soak Testing)?",
        opciones: { A: "Mojar la computadora.", B: "Ejecutar el sistema con una carga normal durante un periodo muy largo (ej. 24 horas) para detectar fugas de memoria (memory leaks).", C: "Probar picos de tráfico.", D: "Probar el arranque." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Encuentra problemas que solo aparecen con el tiempo acumulado.",
        unidad: 3, orden: 140, subtema: "3.12. Pruebas de rendimiento", tituloUnidad: "Implementación de pruebas de software"
    },
    // --- UNIDAD 4: Planes de verificación y validación ---
    // 4.1 Planes de verificación y validación: estructura
    {
        pregunta: "¿Qué es el 'Plan de Pruebas' (Test Plan)?",
        opciones: { A: "Una lista de bugs.", B: "Un documento formal que describe el alcance, enfoque, recursos y cronograma de las actividades de prueba planificadas.", C: "El código de prueba.", D: "Un diagrama UML." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el mapa de ruta para el equipo de QA. El estándar IEEE 829 define su estructura típica.",
        unidad: 4, orden: 141, subtema: "4.1 Planes de verificación y validación: estructura", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es el 'Plan Maestro de Pruebas' (Master Test Plan)?",
        opciones: { A: "Un plan para probar al jefe.", B: "Un documento de alto nivel que coordina todos los niveles de prueba (unitarias, integración, sistema) en un proyecto grande.", C: "Un plan de una página.", D: "El plan de desarrollo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Unifica la estrategia de pruebas a través de todas las fases del ciclo de vida.",
        unidad: 4, orden: 142, subtema: "4.1 Planes de verificación y validación: estructura", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué sección del plan define los 'Criterios de Entrada'?",
        opciones: { A: "El final del documento.", B: "La sección que especifica qué condiciones deben cumplirse antes de que puedan comenzar las pruebas (ej. código congelado, entorno listo).", C: "La lista de empleados.", D: "El presupuesto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Evita perder tiempo probando software que ni siquiera se puede instalar.",
        unidad: 4, orden: 143, subtema: "4.1 Planes de verificación y validación: estructura", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué sección del plan define los 'Criterios de Salida' (o de Suspensión)?",
        opciones: { A: "La hora de salida del trabajo.", B: "Las condiciones que determinan cuándo se han completado las pruebas (ej. 100% de casos críticos pasados, 0 bugs de severidad alta).", C: "La portada.", D: "Los antecedentes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Define cuándo el software está 'suficientemente bueno' para ser liberado o pasar a la siguiente fase.",
        unidad: 4, orden: 144, subtema: "4.1 Planes de verificación y validación: estructura", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "En la estructura del plan, los 'Entregables' son...",
        opciones: { A: "Los paquetes de Amazon.", B: "Los documentos y artefactos que el equipo de pruebas debe producir (ej. plan, casos de prueba, reportes de defectos, reporte final).", C: "El código fuente.", D: "Las reuniones." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Especifica tangiblemente qué va a recibir el cliente o la gerencia del equipo de V&V.",
        unidad: 4, orden: 145, subtema: "4.1 Planes de verificación y validación: estructura", tituloUnidad: "Planes de verificación y validación"
    },
    // 4.2 Alcances y limitaciones de los planes de V&V
    {
        pregunta: "¿Qué define el 'Alcance' (Scope) en un plan de V&V?",
        opciones: { A: "El tamaño de la oficina.", B: "Qué características del software SERÁN probadas y cuáles NO SERÁN probadas.", C: "El precio del software.", D: "La velocidad de internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es crucial definir qué queda fuera (Out of Scope) para gestionar las expectativas (ej. 'No probaremos integración con sistemas legacy').",
        unidad: 4, orden: 146, subtema: "4.2 Alcances y limitaciones de los planes de V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "Una limitación común en los planes de V&V es el 'Entorno de Prueba'. ¿Por qué?",
        opciones: { A: "Porque es aburrido.", B: "Porque a menudo es imposible replicar exactamente el entorno de producción (hardware, carga real, datos reales) por costos o privacidad.", C: "Porque no hay computadoras.", D: "Porque el software es virtual." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las diferencias entre el entorno de QA y Producción son una fuente frecuente de bugs no detectados.",
        unidad: 4, orden: 147, subtema: "4.2 Alcances y limitaciones de los planes de V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es el riesgo de 'Scope Creep' (Alcance no controlado) en las pruebas?",
        opciones: { A: "Que el alcance disminuya.", B: "Que se añadan más y más funciones para probar sin ajustar el tiempo o los recursos, comprometiendo la calidad.", C: "Que el software sea lento.", D: "Que el tester se duerma." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El plan debe proteger al equipo de pruebas de demandas irrealistas de última hora.",
        unidad: 4, orden: 148, subtema: "4.2 Alcances y limitaciones de los planes de V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Cómo afectan las restricciones de tiempo (Time-to-market) al plan de V&V?",
        opciones: { A: "No afectan.", B: "Obligan a priorizar las pruebas basadas en riesgo, aceptando que algunas partes menos críticas se probarán menos o nada.", C: "Hacen que las pruebas sean más rápidas.", D: "Eliminan la necesidad de planear." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Nunca hay tiempo para probar todo. El plan debe gestionar esta limitación mediante la priorización.",
        unidad: 4, orden: 149, subtema: "4.2 Alcances y limitaciones de los planes de V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "Si una funcionalidad de terceros (API externa) no está disponible, es una limitación de...",
        opciones: { A: "Personal.", B: "Dependencias externas.", C: "Presupuesto.", D: "Conocimiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El plan debe identificar estas dependencias y proponer mitigaciones (ej. usar Stubs o Mocks).",
        unidad: 4, orden: 150, subtema: "4.2 Alcances y limitaciones de los planes de V&V", tituloUnidad: "Planes de verificación y validación"
    },
    // 4.3 Convergencia del plan de V&V con el aseguramiento de la calidad (SQA)
    {
        pregunta: "¿Cuál es la relación entre V&V y SQA?",
        opciones: { A: "Son enemigos.", B: "V&V es una parte operativa (ejecución) que proporciona datos y evidencia para que SQA (gestión) asegure que se siguen los procesos y estándares.", C: "SQA hace el código, V&V lo borra.", D: "Son departamentos aislados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. V&V verifica el producto; SQA asegura el proceso y usa los resultados de V&V para auditorías.",
        unidad: 4, orden: 151, subtema: "4.3 Convergencia del plan de V&V con el aseguramiento de la calidad", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Cómo contribuye el plan de V&V a las auditorías de calidad?",
        opciones: { A: "No contribuye.", B: "Provee la evidencia documental (registros de pruebas, defectos encontrados) de que el software fue validado antes de su liberación.", C: "Esconde los errores.", D: "Genera más código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Si no está documentado, no sucedió'. El plan y sus reportes son la prueba de cumplimiento.",
        unidad: 4, orden: 152, subtema: "4.3 Convergencia del plan de V&V con el aseguramiento de la calidad", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "El aseguramiento de calidad (SQA) se enfoca en la ____, mientras que V&V se enfoca en la ____.",
        opciones: { A: "Prevención / Detección.", B: "Detección / Prevención.", C: "Codificación / Diseño.", D: "Venta / Compra." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. SQA mejora el proceso para *prevenir* defectos. V&V ejecuta actividades para *detectar* los defectos que se escaparon.",
        unidad: 4, orden: 153, subtema: "4.3 Convergencia del plan de V&V con el aseguramiento de la calidad", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué rol juega el plan de V&V en la mejora continua (Kaizen)?",
        opciones: { A: "Ninguno.", B: "Al analizar las métricas del plan (ej. densidad de defectos), SQA puede identificar áreas débiles en el desarrollo y mejorar el proceso para el siguiente proyecto.", C: "Solo sirve para culpar.", D: "Hace el proceso más lento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los datos de V&V retroalimentan el ciclo de calidad.",
        unidad: 4, orden: 154, subtema: "4.3 Convergencia del plan de V&V con el aseguramiento de la calidad", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "El plan de V&V debe alinearse con los estándares de la organización definidos por...",
        opciones: { A: "El cliente.", B: "El grupo de SQA.", C: "El programador junior.", D: "Internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. SQA define las políticas (ej. 'todo código debe tener 80% de cobertura') y el Plan de V&V define cómo lograrlo.",
        unidad: 4, orden: 155, subtema: "4.3 Convergencia del plan de V&V con el aseguramiento de la calidad", tituloUnidad: "Planes de verificación y validación"
    },
    // 4.4 Factores de éxito de la V&V
    {
        pregunta: "¿Cuál es un factor crítico de éxito para V&V relacionado con el tiempo?",
        opciones: { A: "Hacer pruebas al final.", B: "La participación temprana (Early Involvement); empezar a planear y revisar requisitos desde el día 1.", C: "No hacer pruebas.", D: "Hacer pruebas rápidas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Cuanto antes empiece V&V, más barato es corregir los defectos y mejor es la calidad.",
        unidad: 4, orden: 156, subtema: "4.4 Factores de éxito de la V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Por qué la 'Independencia' es un factor de éxito?",
        opciones: { A: "Para trabajar solo.", B: "Porque evita el sesgo cognitivo del desarrollador ('mi código está bien') y permite una evaluación objetiva.", C: "Porque es más barato.", D: "Porque los testers odian a los desarrolladores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un equipo independiente no tiene miedo de encontrar fallos en el trabajo de otros.",
        unidad: 4, orden: 157, subtema: "4.4 Factores de éxito de la V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "Un factor de éxito técnico es la disponibilidad de...",
        opciones: { A: "Café.", B: "Herramientas adecuadas (automatización, gestión de defectos) y entornos de prueba estables.", C: "Sillas cómodas.", D: "Música." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sin herramientas y un entorno que no cambie aleatoriamente, V&V es ineficiente.",
        unidad: 4, orden: 158, subtema: "4.4 Factores de éxito de la V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué papel juega la 'Claridad de Requisitos' en el éxito de V&V?",
        opciones: { A: "Ninguno.", B: "Es fundamental; no se puede validar un sistema contra requisitos ambiguos, incompletos o cambiantes sin control.", C: "Es secundario.", D: "V&V define los requisitos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. 'Basura entra, basura sale'. Si los requisitos son malos, las pruebas serán malas o imposibles.",
        unidad: 4, orden: 159, subtema: "4.4 Factores de éxito de la V&V", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "El apoyo de la ____ es un factor de éxito organizacional.",
        opciones: { A: "Competencia.", B: "Alta Gerencia (Management).", C: "Limpieza.", D: "Red social." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. V&V necesita recursos, tiempo y autoridad para detener un lanzamiento de mala calidad, lo cual requiere respaldo gerencial.",
        unidad: 4, orden: 160, subtema: "4.4 Factores de éxito de la V&V", tituloUnidad: "Planes de verificación y validación"
    },
    // 4.5 Informes de fallos (Bug Reports)
    {
        pregunta: "¿Cuál es el componente más importante de un Informe de Fallo (Bug Report)?",
        opciones: { A: "El nombre del tester.", B: "Los 'Pasos para Reproducir' (Steps to Reproduce) el defecto de manera consistente.", C: "La hora del día.", D: "La fuente utilizada." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si el desarrollador no puede reproducir el error siguiendo tus pasos, no podrá arreglarlo.",
        unidad: 4, orden: 161, subtema: "4.5 Informes de fallos", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué diferencia hay entre 'Severidad' y 'Prioridad' en un informe de fallo?",
        opciones: { A: "Son lo mismo.", B: "Severidad: impacto técnico en el sistema (ej. crash). Prioridad: urgencia de negocio para arreglarlo (ej. logo feo antes del lanzamiento).", C: "Severidad es para el cliente, Prioridad para el programador.", D: "Severidad es subjetiva." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un error tipográfico en la portada tiene Baja Severidad (no rompe nada) pero Alta Prioridad (mala imagen).",
        unidad: 4, orden: 162, subtema: "4.5 Informes de fallos", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "Un buen informe de fallo debe ser...",
        opciones: { A: "Largo y narrativo.", B: "Claro, conciso, neutro (sin culpar) y contener una sola incidencia por reporte.", C: "Confuso.", D: "Escrito en papel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Debe ser fácil de leer y directo al grano.",
        unidad: 4, orden: 163, subtema: "4.5 Informes de fallos", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué son los 'Resultados Esperados' vs 'Resultados Obtenidos'?",
        opciones: { A: "El marcador del partido.", B: "La comparación crítica en el reporte: lo que la especificación dice que debería pasar vs. lo que realmente pasó en la prueba.", C: "Opiniones.", D: "Datos aleatorios." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Esta discrepancia es la evidencia del defecto.",
        unidad: 4, orden: 164, subtema: "4.5 Informes de fallos", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué información adjunta es útil en un informe de fallo?",
        opciones: { A: "Una selfie.", B: "Capturas de pantalla (screenshots), logs del sistema, videos o archivos de datos que causaron el error.", C: "Música.", D: "El currículum del tester." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una imagen vale más que mil palabras para entender un error visual o de contexto.",
        unidad: 4, orden: 165, subtema: "4.5 Informes de fallos", tituloUnidad: "Planes de verificación y validación"
    },
    // 4.6 Técnicas de depuración (Debugging) y aislamiento
    {
        pregunta: "¿Cuál es la diferencia entre 'Testing' y 'Debugging'?",
        opciones: { A: "Son lo mismo.", B: "Testing: encontrar fallas (romper el software). Debugging: encontrar la causa raíz del defecto en el código y corregirla.", C: "Testing lo hacen los desarrolladores, Debugging los testers.", D: "Debugging es antes del Testing." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El tester dice 'hay un error'. El desarrollador hace debugging para saber 'dónde y por qué'.",
        unidad: 4, orden: 166, subtema: "4.6 Técnicas de depuración y aislamiento de fallas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es la técnica de 'Aislamiento de Fallas' (falla binaria/bisección)?",
        opciones: { A: "Aislar al programador.", B: "Una técnica para reducir el espacio de búsqueda, dividiendo el código o los pasos a la mitad repetidamente hasta encontrar la sección exacta que causa el error.", C: "Borrar la mitad del código.", D: "Probar todo de nuevo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la forma más rápida de encontrar un bug en un sistema grande o en un historial de versiones (git bisect).",
        unidad: 4, orden: 167, subtema: "4.6 Técnicas de depuración y aislamiento de fallas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es el 'Rubber Ducking' (Depuración del patito de hule)?",
        opciones: { A: "Jugar con juguetes.", B: "Explicar el código línea por línea a un objeto inanimado (o persona) para forzar al cerebro a procesar la lógica detalladamente, a menudo revelando el error.", C: "Usar agua.", D: "Una herramienta de software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una técnica psicológica muy efectiva. Al verbalizar el problema, a menudo encuentras la solución tú mismo.",
        unidad: 4, orden: 168, subtema: "4.6 Técnicas de depuración y aislamiento de fallas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "El uso de 'Logs' (bitácoras) en depuración sirve para...",
        opciones: { A: "Llenar el disco duro.", B: "Rastrear la ejecución del programa y el estado de las variables en el tiempo, especialmente en errores difíciles de reproducir.", C: "Nada.", D: "Hacer el código más rápido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los logs son la 'caja negra' (de avión) del software.",
        unidad: 4, orden: 169, subtema: "4.6 Técnicas de depuración y aislamiento de fallas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué hace un 'Debugger' (herramienta)?",
        opciones: { A: "Escribe código solo.", B: "Permite pausar la ejecución (breakpoints), inspeccionar variables y ejecutar paso a paso el código.", C: "Borra los bugs.", D: "Optimiza el sistema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la herramienta quirúrgica para el aislamiento de fallas.",
        unidad: 4, orden: 170, subtema: "4.6 Técnicas de depuración y aislamiento de fallas", tituloUnidad: "Planes de verificación y validación"
    },
    // 4.7 Análisis de defectos y causas
    {
        pregunta: "¿Qué es el 'Análisis de Causa Raíz' (RCA)?",
        opciones: { A: "Arreglar el síntoma.", B: "Un proceso para identificar la causa fundamental de un defecto para evitar que vuelva a ocurrir, no solo arreglar el error inmediato.", C: "Analizar raíces cuadradas.", D: "Culpar a alguien." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si solo arreglas el síntoma, el error volverá a aparecer en otro lado.",
        unidad: 4, orden: 171, subtema: "4.7 Análisis de defectos y causas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es la técnica de los '5 Porqués'?",
        opciones: { A: "Preguntar '¿Por qué?' cinco veces consecutivas para profundizar desde el síntoma hasta la causa raíz.", B: "Una técnica para niños.", C: "Preguntar a 5 personas.", D: "Hacer 5 pruebas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Técnica simple pero potente usada en calidad (Toyota).",
        unidad: 4, orden: 172, subtema: "4.7 Análisis de defectos y causas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es el Diagrama de Ishikawa (Espina de Pescado)?",
        opciones: { A: "Un dibujo de biología.", B: "Una herramienta visual para categorizar las posibles causas de un problema (Personas, Procesos, Tecnología, etc.).", C: "Un menú de comida.", D: "Un diagrama de flujo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a estructurar el análisis de causas complejas.",
        unidad: 4, orden: 173, subtema: "4.7 Análisis de defectos y causas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es el principio de Pareto (80/20) aplicado a defectos?",
        opciones: { A: "El 80% de los bugs están en el 20% de los módulos.", B: "Debes arreglar el 20% de los bugs.", C: "El 80% del tiempo se pierde.", D: "No aplica a software." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Sugiere que los defectos no se distribuyen uniformemente; se concentran en clústeres.",
        unidad: 4, orden: 174, subtema: "4.7 Análisis de defectos y causas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "Una vez encontrada la causa raíz, ¿cuál es la acción correctiva final?",
        opciones: { A: "Ocultar el error.", B: "Modificar el proceso (ej. mejorar la checklist de revisión, capacitación) para prevenir la recurrencia del defecto.", C: "Despedir al programador.", D: "Cerrar el reporte." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El objetivo último de RCA es la mejora del proceso.",
        unidad: 4, orden: 175, subtema: "4.7 Análisis de defectos y causas", tituloUnidad: "Planes de verificación y validación"
    },
    // 4.8 Seguimiento de problemas
    {
        pregunta: "¿Qué es el 'Ciclo de Vida de un Defecto'?",
        opciones: { A: "Cuánto vive un virus.", B: "Los estados por los que pasa un reporte de fallo desde que se abre hasta que se cierra (ej. Nuevo -> Asignado -> Resuelto -> Verificado -> Cerrado).", C: "El ciclo de vida del software.", D: "Un diagrama de clases." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Define el flujo de trabajo para gestionar los bugs.",
        unidad: 4, orden: 176, subtema: "4.8 Seguimiento de problemas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué significa el estado 'Reabierto' (Reopened)?",
        opciones: { A: "Que el bug es nuevo.", B: "Que el desarrollador dijo que lo arregló, pero el tester verificó y el fallo persiste.", C: "Que se cerró por error.", D: "Que es un duplicado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Indica que el arreglo falló o fue incompleto.",
        unidad: 4, orden: 177, subtema: "4.8 Seguimiento de problemas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es el 'Triage' de defectos?",
        opciones: { A: "Una reunión para priorizar y asignar los defectos reportados (decidir cuáles se arreglan ahora, cuáles después y cuáles se ignoran).", B: "Borrar defectos.", C: "Crear defectos.", D: "Probar software." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es crucial cuando hay más bugs que tiempo disponible.",
        unidad: 4, orden: 178, subtema: "4.8 Seguimiento de problemas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué significa cerrar un defecto como 'No Reproducible'?",
        opciones: { A: "Que el tester mintió.", B: "Que el desarrollador intentó replicar el error siguiendo los pasos, pero en su entorno funciona bien.", C: "Que no es importante.", D: "Que ya se arregló." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. A menudo requiere más información del tester o investigar diferencias de entorno.",
        unidad: 4, orden: 179, subtema: "4.8 Seguimiento de problemas", tituloUnidad: "Planes de verificación y validación"
    },
    {
        pregunta: "¿Qué es un sistema de 'Bug Tracking' (ej. Jira, Bugzilla)?",
        opciones: { A: "Un videojuego.", B: "Una base de datos centralizada para registrar, gestionar y rastrear el estado de todos los defectos del proyecto.", C: "Un compilador.", D: "Un chat." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la herramienta fundamental para la gestión del caos en QA.",
        unidad: 4, orden: 180, subtema: "4.8 Seguimiento de problemas", tituloUnidad: "Planes de verificación y validación"
    },
];