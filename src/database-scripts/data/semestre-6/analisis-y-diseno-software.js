// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_ANALISIS_DISENO_SOFTWARE = "analisis-y-diseno-software";

// --- 🤖 PREGUNTAS DE ADMINISTRACIÓN DE SISTEMAS OPERATIVOS ---
export const preguntasAnalisisDisenoSoftware = [
    // --- UNIDAD 1: Lenguaje Unificado de Modelado (UML) ---
    // 1.1. El Lenguaje Unificado de Modelado (UML)
    {
        pregunta: "¿Qué es UML (Unified Modeling Language)?",
        opciones: { A: "Una metodología de desarrollo ágil.", B: "Un lenguaje de programación orientado a objetos.", C: "Un lenguaje estándar visual para especificar, visualizar, construir y documentar los artefactos de un sistema de software.", D: "Un software de base de datos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. UML no es un lenguaje de programación ni una metodología (no te dice 'cómo' trabajar), es un lenguaje de modelado (te da los símbolos para dibujar el plano).",
        unidad: 1, orden: 1, subtema: "1.1. El Lenguaje Unificado de Modelado (UML)", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de usar UML en un proyecto?",
        opciones: { A: "Hacer que el código corra más rápido.", B: "Proporcionar un vocabulario común y visual para la comunicación entre desarrolladores, clientes y arquitectos.", C: "Reemplazar al código fuente.", D: "Eliminar la necesidad de documentación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Su mayor valor es la comunicación: permite que todos entiendan la estructura y comportamiento del sistema antes de escribir código.",
        unidad: 1, orden: 2, subtema: "1.1. El Lenguaje Unificado de Modelado (UML)", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "UML nació de la unificación de los métodos de tres autores famosos (los 'Tres Amigos'). ¿Quiénes son?",
        opciones: { A: "Jobs, Wozniak, Gates.", B: "Booch, Rumbaugh y Jacobson.", C: "Ritchie, Thompson, Kernighan.", D: "Turing, Von Neumann, Lovelace." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Grady Booch, James Rumbaugh y Ivar Jacobson unieron sus métodos (OMT, Booch, OOSE) en los 90s para crear UML.",
        unidad: 1, orden: 3, subtema: "1.1. El Lenguaje Unificado de Modelado (UML)", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Es UML dependiente de un lenguaje de programación específico?",
        opciones: { A: "Sí, solo funciona para Java.", B: "Sí, solo para C++.", C: "No, es independiente del lenguaje, aunque se mapea muy bien a lenguajes orientados a objetos.", D: "Solo funciona para Python." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Puedes modelar en UML y luego implementar el sistema en Java, C#, Python o cualquier otro lenguaje OO.",
        unidad: 1, orden: 4, subtema: "1.1. El Lenguaje Unificado de Modelado (UML)", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Qué es un 'artefacto' en el contexto de UML?",
        opciones: { A: "Un error en el diagrama.", B: "Cualquier pieza de información producida durante el desarrollo (documentos, modelos, código, diagramas).", C: "Una reliquia antigua.", D: "Un virus." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. UML se usa para documentar estos artefactos. Un diagrama de clases es un artefacto, el código fuente generado es otro.",
        unidad: 1, orden: 5, subtema: "1.1. El Lenguaje Unificado de Modelado (UML)", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    // 1.2. UML en las diferentes etapas del proceso de desarrollo
    {
        pregunta: "¿Qué diagrama UML es fundamental en la etapa de 'Especificación de Requerimientos'?",
        opciones: { A: "Diagrama de Clases.", B: "Diagrama de Casos de Uso.", C: "Diagrama de Despliegue.", D: "Diagrama de Componentes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Casos de Uso capturan los requisitos funcionales desde la perspectiva del usuario (actores) y qué hace el sistema.",
        unidad: 1, orden: 6, subtema: "1.2. UML en las diferentes etapas", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "En la etapa de 'Diseño' (arquitectura), ¿qué diagrama se usa para modelar la estructura estática de las clases y sus relaciones?",
        opciones: { A: "Diagrama de Secuencia.", B: "Diagrama de Clases.", C: "Diagrama de Actividad.", D: "Diagrama de Casos de Uso." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El diagrama de clases es el corazón del diseño OO, mostrando atributos, métodos y relaciones (herencia, asociación).",
        unidad: 1, orden: 7, subtema: "1.2. UML en las diferentes etapas", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Cómo ayuda UML en la etapa de 'Construcción' (Codificación)?",
        opciones: { A: "No ayuda.", B: "Permite la 'Ingeniería Directa' (generar esqueletos de código a partir de diagramas) y la 'Ingeniería Inversa' (generar diagramas desde el código).", C: "Compila el código.", D: "Prueba el software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Herramientas CASE permiten transformar los modelos visuales en código real, ahorrando tiempo y manteniendo coherencia.",
        unidad: 1, orden: 8, subtema: "1.2. UML en las diferentes etapas", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Qué diagrama es útil para modelar el flujo de trabajo o la lógica de un negocio antes de programar?",
        opciones: { A: "Diagrama de Actividad.", B: "Diagrama de Objetos.", C: "Diagrama de Paquetes.", D: "Diagrama de Despliegue." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El diagrama de actividad es similar a un diagrama de flujo y es excelente para modelar procesos de negocio o algoritmos complejos.",
        unidad: 1, orden: 9, subtema: "1.2. UML en las diferentes etapas", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "Para modelar cómo se distribuye el software en el hardware físico (servidores, nodos), ¿qué diagrama se usa?",
        opciones: { A: "Diagrama de Clases.", B: "Diagrama de Secuencia.", C: "Diagrama de Despliegue (Deployment).", D: "Diagrama de Estado." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El diagrama de despliegue muestra la arquitectura física: qué artefacto de software corre en qué nodo de hardware.",
        unidad: 1, orden: 10, subtema: "1.2. UML en las diferentes etapas", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    // 1.3. Los diagramas UML (Estructurales y de Comportamiento)
    {
        pregunta: "¿Cómo se clasifican principalmente los diagramas de UML 2.x?",
        opciones: { A: "Fáciles y Difíciles.", B: "Diagramas Estructurales y Diagramas de Comportamiento.", C: "Diagramas de Código y de Base de Datos.", D: "Diagramas de Usuario y de Servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Estructurales (muestran la forma estática del sistema) y de Comportamiento (muestran cómo funciona o cambia dinámicamente).",
        unidad: 1, orden: 11, subtema: "1.3. Los diagramas UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Cuál de los siguientes es un Diagrama Estructural?",
        opciones: { A: "Diagrama de Secuencia.", B: "Diagrama de Casos de Uso.", C: "Diagrama de Clases.", D: "Diagrama de Estado." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El diagrama de clases muestra la estructura estática (qué cosas existen y cómo se relacionan), no qué sucede en el tiempo.",
        unidad: 1, orden: 12, subtema: "1.3. Los diagramas UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Qué muestran los 'Diagramas de Interacción' (un subtipo de comportamiento)?",
        opciones: { A: "La jerarquía de herencia.", B: "Cómo los objetos se comunican entre sí (mensajes) para lograr un objetivo.", C: "La instalación física.", D: "El menú del sistema." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Incluyen el Diagrama de Secuencia y el de Comunicación (antes Colaboración). Muestran el intercambio de mensajes en el tiempo.",
        unidad: 1, orden: 13, subtema: "1.3. Los diagramas UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Qué representa un 'Diagrama de Máquina de Estados'?",
        opciones: { A: "Los estados geográficos donde se vende el software.", B: "La secuencia de estados por los que pasa un objeto en respuesta a eventos a lo largo de su vida.", C: "La estructura de la base de datos.", D: "El flujo de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es vital para modelar el ciclo de vida de objetos complejos (ej. una Orden de Compra: Creada -> Pagada -> Enviada -> Entregada).",
        unidad: 1, orden: 14, subtema: "1.3. Los diagramas UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Cuál es la diferencia entre un Diagrama de Secuencia y uno de Comunicación?",
        opciones: { A: "No hay diferencia.", B: "El de Secuencia enfatiza el orden temporal de los mensajes; el de Comunicación enfatiza la organización estructural de los objetos que interactúan.", C: "El de Secuencia es estructural.", D: "El de Comunicación es para redes." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Ambos muestran la misma información (interacción), pero el de Secuencia es mejor para ver el 'cuándo' y el de Comunicación para ver el 'quién con quién'.",
        unidad: 1, orden: 15, subtema: "1.3. Los diagramas UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    // 1.4. La adopción de UML en la ingeniería de software
    {
        pregunta: "¿Por qué es beneficioso adoptar UML en una organización de desarrollo?",
        opciones: { A: "Porque es obligatorio por ley.", B: "Reduce la ambigüedad, facilita la detección temprana de errores de diseño y sirve como documentación duradera.", C: "Porque hace que programar sea innecesario.", D: "Para aumentar el costo del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Detectar un error en un diagrama (papel) es infinitamente más barato que detectarlo cuando el sistema ya está programado.",
        unidad: 1, orden: 16, subtema: "1.4. La adopción de UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Qué es una herramienta CASE (Computer-Aided Software Engineering) en relación con UML?",
        opciones: { A: "Una caja para la computadora.", B: "Software que permite dibujar diagramas UML, validar su consistencia y, a menudo, generar código automáticamente.", C: "Un antivirus.", D: "Un compilador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Herramientas como Enterprise Architect, StarUML o Visual Paradigm son ejemplos de herramientas CASE.",
        unidad: 1, orden: 17, subtema: "1.4. La adopción de UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿Cuál es una crítica común o desafío en la adopción de UML?",
        opciones: { A: "Que es demasiado simple.", B: "La 'parálisis por análisis' (pasar demasiado tiempo modelando y no programando) y mantener los diagramas sincronizados con el código.", C: "Que no tiene colores.", D: "Que nadie lo conoce." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El riesgo es sobre-documentar. Si el código cambia y el diagrama no se actualiza, la documentación se vuelve inútil.",
        unidad: 1, orden: 18, subtema: "1.4. La adopción de UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "¿UML se usa en metodologías ágiles (como Scrum)?",
        opciones: { A: "Está prohibido.", B: "Sí, pero de forma ligera ('UML as a sketch'), usándolo solo cuando es necesario para aclarar partes complejas, no para documentar todo exhaustivamente.", C: "Es la base de Scrum.", D: "Solo para el Product Owner." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. En Agile, se valora el 'software funcionando sobre documentación extensiva', por lo que UML se usa selectivamente para comunicar, no como burocracia.",
        unidad: 1, orden: 19, subtema: "1.4. La adopción de UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    {
        pregunta: "UML es un estándar gestionado por...",
        opciones: { A: "Microsoft.", B: "Google.", C: "OMG (Object Management Group).", D: "W3C." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El OMG es el consorcio internacional que define y mantiene las especificaciones de UML.",
        unidad: 1, orden: 20, subtema: "1.4. La adopción de UML", tituloUnidad: "Lenguaje Unificado de Modelado (UML)"
    },
    // --- UNIDAD 2: Modelado y análisis de software ---
    // 2.1. Fundamentos de modelado
    {
        pregunta: "¿Qué es el principio de 'Abstracción' en el modelado?",
        opciones: { A: "Hacer dibujos abstractos.", B: "El proceso de filtrar los detalles irrelevantes para centrarse solo en las características esenciales de un problema.", C: "Dividir un problema en partes.", D: "Copiar el código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La abstracción permite manejar la complejidad ignorando detalles de bajo nivel para entender el 'big picture'.",
        unidad: 2, orden: 21, subtema: "2.1. Fundamentos de modelado", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es la 'Descomposición' (o 'Divide y Vencerás')?",
        opciones: { A: "Romper el software.", B: "La técnica de dividir un sistema complejo en partes más pequeñas y manejables (módulos, subsistemas).", C: "Unirse a otros equipos.", D: "Borrar archivos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es fundamental en ingeniería. Permite resolver problemas grandes resolviendo sus partes individuales.",
        unidad: 2, orden: 22, subtema: "2.1. Fundamentos de modelado", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es una 'Precondición' en el diseño por contrato?",
        opciones: { A: "Algo que sucede después de la función.", B: "Una condición que debe ser verdadera *antes* de que se llame a una operación o función para que esta funcione correctamente.", C: "Un error de compilación.", D: "Una variable global." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la responsabilidad del que llama (cliente). Si no se cumple la precondición, el comportamiento no está garantizado.",
        unidad: 2, orden: 23, subtema: "2.1. Fundamentos de modelado", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es una 'Postcondición'?",
        opciones: { A: "Lo que el sistema garantiza que será verdadero *después* de ejecutar una operación exitosamente.", B: "El código fuente.", C: "Una condición de error.", D: "Lo que pasa antes de iniciar." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es la promesa de la función: 'Si cumples mis precondiciones, yo te garantizo estas postcondiciones'.",
        unidad: 2, orden: 24, subtema: "2.1. Fundamentos de modelado", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es un 'Invariante' de clase?",
        opciones: { A: "Una variable que nunca cambia.", B: "Una condición que debe ser siempre verdadera para todas las instancias de una clase, antes y después de cualquier método público.", C: "Una constante matemática.", D: "Un método privado." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Define el estado válido del objeto (ej. 'saldo >= 0' en una cuenta bancaria). Si un método rompe el invariante, hay un bug.",
        unidad: 2, orden: 25, subtema: "2.1. Fundamentos de modelado", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es el 'Diseño por Contrato'?",
        opciones: { A: "Firmar papeles legales.", B: "Una metodología donde las relaciones entre clases se definen formalmente mediante precondiciones, postcondiciones e invariantes.", C: "Contratar programadores.", D: "Diseñar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Creado por Bertrand Meyer, establece derechos y obligaciones precisos para cada módulo de software.",
        unidad: 2, orden: 26, subtema: "2.1. Fundamentos de modelado", tituloUnidad: "Modelado y análisis de software"
    },
    // 2.2 Tipos de modelos
    {
        pregunta: "¿Qué describen los 'Modelos de Información' (o Estructurales)?",
        opciones: { A: "El movimiento de los datos.", B: "La estructura estática de los datos y sus relaciones (ej. Diagramas de Clase, ER).", C: "Cómo cambia el sistema con el tiempo.", D: "La interfaz de usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se enfocan en 'qué cosas' existen en el sistema y cómo se relacionan (ej. Un Cliente tiene muchas Facturas).",
        unidad: 2, orden: 27, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué describen los 'Modelos de Comportamiento'?",
        opciones: { A: "La base de datos.", B: "La estructura de archivos.", C: "La dinámica del sistema: cómo responde a eventos, cambios de estado e interacciones.", D: "El costo del proyecto." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Ejemplos son los diagramas de Estado, Secuencia y Actividad. Muestran el sistema en movimiento.",
        unidad: 2, orden: 28, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Para qué sirve un 'Diagrama de Estados' (Statechart)?",
        opciones: { A: "Para ver mapas geográficos.", B: "Para modelar el ciclo de vida de un objeto que cambia de comportamiento según su estado interno (ej. un pedido: Pendiente -> Enviado -> Entregado).", C: "Para modelar la base de datos.", D: "Para ver la red." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es vital para sistemas reactivos o con lógica de negocio compleja basada en estados.",
        unidad: 2, orden: 29, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es el 'Modelado de Dominio'?",
        opciones: { A: "Comprar un dominio .com.", B: "Crear un modelo conceptual de las entidades, atributos y reglas del 'mundo real' del problema, independiente del software.", C: "Modelar la red.", D: "Diseñar la interfaz." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Busca entender el negocio (ej. banca, medicina) antes de pensar en clases o bases de datos.",
        unidad: 2, orden: 30, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es el 'Modelado Empresarial' (Business Process Modeling)?",
        opciones: { A: "Hacer logos.", B: "Representar los flujos de trabajo, objetivos y procesos de la organización (ej. usando BPMN).", C: "Calcular nóminas.", D: "Modelar el hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se enfoca en cómo opera la empresa, no solo en el software. Ayuda a alinear la TI con el negocio.",
        unidad: 2, orden: 31, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "En sistemas embebidos, ¿qué aspecto es crítico modelar que no suele serlo en software de escritorio?",
        opciones: { A: "El color de la ventana.", B: "El tiempo real (timing), latencia y restricciones de hardware.", C: "La base de datos SQL.", D: "El nombre del usuario." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. En sistemas de tiempo real (ej. frenos ABS), el 'cuándo' ocurre una respuesta es tan importante como el 'qué'.",
        unidad: 2, orden: 32, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es el 'Análisis de Modos y Efectos de Falla' (FMEA)?",
        opciones: { A: "Un método para arreglar bugs.", B: "Una técnica sistemática para identificar posibles fallas en un diseño, sus causas y sus efectos.", C: "Un diagrama de clases.", D: "Una prueba de usuario." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un modelo de confiabilidad usado para prevenir riesgos antes de construir el sistema.",
        unidad: 2, orden: 33, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    // 2.3 Fundamentos de análisis
    {
        pregunta: "¿Qué se busca en el 'Análisis de la Forma' (o Integridad)?",
        opciones: { A: "Que el diagrama se vea bonito.", B: "Verificar que el modelo esté completo, sea consistente (sin contradicciones) y siga las reglas de sintaxis.", C: "Que el código compile.", D: "Que el cliente esté feliz." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Busca errores lógicos internos, como una clase hija que hereda de sí misma o un flujo sin fin.",
        unidad: 2, orden: 34, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es el 'Análisis Estático'?",
        opciones: { A: "Ejecutar el programa.", B: "Analizar el código o los modelos *sin* ejecutarlos (revisión de código, linters, verificación de tipos).", C: "Usar electricidad estática.", D: "Probar la interfaz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una técnica preventiva muy eficaz para encontrar defectos antes de las pruebas dinámicas.",
        unidad: 2, orden: 35, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es la 'Verificación de Modelos' (Model Checking)?",
        opciones: { A: "Mirar el diagrama.", B: "Una técnica automática formal que explora exhaustivamente todos los estados posibles de un modelo para asegurar que cumple ciertas propiedades (ej. no hay deadlocks).", C: "Corregir la ortografía.", D: "Hacer tests unitarios." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un método riguroso usado en sistemas críticos para probar matemáticamente que el sistema es correcto.",
        unidad: 2, orden: 36, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿En qué consiste el 'Análisis de Árbol de Fallas' (FTA)?",
        opciones: { A: "Plantar árboles.", B: "Un análisis deductivo (top-down) que empieza con un evento no deseado (falla) y busca todas las posibles causas raíces lógicas.", C: "Un diagrama de flujo.", D: "Un log de errores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a entender qué combinación de eventos (ej. fallo de disco Y fallo de backup) llevaría al fallo catastrófico.",
        unidad: 2, orden: 37, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué son los 'Métodos Formales' en ingeniería de software?",
        opciones: { A: "Usar traje y corbata.", B: "El uso de técnicas matemáticas rigurosas para especificar, desarrollar y verificar sistemas de software y hardware.", C: "Escribir comentarios formales.", D: "Usar UML." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Usan lógica matemática para *probar* que el software es correcto, a diferencia de las pruebas que solo muestran la presencia de errores.",
        unidad: 2, orden: 38, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué se entiende por 'Robustez' en el análisis?",
        opciones: { A: "Que el software pese mucho.", B: "La capacidad del sistema para funcionar correctamente o fallar de manera controlada ante entradas inválidas o condiciones imprevistas.", C: "Que sea rápido.", D: "Que tenga muchos colores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un sistema robusto no se 'crashea' ante el primer error del usuario.",
        unidad: 2, orden: 39, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "La diferencia entre Verificación y Validación es:",
        opciones: { A: "Son lo mismo.", B: "Verificación: ¿Estamos construyendo el producto correctamente? (cumple requisitos). Validación: ¿Estamos construyendo el producto correcto? (satisface al usuario).", C: "Verificación es manual, validación es automática.", D: "Validación es antes, verificación después." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Puedes verificar perfectamente un software (sin bugs) que nadie quiere usar (no validado).",
        unidad: 2, orden: 40, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    // 2.2.3 Modelado arquitectónico
    {
        pregunta: "¿Qué representa un 'Diagrama de Componentes'?",
        opciones: { A: "La interacción del usuario.", B: "La organización y las dependencias entre los componentes de software (módulos, librerías, ejecutables).", C: "El hardware.", D: "La secuencia de pasos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un diagrama estructural que muestra cómo se 'ensambla' el sistema a alto nivel.",
        unidad: 2, orden: 41, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué es un 'Patrón Arquitectónico'?",
        opciones: { A: "Un diseño de piso.", B: "Una solución general y reutilizable a un problema de diseño común en un contexto dado (ej. MVC, Cliente-Servidor, Microservicios).", C: "Una regla de código.", D: "Una plantilla de Word." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Define la estructura fundamental y las reglas de organización del sistema.",
        unidad: 2, orden: 42, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "En el modelado arquitectónico, ¿qué son las 'Vistas' (ej. modelo 4+1)?",
        opciones: { A: "Ventanas del software.", B: "Diferentes perspectivas del sistema (Lógica, de Proceso, de Desarrollo, Física) para satisfacer a diferentes interesados (stakeholders).", C: "Versiones del software.", D: "Fotos del equipo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un solo diagrama no basta. El arquitecto necesita mostrar el sistema desde varios ángulos (ej. para el programador vs. para el ingeniero de redes).",
        unidad: 2, orden: 43, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "¿Qué relación describe un 'Diagrama de Despliegue'?",
        opciones: { A: "Clases y Objetos.", B: "Software y Hardware.", C: "Usuario y Sistema.", D: "Entradas y Salidas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Muestra cómo los artefactos de software (nodos) se instalan y ejecutan en los dispositivos físicos.",
        unidad: 2, orden: 44, subtema: "2.2 Tipos de modelos", tituloUnidad: "Modelado y análisis de software"
    },
    {
        pregunta: "El análisis de 'consistencia' en modelos busca...",
        opciones: { A: "Que todos los diagramas sean del mismo color.", B: "Asegurar que no haya contradicciones entre diferentes vistas o diagramas del mismo sistema.", C: "Que el modelo sea breve.", D: "Que use UML 1.0." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ej. Si en el diagrama de clases 'Cliente' tiene un método 'pagar()', el diagrama de secuencia no puede mostrar al cliente llamando a 'comprar()'.",
        unidad: 2, orden: 45, subtema: "2.3 Fundamentos de análisis", tituloUnidad: "Modelado y análisis de software"
    },
    // --- UNIDAD 3: Diseño de software ---
    // 3.1. Conceptos de diseño
    {
        pregunta: "¿Qué es el 'Diseño de Software'?",
        opciones: { A: "Escribir el código.", B: "El proceso de definir la arquitectura, componentes, interfaces y otras características de un sistema o componente.", C: "Dibujar la interfaz gráfica.", D: "Probar el software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el 'cómo' se va a construir el sistema para satisfacer los requisitos definidos en el análisis.",
        unidad: 3, orden: 46, subtema: "3.1. Conceptos de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es la 'Cohesión' en el diseño (se busca Alta Cohesión)?",
        opciones: { A: "Que los módulos estén muy pegados.", B: "La medida en que los elementos dentro de un módulo pertenecen juntos y cumplen una única responsabilidad.", C: "Que el código sea largo.", D: "Que los módulos dependan mucho entre sí." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un módulo con alta cohesión hace una sola cosa y la hace bien. Es un principio clave de calidad.",
        unidad: 3, orden: 47, subtema: "3.1. Conceptos de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es el 'Acoplamiento' en el diseño (se busca Bajo Acoplamiento)?",
        opciones: { A: "La medida de interdependencia entre módulos; cuánto sabe un módulo sobre los detalles internos de otro.", B: "Unir dos cables.", C: "Que los módulos trabajen rápido.", D: "La cantidad de líneas de código." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Queremos bajo acoplamiento para que cambiar un módulo no rompa a los otros (modularidad).",
        unidad: 3, orden: 48, subtema: "3.1. Conceptos de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es el principio de 'Ocultación de Información' (Information Hiding)?",
        opciones: { A: "No documentar el código.", B: "Encriptar los datos.", C: "Diseñar módulos de modo que sus detalles internos (algoritmos, datos) sean invisibles a otros módulos, exponiendo solo una interfaz pública.", D: "Esconder el código fuente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es la base del encapsulamiento. Permite cambiar la implementación interna sin afectar a los clientes del módulo.",
        unidad: 3, orden: 49, subtema: "3.1. Conceptos de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué son los 'Atributos de Calidad' (o Requisitos No Funcionales) en el diseño?",
        opciones: { A: "El color de la ventana.", B: "Características del sistema como rendimiento, seguridad, usabilidad y mantenibilidad.", C: "El precio del software.", D: "El nombre de las funciones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El diseño no solo trata de que el software funcione (funcionalidad), sino de que funcione bien (calidad).",
        unidad: 3, orden: 50, subtema: "3.1. Conceptos de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "El diseño de 'Tolerancia a Fallas' busca...",
        opciones: { A: "Que el software nunca falle.", B: "Que el sistema continúe operando, posiblemente en un nivel reducido, en lugar de fallar completamente cuando ocurre un error.", C: "Ignorar los errores.", D: "Culpar al usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un ejemplo es un avión: si falla un motor, el software compensa para que no se estrelle, aunque vuele más lento.",
        unidad: 3, orden: 51, subtema: "3.1. Conceptos de diseño", tituloUnidad: "Diseño de software"
    },
    // 3.2. Estrategias de diseño
    {
        pregunta: "¿Qué es un 'Trade-off' (concesión) en el diseño?",
        opciones: { A: "Un descuento en el precio.", B: "Una decisión de diseño donde mejorar un atributo (ej. seguridad) empeora otro (ej. rendimiento o usabilidad).", C: "Un error de diseño.", D: "Intercambiar código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. No existe el diseño perfecto. Diseñar es el arte de equilibrar estas concesiones según las necesidades del proyecto.",
        unidad: 3, orden: 52, subtema: "3.2. Estrategias de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "La estrategia de 'Diseño Orientado a Objetos' se basa en...",
        opciones: { A: "Funciones y procedimientos.", B: "Modelar el sistema como un conjunto de objetos que interactúan, encapsulando datos y comportamiento.", C: "Estructuras de bases de datos.", D: "Flujos de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la estrategia dominante hoy en día (Java, C#, Python), usando clases, herencia y polimorfismo.",
        unidad: 3, orden: 53, subtema: "3.2. Estrategias de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es el 'Diseño Orientado a Aspectos' (AOP)?",
        opciones: { A: "Diseñar solo la interfaz visual.", B: "Una técnica para separar 'intereses transversales' (cross-cutting concerns) como logging o seguridad, que normalmente estarían dispersos por todo el código.", C: "Diseñar aspectos legales.", D: "Es lo mismo que OOP." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Permite definir el código de 'seguridad' en un solo lugar (aspecto) y aplicarlo automáticamente a múltiples clases.",
        unidad: 3, orden: 54, subtema: "3.2. Estrategias de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "El 'Diseño Orientado a Funciones' (o Estructurado) se centra en...",
        opciones: { A: "Objetos y clases.", B: "Descomponer el sistema en funciones o procesos que transforman entradas en salidas (diseño descendente).", C: "Bases de datos.", D: "Aspectos visuales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el enfoque clásico (como en C), donde los datos y las funciones están separados.",
        unidad: 3, orden: 55, subtema: "3.2. Estrategias de diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es el 'Diseño centrado en la estructura de datos'?",
        opciones: { A: "Diseñar primero la base de datos o las estructuras de datos, y derivar la arquitectura del programa a partir de ellas.", B: "Diseñar objetos.", C: "Diseñar la interfaz primero.", D: "No usar datos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Métodos como Jackson Structured Programming (JSP) sostienen que la estructura del código debe reflejar la estructura de los datos que procesa.",
        unidad: 3, orden: 56, subtema: "3.2. Estrategias de diseño", tituloUnidad: "Diseño de software"
    },
    // 3.3. Diseño arquitectónico
    {
        pregunta: "¿Qué es un 'Patrón Arquitectónico'?",
        opciones: { A: "Un diseño de piso.", B: "Una solución general y probada para un problema de arquitectura recurrente (ej. MVC, Cliente-Servidor, Capas).", C: "Un algoritmo de ordenamiento.", D: "Una regla de sintaxis." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Define la estructura de alto nivel del sistema y cómo se comunican sus componentes.",
        unidad: 3, orden: 57, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "En el patrón 'Modelo-Vista-Controlador' (MVC), ¿qué hace la 'Vista'?",
        opciones: { A: "Maneja la lógica de negocio.", B: "Gestiona la base de datos.", C: "Presenta los datos al usuario (la interfaz).", D: "Controla el flujo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Separa la presentación (Vista) de los datos (Modelo) y la lógica (Controlador), facilitando el mantenimiento.",
        unidad: 3, orden: 58, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué caracteriza a una 'Arquitectura en Capas' (Layered)?",
        opciones: { A: "Todo está mezclado.", B: "El sistema se organiza en niveles jerárquicos (ej. Presentación, Negocio, Datos), donde cada capa solo se comunica con la adyacente.", C: "Todos los componentes hablan con todos.", D: "Es para hacer pasteles." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el estándar en aplicaciones empresariales. Permite cambiar la base de datos sin tocar la interfaz gráfica.",
        unidad: 3, orden: 59, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es una 'Arquitectura Orientada a Servicios' (SOA)?",
        opciones: { A: "Un servicio de limpieza.", B: "Un estilo donde las funciones del software se ofrecen como 'servicios' interoperables a través de una red (ej. Web Services).", C: "Un programa monolítico.", D: "Una arquitectura para juegos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Permite integrar sistemas dispares (ej. una app de Java hablando con una de .NET) mediante estándares comunes.",
        unidad: 3, orden: 60, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es un 'Microservicio'?",
        opciones: { A: "Un servicio muy barato.", B: "Un estilo arquitectónico donde una aplicación se estructura como una colección de servicios pequeños, autónomos y desplegables independientemente.", C: "Un servicio lento.", D: "Una librería pequeña." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la evolución de SOA. Netflix o Amazon usan microservicios para escalar y actualizar partes del sistema sin detener todo.",
        unidad: 3, orden: 61, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es la 'Trazabilidad' en la arquitectura?",
        opciones: { A: "Dibujar líneas.", B: "La capacidad de rastrear un requisito desde su origen hasta el componente de diseño y código que lo implementa.", C: "Copiar código.", D: "Medir el tiempo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Asegura que no falte nada: cada requisito tiene un pedazo de diseño, y cada pedazo de diseño existe por un requisito.",
        unidad: 3, orden: 62, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué consideración es clave en la arquitectura para 'Sistemas Embebidos'?",
        opciones: { A: "Que sea bonita.", B: "El uso eficiente de recursos limitados (memoria, energía, CPU) y el cumplimiento de restricciones de tiempo real.", C: "Tener una base de datos grande.", D: "Usar la nube." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. A diferencia de la nube (recursos infinitos), un marcapasos o un freno ABS tienen recursos físicos muy estrictos.",
        unidad: 3, orden: 63, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es la 'Ley de Conway'?",
        opciones: { A: "Todo lo que puede fallar, fallará.", B: "Las organizaciones diseñan sistemas que son copias de sus estructuras de comunicación internas.", C: "El software se expande hasta llenar la memoria.", D: "El diseño es subjetivo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si tienes 3 equipos de desarrollo separados que no se hablan, acabarás con un sistema de 3 partes que no se integran bien.",
        unidad: 3, orden: 64, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "El patrón 'Cliente-Servidor' es un ejemplo de...",
        opciones: { A: "Diseño de interfaz.", B: "Estilo arquitectónico distribuido.", C: "Base de datos.", D: "Sistema operativo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Divide la carga: el cliente (navegador) pide recursos y el servidor (nube) los provee.",
        unidad: 3, orden: 65, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es un 'Framework' (Marco de trabajo) en diseño?",
        opciones: { A: "Un cuadro para fotos.", B: "Una estructura de soporte definida (esqueleto de código) donde el programador rellena los huecos específicos de su aplicación (Inversión de Control).", C: "Una librería simple.", D: "Un patrón de diseño." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. A diferencia de una librería (tú la llamas), el framework te llama a ti (ej. React, Angular, Spring).",
        unidad: 3, orden: 66, subtema: "3.3. Diseño arquitectónico", tituloUnidad: "Diseño de software"
    },
    // 3.4. Evaluación del diseño
    {
        pregunta: "¿Qué es una 'Métrica de Diseño'?",
        opciones: { A: "Una regla para medir la pantalla.", B: "Una medida cuantitativa de la calidad del diseño (ej. profundidad del árbol de herencia, acoplamiento eferente).", C: "Una opinión subjetiva.", D: "El tamaño del archivo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite evaluar objetivamente si un diseño es complejo o difícil de mantener antes de codificarlo.",
        unidad: 3, orden: 67, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué mide la 'Complejidad Ciclomática' (de McCabe)?",
        opciones: { A: "El número de ciclos de reloj.", B: "El número de caminos linealmente independientes a través del código (basado en decisiones lógicas).", C: "El número de líneas de código.", D: "El número de variables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Indica qué tan difícil será probar el código. A mayor complejidad, más tests se necesitan.",
        unidad: 3, orden: 68, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es la 'Separación de Intereses' (Separation of Concerns)?",
        opciones: { A: "Que los programadores no se hablen.", B: "Un principio de diseño donde cada módulo debe abordar una preocupación o funcionalidad específica y distinta.", C: "Separar el hardware del software.", D: "Tener dos monitores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la base de la modularidad. HTML (estructura), CSS (estilo) y JS (comportamiento) es un ejemplo clásico.",
        unidad: 3, orden: 69, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "Un diseño con 'Alto Acoplamiento' y 'Baja Cohesión' se considera...",
        opciones: { A: "Excelente.", B: "Un diseño pobre, frágil y difícil de mantener (código espagueti).", C: "Ideal para sistemas rápidos.", D: "Estándar en la industria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la receta para el desastre. Queremos lo opuesto (Bajo Acoplamiento, Alta Cohesión).",
        unidad: 3, orden: 70, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es una 'Revisión de Diseño' (Design Review)?",
        opciones: { A: "Mirar el diseño 5 minutos.", B: "Una reunión formal donde el equipo examina los modelos de diseño para encontrar defectos antes de pasar a la codificación.", C: "Corregir el código.", D: "Probar el software." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una técnica de evaluación humana muy efectiva y barata para asegurar la calidad.",
        unidad: 3, orden: 71, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "En métricas OO, ¿qué indica una 'Profundidad de Árbol de Herencia' (DIT) muy alta?",
        opciones: { A: "Un buen diseño.", B: "Un diseño complejo, donde es difícil predecir el comportamiento de las clases hijas debido a demasiadas capas de herencia.", C: "Que el código es rápido.", D: "Nada importante." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se recomienda mantener la herencia poco profunda para evitar fragilidad.",
        unidad: 3, orden: 72, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "El principio DRY (Don't Repeat Yourself) ayuda a mejorar...",
        opciones: { A: "La velocidad de escritura.", B: "La mantenibilidad, evitando la duplicación de lógica que podría generar inconsistencias si hay cambios.", C: "El uso de memoria.", D: "La seguridad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si copias y pegas código, cuando encuentres un error, tendrás que arreglarlo en N lugares.",
        unidad: 3, orden: 73, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "¿Qué es el 'Fan-in' y 'Fan-out' en métricas de diseño?",
        opciones: { A: "Ventiladores de la PC.", B: "Fan-in: cuántos módulos llaman a este módulo. Fan-out: a cuántos módulos llama este módulo.", C: "Entradas y salidas de aire.", D: "Número de fans en redes sociales." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un Fan-in alto indica alta reutilización (bueno) o cuello de botella. Un Fan-out alto indica alta complejidad/dependencia (malo).",
        unidad: 3, orden: 74, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
    {
        pregunta: "El principio SOLID 'S' (Single Responsibility Principle) dice que...",
        opciones: { A: "Una clase debe ser única.", B: "Una clase debe tener una, y solo una, razón para cambiar (una única responsabilidad).", C: "El código debe ser sólido.", D: "Solo debe haber una clase en el programa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es la definición moderna de 'Alta Cohesión' en orientación a objetos.",
        unidad: 3, orden: 75, subtema: "3.4. Evaluación del diseño", tituloUnidad: "Diseño de software"
    },
];