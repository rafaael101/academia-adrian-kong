// Importamos las herramientas de Firebase
import { doc, getDocs, collection, addDoc, writeBatch } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { db } from '../scripts/firebase-config.js';

// --- I. IDS Y NOMBRES DE CURSOS (Ajusta estos IDs si es necesario) ---
const ID_PYTHON = "python";
const ID_REQUERIMIENTOS = "ing-requerimientos";
const ID_ESTRUCTURAS = "estructuras-de-datos";
const ID_PARADIGMAS = "paradigmas";
const ID_ATE = "ate";
const ID_POO = "programacion-poo";

// --- 🤖 PREGUNTAS DE PYTHON (GENERADAS POR IA - 10 PREGUNTAS SECUENCIALES) ---
const preguntasPython = [
    {
        pregunta: "¿Cuál es la característica principal de un 'lenguaje de programación interpretado'?",
        opciones: { A: "Se compila a código máquina antes de ejecutarse.", B: "Se ejecuta línea por línea por otro programa (intérprete).", C: "Solo funciona en sistemas operativos Windows.", D: "Requiere declaración estricta de tipos de variables." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un lenguaje interpretado (B) es procesado por un intérprete que lee y ejecuta el código línea por línea. (A) es incorrecta, eso describe un lenguaje compilado. (C) es incorrecta, Python es multiplataforma. (D) es incorrecta, Python usa tipado dinámico.",
        unidad: 1, orden: 1, subtema: "1.1 Concepto de lenguaje de programación interpretado.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En Python, ¿cuál es el concepto fundamental detrás de 'Objetos y estructuras de datos'?",
        opciones: { A: "Todo en Python es un objeto, incluyendo números y cadenas.", B: "Los objetos solo pueden ser creados usando 'clases'.", C: "Las estructuras de datos no son objetos.", D: "Solo las listas y diccionarios son objetos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. En Python, todo es un objeto (A). Esto significa que cada valor (un número, una cadena, una lista) tiene un tipo y puede tener atributos y métodos asociados. (B) es incorrecta, puedes tener objetos literales sin definir una clase. (C) y (D) son incorrectas por la misma razón.",
        unidad: 1, orden: 2, subtema: "1.2 Objetos y estructuras de datos.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un 'tipo de dato' básico (primitivo) en Python?",
        opciones: { A: "int (entero)", B: "float (flotante)", C: "str (cadena)", D: "array (arreglo)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. 'array' (D) no es un tipo de dato básico incorporado (requiere importación). (A), (B), y (C) son incorrectos porque 'int', 'float', y 'str' son tipos básicos fundamentales en Python.",
        unidad: 1, orden: 3, subtema: "1.2.1 Tipos de datos.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En Python, ¿cuál es el tipo de dato para 'Números' enteros (ej. 5) y números de punto flotante (ej. 5.0)?",
        opciones: { A: "Ambos son 'number'.", B: "Ambos son 'int'.", C: "'int' y 'float', respectivamente.", D: "'integer' y 'double', respectivamente." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Python distingue entre números enteros ('int') y números con decimales ('float') (C). (A) es incorrecta, 'number' no es un tipo de Python. (B) es incorrecta, 5.0 es float. (D) es incorrecta, 'integer' y 'double' son de otros lenguajes.",
        unidad: 1, orden: 4, subtema: "1.2.2 Números.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es la sintaxis correcta para la 'Asignación de variables' en Python?",
        opciones: { A: "let mi_variable = 10;", B: "int mi_variable = 10;", C: "mi_variable = 10", D: "$mi_variable = 10;" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Python utiliza tipado dinámico y asignación simple (`mi_variable = 10`) (C). (A) es incorrecta, 'let' es de JavaScript. (B) es incorrecta, 'int' es de lenguajes de tipado estático como C# o Java. (D) es incorrecta, '$' es de PHP o shell.",
        unidad: 1, orden: 5, subtema: "1.2.3 Asignación de variables.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "En Python, ¿qué característica principal tienen las 'Cadenas' (strings)?",
        opciones: { A: "Son mutables (se pueden cambiar después de crearlas).", B: "Solo pueden definirse con comillas dobles (\").", C: "Son inmutables (no se pueden cambiar después de crearlas).", D: "No pueden contener números." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las cadenas en Python son inmutables (C), lo que significa que no se pueden cambiar sus caracteres internos una vez creadas. (A) es incorrecta, eso describe a las listas. (B) es incorrecta, pueden usar comillas simples o dobles. (D) es incorrecta, pueden contener números.",
        unidad: 1, orden: 6, subtema: "1.2.4 Cadenas.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Si tienes `cadena1 = 'Hola'` y `cadena2 = 'Mundo'`, ¿qué resultado da la 'Operación con cadenas' `cadena1 + ' ' + cadena2`?",
        opciones: { A: "Error: no se pueden sumar cadenas.", B: "'Hola Mundo'", C: "['Hola', ' ', 'Mundo']", D: "'HolaMundo'" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El operador '+' (B) se usa para la concatenación de cadenas. (A) es incorrecta, sí se pueden sumar (concatenar). (C) es incorrecta, eso sería una lista. (D) es incorrecta porque faltaría el espacio que también se concatenó.",
        unidad: 1, orden: 7, subtema: "1.2.5 Operaciones con cadenas.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "Dada la cadena `s = 'python'`, ¿qué 'Propiedad de las cadenas y método' usarías para obtener 'PYTHON'?",
        opciones: { A: "s.toUpperCase()", B: "s.upper()", C: "s.capitalize()", D: "s.toUpper()" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El método `.upper()` (B) devuelve una copia de la cadena en mayúsculas. (A) es incorrecta, `toUpperCase()` es de JavaScript. (C) es incorrecta, `.capitalize()` solo pone la primera letra en mayúscula. (D) es incorrecta, `toUpper()` no es un método de Python.",
        unidad: 1, orden: 8, subtema: "1.2.5.1 Propiedades de las cadenas y métodos", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cuál es una característica clave de las 'Listas' en Python (ej. `[1, 'a', 3.0]`)?",
        opciones: { A: "Son inmutables.", B: "Solo pueden contener un tipo de dato.", C: "Son mutables y pueden contener múltiples tipos de datos.", D: "Se definen con llaves {}." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las listas (C) son la estructura de datos más flexible, siendo mutables (se pueden cambiar) y heterogéneas (pueden mezclar tipos). (A) es incorrecta, son mutables (las tuplas son inmutables). (B) es incorrecta, pueden contener múltiples tipos. (D) es incorrecta, las llaves {} son para diccionarios.",
        unidad: 1, orden: 9, subtema: "1.2.6 Listas.", tituloUnidad: "Lenguaje de programación interpretado"
    },
    {
        pregunta: "¿Cómo se almacenan los datos dentro de los 'Diccionarios' en Python?",
        opciones: { A: "Como una secuencia ordenada de índices (0, 1, 2...).", B: "En pares de clave-valor (ej. {'nombre': 'Ana'}).", C: "Solo como valores únicos, sin orden.", D: "Como una lista inmutable." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los diccionarios (B) son colecciones que almacenan datos en pares de 'clave: valor'. (A) es incorrecta, eso es una lista. (C) es incorrecta, eso es un conjunto (set). (D) es incorrecta, eso es una tupla.",
        unidad: 1, orden: 10, subtema: "1.2.7 Diccionarios.", tituloUnidad: "Lenguaje de programación interpretado"
    }
];

// 2. 📝 INGENIERÍA DE REQUERIMIENTOS (10 Preguntas Secuenciales - Primeros 10 Subtemas)
const preguntasRequerimientos = [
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

// 3. 🔷 PROGRAMACIÓN ORIENTADA A OBJETOS (POO) (10 Preguntas Secuenciales - Primeros 10 Subtemas)
const preguntasPOO = [
    {
        pregunta: "¿Cuál es el concepto principal de 'El paradigma de OO' y su ventaja principal?",
        opciones: { A: "Se enfoca en la secuencia de comandos (procedimientos).", B: "Modelar el mundo real combinando datos y comportamiento en Objetos (reutilización y mantenimiento).", C: "Programar usando funciones inmutables.", D: "Usar un lenguaje de modelado estático (ej. C)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El paradigma de OO (B) se centra en la abstracción del mundo real usando **Objetos** (instancias de Clases) para mejorar la modularidad, reutilización y mantenimiento del software. (A) es incorrecta, eso es programación procedimental.",
        unidad: 1, orden: 1, subtema: "1.1. El paradigma de OO, sus principales conceptos y ventajas", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué rol juega 'El paradigma de OO y las fases de desarrollo de software'?",
        opciones: { A: "Solo afecta la fase de codificación.", B: "Aplica únicamente a la fase de pruebas (testing).", C: "Influye en todas las fases, desde el análisis y diseño (modelado) hasta la implementación y mantenimiento.", D: "Reemplaza completamente el ciclo de vida en cascada." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El enfoque OO (C) influye en todas las fases del desarrollo de software, comenzando desde el **Análisis y Diseño** (modelado de clases y objetos) hasta la implementación, facilitando la trazabilidad de los requerimientos.",
        unidad: 1, orden: 2, subtema: "1.2. El paradigma de OO y las fases de desarrollo de software", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Cuál es una característica fundamental de los 'Lenguajes de programación orientada a objetos' (ej. Java, C#, Python, C++)?",
        opciones: { A: "No tienen punteros.", B: "Soportan los pilares de POO (Abstracción, Encapsulamiento, Herencia, Polimorfismo).", C: "Solo funcionan con sistemas operativos Unix.", D: "Son lenguajes de bajo nivel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un lenguaje de POO (B) se distingue por su capacidad de soportar los cuatro pilares fundamentales del paradigma (Clases, Objetos, Encapsulamiento, Herencia, Polimorfismo). (D) es incorrecta, son lenguajes de alto nivel.",
        unidad: 1, orden: 3, subtema: "1.3. Lenguajes de programación orientada a objetos", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué herramienta o técnica se usa en el 'Modelado orientado a objetos' para visualizar las clases, objetos y sus relaciones (ej. herencia, composición)?",
        opciones: { A: "Diagramas de flujo.", B: "El lenguaje UML (Unified Modeling Language).", C: "El código fuente en su versión final.", D: "Tablas de bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Modelado Orientado a Objetos (B) se realiza a través de lenguajes como UML (Lenguaje de Modelado Unificado), cuyos diagramas (como el Diagrama de Clases) ayudan a visualizar la estructura del sistema antes de codificar.",
        unidad: 1, orden: 4, subtema: "1.4. Modelado orientado a objetos", tituloUnidad: "Paradigma de orientación a objetos"
    },
    {
        pregunta: "¿Qué es una 'Clase' en el contexto de POO (Unidad II)?",
        opciones: { A: "Un objeto ya inicializado.", B: "La plantilla o molde que describe los atributos y métodos comunes de un conjunto de objetos.", C: "Un método que devuelve un valor.", D: "Una variable con alcance global." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Clase (B) es la definición o abstracción de una entidad. Es el molde para crear Objetos (instancias). (A) es incorrecta, el Objeto es la instancia.",
        unidad: 2, orden: 5, subtema: "2.1. Clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es el propósito de la 'Definición de clase'?",
        opciones: { A: "Ocultar todos los métodos de la clase.", B: "Especificar los datos que la clase contendrá (atributos) y el comportamiento que podrá realizar (métodos).", C: "Limitar la memoria que el objeto puede consumir.", D: "Crear una instancia concreta de la clase." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La Definición de clase (B) es la declaración formal que establece qué tipo de información (atributos) y qué acciones (métodos) pertenecen a esa entidad abstracta. (D) es incorrecta, la creación de la instancia se hace con el constructor.",
        unidad: 2, orden: 6, subtema: "2.1.1. Definición de clase.", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué diferencia a una 'variable de clase' de un 'método' dentro de una clase?",
        opciones: { A: "La variable almacena datos, el método describe el comportamiento o la acción.", B: "Ambos describen el comportamiento.", C: "La variable siempre es pública, el método es privado.", D: "La variable es mutable, el método es inmutable." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Miembros de una clase se dividen en Atributos (variables de clase/instancia) que representan los datos o el estado (A), y Métodos que representan las operaciones o el comportamiento. (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 7, subtema: "2.1.2. Miembros de una clase: variables de clase, métodos", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "En la 'Declaración de atributos o datos y su uso', ¿qué se debe considerar sobre el tipo de dato en lenguajes como Java o C#?",
        opciones: { A: "El tipo se infiere automáticamente (tipado dinámico).", B: "El tipo debe ser declarado explícitamente (tipado estático) para definir la capacidad de memoria del atributo.", C: "Todos los atributos son de tipo `String`.", D: "Los atributos no pueden ser declarados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En lenguajes de POO de tipado estático (B), la declaración de atributos requiere especificar el tipo (ej. `int edad;`) para que el compilador reserve la memoria correcta y aplique las reglas de uso. (A) es incorrecta, eso es Python o JavaScript.",
        unidad: 2, orden: 8, subtema: "2.1.3. Declaración de atributos o datos y su uso", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Qué definen los 'Modificadores aplicables en la declaración de clases'?",
        opciones: { A: "El color del texto en la clase.", B: "Las reglas sobre cómo otras clases pueden heredar de ella o acceder a sus miembros (ej. `public`, `private`, `final`).", C: "La versión del compilador a usar.", D: "El número máximo de métodos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los modificadores (B) son palabras clave que establecen restricciones, como si una clase puede ser heredada (`final` en Java) o si puede ser accedida desde cualquier parte del programa (`public` o `internal`).",
        unidad: 2, orden: 9, subtema: "2.1.4. Modificadores aplicables en la declaración de clases", tituloUnidad: "Abstracción y encapsulamiento"
    },
    {
        pregunta: "¿Cuál es la principal distinción entre 'Métodos' y 'Operaciones'?",
        opciones: { A: "Método es la implementación concreta de una Operación en una clase.", B: "Operación es la implementación concreta de un Método en una clase.", C: "Método es un concepto de diseño, Operación es un concepto de herencia.", D: "No existe distinción, son sinónimos perfectos." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. En el modelado OO (UML), una **Operación** es el servicio o función abstracta que una clase *puede* realizar. Un **Método** (A) es la implementación concreta o el código que realiza esa operación en un lenguaje de programación específico. (B) invierte la relación.",
        unidad: 2, orden: 10, subtema: "2.2. Métodos y operaciones", tituloUnidad: "Abstracción y encapsulamiento"
    }
];

// 4. 🧠 PARADIGMAS DE LA PROGRAMACIÓN (10 Preguntas Secuenciales Solicitadas)
const preguntasParadigmas = [
    {
        pregunta: "¿Cuál es el principal punto de estudio en la sección 'Historia y antecedentes' de los lenguajes de programación?",
        opciones: { A: "El análisis de algoritmos para ordenar datos.", B: "La evolución de los lenguajes desde las primeras máquinas hasta los lenguajes modernos de alto nivel.", C: "El desarrollo de hardware de las computadoras.", D: "La aplicación de bases de datos relacionales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El estudio de la historia y antecedentes (B) se centra en la evolución cronológica y los hitos que llevaron a la creación de los lenguajes de programación actuales y sus diferentes paradigmas. (A), (C) y (D) son incorrectos.",
        unidad: 1, orden: 1, subtema: "1.1 Historia y antecedentes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿A qué se refiere el concepto de 'Niveles de descripción' en un lenguaje de programación?",
        opciones: { A: "A la velocidad de procesamiento del intérprete.", B: "A la clasificación de las reglas y la estructura interna del lenguaje (Léxico, Sintaxis, Semántica, Pragmática).", C: "Al nivel de abstracción del hardware.", D: "Al número de versiones que ha tenido el lenguaje." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Niveles de descripción (B) analizan un lenguaje de programación según diferentes perspectivas, cubriendo desde los símbolos básicos (Léxico) hasta su significado y uso en el mundo real (Pragmática).",
        unidad: 1, orden: 2, subtema: "1.2 Niveles de descripción", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción de un lenguaje se ocupa de la gramática y la estructura formal de las declaraciones (cómo se escriben las palabras clave y los símbolos)?",
        opciones: { A: "Semántica.", B: "Pragmática.", C: "Léxico y sintaxis.", D: "Modelado." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El Léxico se refiere a los símbolos básicos (tokens), y la Sintaxis (C) se refiere a las reglas para combinar esos tokens en estructuras válidas (la gramática). (A) es incorrecta, la Semántica es el significado.",
        unidad: 1, orden: 3, subtema: "1.2.1 Léxico y sintaxis", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué describe el nivel de 'Semántica' de un lenguaje de programación?",
        opciones: { A: "La estructura de los símbolos y palabras clave.", B: "El significado de las construcciones válidas y cómo se relacionan con los resultados (qué hace el código).", C: "La forma en que se escriben las declaraciones de control.", D: "El uso de nombres de variables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La Semántica (B) se refiere al significado o la lógica del código (qué acción realiza el programa). La Sintaxis (A) es la estructura formal (cómo se escribe).",
        unidad: 1, orden: 4, subtema: "1.2.2 Semántica", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Qué nivel de descripción, 'Pragmática', se relaciona con el uso práctico del lenguaje y su efectividad en el entorno de desarrollo (utilidad y eficiencia)?",
        opciones: { A: "La verificación de la sintaxis.", B: "El significado de las expresiones.", C: "El contexto humano, económico y técnico del uso del lenguaje.", D: "El proceso de compilación." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La Pragmática (C) se enfoca en la relación entre el lenguaje, sus usuarios (programadores) y el contexto de aplicación (eficiencia, facilidad de uso, herramientas disponibles). (A) y (B) son niveles inferiores.",
        unidad: 1, orden: 5, subtema: "1.2.3 Pragmática", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "¿Cuál es la función principal de un 'Compilador' versus un 'Intérprete'?",
        opciones: { A: "El compilador ejecuta línea por línea; el intérprete traduce el programa completo.", B: "El compilador traduce el código fuente completo a binario antes de ejecutar; el intérprete ejecuta línea por línea.", C: "Ambos hacen exactamente lo mismo.", D: "El compilador solo funciona con lenguajes de tipado dinámico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un Compilador (B) traduce el código de una sola vez a un ejecutable. Un Intérprete ejecuta el código instrucción por instrucción. (A) y (C) son incorrectos. (D) es incorrecto.",
        unidad: 1, orden: 6, subtema: "1.2.4 Compiladores e intérpretes", tituloUnidad: "Lenguajes de programación"
    },
    {
        pregunta: "En el contexto de POO, ¿qué es una 'Clase'?",
        opciones: { A: "Un objeto ya inicializado en memoria.", B: "La plantilla o molde que define los atributos (datos) y métodos (comportamiento) de un objeto.", C: "Una variable que solo puede almacenar números.", D: "El proceso de herencia entre objetos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Clase (B) es una definición abstracta de una entidad. Es el plano o molde para crear instancias concretas llamadas Objetos. (A) es incorrecta, el objeto es la instancia.",
        unidad: 2, orden: 7, subtema: "2.1. Clases", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de la 'Definición de clase'?",
        opciones: { A: "Realizar la abstracción y el encapsulamiento de una entidad del mundo real.", B: "Definir los costos de mantenimiento del software.", C: "Asegurar que el programa se ejecute solo en el intérprete.", D: "Permitir el uso de herencia múltiple." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La Definición de clase (A) es el mecanismo fundamental de POO para aplicar **abstracción** (centrarse en lo esencial) y **encapsulamiento** (agrupar datos y métodos) de una entidad. (B), (C) y (D) son incorrectos.",
        unidad: 2, orden: 8, subtema: "2.1.1. Definición de clase.", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    },
    {
        pregunta: "¿Qué dos elementos componen principalmente a los 'Miembros de una clase'?",
        opciones: { A: "Interfaces y constructores.", B: "Variables de clase (atributos o datos) y métodos (comportamiento).", C: "Polimorfismo y herencia.", D: "Compiladores e intérpretes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los miembros de una clase (B) son los elementos que la definen. Las variables de clase (atributos) almacenan el estado, y los métodos definen el comportamiento o las acciones que la clase puede realizar.",
        unidad: 2, orden: 9, subtema: "2.1.2. Miembros de una clase: variables de clase, métodos", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    },
    {
        pregunta: "¿A qué se refiere la 'Declaración de atributos o datos y su uso'?",
        opciones: { A: "Al proceso de crear un objeto en memoria.", B: "A la especificación de los datos internos del objeto (ej. `nombre`, `edad`) y cómo se inicializan y modifican.", C: "A la definición de los métodos constructores.", D: "A la verificación de la herencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La declaración de atributos (B) implica definir las variables internas (datos) de la clase, incluyendo su nombre, tipo (si aplica) y modificadores de acceso, antes de que sean usadas por los métodos del objeto.",
        unidad: 2, orden: 10, subtema: "2.1.3. Declaración de atributos o datos y su uso", tituloUnidad: "Elementos fundamentales de los lenguajes de programación"
    }
];

// 5. 🌳 ESTRUCTURAS DE DATOS (10 Preguntas Secuenciales - Primeros 10 Subtemas)
const preguntasEstructuras = [
    {
        pregunta: "¿Cuál es la 'Definición' más apropiada para una Estructura de Datos?",
        opciones: { A: "El conjunto de reglas gramaticales para escribir código.", B: "Una forma particular de organizar y almacenar datos para que puedan ser accedidos y modificados de manera eficiente.", C: "Una subrutina que realiza una tarea específica.", D: "Un lenguaje de programación de bajo nivel." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Estructura de Datos (B) se define por cómo organiza los datos en la memoria, lo que determina la eficiencia de las operaciones que se pueden realizar sobre ellos (inserción, eliminación, búsqueda). (A), (C) y (D) son incorrectos.",
        unidad: 1, orden: 1, subtema: "1.1 Definición", tituloUnidad: "Listas Enlazadas"
    },
    {
        pregunta: "¿Qué es una 'Lista Enlazada Sencilla'?",
        opciones: { A: "Una estructura donde los elementos se acceden por índice (como un array).", B: "Una colección de nodos donde cada nodo contiene el dato y un puntero que apunta solo al siguiente elemento.", C: "Una lista que solo permite inserciones al inicio.", D: "Una estructura donde los nodos apuntan al anterior y al siguiente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una lista enlazada sencilla (B) es una colección dinámica de nodos. Cada nodo (excepto el último) contiene un puntero (enlace) al nodo sucesor. (D) es incorrecta, eso describe una lista doblemente enlazada.",
        unidad: 1, orden: 2, subtema: "1.1.1 Listas enlazadas sencillas", tituloUnidad: "Listas Enlazadas"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de las 'Listas Enlazadas Dobles' sobre las sencillas?",
        opciones: { A: "Ocupan menos memoria.", B: "Permiten el recorrido bidireccional (hacia adelante y hacia atrás) mediante un doble puntero.", C: "Solo permiten bucles circulares.", D: "Son más rápidas para el acceso por índice." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La principal ventaja de las listas enlazadas dobles (B) es que cada nodo tiene un puntero al nodo anterior y al nodo siguiente, lo que permite el recorrido en ambas direcciones. (A) es incorrecta, usan más memoria debido al puntero extra.",
        unidad: 1, orden: 3, subtema: "1.1.2 Listas enlazadas dobles", tituloUnidad: "Listas Enlazadas"
    },
    {
        pregunta: "¿Cuál es la característica distintiva de las 'Listas Enlazadas Circulares'?",
        opciones: { A: "El primer nodo no tiene puntero al siguiente.", B: "El puntero del último nodo apunta de nuevo al primer nodo.", C: "Solo se pueden recorrer una vez.", D: "Solo se usan para representar ciclos de procesos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En una lista enlazada circular (B), el puntero del último nodo no es nulo, sino que apunta de nuevo al nodo cabeza, formando un anillo. Esto es útil para estructuras que no tienen principio ni fin, como la gestión de tareas de un sistema operativo.",
        unidad: 1, orden: 4, subtema: "1.1.3 Listas enlazadas circulares", tituloUnidad: "Listas Enlazadas"
    },
    {
        pregunta: "¿Cuál es una 'Implementación y aplicación' común de las listas enlazadas?",
        opciones: { A: "El manejo de matrices multidimensionales.", B: "La representación de polinomios y la implementación de listas de reproducción cíclicas.", C: "El ordenamiento de datos alfabéticamente.", D: "La búsqueda binaria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las listas enlazadas (B) son ideales para representar polinomios (donde la lista puede crecer o decrecer fácilmente) y para estructuras cíclicas como las listas de reproducción. (A), (C) y (D) no son sus aplicaciones primarias.",
        unidad: 1, orden: 5, subtema: "1.2 Implementación y aplicaciones", tituloUnidad: "Listas Enlazadas"
    },
    {
        pregunta: "¿Qué habilidad se fomenta principalmente al abordar la 'Solución de problemas' utilizando listas enlazadas?",
        opciones: { A: "La memorización de las fórmulas matemáticas.", B: "El desarrollo de la capacidad de manipular punteros y gestionar estructuras de datos dinámicas.", C: "La codificación en lenguajes de alto nivel.", D: "La gestión de grandes bases de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La solución de problemas con listas enlazadas (B) se centra en entender la lógica de la manipulación de punteros para insertar o eliminar nodos, un concepto fundamental en las estructuras de datos dinámicas.",
        unidad: 1, orden: 6, subtema: "1.3 Solución de problemas", tituloUnidad: "Listas Enlazadas"
    },
    {
        pregunta: "¿Qué principio fundamental rige el funcionamiento de una 'Pila'?",
        opciones: { A: "FIFO (First In, First Out).", B: "LILO (Last In, Last Out).", C: "LIFO (Last In, First Out).", D: "FILO (First In, Last Out)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Pila (Stack) opera bajo el principio LIFO (C) (Last In, First Out), donde el último elemento que se añade (PUSH) es el primero que se extrae (POP). (A) rige el funcionamiento de una Cola.",
        unidad: 2, orden: 7, subtema: "2.1 Definición", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Cuál es una 'Implementación y aplicación' común de las pilas?",
        opciones: { A: "La gestión de la cola de impresión de un servidor.", B: "El mecanismo de 'deshacer' (undo) en un editor de texto o el Stack de llamadas a funciones en un programa.", C: "La representación de mapas y grafos.", D: "El almacenamiento secuencial de archivos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las Pilas (B) se utilizan comúnmente para manejar el historial de operaciones reversibles (undo/redo), ya que la última acción es la primera en deshacerse. También son esenciales para la ejecución de funciones.",
        unidad: 2, orden: 8, subtema: "2.2 Implementación y aplicaciones", tituloUnidad: "Pilas"
    },
    {
        pregunta: "En la 'Solución de problemas' con pilas, ¿qué se requiere para verificar si una expresión tiene paréntesis o corchetes correctamente anidados?",
        opciones: { A: "Usar una Cola.", B: "Implementar un Árbol Binario.", C: "Utilizar la propiedad LIFO de la Pila para emparejar los símbolos de apertura y cierre.", D: "Realizar una búsqueda binaria.", },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La verificación de la anidación correcta (C) se logra con una Pila. Se empuja el símbolo de apertura y se extrae cuando se encuentra el de cierre. Si la pila queda vacía al final, la anidación es correcta.",
        unidad: 2, orden: 9, subtema: "2.3 Solución de problemas", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Qué principio fundamental rige la 'Definición' de una Cola (Queue)?",
        opciones: { A: "LIFO (Last In, First Out).", B: "FIFO (First In, First Out).", C: "La inserción y eliminación se hacen en el mismo extremo.", D: "La inserción es más lenta que la búsqueda." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Cola (Queue) opera bajo el principio FIFO (B) (First In, First Out), donde el primer elemento que se añade (ENQUEUE) es el primero en ser extraído (DEQUEUE), como una fila o cola de espera.",
        unidad: 3, orden: 10, subtema: "3.1 Definición", tituloUnidad: "Colas"
    }
];

// 6. 🧠 ANÁLISIS DE TECNOLOGÍAS EMERGENTES (ATE) (10 Preguntas Secuenciales - Primeros 10 Subtemas)
const preguntasATE = [
    {
        pregunta: "¿Qué abarca la 'Conceptualización y contextualización de tecnologías emergentes'?",
        opciones: { A: "La venta de dispositivos móviles avanzados.", B: "El estudio de herramientas con potencial disruptivo que aún no han alcanzado su madurez en la sociedad o industria.", C: "La programación de software obsoleto.", D: "Únicamente la infraestructura de cómputo en la nube." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las tecnologías emergentes (B) se refieren a las herramientas nuevas que tienen un alto potencial de impacto disruptivo, enfocándose en su estudio en el contexto social e industrial. (A), (C) y (D) son incorrectos.",
        unidad: 1, orden: 1, subtema: "1.1. Conceptualización y contextualización de tecnologías emergentes", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿A qué se refiere la sección de 'Componentes base de tecnologías emergentes'?",
        opciones: { A: "Los pilares esenciales (Sensores, Datos, Redes, Dispositivos) que permiten el funcionamiento de las tecnologías avanzadas.", B: "Solo los programas de cómputo y las IDEs.", C: "La mano de obra necesaria para el desarrollo.", D: "Las bases de datos relacionales antiguas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Componentes base (A) son los bloques de construcción necesarios para que las tecnologías emergentes operen e interactúen, como los sensores para captar información y las redes para transmitirla.",
        unidad: 1, orden: 2, subtema: "1.2. Componentes base de tecnologías emergentes", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es el rol principal de los 'Sensores' en los 'Componentes base de tecnologías emergentes'?",
        opciones: { A: "Procesar información.", B: "Almacenar grandes volúmenes de datos.", C: "Actuar como interfaz entre el mundo físico y el sistema de cómputo, capturando datos.", D: "Realizar el enrutamiento de paquetes." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los sensores (C) son dispositivos de entrada que detectan y miden eventos o cambios en el mundo físico (temperatura, movimiento, etc.) y los convierten en señales que un sistema de cómputo puede procesar.",
        unidad: 1, orden: 3, subtema: "1.2.1. Sensores", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "En el contexto de ATE, ¿cuál es el componente 'Datos'?",
        opciones: { A: "La energía eléctrica que alimenta los dispositivos.", B: "La información capturada y transmitida por los sensores, que es la materia prima para el análisis y la toma de decisiones.", C: "El código fuente de los algoritmos de IA.", D: "Las especificaciones de los requerimientos de usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Datos (B) son la información vital que se recopila, se almacena y se analiza. En las tecnologías emergentes, los datos suelen ser masivos y provienen de diversas fuentes (sensores, redes).",
        unidad: 1, orden: 4, subtema: "1.2.2. Datos", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Cuál es el propósito de las 'Redes y protocolos de comunicación' en este contexto?",
        opciones: { A: "Traducir los datos del mundo físico a señales digitales.", B: "Asegurar el transporte seguro y confiable de los 'Datos' entre los sensores/dispositivos y la nube/servidores.", C: "Proveer la energía a los dispositivos.", D: "Solo se utilizan para la conexión a redes WiFi tradicionales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las Redes y protocolos (B) definen las reglas (protocolos) y la infraestructura (redes) que permiten que los dispositivos de cómputo se interconecten y envíen los datos recolectados al centro de procesamiento (la nube).",
        unidad: 1, orden: 5, subtema: "1.2.3. Redes y protocolos de comunicación", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Qué son los 'Dispositivos de cómputo y embebidos para sistemas inteligentes'?",
        opciones: { A: "Computadoras de escritorio de alto rendimiento.", B: "Sistemas de cómputo compactos diseñados para realizar tareas específicas dentro de sistemas más grandes (ej. Raspberry Pi, microcontroladores).", C: "Servidores en la nube.", D: "Dispositivos que no se conectan a internet." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los sistemas embebidos (B) son pequeños ordenadores o microcontroladores diseñados para una función específica. Son esenciales como puertas de enlace o para la toma de decisiones en el borde (Edge Computing) de los sistemas inteligentes.",
        unidad: 1, orden: 6, subtema: "1.2.4. Dispositivos de cómputo y embebidos para sistemas inteligentes", tituloUnidad: "Introducción a las tecnologías emergentes"
    },
    {
        pregunta: "¿Qué disciplina de la IA permite a las máquinas 'aprender' patrones y hacer predicciones sin ser programadas explícitamente para cada tarea?",
        opciones: { A: "Redes y protocolos de comunicación.", B: "Aprendizaje automático (Machine Learning).", C: "Realidad Aumentada.", D: "Internet de las Cosas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Aprendizaje Automático (B) es la disciplina clave dentro de la IA que se enfoca en el desarrollo de algoritmos que mejoran su rendimiento con la exposición a datos, sin necesidad de reglas explícitas.",
        unidad: 2, orden: 7, subtema: "2.1. Aprendizaje automático", tituloUnidad: "Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué concepto se refiere al manejo y análisis de conjuntos de 'Datos' tan grandes y complejos que los métodos tradicionales de procesamiento no son suficientes?",
        opciones: { A: "Cómputo móvil.", B: "Datos masivos (Big Data).", C: "Visión computacional.", D: "Cómputo embebido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Datos Masivos o Big Data (B) se definen por el gran Volumen, Velocidad y Variedad de la información, y requieren nuevas herramientas y técnicas para su análisis.",
        unidad: 2, orden: 8, subtema: "2.2. Datos masivos", tituloUnidad: "Tecnologías Emergentes"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de los 'Ambientes inteligentes'?",
        opciones: { A: "Programar videojuegos de alta complejidad.", B: "Crear entornos físicos o virtuales que reaccionan de manera proactiva a las personas o eventos para mejorar su experiencia.", C: "Solo gestionar bases de datos relacionales.", D: "Diseñar algoritmos de compresión de imágenes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Ambientes inteligentes (B) (ej. casas inteligentes, ciudades inteligentes) utilizan sensores y computación para adaptar dinámicamente sus recursos (luces, clima, seguridad) a las necesidades del usuario en tiempo real.",
        unidad: 2, orden: 9, subtema: "2.3. Ambientes inteligentes", tituloUnidad: "Tecnologías Emergentes"
    },
    {
        pregunta: "¿Qué tecnología es fundamental en el desarrollo de dispositivos como relojes inteligentes y monitores de salud portátiles?",
        opciones: { A: "Realidad Virtual.", B: "Patrones de diseño.", C: "Cómputo móvil y vestible (Wearable Computing).", D: "Computación cuántica." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El Cómputo móvil y vestible (C) se refiere a la tecnología que se lleva puesta (wearables) y es la base para el seguimiento continuo de la salud (monitores cardíacos, smartwatches, etc.) y la interacción móvil avanzada.",
        unidad: 2, orden: 10, subtema: "2.4. Cómputo móvil y vestible", tituloUnidad: "Tecnologías Emergentes"
    }
];

// --- FUNCIÓN DE EJECUCIÓN DEL SEEDER (Genérica) ---
async function seedCourseQuestions(courseId, preguntasArray, nombreCurso, limpiarColeccion = false) {
    const courseRef = doc(db, "cursos", courseId);
    const preguntasCollectionRef = collection(courseRef, "preguntas");

    try {

        // 1. LIMPIEZA (si se solicitó)
        if (limpiarColeccion) {
            console.log(`1. Limpiando colección anterior para ${nombreCurso}...`);
            const snapshot = await getDocs(preguntasCollectionRef);
            if (snapshot.size > 0) {
                const batch = writeBatch(db);
                snapshot.docs.forEach((d) => {
                    batch.delete(d.ref);
                });
                await batch.commit();
                console.log(`✅ Se eliminaron ${snapshot.size} preguntas existentes.`);
            } else {
                console.log("No había preguntas anteriores que limpiar.");
            }
        }

        // 2. AÑADIR LAS PREGUNTAS
        console.log(`2. Añadiendo ${preguntasArray.length} preguntas para ${nombreCurso}...`);
        const batch = writeBatch(db);
        for (const pregunta of preguntasArray) {
            const newDocRef = doc(preguntasCollectionRef);
            // Añadimos el nombre del curso a CADA pregunta
            batch.set(newDocRef, { ...pregunta, nombreCurso: nombreCurso });
        }
        await batch.commit();

        const successMsg = `✅ ÉXITO: Se guardaron ${preguntasArray.length} preguntas para ${nombreCurso}.`;
        console.log(`%c${successMsg}`, 'color: green; font-weight: bold;');
        alert(successMsg);

    } catch (error) {
        console.error(`🚨 Error catastrófico en el Seeder para ${nombreCurso}:`, error);
        alert(`ERROR (Python): ${error.message}`);
    }
}


// --- IV. FUNCIÓN AUTO-EJECUTABLE (IIFE) - EJECUTA TODO (¡Añadido!) ---
(async () => {
    console.log("%cINICIANDO SEEDER COMPLETO PARA 4TO SEMESTRE...", 'color: yellow; font-weight: bold;');

    // Lista de todas las tareas a ejecutar
    const tareas = [
        seedCourseQuestions(ID_PYTHON, preguntasPython, "Lenguaje de Programación Python", true),
        seedCourseQuestions(ID_REQUERIMIENTOS, preguntasRequerimientos, "Ingeniería de Requerimientos", true),
        seedCourseQuestions(ID_ESTRUCTURAS, preguntasEstructuras, "Estructuras de Datos", true),
        seedCourseQuestions(ID_PARADIGMAS, preguntasParadigmas, "Paradigmas de la Programación", true),
        seedCourseQuestions(ID_ATE, preguntasATE, "Análisis de Tecnologías Emergentes", true),
        seedCourseQuestions(ID_POO, preguntasPOO, "Programación Orientada a Objetos", true),
    ];

    // Ejecutar todas las tareas en paralelo
    const resultados = await Promise.all(tareas);

    let errores = 0;
    resultados.forEach(res => {
        if (!res.success) {
            console.error(res.message);
            errores++;
        }
    });

    if (errores === 0) {
        const finalMsg = `\n\n--- 🎉 ¡SEMESTRADO COMPLETO! 🎉 ---\nSe insertaron 60 preguntas (10 por curso) con éxito en la base de datos.`;
        console.log(`%c${finalMsg}`, 'color: #007bff; font-weight: bold; font-size: 16px;');
        alert(finalMsg);
    } else {
        const errorMsg = `\n\n--- ⚠️ PROCESO TERMINADO CON ${errores} ERRORES ⚠️ ---\nRevisa la consola para ver qué cursos fallaron.`;
        console.error(errorMsg);
        alert(errorMsg);
    }
})();