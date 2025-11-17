// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_INGENIERIA_PROCESOS = "ing-procesos";

// --- 🤖 PREGUNTAS DE INGENIERIA DE PROCESOS (95 PREGUNTAS) ---
export const preguntasIngenieriaProcesos = [
    // --- UNIDAD I. Elementos de un proceso ---
    {
        pregunta: "¿Qué es un proceso, en el contexto de la ingeniería de procesos?",
        opciones: { A: "Un software o aplicación específica.", B: "Un conjunto de actividades interrelacionadas que transforman entradas en salidas.", C: "Un departamento o área de una organización.", D: "Un documento legal que describe un producto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Un proceso se define fundamentalmente como una secuencia de actividades que utilizan recursos para transformar 'inputs' (entradas) en 'outputs' (salidas), idealmente agregando valor.",
        unidad: 1, orden: 1, subtema: "1.1 Conceptos generales de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un componente clave en la definición de un proceso?",
        opciones: { A: "Entradas (Inputs)", B: "Salidas (Outputs)", C: "Actividades", D: "Jerarquía organizacional" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Las entradas, salidas y las actividades que las transforman son los elementos centrales de un proceso. La jerarquía organizacional es parte del contexto, pero no un componente definitorio del proceso en sí.",
        unidad: 1, orden: 2, subtema: "1.1 Conceptos generales de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "El 'valor agregado' en un proceso se refiere a:",
        opciones: { A: "El costo total de las materias primas.", B: "La diferencia entre el costo de producción y el precio de venta.", C: "La característica o atributo por el cual un cliente está dispuesto a pagar.", D: "El número de empleados involucrados en la actividad." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "El valor agregado es la transformación de la entrada en una salida que satisface una necesidad del cliente, y por la cual el cliente percibe un beneficio y está dispuesto a pagar.",
        unidad: 1, orden: 3, subtema: "1.1 Conceptos generales de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Qué implica la 'interrelación' de actividades en un proceso?",
        opciones: { A: "Que todas las actividades ocurren al mismo tiempo.", B: "Que las actividades son completamente independientes.", C: "Que la salida de una actividad es la entrada de otra.", D: "Que cada actividad es realizada por una persona diferente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "La interrelación significa que las actividades están conectadas en una secuencia lógica. Comúnmente, el resultado o salida de un paso (actividad) se convierte en el recurso o entrada para el siguiente.",
        unidad: 1, orden: 4, subtema: "1.1 Conceptos generales de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "Un 'propietario del proceso' (Process Owner) es la persona que:",
        opciones: { A: "Realiza todas las tareas del proceso.", B: "Es el cliente final del proceso.", C: "Tiene la autoridad y responsabilidad sobre el diseño, ejecución y mejora del proceso.", D: "Audita el proceso en busca de fallos." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "El Propietario del Proceso es un rol clave de gestión, responsable de asegurar que el proceso cumpla sus objetivos, sea eficiente y se mejore continuamente.",
        unidad: 1, orden: 5, subtema: "1.1 Conceptos generales de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Cuál es la diferencia principal entre un proceso 'misional' (core) y un proceso de 'soporte'?",
        opciones: { A: "Los misionales son más caros que los de soporte.", B: "Los misionales entregan valor directo al cliente externo, los de soporte apoyan a otros procesos internos.", C: "Los misionales solo los realiza la alta dirección, los de soporte el personal operativo.", D: "Los misionales no se pueden automatizar, los de soporte sí." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los procesos misionales (o clave) son la razón de ser del negocio (ej. 'producir' o 'vender'). Los de soporte (ej. 'RRHH' o 'TI') son necesarios para que los misionales funcionen.",
        unidad: 1, orden: 6, subtema: "1.2 Tipos de procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "El proceso de 'Contratación de personal' en una empresa de software es típicamente un ejemplo de:",
        opciones: { A: "Proceso Misional (Core)", B: "Proceso Estratégico", C: "Proceso de Soporte", D: "Proceso de Producción" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "La contratación (Recursos Humanos) es una función de soporte. No entrega valor *directo* al cliente final, pero es vital para que la empresa (incluyendo los procesos misionales) pueda operar.",
        unidad: 1, orden: 7, subtema: "1.2 Tipos de procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "Los procesos 'Estratégicos' se enfocan principalmente en:",
        opciones: { A: "La operación diaria y la producción.", B: "La definición de metas, políticas y la dirección a largo plazo de la organización.", C: "La gestión de la infraestructura tecnológica.", D: "La atención directa de quejas de clientes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los procesos estratégicos son gestionados por la alta dirección y se centran en el análisis del entorno, la formulación de la estrategia, el establecimiento de objetivos y la planificación a largo plazo.",
        unidad: 1, orden: 8, subtema: "1.2 Tipos de procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "Un proceso 'Transversal' (o interfuncional) se caracteriza por:",
        opciones: { A: "Ser ejecutado por una sola persona.", B: "Involucrar a múltiples áreas o departamentos de la organización.", C: "Ser muy simple y corto.", D: "No tener un cliente definido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los procesos transversales (como 'gestión de pedidos') rompen los silos departamentales, ya que la secuencia de actividades fluye a través de diferentes áreas (Ventas, Almacén, Facturación, Envíos).",
        unidad: 1, orden: 9, subtema: "1.2 Tipos de procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Qué tipo de proceso es 'Desarrollar un nuevo producto'?",
        opciones: { A: "Generalmente un proceso Misional o Estratégico.", B: "Siempre un proceso de Soporte.", C: "Un proceso puramente Administrativo.", D: "Un proceso que no requiere entradas." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Puede considerarse Estratégico (define el futuro de la empresa) y también Misional (es parte clave de la cadena de valor para el cliente). Rara vez es solo de Soporte.",
        unidad: 1, orden: 10, subtema: "1.2 Tipos de procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "En un proceso, los 'Recursos' son:",
        opciones: { A: "Únicamente las materias primas.", B: "Las personas, tecnología, materiales e información necesarios para ejecutar las actividades.", C: "Solo el dinero o presupuesto asignado.", D: "Las salidas o productos finales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los recursos son todos los elementos (humanos, tecnológicos, financieros, de información) que el proceso consume o utiliza para poder transformar las entradas.",
        unidad: 1, orden: 11, subtema: "1.3 Elementos de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Cuál es el elemento que 'dispara' o 'inicia' la ejecución de un proceso?",
        opciones: { A: "Un Evento de Inicio (Trigger).", B: "Un indicador de rendimiento (KPI).", C: "Un control del proceso.", D: "Una salida del proceso." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Todo proceso es iniciado por un 'trigger' o evento de inicio. Puede ser una solicitud de un cliente, la llegada de un formulario, o una fecha programada.",
        unidad: 1, orden: 12, subtema: "1.3 Elementos de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "Los 'Límites' del proceso (boundaries) definen:",
        opciones: { A: "El costo máximo permitido del proceso.", B: "El número de personas que pueden participar.", C: "El punto exacto donde el proceso comienza y donde termina.", D: "Las leyes y regulaciones que aplican." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Definir los límites es crucial para saber qué actividades están *dentro* del alcance del proceso y cuáles están *fuera*, identificando claramente el inicio (trigger) y el fin (salida).",
        unidad: 1, orden: 13, subtema: "1.3 Elementos de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "Un 'Cliente' de un proceso es:",
        opciones: { A: "Siempre una persona externa a la empresa.", B: "La persona o entidad que recibe la salida del proceso.", C: "El gerente que supervisa el proceso.", D: "El proveedor que entrega las entradas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El cliente es el receptor del 'output' o salida. Puede ser externo (quien compra el producto) o interno (otro departamento que recibe un reporte).",
        unidad: 1, orden: 14, subtema: "1.3 Elementos de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "Los 'Controles' en un proceso sirven para:",
        opciones: { A: "Hacer el proceso más lento y burocrático.", B: "Asegurar que el proceso opere dentro de los parámetros deseados y cumpla regulaciones.", C: "Definir las entradas del proceso.", D: "Motivar a los empleados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los controles son reglas, políticas o puntos de verificación que guían la ejecución del proceso, previenen errores y aseguran la calidad y el cumplimiento (ej. 'verificar firma autorizada').",
        unidad: 1, orden: 15, subtema: "1.3 Elementos de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Cuál es el propósito principal de un 'Diagrama de Flujo' (Flowchart) en la documentación de procesos?",
        opciones: { A: "Definir la estructura organizacional de la empresa.", B: "Calcular el costo exacto de cada actividad.", C: "Representar gráficamente la secuencia de actividades y decisiones de un proceso.", D: "Asignar salarios a los empleados del proceso." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Un diagrama de flujo utiliza símbolos estándar (rectángulos para actividades, rombos para decisiones) para mostrar visualmente cómo fluye el trabajo a través del proceso.",
        unidad: 1, orden: 16, subtema: "1.4 Documentación de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "Un 'Manual de Procedimientos' se diferencia de un 'Diagrama de Flujo' en que:",
        opciones: { A: "El manual es gráfico y el diagrama es solo texto.", B: "El manual detalla el *cómo* se hace una tarea (instrucciones), mientras el diagrama muestra la *secuencia*.", C: "El manual solo lista políticas, el diagrama lista actividades.", D: "No hay diferencia, son lo mismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El diagrama de flujo (flujograma) da la visión macro de la secuencia. El manual de procedimientos (o instructivo de trabajo) da el detalle textual de *cómo* ejecutar una actividad específica.",
        unidad: 1, orden: 17, subtema: "1.4 Documentación de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "En la documentación, una 'Política' de proceso es:",
        opciones: { A: "Una instrucción detallada paso a paso.", B: "Un diagrama visual del flujo.", C: "Una guía o regla de alto nivel que orienta la toma de decisiones.", D: "Un formulario para registrar datos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Una política es una declaración de intención de alto nivel (ej. 'Se debe priorizar la atención al cliente sobre tareas administrativas'). No dice el 'cómo', sino el 'qué' o 'por qué' direccional.",
        unidad: 1, orden: 18, subtema: "1.4 Documentación de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Qué es una 'Ficha de Proceso'?",
        opciones: { A: "Un resumen en una sola página que identifica los elementos clave del proceso (dueño, entradas, salidas, clientes, KPIs).", B: "Un sinónimo de 'Diagrama de Flujo'.", C: "El registro de todas las veces que ha fallado el proceso.", D: "El currículum del propietario del proceso." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "La Ficha de Proceso (o Caracterización) es un documento clave que sirve como 'carnet de identidad' del proceso, resumiendo todos sus componentes principales de forma concisa.",
        unidad: 1, orden: 19, subtema: "1.4 Documentación de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Por qué es importante documentar los procesos?",
        opciones: { A: "Para generar más burocracia y papeleo.", B: "Para asegurar la consistencia, facilitar la capacitación y permitir la mejora continua.", C: "Para que nadie más pueda entender cómo funciona el negocio.", D: "Solo es útil para empresas de manufactura." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La documentación es la base para estandarizar el trabajo (todos lo hacen igual), entrenar a nuevos empleados y analizar el proceso actual (As-Is) para poder mejorarlo (To-Be).",
        unidad: 1, orden: 20, subtema: "1.4 Documentación de un proceso", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "El término 'socio-técnico' implica que un proceso es un sistema compuesto por:",
        opciones: { A: "Solo aspectos sociales (humanos) y solo aspectos técnicos (tecnología).", B: "La interacción compleja entre las personas (social) y las herramientas/tecnología (técnico).", C: "Socios de negocio y proveedores técnicos.", D: "Leyes sociales y regulaciones técnicas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Un enfoque socio-técnico reconoce que los procesos no son solo diagramas o software; su éxito depende de la compleja interacción entre los trabajadores (cultura, habilidades) y la tecnología que usan.",
        unidad: 1, orden: 21, subtema: "1.5 Aspectos socio-técnicos de los procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Qué es la 'resistencia al cambio' en el contexto de la mejora de procesos?",
        opciones: { A: "Una falla técnica en el nuevo software.", B: "La negativa o renuencia de las personas a adoptar nuevas formas de trabajo.", C: "Falta de presupuesto para el proyecto.", D: "Un requisito legal que impide cambiar el proceso." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La resistencia al cambio es un aspecto socio-técnico fundamental. Los empleados pueden resistirse por miedo, falta de comprensión o amenaza a su estatus, aunque el nuevo proceso sea técnicamente superior.",
        unidad: 1, orden: 22, subtema: "1.5 Aspectos socio-técnicos de los procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Por qué fracasan muchos proyectos de rediseño de procesos que parecen técnicamente perfectos?",
        opciones: { A: "Porque el software tenía virus.", B: "Porque se ignoraron los aspectos socio-técnicos: la cultura, la comunicación y la gestión del cambio.", C: "Porque el diagrama de flujo usaba los colores incorrectos.", D: "Porque los procesos no se pueden rediseñar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Implementar un proceso 'perfecto' en el papel fracasará si no se gestiona el impacto en las personas. La falta de comunicación, capacitación e involucramiento son causas comunes de fracaso.",
        unidad: 1, orden: 23, subtema: "1.5 Aspectos socio-técnicos de los procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "La 'Cultura Organizacional' afecta a los procesos porque:",
        opciones: { A: "Define los valores y normas compartidos que influyen en cómo se comporta la gente en el trabajo.", B: "Es el departamento de Recursos Humanos.", C: "Es el software de gestión de la empresa.", D: "No afecta en absoluto a los procesos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Una cultura de 'culpar' en lugar de 'aprender de los errores' impedirá la mejora de procesos. Una cultura de 'silos' dificultará los procesos transversales. La cultura es un factor social clave.",
        unidad: 1, orden: 24, subtema: "1.5 Aspectos socio-técnicos de los procesos", tituloUnidad: "Elementos de un proceso"
    },
    {
        pregunta: "¿Qué busca la 'Gestión del Cambio' (Change Management) en un proyecto de procesos?",
        opciones: { A: "Cambiar el logo de la empresa.", B: "Minimizar el impacto negativo en las personas y maximizar la adopción del nuevo proceso.", C: "Solo documentar los cambios técnicos en el software.", D: "Despedir a todos los que se resisten al cambio." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "La Gestión del Cambio es el conjunto de técnicas (comunicación, capacitación, involucramiento) para gestionar el 'lado humano' de la transición, reduciendo la resistencia y asegurando que el nuevo proceso se utilice correctamente.",
        unidad: 1, orden: 25, subtema: "1.5 Aspectos socio-técnicos de los procesos", tituloUnidad: "Elementos de un proceso"
    },
    // --- UNIDAD II. Modelado de Procesos ---
    {
        pregunta: "¿Qué es el 'modelado de procesos'?",
        opciones: { A: "Construir una maqueta física de la fábrica.", B: "Crear una representación abstracta (gráfica o textual) de un proceso.", C: "Escribir el código fuente de una aplicación.", D: "Contratar modelos para una campaña publicitaria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Modelar un proceso es crear un 'modelo' (como un diagrama) que describe sus actividades, flujos, roles y reglas, para entenderlo, analizarlo o mejorarlo.",
        unidad: 2, orden: 26, subtema: "2.1 Técnicas de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "El análisis 'As-Is' (Tal Como Es) en el modelado de procesos se refiere a:",
        opciones: { A: "Modelar el proceso como debería ser en el futuro.", B: "Modelar el proceso tal como opera actualmente, con sus fallas y todo.", C: "Un estándar de modelado internacional.", D: "Modelar solo los procesos que funcionan bien." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El modelado 'As-Is' es el diagnóstico. Se documenta el estado actual del proceso para identificar problemas, cuellos de botella e ineficiencias, antes de proponer mejoras.",
        unidad: 2, orden: 27, subtema: "2.1 Técnicas de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "El modelo 'To-Be' (Debería Ser) representa:",
        opciones: { A: "El estado pasado del proceso.", B: "El estado actual del proceso.", C: "El estado futuro, optimizado y deseado del proceso.", D: "La peor versión posible del proceso." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El modelo 'To-Be' es el diseño de la solución. Describe cómo debería funcionar el proceso después de implementar las mejoras, eliminando los problemas identificados en el 'As-Is'.",
        unidad: 2, orden: 28, subtema: "2.1 Técnicas de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "El 'mapeo de la cadena de valor' (Value Stream Mapping - VSM) es una técnica de modelado que se enfoca en:",
        opciones: { A: "Identificar únicamente las actividades que NO agregan valor.", B: "Analizar el flujo de materiales e información para identificar desperdicios (Muda).", C: "Dibujar la estructura organizacional.", D: "Modelar bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Originario de Lean Manufacturing, VSM es una técnica avanzada que mapea todo el flujo (desde el proveedor hasta el cliente) diferenciando actividades que agregan valor de las que no (desperdicios).",
        unidad: 2, orden: 29, subtema: "2.1 Técnicas de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "¿Qué es un 'Diagrama de Flujo Funcional Cruzado' (Cross-Functional Flowchart o Swimlane)?",
        opciones: { A: "Un diagrama que solo muestra las decisiones.", B: "Un diagrama que divide las actividades en 'carriles' (swimlanes) para mostrar qué rol o departamento realiza cada tarea.", C: "Un diagrama que se dibuja de derecha a izquierda.", D: "Un organigrama de la empresa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Los 'swimlanes' son una mejora al diagrama de flujo simple, ya que añaden la dimensión de 'quién' hace 'qué', mostrando claramente las transferencias de trabajo (handoffs) entre áreas.",
        unidad: 2, orden: 30, subtema: "2.1 Técnicas de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "¿Qué significa 'BPMN' (Business Process Model and Notation)?",
        opciones: { A: "Un software específico para modelar procesos.", B: "Una metodología de gestión de proyectos.", C: "Un estándar gráfico y notación formal para modelar procesos de negocio.", D: "Una técnica de programación de software." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "BPMN es el estándar global (como UML para software) para dibujar procesos. Define un conjunto riguroso de símbolos (eventos, tareas, compuertas) para crear modelos precisos y entendibles.",
        unidad: 2, orden: 31, subtema: "2.2 Lenguajes de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "En BPMN, ¿qué representa un 'rombo' (o diamante)?",
        opciones: { A: "Una tarea o actividad.", B: "El inicio del proceso.", C: "Un evento externo.", D: "Una 'Compuerta' (Gateway) que representa un punto de decisión o paralelismo." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "El rombo es una 'Compuerta'. Puede ser 'Exclusiva' (XOR, un camino u otro, como un 'if'), 'Paralela' (AND, todos los caminos se activan) o 'Inclusiva' (OR).",
        unidad: 2, orden: 32, subtema: "2.2 Lenguajes de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "En BPMN, un 'Pool' (Piscina) representa a ________, mientras que un 'Lane' (Carril) representa a ________.",
        opciones: { A: "Un proceso / Una actividad.", B: "Un participante/entidad del proceso (ej. la Empresa) / Un rol o área dentro de ese participante (ej. Dpto. Ventas).", C: "Un software / Una base de datos.", D: "Un rol / Un participante." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "El 'Pool' es el contenedor principal para un participante (ej. 'Cliente' o 'Proveedor'). El 'Lane' (carril) se usa *dentro* de un Pool para subdividirlo por roles o áreas (similar a un Swimlane).",
        unidad: 2, orden: 33, subtema: "2.2 Lenguajes de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "¿Qué son los 'IDEF' (Integration Definition for Function Modeling)?",
        opciones: { A: "Una versión antigua de BPMN.", B: "Un conjunto de lenguajes de modelado, siendo IDEF0 usado para modelar funciones (actividades) y sus entradas/salidas/controles/mecanismos.", C: "Herramientas CASE.", D: "Un tipo de base de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "IDEF es una familia de lenguajes de modelado. IDEF0 es conocido por su diagrama de 'cajas y flechas' (ICOMs) que descompone una función, mostrando qué entra (Input), qué sale (Output), qué la controla (Control) y qué la ejecuta (Mechanism).",
        unidad: 2, orden: 34, subtema: "2.2 Lenguajes de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "Los Diagramas de Flujo de Datos (DFD) se centran en:",
        opciones: { A: "Mostrar la secuencia temporal de las tareas.", B: "Mostrar cómo fluyen los datos a través de un sistema (procesos, almacenes de datos, entidades externas).", C: "Mostrar la jerarquía organizacional.", D: "Mostrar las decisiones lógicas (como BPMN)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "A diferencia de un diagrama de flujo (que muestra el *control* o *secuencia*), un DFD se enfoca en el *flujo de información*, mostrando qué datos se mueven, dónde se almacenan y cómo se transforman.",
        unidad: 2, orden: 35, subtema: "2.2 Lenguajes de modelado", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "¿Qué significa 'CASE' (Computer-Aided Software Engineering)?",
        opciones: { A: "Un tipo de lenguaje de modelado.", B: "Una metodología de mejora de procesos.", C: "Software diseñado para automatizar, gestionar y apoyar las actividades de ingeniería de software y procesos.", D: "Un estudio de un caso de negocio." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Las herramientas CASE son programas de software que ayudan a los analistas y desarrolladores a realizar tareas como modelado, análisis, diseño y generación de código (ej. Bizagi, ARIS, Visio).",
        unidad: 2, orden: 36, subtema: "2.3 Herramientas CASE", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "Una herramienta 'BPMS' (Business Process Management Suite) es un tipo de herramienta CASE que además permite:",
        opciones: { A: "Solo dibujar diagramas estáticos.", B: "Modelar, automatizar, ejecutar y monitorear procesos de negocio.", C: "Escribir correos electrónicos.", D: "Gestionar la contabilidad de la empresa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Un BPMS va más allá del simple dibujo (como Visio). Permite tomar el modelo (ej. en BPMN) y convertirlo en una aplicación ejecutable, asignando tareas, integrando sistemas y midiendo el rendimiento (KPIs).",
        unidad: 2, orden: 37, subtema: "2.3 Herramientas CASE", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "¿Qué es un 'repositorio' en el contexto de las herramientas CASE?",
        opciones: { A: "Un basurero para modelos antiguos.", B: "Una base de datos centralizada que almacena todos los modelos, objetos y metadatos del proceso.", C: "Una licencia de software.", D: "El código fuente del sistema operativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El repositorio es el 'cerebro' de la herramienta CASE. Almacena todos los elementos (procesos, roles, datos) de forma centralizada, permitiendo la reutilización, consistencia y análisis de impacto.",
        unidad: 2, orden: 38, subtema: "2.3 Herramientas CASE", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "Las herramientas CASE 'Upper-CASE' (o Front-End) se enfocan en las fases de:",
        opciones: { A: "Codificación y Pruebas.", B: "Análisis y Diseño.", C: "Mantenimiento y Despliegue.", D: "Gestión de proyectos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "La clasificación tradicional divide las CASE: 'Upper' para las fases iniciales (planificación, análisis de requisitos, diseño) y 'Lower' para las fases finales (generación de código, pruebas, mantenimiento).",
        unidad: 2, orden: 39, subtema: "2.3 Herramientas CASE", tituloUnidad: "Modelado de Procesos"
    },
    {
        pregunta: "Un beneficio clave de usar herramientas CASE para el modelado de procesos es:",
        opciones: { A: "Incrementar la ambigüedad de los procesos.", B: "Asegurar que los modelos sean inconsistentes.", C: "Validar la sintaxis del modelo (ej. que un flujo BPMN sea correcto) y facilitar la simulación.", D: "Eliminar la necesidad de analistas de procesos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Las herramientas (especialmente las BPMS) validan que el modelo cumpla las reglas de la notación (ej. BPMN) y muchas permiten simular el proceso para analizar costos, tiempos y cuellos de botella.",
        unidad: 2, orden: 40, subtema: "2.3 Herramientas CASE", tituloUnidad: "Modelado de Procesos"
    },
    // --- UNIDAD III. Implementación y tratamiento de los procesos ---
    {
        pregunta: "¿Qué es la 'Ingeniería de los procesos' (Business Process Engineering)?",
        opciones: { A: "Un sinónimo exacto de Reingeniería (BPR).", B: "El enfoque sistemático de analizar, diseñar, implementar y gestionar procesos para lograr objetivos.", C: "La compra de maquinaria industrial.", D: "Solo la documentación de procesos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La Ingeniería de Procesos es el término amplio que abarca todo el ciclo de vida de la gestión de procesos (BPM), desde el modelado 'As-Is' hasta la implementación 'To-Be' y la mejora continua.",
        unidad: 3, orden: 41, subtema: "3.1 Ingeniería de los procesos", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "Una diferencia clave entre 'Mejora Continua' (ej. Kaizen) e 'Ingeniería de Procesos' es:",
        opciones: { A: "La mejora continua es gradual e incremental; la ingeniería puede implicar cambios radicales.", B: "La ingeniería de procesos no requiere modelado.", C: "La mejora continua solo la hacen los gerentes.", D: "No hay diferencia." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "La Ingeniería de Procesos abarca tanto la mejora incremental (pequeños ajustes) como la reingeniería (cambios radicales). La Mejora Continua (como en Lean o Six Sigma) se enfoca en cambios pequeños y sostenidos.",
        unidad: 3, orden: 42, subtema: "3.1 Ingeniería de los procesos", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "La fase de 'Implementación' en la ingeniería de procesos implica:",
        opciones: { A: "Solo dibujar el modelo 'To-Be'.", B: "Poner en práctica el nuevo diseño del proceso (ej. capacitar, cambiar software, ajustar roles).", C: "Descartar el modelo 'As-Is'.", D: "Vender el producto final." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La implementación es la fase de 'hacerlo realidad', donde el diseño 'To-Be' deja el papel y se convierte en la nueva forma de operar, lo que requiere una fuerte gestión del cambio.",
        unidad: 3, orden: 43, subtema: "3.1 Ingeniería de los procesos", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "¿Qué es la 'Automatización de Procesos' (BPA)?",
        opciones: { A: "Reemplazar todos los empleados por robots.", B: "Usar tecnología (como BPMS o RPA) para ejecutar tareas del proceso sin intervención humana.", C: "Documentar el proceso a mano.", D: "Eliminar el proceso por completo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La automatización es una táctica dentro de la ingeniería de procesos donde tareas repetitivas, manuales o basadas en reglas se delegan a un sistema de software para aumentar la eficiencia y reducir errores.",
        unidad: 3, orden: 44, subtema: "3.1 Ingeniería de los procesos", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "El 'Monitoreo' de procesos (Business Activity Monitoring - BAM) es crucial porque:",
        opciones: { A: "Permite medir el rendimiento del proceso (KPIs) en tiempo real o histórico para asegurar que cumple sus objetivos.", B: "Es el nombre de la herramienta CASE.", C: "Solo se hace antes de implementar el proceso.", D: "Sirve para espiar a los empleados." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "El monitoreo cierra el ciclo de BPM. Al medir Indicadores Clave de Rendimiento (KPIs) como 'tiempo de ciclo' o 'tasa de error', la organización puede ver si el proceso funciona bien y dónde necesita mejorar.",
        unidad: 3, orden: 45, subtema: "3.1 Ingeniería de los procesos", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "¿Qué es la 'Ingeniería Inversa' (Reverse Engineering) en el contexto de procesos?",
        opciones: { A: "Diseñar un proceso desde cero sin ninguna referencia.", B: "Analizar un sistema o proceso existente (ej. un software) para entender su funcionamiento y diseño, a menudo para replicarlo o mejorarlo.", C: "Ejecutar un proceso en sentido contrario.", D: "Un sinónimo de Reingeniería." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "La ingeniería inversa es 'desarmar' algo para ver cómo funciona. En procesos, es analizar un sistema (quizás heredado o de la competencia) para deducir su lógica de negocio y sus reglas.",
        unidad: 3, orden: 46, subtema: "3.2 Ingeniería Inversa", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "¿Cuándo es útil la Ingeniería Inversa de procesos?",
        opciones: { A: "Cuando se tiene documentación perfecta y actualizada.", B: "Cuando se tiene un sistema 'legacy' (antiguo) del que no se tiene documentación, pero se necesita entender.", C: "Cuando se quiere crear un proceso completamente nuevo y diferente.", D: "Nunca es útil, es una mala práctica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Es extremadamente útil para sistemas 'caja negra' o heredados, donde los diseñadores originales ya no están y no hay manuales, pero se necesita migrar o integrar esa lógica a un nuevo sistema.",
        unidad: 3, orden: 47, subtema: "3.2 Ingeniería Inversa", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "El principal desafío de la Ingeniería Inversa es:",
        opciones: { A: "Que es demasiado rápida y barata.", B: "Que el proceso resultante es siempre perfecto.", C: "Deducir la 'intención' o el 'por qué' detrás del diseño original, no solo el 'qué' hace.", D: "Que solo funciona en hardware." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Es fácil ver *qué* hace un sistema (ej. 'el campo A se suma al B'), pero difícil deducir *por qué* se diseñó así (ej. 'era un requisito legal de 1980'). Se puede interpretar erróneamente la lógica de negocio.",
        unidad: 3, orden: 48, subtema: "3.2 Ingeniería Inversa", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "La Ingeniería Inversa de software (ej. analizar código compilado) y la de procesos:",
        opciones: { A: "Son idénticas en todo aspecto.", B: "No tienen ninguna relación.", C: "Están relacionadas; la de software puede ser una técnica para descubrir la lógica de un proceso automatizado.", D: "La de procesos es ilegal, la de software no." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Si un proceso está implementado en un software antiguo, la ingeniería inversa del *software* (analizar el código o la base de datos) es una herramienta para aplicar ingeniería inversa al *proceso* de negocio.",
        unidad: 3, orden: 49, subtema: "3.2 Ingeniería Inversa", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "Un resultado común de la Ingeniería Inversa es:",
        opciones: { A: "La destrucción del sistema analizado.", B: "La creación de un modelo 'As-Is' del proceso o sistema.", C: "La creación de un modelo 'To-Be'.", D: "La implementación inmediata de Reingeniería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El objetivo principal de la ingeniería inversa es obtener la documentación que falta. El producto final es un modelo 'As-Is' (cómo funciona ahora) que antes no existía.",
        unidad: 3, orden: 50, subtema: "3.2 Ingeniería Inversa", tituloUnidad: "ImplementACIÓN y tratamiento de los procesos"
    },
    {
        pregunta: "¿Qué es la 'Reingeniería' (Business Process Reengineering - BPR)?",
        opciones: { A: "Hacer pequeños ajustes incrementales a un proceso.", B: "El rediseño radical y fundamental de los procesos de negocio para lograr mejoras dramáticas.", C: "Un sinónimo de Ingeniería Inversa.", D: "Comprar software nuevo sin cambiar el proceso." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Acuñada por Hammer y Champy, la Reingeniería (BPR) es lo opuesto a la mejora incremental. Es 'empezar de cero' y cuestionar todo el proceso para lograr saltos cuánticos en rendimiento.",
        unidad: 3, orden: 51, subtema: "3.3 Reingeniería", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "La Reingeniería se enfoca en rediseñar los procesos alrededor de ________, en lugar de ________.",
        opciones: { A: "Tecnología / Personas.", B: "Resultados (flujos de valor) / Tareas o funciones (silos).", C: "Gerentes / Empleados.", D: "Pequeñas mejoras / Grandes cambios." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "La BPR busca romper los silos departamentales. En lugar de optimizar 'Ventas' y luego 'Almacén', rediseña el proceso completo de 'Gestión de Pedido' (el resultado) de principio a fin.",
        unidad: 3, orden: 52, subtema: "3.3 Reingeniería", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "¿Cuál es un facilitador clave de la Reingeniería?",
        opciones: { A: "Mantener la tecnología antigua.", B: "El uso innovador de la Tecnología de la Información (TI) para habilitar nuevas formas de trabajar.", C: "Ignorar a los clientes.", D: "Evitar cualquier cambio en los roles de trabajo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "La BPR a menudo es habilitada por la TI. Por ejemplo, una base de datos compartida (TI) permite que múltiples áreas trabajen en paralelo en un pedido (proceso), en lugar de secuencialmente.",
        unidad: 3, orden: 53, subtema: "3.3 Reingeniería", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "El enfoque de 'borrón y cuenta nueva' (clean slate) de la Reingeniería es riesgoso porque:",
        opciones: { A: "Es demasiado lento y gradual.", B: "Puede ignorar el conocimiento y la cultura existente, generando alta resistencia al cambio.", C: "Rara vez utiliza tecnología.", D: "Solo se aplica a procesos de soporte." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Al ser tan radical, la BPR puede ser muy disruptiva, generar miedo e incertidumbre en la organización, y fracasar si no se maneja adecuadamente el aspecto socio-técnico (la gestión del cambio).",
        unidad: 3, orden: 54, subtema: "3.3 Reingeniería", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    {
        pregunta: "BPR (Reingeniería) se diferencia de BPM (Gestión de Procesos) en que:",
        opciones: { A: "BPR es un proyecto radical y de una sola vez; BPM es una disciplina continua de gestión y mejora.", B: "BPM es radical y BPR es continuo.", C: "BPR no usa modelado y BPM sí.", D: "No hay diferencia, son lo mismo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "BPR es un 'big bang', un proyecto con inicio y fin para un rediseño radical. BPM (Business Process Management) es la disciplina de gestionar *todos* los procesos de forma *continua*, lo cual puede incluir BPR o mejora incremental.",
        unidad: 3, orden: 55, subtema: "3.3 Reingeniería", tituloUnidad: "Implementación y tratamiento de los procesos"
    },
    // --- UNIDAD IV. Modelos y metodologías para procesos ---
    {
        pregunta: "¿Qué es un 'Modelo de Procesos' en el contexto de esta unidad?",
        opciones: { A: "Un diagrama BPMN específico de una empresa.", B: "Un marco de referencia (framework) genérico que describe 'qué' procesos debería tener una organización.", C: "Una persona que modela procesos.", D: "Un software de simulación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Un modelo o marco de referencia de procesos (como ISO 9000, CMMI) es un 'mapa' genérico y estandarizado de buenas prácticas y procesos que una organización puede adoptar o usar como guía.",
        unidad: 4, orden: 56, subtema: "4.1 Modelo de Procesos", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de adoptar un 'Modelo de Procesos' estándar?",
        opciones: { A: "Evita la necesidad de pensar y adaptar el modelo a la empresa.", B: "Proporciona un lenguaje común y un conjunto de 'buenas prácticas' probadas por la industria.", C: "Garantiza que la empresa ganará más dinero.", D: "Es gratis y fácil de implementar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Adoptar un modelo estándar (como CMMI) permite a una organización comparar sus procesos con los de la industria, identificar brechas y seguir un camino probado para la mejora (madurez).",
        unidad: 4, orden: 57, subtema: "4.1 Modelo de Procesos", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "Un 'marco de referencia' (framework) de procesos como CMMI o ISO 9000, típicamente:",
        opciones: { A: "Dice exactamente *cómo* implementar cada paso del proceso.", B: "Define *qué* se debe hacer (objetivos y prácticas), pero deja el *cómo* (la implementación) a cada organización.", C: "Es un software que se instala.", D: "Solo aplica a empresas de Estados Unidos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Estos modelos son prescriptivos en el 'qué' (ej. 'Debe existir un proceso de gestión de requisitos') pero no en el 'cómo' (no dicen qué software usar o cómo debe ser el formulario).",
        unidad: 4, orden: 58, subtema: "4.1 Modelo de Procesos", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "La 'Arquitectura de Procesos' de una empresa es:",
        opciones: { A: "El edificio donde trabajan los analistas de procesos.", B: "El diagrama BPMN de un solo proceso.", C: "El modelo jerárquico que muestra todos los procesos de la organización y sus relaciones (estratégicos, misionales, soporte).", D: "La lista de herramientas CASE utilizadas." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "La Arquitectura o Mapa de Procesos es la visión de más alto nivel. Muestra la estructura completa de los macro-procesos de la empresa y cómo se conectan entre sí.",
        unidad: 4, orden: 59, subtema: "4.1 Modelo de Procesos", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "Implementar un modelo de procesos estándar requiere un esfuerzo de:",
        opciones: { A: "GAP Analysis (Análisis de Brechas).", B: "Ingeniería Inversa.", C: "Solo Reingeniería.", D: "Solo documentación 'As-Is'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "El 'GAP Analysis' compara los procesos actuales ('As-Is') de la empresa contra lo que exige el modelo estándar (ej. CMMI Nivel 3). Las diferencias ('gaps' o brechas) son lo que la empresa debe implementar.",
        unidad: 4, orden: 60, subtema: "4.1 Modelo de Procesos", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "¿Cuál es el enfoque principal de la familia de normas ISO 9000?",
        opciones: { A: "La gestión ambiental (ISO 14000).", B: "La seguridad de la información (ISO 27000).", C: "La Gestión de la Calidad, enfocada en la satisfacción del cliente y la mejora continua.", D: "El desarrollo de software (CMMI)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "ISO 9000 (específicamente 9001) es el estándar global para implementar un Sistema de Gestión de la Calidad (SGC), basado en principios como el enfoque al cliente, el liderazgo y el enfoque a procesos.",
        unidad: 4, orden: 61, subtema: "4.2 Modelos genéricos de proceso: ISO 9000, CMM", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "El 'Ciclo PDCA' (Plan-Do-Check-Act) es fundamental en ISO 9000 y se refiere a:",
        opciones: { A: "Un modelo de desarrollo de software.", B: "Una filosofía de mejora continua: Planificar, Hacer (implementar), Verificar (medir) y Actuar (corregir).", C: "La estructura organizacional requerida.", D: "Un tipo de auditoría financiera." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El ciclo PDCA (o Círculo de Deming) es el motor de la mejora continua en ISO 9000. Se planifica una mejora, se implementa, se verifican los resultados y se actúa para estandarizarla o corregirla.",
        unidad: 4, orden: 62, subtema: "4.2 Modelos genéricos de proceso: ISO 9000, CMM", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "¿Qué es CMM (Capability Maturity Model), el predecesor de CMMI?",
        opciones: { A: "Un estándar de calidad de productos.", B: "Un modelo para medir la madurez de los procesos de desarrollo de software de una organización.", C: "Una metodología ágil como Scrum.", D: "Un lenguaje de modelado como BPMN." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "CMM fue creado por el SEI (Software Engineering Institute) para evaluar y mejorar la capacidad (madurez) de las organizaciones que desarrollan software, clasificándolas en 5 niveles.",
        unidad: 4, orden: 63, subtema: "4.2 Modelos genéricos de proceso: ISO 9000, CMM", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "En CMM, el Nivel 1 (Inicial) se caracteriza por tener procesos:",
        opciones: { A: "Optimizados y en mejora continua.", B: "Definidos y estandarizados.", C: "Gestionados y medidos.", D: "Caóticos, impredecibles y dependientes de 'héroes' individuales." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "El Nivel 1 (Inicial o Caótico) es la ausencia de procesos definidos. El éxito depende del esfuerzo heroico de las personas, no de un proceso estable y repetible.",
        unidad: 4, orden: 64, subtema: "4.2 Modelos genéricos de proceso: ISO 9000, CMM", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "En CMM, el Nivel 3 (Definido) significa que la organización:",
        opciones: { A: "Aún es caótica.", B: "Tiene procesos definidos, estandarizados y documentados a nivel organizacional, y se usa un proceso 'a medida' para cada proyecto.", C: "Solo mide los procesos, pero no los define.", D: "Está en optimización constante basada en métricas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "En el Nivel 2 (Repetible) se gestionan los proyectos. En el Nivel 3 (Definido), la organización tiene un conjunto de procesos *estándar* de ingeniería y gestión, que se adaptan a cada proyecto.",
        unidad: 4, orden: 65, subtema: "4.2 Modelos genéricos de proceso: ISO 9000, CMM", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "¿Qué es MoProSoft (Modelo de Procesos para la Industria de Software)?",
        opciones: { A: "Un estándar internacional de hardware.", B: "Un modelo de procesos desarrollado en México (NYCE) orientado a pequeñas y medianas empresas (PyMEs) de software.", C: "Un sinónimo de CMMI.", D: "Una herramienta CASE." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "MoProSoft (ahora parte de la norma NMX-I-059-NYCE) fue creado en México para proveer un modelo de procesos más accesible y ligero que CMMI, enfocado a las necesidades de las PyMEs.",
        unidad: 4, orden: 66, subtema: "4.3 Modelos de procesos para software: MoProSoft", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "MoProSoft divide los procesos en tres categorías principales:",
        opciones: { A: "Fácil, Medio, Difícil.", B: "Alta Dirección, Gerencia, Operación.", C: "Hardware, Software, Firmware.", D: "Entrada, Proceso, Salida." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El modelo estructura sus procesos en tres categorías: Alta Dirección (ej. Gestión de Negocio), Gerencia (ej. Gestión de Proyectos) y Operación (ej. Desarrollo y Mantenimiento de Software).",
        unidad: 4, orden: 67, subtema: "4.3 Modelos de procesos para software: MoProSoft", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "El proceso de 'Administración de Proyectos Específicos' en MoProSoft (categoría de Gerencia) es similar a qué área de CMMI?",
        opciones: { A: "Gestión de Configuración.", B: "Gestión de Requisitos.", C: "Planificación y Seguimiento de Proyectos (PP y PMC).", D: "Verificación y Validación." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Este proceso de MoProSoft cubre las actividades de planificar, monitorear y controlar un proyecto de software, lo cual es análogo a las Áreas de Proceso (PA) de Project Planning y Project Monitoring and Control de CMMI.",
        unidad: 4, orden: 68, subtema: "4.3 Modelos de procesos para software: MoProSoft", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "Una ventaja de MoProSoft sobre CMMI para una PyME es:",
        opciones: { A: "Que es más complejo y costoso.", B: "Que está diseñado para ser más ágil, menos burocrático y más fácil de adoptar por equipos pequeños.", C: "Que solo sirve para empresas grandes.", D: "Que garantiza Nivel 5 de madurez." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "MoProSoft fue concebido como una alternativa más ligera, buscando un buen nivel de madurez (similar a CMMI Nivel 2-3) pero con una estructura de procesos más integrada y menos compleja, ideal para PyMEs.",
        unidad: 4, orden: 69, subtema: "4.3 Modelos de procesos para software: MoProSoft", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "La norma NMX-I-059-NYCE (basada en MoProSoft) es:",
        opciones: { A: "Una norma voluntaria mexicana (NMX) para la industria de software.", B: "Una norma oficial obligatoria (NOM).", C: "Un estándar de ISO.", D: "Un modelo de hardware." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Es una Norma Mexicana (NMX), que son de aplicación voluntaria, a diferencia de las Normas Oficiales Mexicanas (NOM) que son obligatorias. Sirve para certificar la calidad de los procesos de desarrollo.",
        unidad: 4, orden: 70, subtema: "4.3 Modelos de procesos para software: MoProSoft", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "¿Qué es CMMI (Capability Maturity Model Integration)?",
        opciones: { A: "Una versión antigua de CMM.", B: "Un modelo que integra diferentes disciplinas (Software, Sistemas, Hardware) en un solo marco de mejora de madurez.", C: "Una metodología ágil para desarrollo rápido.", D: "Un estándar de gestión de calidad como ISO 9000." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "CMMI es la evolución de CMM. 'Integración' (Integration) es la palabra clave, ya que unifica múltiples modelos (CMM-SW, CMM-SE, etc.) en un solo framework coherente.",
        unidad: 4, orden: 71, subtema: "4.4 Modelo de mejora de procesos: CMMI", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "CMMI define 'Niveles de Madurez' (staged) y 'Niveles de Capacidad' (continuous). ¿Cuántos Niveles de Madurez existen?",
        opciones: { A: "3 (Inicial, Gestionado, Optimizado).", B: "5 (Inicial, Gestionado, Definido, Cuantitativamente Gestionado, Optimizado).", C: "4 (Básico, Intermedio, Avanzado, Experto).", D: "No define niveles." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El modelo de representación por etapas (staged) define 5 niveles de madurez organizacional: 1. Inicial, 2. Gestionado, 3. Definido, 4. Gestionado Cuantitativamente, 5. Optimizado.",
        unidad: 4, orden: 72, subtema: "4.4 Modelo de mejora de procesos: CMMI", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "En CMMI, ¿cuál es la diferencia clave entre el Nivel 3 (Definido) y el Nivel 4 (Cuantitativamente Gestionado)?",
        opciones: { A: "El Nivel 3 es caótico y el 4 es definido.", B: "En el Nivel 4, la organización gestiona los procesos usando estadísticas y métricas cuantitativas.", C: "El Nivel 3 usa métricas y el 4 no.", D: "No hay Nivel 4, solo Nivel 5." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "En el Nivel 3 se tienen procesos estándar. En el Nivel 4, se da un salto cualitativo al empezar a medir *cuantitativamente* (estadísticamente) el rendimiento de los procesos y sub-procesos clave.",
        unidad: 4, orden: 73, subtema: "4.4 Modelo de mejora de procesos: CMMI", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "El Nivel 5 (Optimizado) de CMMI se enfoca en:",
        opciones: { A: "Lograr el Nivel 4.", B: "La mejora continua y proactiva de los procesos, basada en el análisis cuantitativo de causas raíz.", C: "Documentar los procesos por primera vez.", D: "Gestionar los proyectos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "En el Nivel 5, la organización no solo mide (Nivel 4), sino que usa esa información para entender las causas raíz de la variación y optimizar proactivamente los procesos, buscando la innovación.",
        unidad: 4, orden: 74, subtema: "4.4 Modelo de mejora de procesos: CMMI", tituloUnidad: "Modelos y metodologías para procesos"
    },
    {
        pregunta: "Una 'Área de Proceso' (PA - Process Area) en CMMI (ej. 'Gestión de Requisitos') es:",
        opciones: { A: "Un departamento de la empresa.", B: "Un conjunto de prácticas relacionadas que, al implementarse, logran un objetivo específico.", C: "Un nivel de madurez.", D: "Un software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "CMMI se compone de Áreas de Proceso (PAs). Cada PA (como REQM, PP, SAM) agrupa un conjunto de Metas y Prácticas Específicas y Genéricas que deben cumplirse.",
        unidad: 4, orden: 75, subtema: "4.4 Modelo de mejora de procesos: CMMI", tituloUnidad: "Modelos y metodologías para procesos"
    },
    // --- UNIDAD V. Casos de Estudio ---
    {
        pregunta: "Un ejemplo de 'proceso industrial' clave es:",
        opciones: { A: "La gestión de redes sociales.", B: "La 'Cadena de Suministro' (Supply Chain Management).", C: "El desarrollo de software ágil.", D: "El proceso de facturación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Los procesos industriales (manufactura, producción) se centran en la transformación física de materias primas. La Cadena de Suministro (logística, almacén, producción) es un macro-proceso industrial fundamental.",
        unidad: 5, orden: 76, subtema: "5.1 Procesos industriales", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "La metodología 'Lean Manufacturing' es un caso de estudio en procesos industriales que se enfoca en:",
        opciones: { A: "Maximizar la burocracia.", B: "La eliminación de 'desperdicios' (Muda) en el proceso productivo.", C: "Implementar CMMI Nivel 5.", D: "Aumentar los inventarios." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Lean (originado en Toyota) es una filosofía de mejora de procesos centrada en identificar y eliminar todo aquello que no agrega valor al cliente (ej. esperas, inventario excesivo, transporte innecesario).",
        unidad: 5, orden: 77, subtema: "5.1 Procesos industriales", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "'Six Sigma' es un enfoque de mejora de procesos industriales que utiliza:",
        opciones: { A: "Herramientas estadísticas (como DMAIC) para reducir drásticamente la variabilidad y los defectos.", B: "Solo la intuición de los gerentes.", C: "Reingeniería radical (BPR).", D: "Desarrollo de software." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Six Sigma es un caso de estudio de proceso de calidad altamente disciplinado, que usa datos y análisis estadístico (ciclo DMAIC: Definir, Medir, Analizar, Mejorar, Controlar) para lograr procesos casi perfectos (3.4 defectos por millón).",
        unidad: 5, orden: 78, subtema: "5.1 Procesos industriales", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "La 'Automatización Industrial' (ej. uso de robots en una línea de ensamblaje) es un ejemplo de:",
        opciones: { A: "Ingeniería Inversa.", B: "Implementación de un proceso 'To-Be' habilitado por tecnología.", C: "Un proceso puramente administrativo.", D: "Un modelo CMM." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "En un caso de estudio industrial, reemplazar una tarea manual repetitiva (As-Is) por un robot (To-Be) es un claro ejemplo de ingeniería de procesos (mejora o reingeniería) habilitada por tecnología.",
        unidad: 5, orden: 79, subtema: "5.1 Procesos industriales", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "Un 'Cuello de Botella' (Bottleneck) en un proceso industrial es:",
        opciones: { A: "La parte más rápida del proceso.", B: "El cliente final.", C: "La actividad o recurso que limita la capacidad total del proceso (el eslabón más débil).", D: "Un documento de la norma ISO 9000." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Identificar y gestionar los cuellos de botella (Teoría de las Restricciones) es un caso de estudio clave en procesos industriales, ya que cualquier mejora fuera del cuello de botella no aumentará la salida total.",
        unidad: 5, orden: 80, subtema: "5.1 Procesos industriales", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "Un ejemplo clásico de 'proceso administrativo' que se beneficia de la reingeniería es:",
        opciones: { A: "La soldadura de piezas en una fábrica.", B: "El proceso de 'Cuentas por Pagar' (Procure-to-Pay).", C: "El diseño de un microchip.", D: "La transmisión de datos por fibra óptica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Procesos como 'Cuentas por Pagar', 'Gestión de Pedidos' o 'Reembolso de Gastos' son procesos administrativos clásicos, a menudo transversales, que suelen estar llenos de pasos manuales y burocracia, siendo candidatos ideales para la mejora.",
        unidad: 5, orden: 81, subtema: "5.2 Procesos administrativos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "¿Qué es 'RPA' (Robotic Process Automation) en el contexto de procesos administrativos?",
        opciones: { A: "Un robot físico que organiza papeles.", B: "Un software ('bot') que imita las acciones humanas en una interfaz de usuario para automatizar tareas repetitivas.", C: "Un modelo CMMI.", D: "Un proceso industrial." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "RPA es un caso de estudio de automatización muy usado en procesos administrativos. El 'bot' de software puede 'leer' un correo, abrir Excel, copiar datos en un sistema SAP y enviar un reporte, todo sin intervención humana.",
        unidad: 5, orden: 82, subtema: "5.2 Procesos administrativos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "El rediseño de un proceso administrativo 'Solicitud de Vacaciones' (As-Is: formulario en papel, 5 firmas) a un (To-Be: app móvil, aprobación con un clic) es un ejemplo de:",
        opciones: { A: "Automatización industrial.", B: "Ingeniería de procesos enfocada en la eficiencia y la experiencia del empleado.", C: "Ingeniería Inversa.", D: "Un proceso de comunicación de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Este es un caso de estudio típico de ingeniería de procesos administrativos, donde se eliminan pasos que no agregan valor (firmas innecesarias) y se usa la tecnología (app) para agilizar el flujo.",
        unidad: 5, orden: 83, subtema: "5.2 Procesos administrativos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "Un 'Workflow' (flujo de trabajo) en un sistema de gestión documental es un caso de estudio de:",
        opciones: { A: "Un proceso administrativo automatizado.", B: "Un proceso industrial.", C: "Un proceso de software (desarrollo).", D: "Un modelo ISO 9000." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Los sistemas de 'workflow' (flujo de trabajo) son la implementación tecnológica de un proceso administrativo (ej. 'Revisar y Aprobar un Contrato'), guiando el documento digital a través de los roles y tareas definidas.",
        unidad: 5, orden: 84, subtema: "5.2 Procesos administrativos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "La 'Burocracia' (reglas excesivas, lentitud) es un problema común en los procesos administrativos que la ingeniería de procesos busca:",
        opciones: { A: "Aumentar.", B: "Ignorar.", C: "Reducir o eliminar, enfocándose en la eficiencia y el valor.", D: "Documentar con BPMN." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "El análisis de procesos administrativos (como en el sector público) a menudo se enfoca en cuestionar reglas y pasos históricos ('siempre se ha hecho así') para simplificar y agilizar el servicio.",
        unidad: 5, orden: 85, subtema: "5.2 Procesos administrativos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "Las metodologías 'Ágiles' (como Scrum o Kanban) son un caso de estudio de:",
        opciones: { A: "Procesos de software iterativos e incrementales.", B: "Procesos industriales rígidos.", C: "Procesos administrativos tradicionales.", D: "Modelos CMM Nivel 1." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "El desarrollo Ágil es un enfoque de proceso de software que contrasta con el modelo tradicional en 'cascada'. Se basa en ciclos cortos (sprints), entregas frecuentes y adaptación al cambio.",
        unidad: 5, orden: 86, subtema: "5.3 Procesos de software", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "El 'Modelo en Cascada' (Waterfall) es un caso de estudio de un proceso de software:",
        opciones: { A: "Iterativo y flexible.", B: "Secuencial y rígido (Análisis -> Diseño -> Código -> Pruebas).", C: "Caótico (CMM Nivel 1).", D: "Usado solo para procesos administrativos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El modelo en cascada es el enfoque clásico, donde cada fase debe completarse antes de iniciar la siguiente. Es un proceso muy estructurado pero poco flexible a cambios en los requisitos.",
        unidad: 5, orden: 87, subtema: "5.3 Procesos de software", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "¿Qué es 'DevOps' como caso de estudio de proceso de software?",
        opciones: { A: "Un lenguaje de programación.", B: "Una cultura y conjunto de prácticas que integran los procesos de Desarrollo (Dev) y Operaciones (Ops).", C: "Un sinónimo de Scrum.", D: "Un proceso industrial." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "DevOps busca romper el silo entre los equipos que 'construyen' el software y los que lo 'operan'. Integra sus procesos mediante automatización (CI/CD) para entregar software más rápido y con mayor fiabilidad.",
        unidad: 5, orden: 88, subtema: "5.3 Procesos de software", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "El proceso de 'Gestión de la Configuración de Software' (SCM) se encarga de:",
        opciones: { A: "Escribir el código fuente.", B: "Controlar las versiones del código, gestionar los cambios y asegurar la integridad del software.", C: "Atender a los clientes.", D: "Formatear los computadores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "SCM (un área de proceso clave en CMMI) es un proceso de soporte fundamental en el desarrollo de software, que gestiona el control de cambios y versiones (ej. usando herramientas como Git).",
        unidad: 5, orden: 89, subtema: "5.3 Procesos de software", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "El 'Proceso Unificado Racional' (RUP - Rational Unified Process) es un caso de estudio de:",
        opciones: { A: "Un proceso de software iterativo, centrado en UML y 4 fases (Inicio, Elaboración, Construcción, Transición).", B: "Un proceso Ágil como Scrum.", C: "Un proceso industrial.", D: "Un proceso administrativo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "RUP fue un intento de crear un proceso de desarrollo más disciplinado que el 'caos', pero más flexible que 'cascada'. Es iterativo (como ágil) pero más prescriptivo y documental (más pesado).",
        unidad: 5, orden: 90, subtema: "5.3 Procesos de software", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "El 'Modelo OSI' (Open Systems Interconnection) es un caso de estudio de:",
        opciones: { A: "Un proceso de software.", B: "Un modelo conceptual de 7 capas que estandariza los procesos de comunicación de datos en una red.", C: "Un proceso industrial.", D: "Un modelo de madurez CMM." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "El Modelo OSI es un marco de referencia (como CMMI para software) que define 7 capas de procesos (Física, Enlace, Red, Transporte, Sesión, Presentación, Aplicación) para la comunicación de datos.",
        unidad: 5, orden: 91, subtema: "5.4 Procesos de comunicación de datos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "El protocolo 'TCP/IP' es un caso de estudio de un conjunto de protocolos que implementan procesos de las capas:",
        opciones: { A: "Física y de Enlace.", B: "Transporte (TCP) y Red (IP).", C: "Aplicación y Presentación.", D: "No se relaciona con el modelo OSI." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "TCP/IP es el conjunto de protocolos de Internet. IP (Protocolo de Internet) se encarga del proceso de enrutamiento (Capa de Red OSI), y TCP (Protocolo de Control de Transmisión) gestiona el proceso de entrega fiable (Capa de Transporte OSI).",
        unidad: 5, orden: 92, subtema: "5.4 Procesos de comunicación de datos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "El proceso de 'Handover' (o Handoff) en telefonía móvil es un caso de estudio que gestiona:",
        opciones: { A: "La facturación de la llamada.", B: "La transferencia de una llamada de una torre de celular (antena) a otra sin que se corte.", C: "La instalación de la tarjeta SIM.", D: "El desarrollo del software del teléfono." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "El 'Handover' es un proceso de comunicación de datos crítico en redes móviles, que asegura la continuidad del servicio (la llamada) mientras el usuario se mueve entre diferentes celdas.",
        unidad: 5, orden: 93, subtema: "5.4 Procesos de comunicación de datos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "En la comunicación de datos, el proceso de 'Encapsulación' se refiere a:",
        opciones: { A: "Ocultar los datos al usuario.", B: "Añadir información de control (encabezados) a los datos a medida que 'bajan' por las capas del modelo OSI.", C: "Comprimir el archivo de datos.", D: "Eliminar las capas del modelo OSI." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Es un proceso fundamental. La capa de Aplicación entrega datos, la de Transporte le añade un encabezado (TCP), la de Red le añade otro (IP), y la de Enlace otro (Ethernet), creando 'paquetes' anidados.",
        unidad: 5, orden: 94, subtema: "5.4 Procesos de comunicación de datos", tituloUnidad: "Casos de Estudio"
    },
    {
        pregunta: "Un 'Firewall' implementa un proceso de comunicación de datos enfocado en:",
        opciones: { A: "Acelerar la conexión a internet.", B: "La 'Seguridad', filtrando el tráfico de red basado en un conjunto de reglas.", C: "Gestionar el correo electrónico.", D: "El desarrollo de software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Un firewall es un dispositivo o software que ejecuta un proceso de control de acceso, inspeccionando los paquetes (en la capa de Red y Transporte) y decidiendo si los bloquea o permite, según las políticas de seguridad.",
        unidad: 5, orden: 95, subtema: "5.4 Procesos de comunicación de datos", tituloUnidad: "Casos de Estudio"
    }
];


