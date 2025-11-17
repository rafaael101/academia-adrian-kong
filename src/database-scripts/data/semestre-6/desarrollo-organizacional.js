// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_DESARROLLO_ORGANIZACIONAL = "desarrollo-organizacional";

// --- 🤖 PREGUNTAS DE DESARROLLO ORGANIZACIONAL ---
export const preguntasDesarrolloOrganizacional = [
    // =========================================================
    // UNIDAD 1: Planeación estratégica
    // =========================================================

    // ---------------------------------------------------------
    // 1.1. Modelos de planeación estratégica
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es la planeación estratégica?",
        opciones: { A: "Un plan de gastos mensual.", B: "El proceso de documentar y establecer una dirección para la organización, evaluando dónde se encuentra y hacia dónde va.", C: "Contratar empleados.", D: "Organizar fiestas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la hoja de ruta que guía las decisiones a largo plazo.",
        unidad: 1, orden: 1, subtema: "1.1. Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál es el enfoque del modelo de planeación estratégica 'Balanced Scorecard' (Cuadro de Mando Integral)?",
        opciones: { A: "Solo mirar las finanzas.", B: "Evaluar la organización desde 4 perspectivas: Financiera, Cliente, Procesos Internos y Aprendizaje/Crecimiento.", C: "Medir la velocidad de internet.", D: "Balancear el presupuesto de marketing." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Busca una visión integral más allá de los números contables.",
        unidad: 1, orden: 2, subtema: "1.1. Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es un 'Mapa Estratégico'?",
        opciones: { A: "Un mapa de Google Maps.", B: "Una representación visual de la estrategia de una organización que muestra la relación causa-efecto entre los objetivos.", C: "Un organigrama.", D: "Un plano del edificio." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ayuda a comunicar la estrategia a todos los niveles de la empresa.",
        unidad: 1, orden: 3, subtema: "1.1. Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué modelo de planeación se basa en analizar las '5 Fuerzas' para determinar la intensidad de la competencia?",
        opciones: { A: "Modelo de Porter.", B: "Modelo de Cascada.", C: "Modelo OSI.", D: "Modelo Relacional." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Michael Porter definió las fuerzas que moldean la competencia en un sector.",
        unidad: 1, orden: 4, subtema: "1.1. Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál es el primer paso lógico en la mayoría de los modelos de planeación estratégica?",
        opciones: { A: "Despedir personal.", B: "Diagnóstico o análisis de la situación actual.", C: "Comprar computadoras.", D: "Diseñar el logo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. No se puede planear una ruta si no se sabe dónde se está parado (punto de partida).",
        unidad: 1, orden: 5, subtema: "1.1. Modelos de planeación estratégica", tituloUnidad: "Planeación estratégica"
    },

    // ---------------------------------------------------------
    // 1.2. Análisis FODA
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué significan las siglas FODA?",
        opciones: { A: "Finanzas, Organización, Dirección, Administración.", B: "Fortalezas, Oportunidades, Debilidades, Amenazas.", C: "Fuerza, Orden, Dedicación, Actitud.", D: "Futuro, Objetivo, Destino, Alcance." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la herramienta clásica de diagnóstico estratégico (SWOT en inglés).",
        unidad: 1, orden: 6, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "En un análisis FODA, ¿qué se considera una 'Amenaza'?",
        opciones: { A: "Un factor externo negativo que podría perjudicar a la organización.", B: "Un empleado flojo.", C: "Una computadora lenta.", D: "Un error en el código." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Las amenazas son externas y fuera del control directo (ej. nuevos competidores, cambios legales).",
        unidad: 1, orden: 7, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "Si una empresa de software tiene un equipo de desarrolladores altamente capacitado y motivado, ¿esto es una...?",
        opciones: { A: "Debilidad.", B: "Amenaza.", C: "Fortaleza.", D: "Oportunidad." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un atributo interno positivo que da ventaja competitiva.",
        unidad: 1, orden: 8, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál es el objetivo de cruzar las variables del FODA (Estrategia FO, FA, DO, DA)?",
        opciones: { A: "Hacer un dibujo.", B: "Generar estrategias específicas aprovechando fortalezas para tomar oportunidades o mitigando debilidades para evitar amenazas.", C: "Eliminar el análisis.", D: "Confundir a los gerentes." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. El FODA no sirve solo para listar, sino para crear estrategias de acción (Matriz CAME).",
        unidad: 1, orden: 9, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "El surgimiento de una nueva tecnología que hace obsoleto nuestro producto actual es un ejemplo de:",
        opciones: { A: "Fortaleza.", B: "Oportunidad.", C: "Debilidad.", D: "Amenaza." },
        respuesta_correcta: "D",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es un factor externo que pone en riesgo el negocio.",
        unidad: 1, orden: 10, subtema: "1.2. Análisis FODA", tituloUnidad: "Planeación estratégica"
    },

    // ---------------------------------------------------------
    // 1.3 Declaración de Misión, Visión
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué define la 'Misión' de una empresa?",
        opciones: { A: "Lo que quiere ser en 10 años.", B: "Su razón de ser, propósito fundamental y a quién sirve en el presente.", C: "Sus ganancias anuales.", D: "El nombre del dueño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La misión responde a '¿Quiénes somos y qué hacemos hoy?'.",
        unidad: 1, orden: 11, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué define la 'Visión' de una empresa?",
        opciones: { A: "El inventario actual.", B: "Una declaración aspiracional sobre lo que la organización quiere lograr o convertirse en el futuro.", C: "La lista de empleados.", D: "El horario de trabajo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La visión responde a '¿A dónde queremos llegar?'.",
        unidad: 1, orden: 12, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué características debe tener una buena Visión?",
        opciones: { A: "Debe ser inspiradora, clara y proyectada a futuro.", B: "Debe ser larga y aburrida.", C: "Debe incluir números financieros exactos.", D: "Debe ser imposible de alcanzar." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Debe motivar a los empleados y stakeholders.",
        unidad: 1, orden: 13, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué son los 'Valores' organizacionales que suelen acompañar a la Misión y Visión?",
        opciones: { A: "El precio de los productos.", B: "Principios éticos y creencias fundamentales que guían el comportamiento de la empresa.", C: "Las acciones en la bolsa.", D: "El valor del mobiliario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Definen la cultura y cómo se deben hacer las cosas para alcanzar la visión.",
        unidad: 1, orden: 14, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Por qué es un error que la Misión y Visión sean solo un cuadro en la pared?",
        opciones: { A: "Porque se ensucian.", B: "Porque deben estar vivas y guiar la toma de decisiones estratégicas diarias, no ser solo decoración.", C: "Porque nadie lee cuadros.", D: "Porque es ilegal." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Si no se alinean con la operación real, generan cinismo y falta de dirección.",
        unidad: 1, orden: 15, subtema: "1.3 Declaración de Misión, Visión", tituloUnidad: "Planeación estratégica"
    },

    // ---------------------------------------------------------
    // 1.4. Estructura organizacional (Incluye 1.4.1 y 1.4.2)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es la estructura organizacional?",
        opciones: { A: "Los cimientos del edificio.", B: "El sistema formal de relaciones de trabajo que determina cómo se dividen, agrupan y coordinan las tareas.", C: "El cableado de red.", D: "El menú de la cafetería." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Define la jerarquía y el flujo de información.",
        unidad: 1, orden: 16, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "En el análisis de puestos (1.4.1), ¿qué es un 'Perfil de Puesto'?",
        opciones: { A: "Una foto del empleado.", B: "El conjunto de cualidades personales, experiencia y formación que debe tener un candidato para ocupar una vacante.", C: "El historial de navegación.", D: "La ubicación del escritorio." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Mientras la descripción dice 'qué se hace', el perfil dice 'quién lo puede hacer'.",
        unidad: 1, orden: 17, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿En qué consiste la 'Integración de recursos humanos' (1.4.2)?",
        opciones: { A: "En hacer fiestas.", B: "En el proceso de reclutamiento, selección, contratación e inducción de personal competente.", C: "En comprar sillas.", D: "En despedir gente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la función de llenar los puestos de la estructura organizacional.",
        unidad: 1, orden: 18, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es una estructura 'Plana' u 'Horizontal'?",
        opciones: { A: "Una oficina de un solo piso.", B: "Una estructura con pocos o ningún nivel de intervención gerencial entre el personal y los directivos.", C: "Una estructura muy burocrática.", D: "Una empresa sin jefe." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Fomenta la agilidad y la comunicación rápida, común en startups tecnológicas.",
        unidad: 1, orden: 19, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál es el riesgo de una mala descripción de puestos?",
        opciones: { A: "Que el documento se vea feo.", B: "Ambigüedad de roles, duplicidad de tareas y contratación de personal inadecuado.", C: "Ahorro de papel.", D: "Exceso de ventas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Si no está claro qué debe hacer cada quien, la organización se vuelve ineficiente.",
        unidad: 1, orden: 20, subtema: "1.4 Estructura organizacional", tituloUnidad: "Planeación estratégica"
    },

    // ---------------------------------------------------------
    // 1.5 Herramientas tecnológicas para la mejora continua
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué sistema de gestión empresarial integra procesos como finanzas, RRHH y operaciones en una sola plataforma?",
        opciones: { A: "ERP (Enterprise Resource Planning).", B: "Antivirus.", C: "Paint.", D: "Bloc de notas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. SAP u Oracle son ejemplos de ERP que centralizan la información para la toma de decisiones.",
        unidad: 1, orden: 21, subtema: "1.5  Herramientas tecnológicas para la mejora continua", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué herramienta tecnológica se centra en gestionar la relación e interacción con los clientes?",
        opciones: { A: "CRM (Customer Relationship Management).", B: "IDE.", C: "Compilador.", D: "Firewall." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Salesforce es un ejemplo clásico; ayuda a mejorar las ventas y la retención.",
        unidad: 1, orden: 22, subtema: "1.5  Herramientas tecnológicas para la mejora continua", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es el 'Business Intelligence' (BI) como herramienta de mejora?",
        opciones: { A: "Espionaje corporativo.", B: "El uso de software para analizar datos brutos y convertirlos en información útil (dashboards) para la toma de decisiones estratégicas.", C: "Inteligencia artificial para robots.", D: "Hacer respaldos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Herramientas como PowerBI o Tableau permiten visualizar KPIs en tiempo real.",
        unidad: 1, orden: 23, subtema: "1.5  Herramientas tecnológicas para la mejora continua", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cómo apoya el software de gestión de proyectos (ej. Jira, Trello) a la mejora continua?",
        opciones: { A: "Haciendo el trabajo solo.", B: "Permitiendo visualizar el flujo de trabajo, detectar cuellos de botella y medir tiempos de entrega.", C: "Eliminando a los gerentes.", D: "Borrando tareas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La visibilidad es clave para aplicar metodologías como Kanban o Scrum.",
        unidad: 1, orden: 24, subtema: "1.5  Herramientas tecnológicas para la mejora continua", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es un 'Workflow' automatizado?",
        opciones: { A: "Un río de trabajo.", B: "Una secuencia de procesos industrial, administrativo o de cómputo que se ejecuta automáticamente para reducir el error humano.", C: "Trabajar muy rápido.", D: "Un virus informático." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Automatizar tareas repetitivas es la base de la mejora continua tecnológica.",
        unidad: 1, orden: 25, subtema: "1.5  Herramientas tecnológicas para la mejora continua", tituloUnidad: "Planeación estratégica"
    },

    // ---------------------------------------------------------
    // 1.6 Cadena de Valor
    // ---------------------------------------------------------
    {
        pregunta: "¿Quién propuso el concepto de 'Cadena de Valor'?",
        opciones: { A: "Bill Gates.", B: "Michael Porter.", C: "Steve Jobs.", D: "Elon Musk." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Lo introdujo en su libro 'Competitive Advantage' en 1985.",
        unidad: 1, orden: 26, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "En la cadena de valor, ¿cómo se clasifican las actividades?",
        opciones: { A: "Actividades Divertidas y Aburridas.", B: "Actividades Primarias y Actividades de Soporte (o Apoyo).", C: "Actividades Caras y Baratas.", D: "Actividades Rápidas y Lentas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Las primarias crean el producto; las de soporte sustentan a las primarias.",
        unidad: 1, orden: 27, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Cuál de las siguientes es una 'Actividad de Soporte' en la cadena de valor?",
        opciones: { A: "Logística de entrada.", B: "Desarrollo Tecnológico (I+D).", C: "Operaciones.", D: "Ventas." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Aunque vital para software, Porter clasifica el desarrollo tecnológico como soporte que atraviesa toda la cadena.",
        unidad: 1, orden: 28, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Qué es el 'Margen' en el diagrama de la cadena de valor?",
        opciones: { A: "El espacio en blanco de una hoja.", B: "La diferencia entre el valor total que la empresa crea (precio que el cliente paga) y el costo de realizar las actividades de valor.", C: "El error de cálculo.", D: "El salario del jefe." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El objetivo de optimizar la cadena es aumentar este margen.",
        unidad: 1, orden: 29, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },
    {
        pregunta: "¿Para qué sirve analizar la cadena de valor?",
        opciones: { A: "Para identificar ventajas competitivas (liderazgo en costos o diferenciación).", B: "Para perder tiempo.", C: "Para hacer diagramas bonitos.", D: "Para contratar más gente." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Permite ver dónde se está añadiendo valor real y dónde se está perdiendo dinero.",
        unidad: 1, orden: 30, subtema: "1.6 Cadena de Valor", tituloUnidad: "Planeación estratégica"
    },

    // =========================================================
    // UNIDAD 2: Gestión del talento humano
    // =========================================================

    // ---------------------------------------------------------
    // 2.1. Relaciones laborales
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué se entiende por 'Relaciones Laborales'?",
        opciones: { A: "Salir con compañeros de trabajo.", B: "El vínculo legal y humano entre el empleador y el empleado, regulado por contratos y leyes.", C: "La relación con los clientes.", D: "La relación con los proveedores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Incluye negociaciones, contratos colectivos y resolución de conflictos.",
        unidad: 2, orden: 31, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué documento formaliza la relación laboral individual?",
        opciones: { A: "El Contrato de Trabajo.", B: "El manual de identidad.", C: "El gafete.", D: "Un correo electrónico." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Estipula derechos y obligaciones de ambas partes.",
        unidad: 2, orden: 32, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Por qué es importante gestionar correctamente el fin de una relación laboral (Despido/Renuncia)?",
        opciones: { A: "Para evitar demandas legales y proteger la reputación de la empresa (Employer Branding).", B: "No importa.", C: "Para ahorrar dinero.", D: "Para molestar al empleado." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Un mal proceso de salida (offboarding) puede generar riesgos legales y de seguridad de la información.",
        unidad: 2, orden: 33, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué papel juegan los sindicatos en las relaciones laborales?",
        opciones: { A: "Ninguno.", B: "Representan los intereses colectivos de los trabajadores para negociar mejoras salariales y condiciones de trabajo.", C: "Son dueños de la empresa.", D: "Contratan a los gerentes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Buscan equilibrar el poder entre empleador y empleados.",
        unidad: 2, orden: 34, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el 'Reglamento Interior de Trabajo'?",
        opciones: { A: "Una sugerencia.", B: "Un conjunto de disposiciones obligatorias para trabajadores y patrones en el desarrollo de los trabajos en una empresa.", C: "Un libro de quejas.", D: "Un horario de comida." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Regula la conducta diaria dentro de la organización.",
        unidad: 2, orden: 35, subtema: "2.1. Relaciones laborales", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.2. Administración del capital humano
    // ---------------------------------------------------------
    {
        pregunta: "¿Por qué se le llama 'Capital Humano' y no solo 'Personal'?",
        opciones: { A: "Suena más elegante.", B: "Porque reconoce que las personas son activos que añaden valor y cuyo conocimiento puede crecer (invertirse).", C: "Porque son propiedad de la empresa.", D: "Es lo mismo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. En la economía del conocimiento, las personas son la principal fuente de riqueza de la empresa.",
        unidad: 2, orden: 36, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es una función clave de la administración del capital humano?",
        opciones: { A: "Reparar computadoras.", B: "Atraer, desarrollar, retener y motivar a los empleados.", C: "Vender productos.", D: "Limpiar la oficina." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Gestiona todo el ciclo de vida del empleado.",
        unidad: 2, orden: 37, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la 'Retención de Talento'?",
        opciones: { A: "Encerrar a los empleados.", B: "Estrategias para evitar que los empleados valiosos abandonen la organización.", C: "Pagar menos.", D: "Contratar despacio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La rotación es costosa; retener a los mejores es vital.",
        unidad: 2, orden: 38, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué impacto tiene una mala administración del capital humano?",
        opciones: { A: "Alta rotación, baja productividad y mal clima laboral.", B: "Ninguno.", C: "Aumentan las ventas.", D: "Mejoran las computadoras." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Las personas desmotivadas o mal gestionadas no producen software de calidad.",
        unidad: 2, orden: 39, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué significa que RRHH sea un 'Socio Estratégico'?",
        opciones: { A: "Que RRHH solo hace nóminas.", B: "Que RRHH participa en la planeación del negocio asegurando que haya talento para cumplir los objetivos.", C: "Que RRHH es dueño de la empresa.", D: "Que RRHH vende acciones." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Deja de ser un área administrativa para ser clave en el éxito del negocio.",
        unidad: 2, orden: 40, subtema: "2.2. Administración del capital humano", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.3. Matriz de responsabilidades
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué significa el acrónimo RACI en una matriz de responsabilidades?",
        opciones: { A: "Responsible, Accountable, Consulted, Informed.", B: "Red, Azul, Cian, Indigo.", C: "Rápido, Ágil, Concreto, Inteligente.", D: "Rare, Active, Common, Idle." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Define los 4 roles clave en la ejecución de tareas.",
        unidad: 2, orden: 41, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "En una matriz RACI, ¿cuál es la diferencia entre 'Responsible' (R) y 'Accountable' (A)?",
        opciones: { A: "No hay diferencia.", B: "R es quien hace el trabajo; A es quien tiene la autoridad final y responde por el resultado (el que pone la cara).", C: "R es el jefe, A es el empleado.", D: "A es quien hace el trabajo." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Puede haber varios R, pero solo debe haber un A por tarea.",
        unidad: 2, orden: 42, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué sucede si una tarea no tiene a nadie asignado como 'Responsible' (R)?",
        opciones: { A: "Se hace sola.", B: "La tarea no se realiza.", C: "Todos la hacen.", D: "El cliente la hace." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si nadie tiene la obligación de ejecutarla, quedará en el olvido (Vacuum).",
        unidad: 2, orden: 43, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Para qué se marca a alguien como 'Informed' (I)?",
        opciones: { A: "Para que haga el trabajo.", B: "Para mantenerlo actualizado sobre el progreso, usualmente al finalizar la tarea (comunicación unidireccional).", C: "Para pedirle permiso.", D: "Para que apruebe el presupuesto." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. No deciden ni ejecutan, solo necesitan saber qué pasó.",
        unidad: 2, orden: 44, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es el beneficio principal de usar una matriz de responsabilidades en proyectos de software?",
        opciones: { A: "Evitar la confusión de roles y asegurarse de que nada se quede sin dueño.", B: "Hacer más burocracia.", C: "Gastar papel.", D: "Diseñar la base de datos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Clarifica las expectativas y evita el 'yo pensé que tú lo hacías'.",
        unidad: 2, orden: 45, subtema: "2.3. Matriz de responsabilidades", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.4. Evaluación del desempeño
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué son los KPI en una evaluación de desempeño?",
        opciones: { A: "Key Performance Indicators (Indicadores Clave de Desempeño).", B: "Un tipo de archivo.", C: "Una marca de ropa.", D: "Key People Inside." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Son métricas cuantificables para medir el éxito (ej. líneas de código probadas, bugs resueltos).",
        unidad: 2, orden: 46, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la 'Evaluación por Objetivos'?",
        opciones: { A: "Evaluar si el empleado es simpático.", B: "Un sistema donde gerente y empleado acuerdan metas al inicio del periodo y evalúan el cumplimiento al final.", C: "Un examen sorpresa.", D: "Evaluar por horas sentadas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Se enfoca en resultados, no en actividades.",
        unidad: 2, orden: 47, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué error común debe evitarse al evaluar el desempeño (Sesgo de recencia)?",
        opciones: { A: "Evaluar solo en base a lo que pasó la semana pasada en lugar de todo el año.", B: "Ser muy estricto.", C: "Ser muy amable.", D: "Usar una computadora." },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. El evaluador debe considerar el desempeño histórico completo, no solo lo último que recuerda.",
        unidad: 2, orden: 48, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Para qué sirve el 'Feedback' (Retroalimentación) continuo?",
        opciones: { A: "Para molestar.", B: "Para corregir el rumbo en tiempo real y reconocer logros, en lugar de esperar a la evaluación anual.", C: "Para grabar audio.", D: "Para despedir gente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El feedback oportuno es mucho más efectivo para el aprendizaje.",
        unidad: 2, orden: 49, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué consecuencia positiva trae una evaluación de desempeño justa?",
        opciones: { A: "Motivación, claridad en el desarrollo profesional y planes de capacitación adecuados.", B: "Miedo.", C: "Renuncias masivas.", D: "Bajo rendimiento." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El empleado sabe qué se espera de él y cómo puede crecer.",
        unidad: 2, orden: 50, subtema: "2.4. Evaluación del desempeño", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.5. Trabajo en equipos
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es la 'Sinergia' en un equipo de trabajo?",
        opciones: { A: "Trabajar menos.", B: "El resultado de la acción conjunta es superior a la suma de las acciones individuales (1+1=3).", C: "Una marca de energía.", D: "Pelear entre todos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es la magia del trabajo en equipo efectivo.",
        unidad: 2, orden: 51, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuáles son las 5 etapas de desarrollo de equipos de Tuckman?",
        opciones: { A: "Inicio, Nudo, Desenlace.", B: "Formación, Tormenta, Normativa, Desempeño, Disolución.", C: "Lunes, Martes, Miércoles, Jueves, Viernes.", D: "Planear, Hacer, Verificar, Actuar." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Describe el ciclo de vida natural de maduración de un grupo.",
        unidad: 2, orden: 52, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué caracteriza a un 'Equipo Autogestionado'?",
        opciones: { A: "No tienen gerente directo y toman sus propias decisiones sobre cómo ejecutar el trabajo.", B: "Son robots.", C: "No trabajan.", D: "Solo obedecen órdenes." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Muy común en metodologías ágiles como Scrum.",
        unidad: 2, orden: 53, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es vital para resolver conflictos dentro de un equipo?",
        opciones: { A: "Gritar más fuerte.", B: "Comunicación asertiva y enfoque en el problema, no en la persona.", C: "Ignorar el problema.", D: "Separar al equipo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El conflicto bien manejado puede ser constructivo.",
        unidad: 2, orden: 54, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué rol destructivo debe evitarse en un equipo?",
        opciones: { A: "El Facilitador.", B: "El Pasajero (que no aporta y deja que otros trabajen).", C: "El Líder.", D: "El Coordinador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. También conocido como 'Free Rider', daña la moral del grupo.",
        unidad: 2, orden: 55, subtema: "2.5. Trabajo en equipos", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.6. Capacitación y desarrollo del personal
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es el 'Upskilling'?",
        opciones: { A: "Subir escaleras.", B: "Enseñar a un empleado nuevas habilidades para optimizar su desempeño en su rol actual.", C: "Despedir gente.", D: "Bajar el sueldo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ejemplo: Enseñar la nueva versión de Java a un desarrollador Java.",
        unidad: 2, orden: 56, subtema: "2.6. Capacitación y desarrollo del personal", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el 'Reskilling'?",
        opciones: { A: "Capacitar a un empleado para un puesto completamente nuevo o diferente (Reciclaje profesional).", B: "Matar habilidades.", C: "Jugar videojuegos.", D: "Dormir en el trabajo." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ejemplo: Un operador de soporte que aprende a programar.",
        unidad: 2, orden: 57, subtema: "2.6. Capacitación y desarrollo del personal", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es un DNC (Detección de Necesidades de Capacitación)?",
        opciones: { A: "Un documento legal.", B: "Un diagnóstico para identificar qué conocimientos o habilidades le faltan al personal.", C: "Una droga.", D: "Un tipo de software." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Evita gastar dinero en cursos que no se necesitan.",
        unidad: 2, orden: 58, subtema: "2.6. Capacitación y desarrollo del personal", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el 'Mentoring'?",
        opciones: { A: "Una clase teórica.", B: "Una relación donde una persona con más experiencia guía y aconseja a otra con menos experiencia.", C: "Un manual.", D: "Un regaño." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es clave para transferir conocimiento tácito y cultura.",
        unidad: 2, orden: 59, subtema: "2.6. Capacitación y desarrollo del personal", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Por qué se considera la capacitación una inversión y no un gasto?",
        opciones: { A: "Por cuestiones fiscales.", B: "Porque se espera un retorno (ROI) en forma de mayor productividad y calidad.", C: "No es inversión, es gasto.", D: "Porque es barata." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Empleados mejor capacitados generan más valor.",
        unidad: 2, orden: 60, subtema: "2.6. Capacitación y desarrollo del personal", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.7. Ambiente de trabajo
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué diferencia hay entre 'Clima Organizacional' y 'Cultura Organizacional'?",
        opciones: { A: "Son lo mismo.", B: "El Clima es la percepción temporal del ambiente (cómo se siente hoy); la Cultura son los valores y creencias profundas y duraderas.", C: "El Clima es temperatura, Cultura es arte.", D: "La Cultura cambia diario, el Clima no." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. El clima es como el 'estado de ánimo' de la empresa; la cultura es su 'personalidad'.",
        unidad: 2, orden: 61, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la ergonomía en el ambiente de trabajo?",
        opciones: { A: "Comer sano.", B: "Adaptar el lugar de trabajo, herramientas y tareas a las características del trabajador para evitar lesiones y fatiga.", C: "Decorar la oficina.", D: "Usar sillas baratas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sillas, monitores y teclados adecuados son vitales para programadores.",
        unidad: 2, orden: 62, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es un riesgo psicosocial en el trabajo?",
        opciones: { A: "Caerse de una escalera.", B: "Factores como estrés excesivo, acoso (mobbing) o burnout que afectan la salud mental.", C: "Un virus informático.", D: "Mala conexión a internet." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Normas como la NOM-035 en México regulan esto.",
        unidad: 2, orden: 63, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cómo afecta el ambiente físico (iluminación, ruido) a los desarrolladores?",
        opciones: { A: "No les afecta.", B: "Directamente en su concentración y productividad; el ruido excesivo rompe el estado de 'Flow'.", C: "Les ayuda a programar.", D: "Prefieren la oscuridad total." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El trabajo cognitivo requiere condiciones ambientales adecuadas.",
        unidad: 2, orden: 64, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el 'Salario Emocional'?",
        opciones: { A: "Pagar con abrazos.", B: "Beneficios no económicos que mejoran la calidad de vida (home office, flexibilidad, guardería).", C: "Llorar al pagar.", D: "Bonos en efectivo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es fundamental para un buen ambiente de trabajo moderno.",
        unidad: 2, orden: 65, subtema: "2.7. Ambiente de trabajo", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.8. Técnicas de motivación
    // ---------------------------------------------------------
    {
        pregunta: "En la pirámide de Maslow, ¿qué necesidad está en la cima?",
        opciones: { A: "Fisiológica (Comer).", B: "Seguridad.", C: "Autorrealización.", D: "Afiliación." },
        respuesta_correcta: "C",
        dificultad: "Intermedio",
        explicacion: "Correcto. El desarrollo personal y profesional máximo.",
        unidad: 2, orden: 66, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué propone la Teoría X y Teoría Y de McGregor?",
        opciones: { A: "X e Y son cromosomas.", B: "La Teoría X asume que la gente es floja y necesita control; la Teoría Y asume que la gente es creativa y busca responsabilidad.", C: "Matemáticas.", D: "X es bueno, Y es malo." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Los líderes Y suelen obtener mejores resultados en trabajos intelectuales.",
        unidad: 2, orden: 67, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es la 'Gamificación' como técnica de motivación?",
        opciones: { A: "Jugar videojuegos todo el día.", B: "Aplicar mecánicas de juego (puntos, niveles, medallas) en contextos no lúdicos para motivar comportamientos.", C: "Apostar dinero.", D: "Hacer juguetes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Justo lo que este proyecto busca hacer con los estudiantes.",
        unidad: 2, orden: 68, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es un ejemplo de motivación extrínseca?",
        opciones: { A: "La satisfacción de resolver un bug difícil.", B: "Un bono de dinero por terminar el proyecto a tiempo.", C: "El deseo de aprender.", D: "El orgullo personal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Viene de fuera del individuo.",
        unidad: 2, orden: 69, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué factor motiva mucho a los ingenieros de software según Daniel Pink (Drive)?",
        opciones: { A: "Más jefes.", B: "Autonomía, Maestría y Propósito.", C: "Menos trabajo.", D: "Oficinas lujosas." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Quieren controlar su trabajo, volverse expertos y hacer algo con sentido.",
        unidad: 2, orden: 70, subtema: "2.8. Técnicas de motivación", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.9. Técnicas de liderazgo
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué hace un líder 'Democrático' o participativo?",
        opciones: { A: "Decide todo solo.", B: "Consulta al equipo y toma decisiones consensuadas o considerando sus opiniones.", C: "Deja que hagan lo que quieran.", D: "Hace votaciones para todo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Fomenta el compromiso pero puede ser lento.",
        unidad: 2, orden: 71, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es la diferencia entre un Jefe y un Líder?",
        opciones: { A: "El Jefe inspira, el Líder manda.", B: "El Jefe tiene autoridad formal (poder), el Líder tiene autoridad moral e influencia (inspiración).", C: "Son lo mismo.", D: "El Líder gana más." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se puede ser líder sin ser jefe y viceversa.",
        unidad: 2, orden: 72, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el Liderazgo Situacional?",
        opciones: { A: "Liderar solo en emergencias.", B: "Adaptar el estilo de liderazgo según el nivel de madurez y competencia del equipo en cada situación.", C: "Cambiar de líder cada día.", D: "No tener estilo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. No hay un estilo único 'mejor', depende del contexto.",
        unidad: 2, orden: 73, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el 'Empowerment' (Empoderamiento)?",
        opciones: { A: "Dar poder.", B: "Delegar autoridad y responsabilidad a los empleados para que tomen decisiones por sí mismos.", C: "Quitar poder.", D: "Hacer pesas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es esencial para la velocidad en equipos ágiles.",
        unidad: 2, orden: 74, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el 'Coaching' gerencial?",
        opciones: { A: "Entrenar deportes.", B: "Un proceso de acompañamiento para desbloquear el potencial de una persona y maximizar su desempeño.", C: "Dar órdenes.", D: "Hacer terapia psicológica." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El líder actúa como coach para desarrollar a su gente.",
        unidad: 2, orden: 75, subtema: "2.9. Técnicas de liderazgo", tituloUnidad: "Gestión del talento humano"
    },

    // ---------------------------------------------------------
    // 2.10. Auditoría del capital humano
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué se revisa en una auditoría de capital humano?",
        opciones: { A: "Los muebles.", B: "Políticas, procedimientos, cumplimiento legal, descripciones de puestos y métricas de RRHH.", C: "El código fuente.", D: "La basura." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Verifica la salud del departamento de personas.",
        unidad: 2, orden: 76, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es un indicador de 'Rotación de Personal'?",
        opciones: { A: "Cuantas vueltas dan los empleados.", B: "El porcentaje de empleados que abandonan la empresa en un periodo determinado.", C: "Cambiar de sillas.", D: "Rotar turnos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una rotación alta indica problemas graves en la gestión.",
        unidad: 2, orden: 77, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué es el 'Ausentismo'?",
        opciones: { A: "Llegar temprano.", B: "La frecuencia y duración con la que los empleados faltan al trabajo.", C: "Trabajar desde casa.", D: "Ir a juntas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una métrica clave en la auditoría de RRHH.",
        unidad: 2, orden: 78, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Cuál es el objetivo de auditar el cumplimiento legal laboral?",
        opciones: { A: "Evitar multas y demandas asegurando que se cumple la Ley Federal del Trabajo.", B: "Perder el tiempo.", C: "Darle trabajo a los abogados.", D: "Aumentar impuestos." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Revisa contratos, pagos de seguro social, prestaciones, etc.",
        unidad: 2, orden: 79, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    {
        pregunta: "¿Qué herramienta se usa para medir la satisfacción del 'cliente interno' (empleados) en una auditoría?",
        opciones: { A: "Encuestas de clima laboral.", B: "Termómetro.", C: "Báscula.", D: "Cronómetro." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite cuantificar la percepción de los empleados.",
        unidad: 2, orden: 80, subtema: "2.10. Auditoría del capital humano", tituloUnidad: "Gestión del talento humano"
    },
    // =========================================================
    // UNIDAD 3: Aprendizaje organizacional
    // =========================================================

    // ---------------------------------------------------------
    // 3.1. Tipos de conocimiento en la organización (Tácito, Explícito, Corporativo)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es el 'Conocimiento Tácito'?",
        opciones: { A: "Lo que está escrito en manuales.", B: "El conocimiento personal, difícil de formalizar y comunicar, arraigado en la experiencia y la práctica (know-how).", C: "El código fuente comentado.", D: "Una base de datos SQL." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es subjetivo e intuitivo, como saber andar en bicicleta o depurar código complejo por intuición.",
        unidad: 3, orden: 81, subtema: "3.1. Tipos de conocimiento en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es el 'Conocimiento Explícito'?",
        opciones: { A: "Conocimiento que puede ser codificado, documentado, transmitido y almacenado fácilmente (manuales, wikis, diagramas).", B: "Rumores de pasillo.", C: "La intuición del jefe.", D: "Habilidades físicas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es objetivo y racional. En software, la documentación de la API es conocimiento explícito.",
        unidad: 3, orden: 82, subtema: "3.1. Tipos de conocimiento en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué modelo describe la conversión entre conocimiento tácito y explícito (Socialización, Exteriorización, Combinación, Interiorización)?",
        opciones: { A: "Modelo de Cascada.", B: "Modelo SECI de Nonaka y Takeuchi.", C: "Modelo OSI.", D: "Modelo Entidad-Relación." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Explica la espiral de creación de conocimiento dentro de una empresa innovadora.",
        unidad: 3, orden: 83, subtema: "3.1. Tipos de conocimiento en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿A qué se refiere el 'Conocimiento Corporativo'?",
        opciones: { A: "A lo que sabe el CEO.", B: "Al activo intelectual colectivo de toda la organización, incluyendo patentes, procesos, bases de datos y cultura.", C: "A los chismes de la oficina.", D: "Al precio de las acciones." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es la 'memoria' de la organización que permanece aunque los empleados individuales se vayan.",
        unidad: 3, orden: 84, subtema: "3.1. Tipos de conocimiento en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el principal desafío de la Gestión del Conocimiento (Knowledge Management)?",
        opciones: { A: "Comprar servidores más grandes.", B: "Transformar el conocimiento tácito individual en conocimiento explícito corporativo para que no se pierda.", C: "Prohibir que la gente hable.", D: "Escribir correos largos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Si un experto se va sin documentar su saber, la empresa pierde capital intelectual.",
        unidad: 3, orden: 85, subtema: "3.1. Tipos de conocimiento en la organización", tituloUnidad: "Aprendizaje organizacional"
    },

    // ---------------------------------------------------------
    // 3.2. Teorías del aprendizaje organizacional
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué define a una 'Organización que Aprende' (Learning Organization) según Peter Senge?",
        opciones: { A: "Una escuela.", B: "Una organización donde la gente expande continuamente su aptitud para crear los resultados que desea y donde se fomentan nuevos patrones de pensamiento.", C: "Una empresa que da cursos baratos.", D: "Una biblioteca." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Se basa en cinco disciplinas, siendo la principal el 'Pensamiento Sistémico'.",
        unidad: 3, orden: 86, subtema: "3.2. Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Aprendizaje de Bucle Simple' y 'Aprendizaje de Bucle Doble'?",
        opciones: { A: "Simple es rápido, doble es lento.", B: "El simple corrige errores dentro de las reglas existentes; el doble cuestiona y modifica las reglas y normas subyacentes.", C: "El simple es para novatos.", D: "No existe esa teoría." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Bucle doble implica innovación y cambio de paradigmas, no solo corrección.",
        unidad: 3, orden: 87, subtema: "3.2. Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cómo ocurre el 'Aprendizaje Individual' dentro de la organización?",
        opciones: { A: "Viendo televisión.", B: "A través de la experiencia, la formación y la interacción diaria, siendo la base para el aprendizaje grupal.", C: "Copiando en exámenes.", D: "Durmiendo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las organizaciones aprenden solo a través de individuos que aprenden.",
        unidad: 3, orden: 88, subtema: "3.2. Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué barrera impide el aprendizaje organizacional conocida como 'Yo soy mi puesto'?",
        opciones: { A: "Tener mucho ego.", B: "Cuando las personas se enfocan solo en sus tareas inmediatas y pierden el sentido de responsabilidad por los resultados generales del sistema.", C: "No querer ascender.", D: "Trabajar mucho." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Impide ver cómo las acciones propias afectan a otros departamentos.",
        unidad: 3, orden: 89, subtema: "3.2. Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué rol juega el 'Aprendizaje Grupal' o en equipo?",
        opciones: { A: "Hacer fiestas.", B: "Es el puente entre el aprendizaje individual y el organizacional; se logra mediante el diálogo y la alineación de visiones.", C: "Dividirse el trabajo para hacer menos.", D: "Competir entre compañeros." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La inteligencia del equipo puede superar a la inteligencia de sus miembros individuales.",
        unidad: 3, orden: 90, subtema: "3.2. Teorías del aprendizaje organizacional", tituloUnidad: "Aprendizaje organizacional"
    },

    // ---------------------------------------------------------
    // 3.3. Tecnologías de la información y comunicación (TIC)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué son las TICs en el contexto organizacional?",
        opciones: { A: "Teléfonos viejos.", B: "El conjunto de recursos, herramientas y programas para procesar, administrar y compartir información.", C: "Sillas ergonómicas.", D: "Cafeteras inteligentes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Incluye redes, software, bases de datos e internet.",
        unidad: 3, orden: 91, subtema: "3.3. Tecnologías de la información y comunicación (TIC) en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es un impacto estructural importante de las TICs en las organizaciones modernas?",
        opciones: { A: "Hacen los edificios más altos.", B: "Permiten el aplanamiento de la estructura (menos jerarquía) y facilitan el trabajo remoto y descentralizado.", C: "Obligan a usar corbata.", D: "Aumentan el uso de papel." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La información fluye rápido sin necesidad de tantos intermediarios.",
        unidad: 3, orden: 92, subtema: "3.3. Tecnologías de la información y comunicación (TIC) en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué mide la 'Capacidad Tecnológica' de una organización?",
        opciones: { A: "Cuántas computadoras tienen.", B: "La habilidad para usar, adaptar y crear tecnología para mejorar productos y procesos competitivamente.", C: "La velocidad del WiFi.", D: "El precio del software." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. No es solo tener hardware, es saber usarlo para innovar.",
        unidad: 3, orden: 93, subtema: "3.3. Tecnologías de la información y comunicación (TIC) en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué clasifica la 'Matriz de capacidades tecnológicas' de Bell & Pavitt?",
        opciones: { A: "Tipos de impresoras.", B: "Niveles de acumulación tecnológica en empresas de países en desarrollo, desde capacidades básicas (operación) hasta avanzadas (innovación).", C: "Marcas de celulares.", D: "Velocidades de internet." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Evalúa si la empresa solo sabe usar tecnología o si puede modificarla y crear nueva.",
        unidad: 3, orden: 94, subtema: "3.3. Tecnologías de la información y comunicación (TIC) en la organización", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "En la taxonomía de Pavitt, ¿qué caracteriza a los sectores 'Dominados por proveedores'?",
        opciones: { A: "Desarrollan su propia tecnología.", B: "Dependen de proveedores externos para obtener innovaciones tecnológicas (ej. agricultura, servicios tradicionales).", C: "Son empresas de software.", D: "No usan tecnología." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Importan la innovación en lugar de generarla internamente.",
        unidad: 3, orden: 95, subtema: "3.3. Tecnologías de la información y comunicación (TIC) en la organización", tituloUnidad: "Aprendizaje organizacional"
    },

    // ---------------------------------------------------------
    // 3.4. Interactuar con las partes interesadas (stakeholders)
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un 'Stakeholder'?",
        opciones: { A: "Un accionista solamente.", B: "Cualquier individuo o grupo que puede afectar o ser afectado por el logro de los objetivos de la organización.", C: "El dueño del edificio.", D: "Un cliente enojado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Incluye empleados, clientes, gobierno, comunidad, etc.",
        unidad: 3, orden: 96, subtema: "3.4. Interactuar con las partes interesadas (stakeholders)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Quiénes son ejemplos de 'Stakeholders Internos'?",
        opciones: { A: "Clientes y Proveedores.", B: "Empleados, Gerentes y Propietarios/Accionistas.", C: "Gobierno y Sociedad.", D: "Competencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son aquellos que son parte operativa o legal de la estructura de la empresa.",
        unidad: 3, orden: 97, subtema: "3.4. Interactuar con las partes interesadas (stakeholders)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Quiénes son 'Stakeholders Externos'?",
        opciones: { A: "El gerente de finanzas.", B: "Proveedores, Clientes, Gobierno, Acreedores y la Comunidad local.", C: "El equipo de desarrollo.", D: "El CEO." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. No trabajan en la empresa pero sus intereses están ligados a ella.",
        unidad: 3, orden: 98, subtema: "3.4. Interactuar con las partes interesadas (stakeholders)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Por qué es crucial la gestión de stakeholders en proyectos de software?",
        opciones: { A: "Para pedirles dinero.", B: "Porque diferentes grupos tienen intereses contradictorios, y no gestionar sus expectativas puede llevar al fracaso del proyecto.", C: "Para invitarlos a comer.", D: "Para ignorarlos." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. El cliente quiere rapidez, el desarrollador calidad, el gerente bajo costo; hay que equilibrar.",
        unidad: 3, orden: 99, subtema: "3.4. Interactuar con las partes interesadas (stakeholders)", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué herramienta se usa para analizar el poder e interés de los involucrados?",
        opciones: { A: "Matriz de Stakeholders (Poder/Interés).", B: "Diagrama de flujo.", C: "Código Java.", D: "FODA." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ayuda a decidir a quién gestionar de cerca y a quién solo mantener informado.",
        unidad: 3, orden: 100, subtema: "3.4. Interactuar con las partes interesadas (stakeholders)", tituloUnidad: "Aprendizaje organizacional"
    },

    // ---------------------------------------------------------
    // 3.5. Inteligencia cognitiva
    // ---------------------------------------------------------
    {
        pregunta: "¿A qué se refiere la 'Inteligencia Cognitiva' en el contexto organizacional?",
        opciones: { A: "A la capacidad de las computadoras.", B: "A la capacidad de la organización para percibir, interpretar, razonar y aprender de su entorno para tomar decisiones inteligentes.", C: "Al IQ del jefe.", D: "A tener buena memoria." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Es similar a la inteligencia humana pero a nivel sistema colectivo.",
        unidad: 3, orden: 101, subtema: "3.5. Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cómo apoyan los Sistemas Expertos o la IA a la inteligencia cognitiva organizacional?",
        opciones: { A: "Reemplazando a todos los humanos.", B: "Aumentando la capacidad de procesamiento de datos y apoyo en la toma de decisiones complejas.", C: "Haciendo café.", D: "Limpiando oficinas." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Amplifican la capacidad cognitiva natural de la empresa.",
        unidad: 3, orden: 102, subtema: "3.5. Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué es el 'Capital Intelectual'?",
        opciones: { A: "Dinero en efectivo.", B: "La suma de todo el conocimiento e información que posee una empresa y que le da ventaja competitiva (Humano, Estructural, Relacional).", C: "Libros en la biblioteca.", D: "El edificio." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es el valor intangible principal de las consultoras de software.",
        unidad: 3, orden: 103, subtema: "3.5. Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué proceso cognitivo es vital para la adaptación de una empresa?",
        opciones: { A: "La negación.", B: "El Desaprendizaje (Unlearning).", C: "La repetición ciega.", D: "La burocracia." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Para aprender lo nuevo (ej. Metodologías Ágiles), a veces hay que olvidar viejas costumbres (ej. Cascada rígida).",
        unidad: 3, orden: 104, subtema: "3.5. Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es el objetivo final de potenciar la inteligencia cognitiva organizacional?",
        opciones: { A: "Ganar premios.", B: "Mejorar la velocidad y calidad de la toma de decisiones en entornos cambiantes.", C: "Tener computadoras caras.", D: "Parecer inteligente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La agilidad mental de la empresa determina su supervivencia.",
        unidad: 3, orden: 105, subtema: "3.5. Inteligencia cognitiva", tituloUnidad: "Aprendizaje organizacional"
    },

    // ---------------------------------------------------------
    // 3.6. Multiculturalidad en el desarrollo organizacional
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es la multiculturalidad en una empresa global de TI?",
        opciones: { A: "Comer comida de otros países.", B: "La convivencia de personas de diferentes orígenes, etnias y culturas en un mismo entorno laboral.", C: "Saber muchos idiomas.", D: "Viajar mucho." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es común en equipos remotos o 'Nearshore'.",
        unidad: 3, orden: 106, subtema: "3.6. Multiculturalidad en el desarrollo organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Cuál es un beneficio clave de los equipos multiculturales?",
        opciones: { A: "Son más baratos.", B: "Mayor creatividad e innovación al tener diversas perspectivas para resolver problemas.", C: "Se comunican más rápido.", D: "Todos piensan igual." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. La diversidad de pensamiento enriquece las soluciones de software.",
        unidad: 3, orden: 107, subtema: "3.6. Multiculturalidad en el desarrollo organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué desafío presenta la multiculturalidad en el desarrollo organizacional?",
        opciones: { A: "Ninguno.", B: "Barreras de comunicación, malentendidos por contexto cultural y diferencias en estilos de trabajo.", C: "Exceso de trabajo.", D: "Falta de internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Lo que es educado en una cultura puede ser grosero en otra.",
        unidad: 3, orden: 108, subtema: "3.6. Multiculturalidad en el desarrollo organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué competencia debe desarrollar un líder en un entorno global?",
        opciones: { A: "Inteligencia Cultural (CQ).", B: "Programación en C++.", C: "Fuerza física.", D: "Gritar fuerte." },
        respuesta_correcta: "A",
        dificultad: "Avanzado",
        explicacion: "Correcto. La capacidad de relacionarse y trabajar eficazmente en situaciones culturalmente diversas.",
        unidad: 3, orden: 109, subtema: "3.6. Multiculturalidad en el desarrollo organizacional", tituloUnidad: "Aprendizaje organizacional"
    },
    {
        pregunta: "¿Qué implica la 'Localización' (L10n) en el desarrollo de software multicultural?",
        opciones: { A: "Usar GPS.", B: "Adaptar el software no solo al idioma, sino a las normas culturales, formatos y expectativas de una región específica.", C: "Traducir con Google.", D: "Vender localmente." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es vital para que el producto sea aceptado en diferentes mercados.",
        unidad: 3, orden: 110, subtema: "3.6. Multiculturalidad en el desarrollo organizacional", tituloUnidad: "Aprendizaje organizacional"
    },

    // =========================================================
    // UNIDAD 4: Normativa y responsabilidad organizacional
    // =========================================================

    // ---------------------------------------------------------
    // 4.1. Contratos de trabajo
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué elemento esencial distingue a un contrato laboral de uno de servicios profesionales (Freelance)?",
        opciones: { A: "El pago.", B: "La Subordinación (estar bajo el mando y horario del patrón).", C: "La computadora.", D: "El trabajo realizado." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Un freelancer tiene autonomía; un empleado subordinado tiene un contrato laboral con prestaciones.",
        unidad: 4, orden: 111, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es un contrato por tiempo indeterminado?",
        opciones: { A: "Un contrato que no se sabe cuándo empieza.", B: "La relación laboral permanente donde no se estipula fecha de terminación (Planta).", C: "Un contrato de prueba.", D: "Un contrato verbal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el estándar para generar antigüedad.",
        unidad: 4, orden: 112, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué cláusula es crítica incluir en el contrato de un desarrollador de software para proteger el código?",
        opciones: { A: "Código de vestimenta.", B: "Confidencialidad (NDA) y cesión de derechos de Propiedad Intelectual.", C: "Horario de comida.", D: "Uso de estacionamiento." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Asegura que el código creado pertenece a la empresa y no al programador.",
        unidad: 4, orden: 113, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Puede un contrato laboral estar por encima de la Ley Federal del Trabajo?",
        opciones: { A: "Sí, si ambas partes firman.", B: "No, cualquier cláusula que renuncie a derechos laborales irrenunciables es nula.", C: "A veces.", D: "Solo en empresas extranjeras." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La ley protege los derechos mínimos del trabajador.",
        unidad: 4, orden: 114, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es el 'Periodo de Prueba' en un contrato?",
        opciones: { A: "Trabajar gratis.", B: "Un lapso (ej. 30 a 180 días) para verificar si el trabajador cumple con los requisitos del puesto antes de la contratación definitiva.", C: "Un examen médico.", D: "Un juego." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite validar las aptitudes técnicas en la práctica.",
        unidad: 4, orden: 115, subtema: "4.1. Contratos de trabajo", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // ---------------------------------------------------------
    // 4.2. Códigos de ética y conducta profesional
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es el propósito de un Código de Ética Profesional?",
        opciones: { A: "Aburrir a los empleados.", B: "Establecer los principios y normas morales que guían el comportamiento y la toma de decisiones de los profesionales.", C: "Evitar pagar impuestos.", D: "Decorar la pared." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Define qué es correcto e incorrecto en la práctica profesional.",
        unidad: 4, orden: 116, subtema: "4.2.Códigos de ética y conducta profesional", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "Según el Código de Ética de Ingeniería de Software (ACM/IEEE), ¿hacia quién es la principal responsabilidad del ingeniero?",
        opciones: { A: "Hacia su jefe.", B: "Hacia el interés público.", C: "Hacia sí mismo.", D: "Hacia la computadora." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. La seguridad, salud y bienestar del público están por encima de todo.",
        unidad: 4, orden: 117, subtema: "4.2.Códigos de ética y conducta profesional", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué constituye un 'Conflicto de Intereses'?",
        opciones: { A: "Discutir con un compañero.", B: "Cuando un interés personal o económico interfiere con la capacidad de actuar imparcialmente en beneficio de la empresa o cliente.", C: "Tener dos trabajos.", D: "No querer trabajar." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ejemplo: Recomendar el software de la empresa de tu hermano sin avisar.",
        unidad: 4, orden: 118, subtema: "4.2.Códigos de ética y conducta profesional", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué debe hacer un ingeniero de software si descubre que el producto que desarrolla pone en riesgo vidas humanas?",
        opciones: { A: "Quedarse callado.", B: "Reportarlo a las autoridades apropiadas o stakeholders, priorizando la seguridad pública (Whistleblowing).", C: "Renunciar y no decir nada.", D: "Pedir un aumento." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es un deber ético fundamental.",
        unidad: 4, orden: 119, subtema: "4.2.Códigos de ética y conducta profesional", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Es ético aceptar sobornos (kickbacks) de proveedores de software?",
        opciones: { A: "Sí, si nadie se entera.", B: "No, viola la integridad profesional y las leyes anticorrupción.", C: "Depende del monto.", D: "Solo en navidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La corrupción daña la confianza y la equidad.",
        unidad: 4, orden: 120, subtema: "4.2.Códigos de ética y conducta profesional", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // ---------------------------------------------------------
    // 4.3. Asuntos y consideraciones sociales, legales, históricas y profesionales
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué ley en México regula la protección de la información personal que manejan las empresas?",
        opciones: { A: "La Constitución.", B: "LFPDPPP (Ley Federal de Protección de Datos Personales en Posesión de los Particulares).", C: "Ley del Trabajo.", D: "Código Penal." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Obliga a tener Avisos de Privacidad y proteger los datos.",
        unidad: 4, orden: 121, subtema: "4.3. Asuntos y consideraciones sociales, legales, históricas y profesionales", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es la 'Brecha Digital'?",
        opciones: { A: "Un error en el disco duro.", B: "La desigualdad en el acceso, uso y apropiación de las tecnologías de información entre diferentes grupos sociales.", C: "Un cable roto.", D: "La distancia entre el monitor y el usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un problema social que la ingeniería de software puede ayudar a mitigar o exacerbar.",
        unidad: 4, orden: 122, subtema: "4.3. Asuntos y consideraciones sociales, legales, históricas y profesionales", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué responsabilidad social tienen los desarrolladores respecto a la 'Accesibilidad'?",
        opciones: { A: "Ninguna.", B: "Garantizar que el software pueda ser usado por personas con discapacidades (visuales, motrices, etc.).", C: "Hacer el software caro.", D: "Usar colores brillantes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un derecho humano y a menudo un requisito legal (ej. WCAG).",
        unidad: 4, orden: 123, subtema: "4.3. Asuntos y consideraciones sociales, legales, históricas y profesionales", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué delito informático implica el secuestro de datos a cambio de un pago?",
        opciones: { A: "Phishing.", B: "Ransomware.", C: "Spam.", D: "DDoS." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Tiene implicaciones legales y éticas masivas para las organizaciones.",
        unidad: 4, orden: 124, subtema: "4.3. Asuntos y consideraciones sociales, legales, históricas y profesionales", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "Históricamente, ¿qué evento marcó el inicio de la 'Ingeniería de Software' como disciplina formal?",
        opciones: { A: "La invención del ábaco.", B: "La Conferencia de la OTAN en 1968 sobre la 'Crisis del Software'.", C: "El lanzamiento del iPhone.", D: "La creación de Facebook." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Se reconoció la necesidad de aplicar rigor de ingeniería al desarrollo de código.",
        unidad: 4, orden: 125, subtema: "4.3. Asuntos y consideraciones sociales, legales, históricas y profesionales", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // ---------------------------------------------------------
    // 4.4. La naturaleza y el papel de los estándares de ingeniería de software
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué es un estándar en ingeniería de software?",
        opciones: { A: "Una regla aburrida.", B: "Un documento establecido por consenso que provee reglas, guías o características para actividades o resultados, buscando orden y calidad.", C: "Una sugerencia.", D: "Un código fuente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Facilitan la interoperabilidad y garantizan calidad.",
        unidad: 4, orden: 126, subtema: "4.4. La naturaleza y el papel de los estándares de ingeniería de software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué estándar internacional define los procesos del ciclo de vida del software?",
        opciones: { A: "ISO 9001.", B: "ISO/IEC 12207.", C: "IEEE 802.11.", D: "HTML 5." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Es el marco de referencia principal para procesos de desarrollo, mantenimiento y operación.",
        unidad: 4, orden: 127, subtema: "4.4. La naturaleza y el papel de los estándares de ingeniería de software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué modelo evalúa la madurez de los procesos de desarrollo de una organización (Niveles 1 a 5)?",
        opciones: { A: "CMMI (Capability Maturity Model Integration).", B: "Scrum.", C: "UML.", D: "Java." },
        respuesta_correcta: "A",
        dificultad: "Intermedio",
        explicacion: "Correcto. Ayuda a mejorar procesos desde 'Caótico' hasta 'Optimizado'.",
        unidad: 4, orden: 128, subtema: "4.4. La naturaleza y el papel de los estándares de ingeniería de software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Para qué sirve el estándar ISO/IEC 27001?",
        opciones: { A: "Para programar en C++.", B: "Para la Gestión de la Seguridad de la Información (SGSI).", C: "Para calidad de manufactura.", D: "Para gestión ambiental." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Es el estándar de oro para asegurar la información corporativa.",
        unidad: 4, orden: 129, subtema: "4.4. La naturaleza y el papel de los estándares de ingeniería de software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cuál es el beneficio principal de adherirse a estándares internacionales?",
        opciones: { A: "Gastas más dinero.", B: "Mejora la calidad, facilita el comercio global y genera confianza en los clientes.", C: "Hace el trabajo más lento.", D: "Ninguno." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite hablar un 'idioma común' de calidad.",
        unidad: 4, orden: 130, subtema: "4.4. La naturaleza y el papel de los estándares de ingeniería de software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // ---------------------------------------------------------
    // 4.5. Acreditación, certificación y licenciamiento
    // ---------------------------------------------------------
    {
        pregunta: "¿Cuál es la diferencia entre Certificación y Licenciamiento profesional?",
        opciones: { A: "Son iguales.", B: "La Certificación es voluntaria y otorgada por organizaciones privadas (ej. PMP); el Licenciamiento es obligatorio por ley para ejercer (Cédula).", C: "La Licencia es gratis.", D: "La Certificación es de por vida." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. El licenciamiento (Cédula Profesional) es el permiso legal del Estado.",
        unidad: 4, orden: 131, subtema: "4.5. Acreditación, certificación y licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué significa que una carrera de ingeniería esté 'Acreditada' (ej. por CACEI o ABET)?",
        opciones: { A: "Que es cara.", B: "Que un organismo externo evaluó y validó que el plan de estudios cumple con estándares de calidad educativa.", C: "Que tiene muchos alumnos.", D: "Que es fácil." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Da garantía de calidad a los egresados.",
        unidad: 4, orden: 132, subtema: "4.5. Acreditación, certificación y licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cuál es una certificación popular para administradores de proyectos?",
        opciones: { A: "CCNA.", B: "PMP (Project Management Professional).", C: "Java Associate.", D: "CompTIA A+." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Otorgada por el PMI, muy valorada en la industria.",
        unidad: 4, orden: 133, subtema: "4.5. Acreditación, certificación y licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Por qué es valioso para una empresa de software obtener certificaciones de sus empleados?",
        opciones: { A: "Para decorar la oficina.", B: "Para demostrar competencia técnica a clientes y ganar licitaciones.", C: "Para pagar menos impuestos.", D: "Para obligarlos a estudiar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una prueba objetiva de capacidad.",
        unidad: 4, orden: 134, subtema: "4.5. Acreditación, certificación y licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué suele requerir el mantenimiento de una certificación profesional?",
        opciones: { A: "Nada.", B: "Educación continua (PDU/CEU) para asegurar que el profesional se mantiene actualizado.", C: "Pagar un soborno.", D: "Cambiar de trabajo." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Garantiza que el conocimiento no se vuelva obsoleto.",
        unidad: 4, orden: 135, subtema: "4.5. Acreditación, certificación y licenciamiento", tituloUnidad: "Normativa y responsabilidad organizacional"
    },

    // ---------------------------------------------------------
    // 4.6. El impacto económico del software
    // ---------------------------------------------------------
    {
        pregunta: "¿Qué se entiende por 'Economía Digital'?",
        opciones: { A: "Pagar con tarjetas.", B: "La actividad económica que resulta de miles de millones de conexiones en línea diarias entre personas, empresas, dispositivos y datos.", C: "Vender computadoras.", D: "Ahorrar dinero." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El software es el motor de esta nueva economía.",
        unidad: 4, orden: 136, subtema: "4.6. El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cómo impacta la automatización por software en los costos operativos de una empresa?",
        opciones: { A: "Los aumenta.", B: "Generalmente los reduce significativamente al disminuir errores y tiempos de ejecución.", C: "No hace nada.", D: "Genera pérdidas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La eficiencia operativa es uno de los mayores beneficios económicos del software.",
        unidad: 4, orden: 137, subtema: "4.6. El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué modelo de negocio de software ha transformado la economía al cambiar de 'venta de licencias' a 'suscripción'?",
        opciones: { A: "Freeware.", B: "SaaS (Software as a Service).", C: "Open Source.", D: "Piratería." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Provee ingresos recurrentes y reduce la barrera de entrada para clientes.",
        unidad: 4, orden: 138, subtema: "4.6. El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Qué es la 'Desmaterialización' de la economía gracias al software?",
        opciones: { A: "Magia.", B: "El reemplazo de productos físicos por servicios digitales (ej. Spotify en lugar de CDs, Netflix en lugar de DVDs).", C: "Perder cosas.", D: "Romper hardware." },
        respuesta_correcta: "B",
        dificultad: "Intermedio",
        explicacion: "Correcto. Reduce costos logísticos y ambientales.",
        unidad: 4, orden: 139, subtema: "4.6. El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    },
    {
        pregunta: "¿Cuál es un riesgo económico negativo asociado a la implementación de software (Deuda Técnica)?",
        opciones: { A: "Ahorrar mucho.", B: "El costo futuro de retrabajo causado por elegir una solución fácil y rápida ahora en lugar de una mejor solución que tomaría más tiempo.", C: "Ganar mucho dinero.", D: "Tener muchos clientes." },
        respuesta_correcta: "B",
        dificultad: "Avanzado",
        explicacion: "Correcto. Si no se paga, la deuda técnica acumula 'intereses' que pueden quebrar un proyecto.",
        unidad: 4, orden: 140, subtema: "4.6. El impacto económico del software", tituloUnidad: "Normativa y responsabilidad organizacional"
    }
];