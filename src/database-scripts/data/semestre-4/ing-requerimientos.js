// ID del curso
export const ID_REQUERIMIENTOS = "ing-requerimientos";

// 2. 📝 INGENIERÍA DE REQUERIMIENTOS (10 Preguntas Secuenciales - Primeros 10 Subtemas)
export const preguntasRequerimientos = [
    {
        pregunta: "¿Cuál es la necesidad principal que aborda la Ingeniería de Requerimientos en el desarrollo de software?",
        opciones: { A: "Asegurar que el código sea libre de errores de sintaxis.", B: "Comprender, documentar y validar lo que el cliente realmente necesita del sistema.", C: "Diseñar la arquitectura de bases de datos.", D: "Implementar las pruebas unitarias del sistema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Ingeniería de Requerimientos se centra en la etapa inicial para definir el alcance y el objetivo (B), asegurando que se construya el producto correcto para las necesidades del usuario. (A), (C) y (D) son tareas posteriores del desarrollo de software.",
        unidad: 1, orden: 1, subtema: "1.1 Fundamentos y necesidad de la ingeniería de requerimientos.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿A qué se refiere la sección 'Tipos de requerimientos' en el contexto de la Ingeniería de Requerimientos?",
        opciones: { A: "A los diferentes lenguajes de programación que se pueden usar.", B: "A las distintas clasificaciones (funcionales, no funcionales, de usuario, de sistema) que ayudan a organizar la información.", C: "Al hardware necesario para ejecutar el sistema.", D: "A la cantidad de desarrolladores que se requieren." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los tipos de requerimientos (B) son categorías que organizan las necesidades del sistema. Por ejemplo, se pueden clasificar por audiencia (usuario o sistema) o por característica (funcional o no funcional).",
        unidad: 1, orden: 2, subtema: "1.2 Tipos de requerimientos.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es el principal criterio que define la clasificación de requerimientos 'de acuerdo con la audiencia'?",
        opciones: { A: "La tecnología que implementará el requerimiento.", B: "Si el requerimiento es un dato o una función.", C: "Quién consumirá o leerá principalmente el documento de requerimiento.", D: "La criticidad del requerimiento para el negocio." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La clasificación 'de acuerdo con la audiencia' (C) distingue entre documentos orientados al cliente/usuario (legibles, sin jerga técnica) y documentos orientados a los desarrolladores (más detallados y técnicos).",
        unidad: 1, orden: 3, subtema: "1.2.1 Requerimientos de acuerdo con la audiencia.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué audiencia está destinada a leer y validar los 'Requerimientos de usuario'?",
        opciones: { A: "Los programadores y arquitectos de software.", B: "Los gerentes de proyectos y líderes técnicos.", C: "El cliente y el usuario final.", D: "Los auditores de seguridad." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Requerimientos de usuario (C) se escriben en lenguaje natural, describiendo los servicios que el sistema debe proveer y las restricciones operacionales de manera comprensible para el cliente o usuario final.",
        unidad: 1, orden: 4, subtema: "1.2.1.1 Requerimientos de usuario.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es el propósito de los 'Requerimientos del sistema'?",
        opciones: { A: "Describir el objetivo de negocio del cliente.", B: "Actuar como un contrato detallado para los desarrolladores, especificando el comportamiento del sistema.", C: "Definir los colores de la interfaz de usuario.", D: "Establecer la capacidad de mercado del software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Requerimientos del sistema (B) son una descripción más detallada y técnica del sistema, sirviendo como el contrato técnico entre el cliente y el equipo de desarrollo sobre el comportamiento exacto del software.",
        unidad: 1, orden: 5, subtema: "1.2.1.2 Requerimientos del sistema.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál es el enfoque principal de la 'Especificación de diseño de software'?",
        opciones: { A: "Definir las funciones visibles para el usuario.", B: "Describir las características internas y la arquitectura de la solución de software.", C: "Documentar la formación necesaria para el usuario final.", D: "Identificar los errores de programación." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La Especificación de diseño de software (B) va más allá de los requerimientos y detalla la solución interna: qué módulos existen, cómo interactúan y qué estructuras de datos se utilizarán para implementar los requerimientos.",
        unidad: 1, orden: 6, subtema: "1.2.1.3 Especificación de diseño de software.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué criterio define la clasificación de requerimientos 'de acuerdo con su característica'?",
        opciones: { A: "Si el requerimiento es fácil o difícil de implementar.", B: "Si el requerimiento está relacionado con la función (qué hace) o la calidad (cómo lo hace).", C: "Si el requerimiento es solicitado por el usuario o por la gerencia.", D: "Si el requerimiento es un dato de entrada o un dato de salida." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Esta clasificación (B) divide los requerimientos en Funcionales (el *qué* debe hacer) y No Funcionales (el *cómo* lo debe hacer: seguridad, rendimiento, usabilidad).",
        unidad: 1, orden: 7, subtema: "1.2.2 Requerimientos de acuerdo con su característica.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Qué especifican los 'Requerimientos Funcionales'?",
        opciones: { A: "La velocidad de respuesta del sistema.", B: "Los atributos de calidad del sistema (ej. seguridad, usabilidad).", C: "Las funciones y servicios que el sistema debe proveer para satisfacer las necesidades del usuario.", D: "Las reglas de negocio que restringen el uso del sistema." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Requerimientos Funcionales (C) especifican el comportamiento o las funciones que el sistema debe realizar (ej. 'El sistema debe generar un reporte de ventas'). (A), (B) y (D) son No Funcionales.",
        unidad: 1, orden: 8, subtema: "1.2.2.1 Funcionales.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de 'Requerimiento No Funcional'?",
        opciones: { A: "El sistema debe permitir al usuario crear una cuenta.", B: "El sistema debe poder manejar 100 transacciones por segundo.", C: "El sistema debe calcular el IVA de las ventas.", D: "El sistema debe enviar notificaciones por correo electrónico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Requerimientos No Funcionales (B) describen los criterios de rendimiento, calidad o restricción (ej. 'manejabilidad', 'seguridad', 'rendimiento' o 'performance'). (A), (C) y (D) son requerimientos funcionales.",
        unidad: 1, orden: 9, subtema: "1.2.2.2 No Funcionales.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    },
    {
        pregunta: "¿A qué se refiere la clasificación de requerimientos en 'Otros tipos'?",
        opciones: { A: "Requerimientos que no tienen ninguna importancia.", B: "Requerimientos que solo aplican a la interfaz de usuario.", C: "Requerimientos que no encajan claramente en la clasificación funcional/no funcional o usuario/sistema (ej. requerimientos de dominio, de *timing*).", D: "Requerimientos obsoletos." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. 'Otros tipos' (C) es una categoría flexible para capturar requerimientos especializados como los Requerimientos de Dominio (reglas de la industria), requerimientos legales o restricciones de implementación muy específicas que no se cubren con las clasificaciones principales.",
        unidad: 1, orden: 10, subtema: "1.2.3 Otros tipos.", tituloUnidad: "Fundamentos de la Ingeniería de Requerimientos"
    }
];