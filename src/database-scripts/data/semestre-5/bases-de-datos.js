// --- I. IDS Y NOMBRES DE CURSOS (Ajusta estos IDs si es necesario) ---
export const ID_BASES_DATOS = "bases-de-datos";

// --- 🗃️ PREGUNTAS DE BASES DE DATOS (GENERADAS POR IA - 105 PREGUNTAS) ---
export const preguntasBasesDatos = [
    // --- UNIDAD I: Historia de las bases de datos ---
    // 1.1. Conceptos básicos (5 preguntas)
    {
        pregunta: "¿Qué es un 'dato'?",
        opciones: { A: "Información procesada y organizada.", B: "Una representación simbólica (numérica, alfabética) de un atributo o variable.", C: "Un sistema para almacenar información.", D: "Un sinónimo de base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un 'dato' (B) es la unidad mínima de información sin procesar, es la materia prima. (A) es la definición de 'información'.",
        unidad: 1, orden: 1, subtema: "1.1. Conceptos básicos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué es una 'Base de Datos'?",
        opciones: { A: "Un programa de software como Microsoft Excel.", B: "Una colección de datos organizados y estructurados que se almacenan electrónicamente.", C: "Una sola tabla de información.", D: "Un lenguaje de programación para consultar datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una base de datos (B) es el 'contenedor' de los datos. Está diseñada para ser organizada y accesible. (A) Excel es una hoja de cálculo, no un SGBD. (D) es la definición de un lenguaje como SQL.",
        unidad: 1, orden: 2, subtema: "1.1. Conceptos básicos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'Datos' e 'Información'?",
        opciones: { A: "No hay diferencia, son sinónimos.", B: "Los datos son visuales, la información es textual.", C: "Los 'Datos' son hechos crudos; la 'Información' son datos procesados, organizados y con un contexto.", D: "Los datos se almacenan en el disco, la información en la RAM." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) El dato es '5'. La información es 'La calificación del alumno es 5'. El procesamiento (contexto) convierte el dato en información útil.",
        unidad: 1, orden: 3, subtema: "1.1. Conceptos básicos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué es un 'Metadato'?",
        opciones: { A: "Datos sobre los datos.", B: "Datos que son más importantes que otros.", C: "Datos encriptados.", D: "Información que ha sido procesada." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Los metadatos (A) describen la estructura, tipo, restricciones y contexto de los datos. Ej: 'El campo 'precio' es de tipo numérico, no puede ser nulo'.",
        unidad: 1, orden: 4, subtema: "1.1. Conceptos básicos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué es una 'Tabla' (o 'Relación') en una base de datos relacional?",
        opciones: { A: "El nombre de la base de datos.", B: "Un informe o reporte.", C: "El conjunto de todas las bases de datos.", D: "Una estructura de cuadrícula (filas y columnas) que almacena datos sobre una entidad específica." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Una tabla (D) organiza los datos. Las 'columnas' (atributos) definen qué datos se guardan, y las 'filas' (tuplas) representan un registro individual de esa entidad.",
        unidad: 1, orden: 5, subtema: "1.1. Conceptos básicos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    // 1.2. Historia de los sistemas de bases de datos (5 preguntas)
    {
        pregunta: "¿Cuáles fueron los precursores de los SGBD modernos, predominantes en los años 60 y 70?",
        opciones: { A: "Sistemas Relacionales (SQL).", B: "Sistemas NoSQL (MongoDB).", C: "Sistemas Jerárquicos (IMS) y de Red (CODASYL).", D: "Hojas de cálculo (Excel)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Antes del modelo relacional, los datos se estructuraban en 'árboles' (Jerárquicos) (C) o en grafos más complejos (Red), lo que hacía la navegación de datos muy rígida.",
        unidad: 1, orden: 6, subtema: "1.2. Historia de los sistemas de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Quién es considerado el 'padre' del modelo relacional de bases de datos (publicado en 1970)?",
        opciones: { A: "Bill Gates (Microsoft)", B: "Larry Ellison (Oracle)", C: "Edgar F. Codd (IBM)", D: "Michael Stonebraker (PostgreSQL)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Edgar F. Codd (C) revolucionó el campo con su artículo 'A Relational Model of Data for Large Shared Data Banks', proponiendo que los datos se almacenaran en tablas simples (relaciones).",
        unidad: 1, orden: 7, subtema: "1.2. Historia de los sistemas de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué modelo de base de datos se popularizó masivamente desde los años 80 hasta la actualidad, basado en el trabajo de Codd?",
        opciones: { A: "El modelo Relacional (SQL)", B: "El modelo Jerárquico", C: "El modelo Documental (NoSQL)", D: "El modelo de Red" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El modelo Relacional (A), implementado a través de SGBD como Oracle, SQL Server, MySQL y PostgreSQL, ha dominado la industria durante décadas.",
        unidad: 1, orden: 8, subtema: "1.2. Historia de los sistemas de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué tendencia reciente (desde ~2009) surgió para manejar grandes volúmenes de datos no estructurados y escalar horizontalmente (Big Data)?",
        opciones: { A: "Bases de datos de Red.", B: "Bases de datos NoSQL.", C: "Bases de datos de escritorio (Access).", D: "Bases de datos Jerárquicas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. NoSQL (B) ('Not Only SQL') surgió para solucionar problemas de escalabilidad (Big Data) y flexibilidad (datos no estructurados) que el modelo relacional rígido no manejaba bien. Ej: MongoDB, Cassandra.",
        unidad: 1, orden: 9, subtema: "1.2. Historia de los sistemas de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Cuál fue el primer SGBD Relacional comercialmente exitoso?",
        opciones: { A: "MySQL", B: "Oracle", C: "IMS (de IBM)", D: "MongoDB" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Oracle (B), lanzado por Relational Software Inc. (ahora Oracle Corporation) a finales de los 70, fue uno de los primeros SGBD Relacionales en el mercado y se convirtió en un estándar de la industria.",
        unidad: 1, orden: 10, subtema: "1.2. Historia de los sistemas de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    // 1.3. Entorno de un sistema de bases de datos (5 preguntas)
    {
        pregunta: "En un entorno de base de datos, ¿qué rol tiene el 'Usuario Final'?",
        opciones: { A: "Diseña y mantiene la base de datos (DBA).", B: "Escribe el software del SGBD.", C: "Utiliza la base de datos (a través de una aplicación) para consultar o modificar datos.", D: "Diseña las aplicaciones que acceden a la base de datos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El usuario final (C) es el 'cliente' del sistema. Interactúa con una aplicación (ej. un cajero automático, una app web) que, a su vez, interactúa con la base de datos.",
        unidad: 1, orden: 11, subtema: "1.3. Entorno de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Cuál es la función del 'DBA' (Administrador de la Base de Datos)?",
        opciones: { A: "Solo introduce datos en las tablas.", B: "Es el responsable del diseño, seguridad, rendimiento, copias de seguridad y mantenimiento general del SGBD.", C: "Es un usuario final que solo hace consultas.", D: "Programa la aplicación web." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El DBA (B) es el rol técnico encargado de la salud y eficiencia de todo el entorno de la base de datos.",
        unidad: 1, orden: 12, subtema: "1.3. Entorno de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "El 'SGBD' (Sistema Gestor de Bases de Datos) se sitúa entre...",
        opciones: { A: "El usuario y la aplicación.", B: "La aplicación y la base de datos (los datos físicos).", C: "El sistema operativo y el hardware.", D: "El hardware y la red." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El SGBD (B) (ej. MySQL) es el software que recibe las peticiones de la 'aplicación' (ej. 'INSERT...') y se encarga de escribirlas de forma segura en la 'base de datos' (los archivos en el disco).",
        unidad: 1, orden: 13, subtema: "1.3. Entorno de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "Los componentes clave de un entorno de base de datos incluyen: Hardware, Software (SGBD, SO, Aplicación), Datos y...",
        opciones: { A: "Usuarios (Roles)", B: "Electricidad", C: "Internet", D: "Hojas de cálculo" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Un entorno de BD se compone de los 4 elementos: Hardware (servidores), Software (SGBD), Datos (la base) y los 'Usuarios' (A) o 'Roles' (DBA, desarrollador, usuario final) que interactúan con él.",
        unidad: 1, orden: 14, subtema: "1.3. Entorno de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué es el 'Diccionario de Datos' (Data Dictionary)?",
        opciones: { A: "Un archivo de texto con la definición de los datos.", B: "Una parte de la base de datos (metadatos) que almacena la definición de la estructura, tablas, columnas, tipos de datos y restricciones.", C: "El manual de usuario de la base de datos.", D: "Un tipo de usuario final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Diccionario de Datos (B) es la 'base de datos sobre la base de datos'. Es donde el SGBD consulta los metadatos para saber cómo están estructurados los datos.",
        unidad: 1, orden: 15, subtema: "1.3. Entorno de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    // 1.4. Estructura de un sistema de bases de datos (5 preguntas)
    {
        pregunta: "La 'Arquitectura de Tres Niveles' (Three-Tier Architecture) para sistemas de BD consiste en:",
        opciones: { A: "Hardware, Software, Datos.", B: "Nivel Externo (Vista del Usuario), Nivel Conceptual (Esquema) y Nivel Interno (Físico).", C: "Red, Servidor, Cliente.", D: "MySQL, MongoDB, Oracle." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Es el modelo estándar ANSI/SPARC. Nivel Externo (Vistas de cada app), Nivel Conceptual (El 'mapa' lógico de todas las tablas) y Nivel Interno (Cómo se almacenan los bytes en el disco).",
        unidad: 1, orden: 16, subtema: "1.4. Estructura de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué nivel de la arquitectura de tres niveles describe la *estructura física* de almacenamiento (índices, organización de archivos)?",
        opciones: { A: "Nivel Externo (Vistas)", B: "Nivel Conceptual (Esquema Lógico)", C: "Nivel Interno (Esquema Físico)", D: "Nivel de Aplicación" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El Nivel Interno (C) se ocupa de los detalles de bajo nivel (ej. 'Usar un índice B-Tree en esta columna') para optimizar el rendimiento.",
        unidad: 1, orden: 17, subtema: "1.4. Estructura de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué nivel de la arquitectura de tres niveles define la *estructura lógica completa* de la base de datos (todas las tablas y sus relaciones)?",
        opciones: { A: "Nivel Externo (Vistas)", B: "Nivel Conceptual (Esquema Lógico)", C: "Nivel Interno (Esquema Físico)", D: "Nivel de Usuario" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El Nivel Conceptual (B) es el 'plano' maestro. Es lo que el DBA diseña (ej. el Diagrama Entidad-Relación) y define *qué* datos se guardan, independientemente de *cómo* se guardan.",
        unidad: 1, orden: 18, subtema: "1.4. Estructura de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "La 'Independencia Física de Datos' (Physical Data Independence) significa que...",
        opciones: { A: "Se puede cambiar el esquema físico (ej. añadir un índice) sin tener que cambiar el esquema conceptual o las aplicaciones.", B: "Los datos no dependen del hardware.", C: "Los datos están físicamente separados de la aplicación.", D: "Se puede cambiar el esquema conceptual sin cambiar las aplicaciones." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (A) Es una ventaja clave de esta arquitectura. Permite al DBA optimizar el rendimiento (Nivel Interno) sin que los programadores de la aplicación (Nivel Externo) tengan que modificar su código.",
        unidad: 1, orden: 19, subtema: "1.4. Estructura de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "Un 'Esquema' (Schema) en una base de datos es:",
        opciones: { A: "Una consulta SQL.", B: "La descripción formal de la estructura de la base de datos (el 'plano').", C: "Una fila de datos en una tabla.", D: "El hardware del servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El esquema (B) es el diseño. Incluye la definición de las tablas, columnas, tipos de datos, claves primarias, claves foráneas y otras restricciones.",
        unidad: 1, orden: 20, subtema: "1.4. Estructura de un sistema de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    // 1.5. Sistemas gestores de bases de datos (5 preguntas)
    {
        pregunta: "¿Qué es un 'SGBD' (Sistema Gestor de Bases de Datos) o 'DBMS'?",
        opciones: { A: "Es la base de datos en sí (los archivos de datos).", B: "Es el software que permite a los usuarios crear, mantener, controlar y consultar una base de datos.", C: "Es el administrador (DBA).", D: "Es el lenguaje SQL." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El SGBD (B) es el *software* (ej. MySQL, PostgreSQL, SQL Server, MongoDB). Es el 'motor' que gestiona el acceso a los datos.",
        unidad: 1, orden: 21, subtema: "1.5. Sistemas gestores de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Cuál NO es una función principal de un SGBD?",
        opciones: { A: "Definición de datos (DDL).", B: "Manipulación de datos (DML).", C: "Control de concurrencia y seguridad.", D: "Diseño de la interfaz gráfica de la aplicación (UI)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El SGBD (D) se encarga del 'backend' (los datos). El diseño de la UI (Frontend) es responsabilidad de la aplicación que consume los datos.",
        unidad: 1, orden: 22, subtema: "1.5. Sistemas gestores de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "¿Qué significa 'ACID' (Atomicidad, Consistencia, Aislamiento, Durabilidad) en un SGBD?",
        opciones: { A: "Un tipo de SGBD (Bases de datos ácidas).", B: "Un conjunto de propiedades que garantizan la fiabilidad de las 'transacciones' (operaciones).", C: "Un lenguaje de consulta.", D: "Un estándar de seguridad de hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. ACID (B) es el pilar de los SGBD Relacionales. Garantiza que una transacción (ej. 'transferir dinero') o se completa *toda* (Atomicidad, Durabilidad) o no hace *nada*, y no deja los datos en un estado corrupto (Consistencia, Aislamiento).",
        unidad: 1, orden: 23, subtema: "1.5. Sistemas gestores de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "MySQL, PostgreSQL y SQL Server son ejemplos de SGBD...",
        opciones: { A: "Relacionales (RDBMS)", B: "Documentales (NoSQL)", C: "De Grafos (NoSQL)", D: "Jerárquicos" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. (A) Estos son los SGBD Relacionales (basados en SQL y tablas) más populares del mundo.",
        unidad: 1, orden: 24, subtema: "1.5. Sistemas gestores de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },
    {
        pregunta: "MongoDB y Cassandra son ejemplos de SGBD...",
        opciones: { A: "Relacionales (RDBMS)", B: "NoSQL", C: "De Red", D: "Hojas de cálculo" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Son SGBD NoSQL. MongoDB es 'Documental' (almacena JSON) y Cassandra es 'Columna Ancha' (optimizada para alta escritura).",
        unidad: 1, orden: 25, subtema: "1.5. Sistemas gestores de bases de datos", tituloUnidad: "UNIDAD I. Historia de las bases de datos"
    },

    // --- UNIDAD II: Modelado de datos entidad-relación ---
    // 2.1. Tipos de entidad, atributos y claves (5 preguntas)
    {
        pregunta: "¿Qué es una 'Entidad' en un modelo E-R?",
        opciones: { A: "Una fila de una tabla.", B: "Un objeto del mundo real (persona, lugar, cosa, evento) sobre el cual se almacenan datos.", C: "Un atributo o característica.", D: "La base de datos completa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Entidad (B) es el 'sustantivo' del modelo. Ej: 'Alumno', 'Materia', 'Factura'. Se convierte (generalmente) en una tabla.",
        unidad: 2, orden: 26, subtema: "2.1. Tipos de entidad, atributos y claves", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "¿Qué es un 'Atributo'?",
        opciones: { A: "Una tabla.", B: "Una relación entre dos entidades.", C: "Una característica o propiedad que describe a una entidad.", D: "Una clave primaria." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un Atributo (C) es el 'adjetivo' o propiedad. Si la entidad es 'Alumno', sus atributos son 'Nombre', 'FechaNacimiento', 'Matricula'. Se convierten en columnas.",
        unidad: 2, orden: 27, subtema: "2.1. Tipos de entidad, atributos y claves", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "¿Qué es una 'Clave Primaria' (Primary Key)?",
        opciones: { A: "Cualquier atributo de la entidad.", B: "Un atributo (o conjunto de atributos) que identifica de forma *única* a cada registro (fila) en una tabla.", C: "El primer atributo definido en la tabla.", D: "Una clave que se usa para relacionarse con otras tablas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Clave Primaria (B) es el 'DNI' del registro. No puede repetirse y no puede ser nula. Ej: 'Matricula' para 'Alumno'.",
        unidad: 2, orden: 28, subtema: "2.1. Tipos de entidad, atributos y claves", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "Un 'atributo compuesto' es aquel que...",
        opciones: { A: "Puede ser nulo.", B: "Se puede dividir en sub-partes más pequeñas.", C: "Almacena múltiples valores.", D: "Identifica unívocamente a la entidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Es un atributo que tiene su propia estructura. Ej: 'Direccion' se puede componer de 'Calle', 'Numero', 'Ciudad', 'CP'.",
        unidad: 2, orden: 29, subtema: "2.1. Tipos de entidad, atributos y claves", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "Una 'Entidad Débil' (Weak Entity) es aquella que...",
        opciones: { A: "No tiene atributos.", B: "No se relaciona con ninguna otra entidad.", C: "No puede ser identificada unívocamente solo por sus propios atributos; necesita de una clave foránea de otra entidad (dueña).", D: "Tiene muy pocos registros." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. (C) Una entidad débil 'depende' de otra. Ej: 'LineaDeFactura'. No puedes identificar una línea de factura si no sabes a qué 'Factura' pertenece.",
        unidad: 2, orden: 30, subtema: "2.1. Tipos de entidad, atributos y claves", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    // 2.2. Tipos de relación, roles y restricciones estructurales (5 preguntas)
    {
        pregunta: "¿Qué es una 'Relación' en un modelo E-R?",
        opciones: { A: "Es el nombre de una tabla.", B: "Es una asociación o 'verbo' que vincula a dos o más entidades.", C: "Es un atributo de una entidad.", D: "Es la clave primaria." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Relación (B) es el 'verbo'. Ej: 'Un Alumno' (entidad) 'inscribe' (relación) 'Materias' (entidad).",
        unidad: 2, orden: 31, subtema: "2.2. Tipos de relación, roles y restricciones estructurales", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "La 'Cardinalidad' de una relación (ej. 1:N) describe:",
        opciones: { A: "La importancia de la relación.", B: "El número de atributos de la relación.", C: "Cuántas instancias de una entidad pueden (o deben) asociarse con cuántas instancias de otra entidad.", D: "El tipo de datos de la clave foránea." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. (C) Define las 'reglas del negocio'. 1:N (Uno a Muchos) ej: 'Un Cliente' tiene 'Muchas Facturas'. N:M (Muchos a Muchos) ej: 'Muchos Alumnos' inscriben 'Muchas Materias'.",
        unidad: 2, orden: 32, subtema: "2.2. Tipos de relación, roles y restricciones estructurales", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "En una relación 'Un Alumno inscribe Materias' (N:M), ¿cómo se implementa esto en el modelo relacional?",
        opciones: { A: "Se añade la clave del Alumno en la tabla Materias.", B: "Se añade la clave de la Materia en la tabla Alumnos.", C: "Se crea una tercera tabla 'puente' (ej. 'Inscripcion') que contiene la clave del Alumno y la clave de la Materia.", D: "No se puede implementar." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las relaciones N:M (Muchos a Muchos) (C) son obligatorias de implementar con una 'tabla asociativa' o 'tabla puente' que descompone la relación en dos relaciones 1:N.",
        unidad: 2, orden: 33, subtema: "2.2. Tipos de relación, roles y restricciones estructurales", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "¿Qué es una 'Clave Foránea' (Foreign Key)?",
        opciones: { A: "Una clave primaria de otra tabla.", B: "Un atributo en una tabla que apunta a la 'Clave Primaria' de otra tabla, estableciendo la relación.", C: "Una clave que no es única.", D: "Una clave de encriptación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Es el 'pegamento' del modelo relacional. En una relación 1:N (Cliente -> Factura), la tabla 'Factura' (el lado 'N') debe tener una columna 'ID_Cliente' (la Clave Foránea) que apunte a la clave primaria del Cliente.",
        unidad: 2, orden: 34, subtema: "2.2. Tipos de relación, roles y restricciones estructurales", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "La 'Participación' (o 'Modalidad') de una relación indica si es...",
        opciones: { A: "Opcional (0) o Mandatoria (1).", B: "De Uno a Muchos (1:N).", C: "De Muchos a Muchos (N:M).", D: "Interna o Externa." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (A) Es la 'cardinalidad mínima'. Ej: ¿Puede existir un 'Cliente' sin 'Factura'? Sí (0). ¿Puede existir una 'Factura' sin 'Cliente'? No (1). Define si la clave foránea puede ser nula.",
        unidad: 2, orden: 35, subtema: "2.2. Tipos de relación, roles y restricciones estructurales", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    // 2.3. Diagramas Entidad-Relación (cubriendo 2.3.1 - 2.3.5) (5 preguntas)
    {
        pregunta: "¿Qué es un 'Diagrama Entidad-Relación' (DER)?",
        opciones: { A: "El código SQL para crear la base de datos.", B: "Una representación visual (un 'plano') del modelo conceptual de la base de datos.", C: "Una tabla de datos.", D: "Un formulario para insertar datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la herramienta de modelado (B) que usan los diseñadores de BD para comunicar la estructura: las Entidades (cajas), Atributos (círculos/listas) y Relaciones (rombos/líneas).",
        unidad: 2, orden: 36, subtema: "2.3. Diagramas Entidad-Relación", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "¿Qué notación DER utiliza símbolos de 'pata de gallo' (tres líneas) para representar el lado 'Muchos' (N) de una relación?",
        opciones: { A: "Notación 'Classic' (Chen)", B: "Notación 'Crow's Foot' (Pata de Gallo)", C: "Notación UML", D: "Notación IDEF1X" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La notación 'Crow's Foot' (B) es muy popular hoy en día (usada en herramientas como MySQL Workbench) por ser muy explícita visualmente para mostrar cardinalidad (0, 1, N).",
        unidad: 2, orden: 37, subtema: "2.3.1. Crow’s Foot", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "¿Qué notación DER (la 'clásica') utiliza 'rombos' para representar las 'Relaciones'?",
        opciones: { A: "Notación 'Classic' (Chen)", B: "Notación 'Crow's Foot'", C: "Notación UML", D: "Notación 'Connect to columns'" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La notación original de Peter Chen (A) es la 'clásica'. Usa cajas (Entidades), rombos (Relaciones) y óvalos (Atributos).",
        unidad: 2, orden: 38, subtema: "2.3.2. Classic", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "¿Qué notación, más usada en Ingeniería de Software, representa las 'Entidades' como 'Clases' y las 'Relaciones' como 'Asociaciones'?",
        opciones: { A: "IDEF1X", B: "Crow's Foot", C: "UML (Unified Modeling Language)", D: "Classic (Chen)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. UML (C) no es *solo* para bases de datos, es para modelado de software en general. Sus 'Diagramas de Clases' pueden usarse para modelar la estructura de la base de datos.",
        unidad: 2, orden: 39, subtema: "2.3.4. UML", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },
    {
        pregunta: "¿Qué notación DER es un estándar federal de EE. UU. (FIPS) y es muy detallada, usada en ingeniería y modelado de datos complejo?",
        opciones: { A: "Crow's Foot", B: "IDEF1X", C: "UML", D: "Classic (Chen)" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. IDEF1X (B) es una notación muy formal y rigurosa, a menudo utilizada en proyectos gubernamentales o de ingeniería a gran escala para un modelado de datos muy preciso.",
        unidad: 2, orden: 40, subtema: "2.3.5. IDEF1X", tituloUnidad: "UNIDAD II. Modelado de datos entidad-relación"
    },

    // --- UNIDAD III: Álgebra relacional ---
    // 3.1. Estructura de bases de datos relacionales (5 preguntas)
    {
        pregunta: "En el modelo relacional, ¿cómo se llama una 'fila' de una tabla?",
        opciones: { A: "Atributo o Columna", B: "Relación o Tabla", C: "Tupla o Registro", D: "Esquema" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La terminología formal es 'Tupla' (C). En la práctica, se le llama 'Registro' (Row) o 'Fila'.",
        unidad: 3, orden: 41, subtema: "3.1. Estructura de bases de datos relacionales.", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "En el modelo relacional, ¿cómo se llama una 'columna' de una tabla?",
        opciones: { A: "Atributo o Campo", B: "Relación o Tabla", C: "Tupla o Registro", D: "Clave" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La terminología formal es 'Atributo' (A). En la práctica, se le llama 'Campo' (Field) o 'Columna' (Column).",
        unidad: 3, orden: 42, subtema: "3.1. Estructura de bases de datos relacionales.", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "En el modelo relacional, ¿cómo se llama la 'tabla' completa?",
        opciones: { A: "Atributo", B: "Relación", C: "Tupla", D: "Dominio" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La terminología formal para una 'Tabla' es 'Relación' (B). De ahí el nombre 'Modelo Relacional'.",
        unidad: 3, orden: 43, subtema: "3.1. Estructura de bases de datos relacionales.", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "¿Qué es el 'Dominio' (Domain) de un atributo?",
        opciones: { A: "El nombre de la columna.", B: "El conjunto de todos los valores *posibles* y *válidos* para ese atributo.", C: "Si es clave primaria o no.", D: "El nombre de la tabla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El dominio (B) define las reglas. Ej: El dominio de 'Edad' puede ser 'Números enteros entre 0 y 120'. El 'tipo de dato' (INT) es una implementación de esa regla.",
        unidad: 3, orden: 44, subtema: "3.1. Estructura de bases de datos relacionales.", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "El 'Grado' (Degree) de una relación (tabla) es...",
        opciones: { A: "El número de filas (tuplas).", B: "El número de columnas (atributos).", C: "El número de claves foráneas.", D: "El número de tablas en la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El 'Grado' (B) es el número de atributos (columnas). La 'Cardinalidad' de la relación (no confundir con cardinalidad de la *relación E-R*) es el número de tuplas (filas).",
        unidad: 3, orden: 45, subtema: "3.1. Estructura de bases de datos relacionales.", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    // 3.2. El álgebra relacional (cubriendo 3.2.1 - 3.2.5) (5 preguntas)
    {
        pregunta: "¿Qué es el 'Álgebra Relacional'?",
        opciones: { A: "Un lenguaje de programación (como Java).", B: "Un lenguaje de consulta (como SQL).", C: "Una base teórica (matemática) formal para modelar y consultar datos en el modelo relacional.", D: "El proceso de normalización." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Es el 'lenguaje' teórico que define las operaciones (unión, selección, proyección...) sobre las 'Relaciones' (tablas). SQL es la implementación práctica de esta teoría.",
        unidad: 3, orden: 46, subtema: "3.2.1. Conceptos", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "¿Qué operación del álgebra relacional (y teoría de conjuntos) devuelve las filas que están en la Tabla A *o* en la Tabla B?",
        opciones: { A: "Intersección (∩)", B: "Unión (∪)", C: "Diferencia (-)", D: "Producto Cartesiano (×)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Unión (B) (equivalente a `UNION` en SQL) combina los resultados de dos tablas (que deben ser compatibles en sus columnas).",
        unidad: 3, orden: 47, subtema: "3.2.2. Operaciones de la teoría de conjuntos", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "¿Qué operación unaria del álgebra relacional 'filtra' las filas (tuplas) de una tabla, seleccionando solo las que cumplen una condición?",
        opciones: { A: "Proyección (π)", B: "Selección (σ)", C: "Reunión (⨝)", D: "Producto Cartesiano (×)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La Selección (Sigma, σ) (B) opera 'horizontalmente' sobre la tabla. Es el equivalente a la cláusula `WHERE` en SQL. Ej: σ(Edad > 18)(Alumnos).",
        unidad: 3, orden: 48, subtema: "3.2.3. Operaciones relacionales unarias", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "¿Qué operación unaria del álgebra relacional 'recorta' las columnas (atributos) de una tabla, seleccionando solo las que se especifican?",
        opciones: { A: "Proyección (π)", B: "Selección (σ)", C: "Reunión (⨝)", D: "Diferencia (-)" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La Proyección (Pi, π) (A) opera 'verticalmente' sobre la tabla. Es el equivalente a la cláusula `SELECT` en SQL. Ej: π(Nombre, Matricula)(Alumnos).",
        unidad: 3, orden: 49, subtema: "3.2.3. Operaciones relacionales unarias", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },
    {
        pregunta: "¿Qué operación del álgebra relacional combina filas de dos tablas basándose en una condición de 'join' (generalmente la clave primaria y foránea)?",
        opciones: { A: "Producto Cartesiano (×)", B: "Unión (∪)", C: "Reunión (⨝) (Join)", D: "Selección (σ)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La Reunión (Join) (C) es la operación más importante. Es (conceptualmente) un Producto Cartesiano seguido de una Selección. Es el equivalente a la cláusula `JOIN` en SQL.",
        unidad: 3, orden: 50, subtema: "3.2.4. Operaciones relacionales", tituloUnidad: "UNIDAD III. Álgebra relacional"
    },

    // --- UNIDAD IV: Normalización de bases de datos relacionales ---
    // 4.1. Anomalías en el diseño de bases de datos (5 preguntas)
    {
        pregunta: "¿Qué es una 'anomalía de inserción'?",
        opciones: { A: "Cuando no se pueden insertar datos nuevos.", B: "Cuando, para insertar un dato, se está obligado a insertar datos de otra entidad no relacionada (ej. no poder añadir una 'Materia' nueva si ningún 'Alumno' la ha inscrito).", C: "Cuando se insertan datos duplicados.", D: "Cuando se insertan datos en la tabla incorrecta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Ocurre en tablas mal diseñadas (no normalizadas) donde se mezclan entidades. Ej: Si la tabla 'AlumnoInscripcion' tiene (Matricula, NombreAlumno, ClaveMateria, NombreMateria), no puedes añadir una materia nueva (con su nombre) hasta que un alumno la inscriba.",
        unidad: 4, orden: 51, subtema: "4.1. Anomalías en el diseño de bases de datos", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "¿Qué es una 'anomalía de borrado'?",
        opciones: { A: "Cuando no se puede borrar un registro.", B: "Cuando se borran todos los registros de la tabla por error.", C: "Cuando al borrar un registro (ej. el último 'Alumno' que cursó una 'Materia'), se pierde información de otra entidad (ej. se borra el 'Nombre de la Materia').", D: "Cuando el borrado es muy lento." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Es el problema opuesto. Si el último alumno que cursó 'Cálculo' se da de baja, y borramos su registro, la base de datos 'olvida' que la materia 'Cálculo' existía.",
        unidad: 4, orden: 52, subtema: "4.1. Anomalías en el diseño de bases de datos", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "¿Qué es una 'anomalía de modificación' (o 'actualización')?",
        opciones: { A: "Cuando no se puede modificar un registro.", B: "Cuando, para modificar un dato (ej. el 'Nombre de una Materia'), se debe modificar en *múltiples* filas (en todos los alumnos que la cursan), corriendo el riesgo de inconsistencia.", C: "Cuando la modificación causa un error de sistema.", D: "Cuando la modificación es muy lenta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Si 'Cálculo' está escrito en 100 filas (una por cada alumno), y se quiere cambiar a 'Cálculo Avanzado', hay que actualizar 100 filas. Si se falla en una, la base de datos queda inconsistente.",
        unidad: 4, orden: 53, subtema: "4.1. Anomalías en el diseño de bases de datos", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de la 'Normalización'?",
        opciones: { A: "Hacer la base de datos más rápida (siempre).", B: "Reducir la redundancia de datos y eliminar las anomalías de inserción, borrado y modificación.", C: "Juntar todos los datos en una sola tabla gigante (desnormalización).", D: "Encriptar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La normalización (B) es el proceso de 'descomponer' tablas grandes y mal diseñadas en tablas más pequeñas y bien estructuradas (ej. crear 'Alumnos' y 'Materias' por separado), eliminando la redundancia y las anomalías.",
        unidad: 4, orden: 54, subtema: "4.1. Anomalías en el diseño de bases de datos", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "La 'Redundancia de Datos' (Data Redundancy) es...",
        opciones: { A: "Tener copias de seguridad (backups).", B: "El almacenamiento innecesario de los mismos datos en múltiples lugares (filas).", C: "Datos que no se usan (obsoletos).", D: "Datos encriptados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Es la causa raíz de las anomalías. Guardar el 'NombreMateria' en cada fila de 'Inscripcion' es redundante. Lo correcto es guardarlo *una sola vez* en la tabla 'Materias'.",
        unidad: 4, orden: 55, subtema: "4.1. Anomalías en el diseño de bases de datos", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    // 4.2. Dependencias funcionales (5 preguntas)
    {
        pregunta: "¿Qué es una 'Dependencia Funcional' (X -> Y)?",
        opciones: { A: "Que la base de datos 'depende' de que el hardware funcione.", B: "Una restricción entre dos atributos (o conjuntos) donde el valor de 'X' *determina* unívocamente el valor de 'Y'.", C: "Que una clave foránea depende de una primaria.", D: "Que una función (programación) depende de un trigger." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Se lee 'X determina a Y'. Es la regla del negocio. Ej: 'Matricula -> NombreAlumno'. Si me das la Matrícula (X), puedo determinar *un solo* NombreAlumno (Y).",
        unidad: 4, orden: 56, subtema: "4.2. Dependencias funcionales", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "En la dependencia 'Matricula -> NombreAlumno', ¿qué es 'Matricula'?",
        opciones: { A: "El dependiente.", B: "El determinante.", C: "La anomalía.", D: "La redundancia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) El lado izquierdo (X) es el 'determinante' (el que determina). El lado derecho (Y) es el 'dependiente' (el determinado).",
        unidad: 4, orden: 57, subtema: "4.2. Dependencias funcionales", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "Una 'Dependencia Funcional Completa' (Full Functional Dependency) significa que...",
        opciones: { A: "Y depende de *toda* la clave X, no solo de una parte de ella.", B: "X depende de Y.", C: "La dependencia es opcional.", D: "X y Y son la misma cosa." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (A) Es clave para la 2FN. Si la clave primaria es (ID_Alumno, ID_Materia), una dependencia completa sería (ID_Alumno, ID_Materia) -> Calificacion. 'Calificacion' depende de *ambas* partes.",
        unidad: 4, orden: 58, subtema: "4.2. Dependencias funcionales", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "Una 'Dependencia Funcional Parcial' significa que...",
        opciones: { A: "Y depende solo de *una parte* de una clave primaria compuesta.", B: "Y a veces depende de X.", C: "X determina solo la mitad de Y.", D: "La dependencia está incompleta." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (A) Es lo que la 2FN busca eliminar. Si la clave es (ID_Alumno, ID_Materia) y existe la dependencia 'ID_Alumno -> NombreAlumno', eso es una dependencia parcial (NombreAlumno solo depende de *parte* de la clave).",
        unidad: 4, orden: 59, subtema: "4.2. Dependencias funcionales", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "Una 'Dependencia Transitiva' (A -> B -> C) significa que...",
        opciones: { A: "A determina a B, y B determina a C; por lo tanto, A (que no es clave) determina a C (que no es clave).", B: "A determina a C directamente.", C: "La dependencia es temporal.", D: "La dependencia se mueve entre tablas." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (A) Es lo que la 3FN busca eliminar. Ej: 'ID_Alumno -> ID_Carrera' y 'ID_Carrera -> NombreCarrera'. Aquí, un atributo que *no es clave* (ID_Carrera) determina a otro (NombreCarrera).",
        unidad: 4, orden: 60, subtema: "4.2. Dependencias funcionales", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    // 4.3. Proceso de normalización (cubriendo 4.3.1 - 4.3.3) (5 preguntas)
    {
        pregunta: "¿Qué se requiere para que una tabla esté en 'Primera Forma Normal' (1FN)?",
        opciones: { A: "Que no tenga dependencias transitivas.", B: "Que no tenga dependencias parciales.", C: "Que todos sus atributos sean 'atómicos' (no contengan grupos repetitivos o valores múltiples).", D: "Que no tenga redundancia." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 1FN (C) es la regla básica. Prohíbe tener una columna 'Telefonos' donde guardas '555-1234, 555-5678'. Cada celda debe tener un solo valor atómico.",
        unidad: 4, orden: 61, subtema: "4.3.1. Primera, segunda y tercera forma normal (1FN, 2FN y 3FN)", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "Para que una tabla esté en 'Segunda Forma Normal' (2FN), debe estar en 1FN y...",
        opciones: { A: "No tener dependencias transitivas.", B: "No tener dependencias funcionales parciales.", C: "No tener claves primarias.", D: "Estar en 3FN." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. 2FN (B) se enfoca en eliminar dependencias parciales. Si la clave es (A, B), todos los demás atributos deben depender de (A, B) *completo*, no solo de A o solo de B.",
        unidad: 4, orden: 62, subtema: "4.3.1. Primera, segunda y tercera forma normal (1FN, 2FN y 3FN)", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "Para que una tabla esté en 'Tercera Forma Normal' (3FN), debe estar en 2FN y...",
        opciones: { A: "No tener dependencias transitivas.", B: "No tener dependencias parciales.", C: "No tener atributos atómicos.", D: "Estar en BCNF." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. 3FN (A) se enfoca en eliminar dependencias transitivas (donde un atributo que no es clave determina a otro atributo que no es clave).",
        unidad: 4, orden: 63, subtema: "4.3.1. Primera, segunda y tercera forma normal (1FN, 2FN y 3FN)", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "¿Qué es la 'Forma Normal de Boyce-Codd' (BCNF)?",
        opciones: { A: "Es menos estricta que la 3FN.", B: "Es una versión más estricta de la 3FN. Requiere que *cada* determinante (el lado izquierdo de una DF) sea una 'superclave'.", C: "Es lo mismo que la 4FN.", D: "Solo se aplica a dependencias parciales." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. (B) BCNF es más fuerte que 3FN. La 3FN permite que un determinante *no clave* determine a un atributo *clave* (raro). BCNF lo prohíbe. Si X -> Y, X *debe* ser una superclave (candidata a primaria).",
        unidad: 4, orden: 64, subtema: "4.3.2. Forma normal de Boyce-Codd (BCNF)", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },
    {
        pregunta: "¿Qué tipo de anomalía busca eliminar la 'Cuarta Forma Normal' (4FN)?",
        opciones: { A: "Dependencias transitivas.", B: "Dependencias parciales.", C: "Dependencias multivaluadas (Multi-Valued Dependencies).", D: "Dependencias de Join." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. 4FN (C) (y 5FN (D)) son formas normales avanzadas. 4FN trata con 'dependencias multivaluadas' (ej. un 'Profesor' puede enseñar 'múltiples' Materias y hablar 'múltiples' Idiomas, pero esos dos conjuntos no están relacionados entre sí).",
        unidad: 4, orden: 65, subtema: "4.3.3. Cuarta y quinta forma normal (4FN y 5FN)", tituloUnidad: "UNIDAD IV. Normalización de bases de datos relacionales"
    },

    // --- UNIDAD V: SQL --- (Asumiendo que 5.x es Unidad V)
    // 5.1. Definición de esquemas de bases de datos (5 preguntas)
    {
        pregunta: "¿Qué sublenguaje de SQL (DDL, DML, DCL, TCL) se usa para *definir* la estructura (el esquema)?",
        opciones: { A: "DML (Data Manipulation Language)", B: "DDL (Data Definition Language)", C: "DCL (Data Control Language)", D: "TCL (Transaction Control Language)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. DDL (B) es el lenguaje para *definir*. Sus comandos son `CREATE`, `ALTER` y `DROP` (para crear, modificar o borrar tablas, bases de datos, índices...).",
        unidad: 5, orden: 66, subtema: "5.1. Definición de esquemas de bases de datos", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando DDL se utiliza para *crear* una nueva tabla?",
        opciones: { A: "INSERT INTO", B: "SELECT * FROM", C: "CREATE TABLE", D: "ALTER TABLE" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `CREATE TABLE NombreTabla (...);` (C) es el comando fundamental para definir la estructura de una nueva tabla.",
        unidad: 5, orden: 67, subtema: "5.1. Definición de esquemas de bases de datos", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando DDL se utiliza para *modificar* la estructura de una tabla existente (ej. añadir una columna)?",
        opciones: { A: "UPDATE", B: "CREATE TABLE", C: "MODIFY TABLE", D: "ALTER TABLE" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `ALTER TABLE NombreTabla ...` (D) se usa para cambiar la estructura. Ej: `ALTER TABLE Alumnos ADD COLUMN Email VARCHAR(100);`.",
        unidad: 5, orden: 68, subtema: "5.1. Definición de esquemas de bases de datos", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando DDL se utiliza para *eliminar* permanentemente una tabla (y todos sus datos)?",
        opciones: { A: "DELETE FROM", B: "TRUNCATE TABLE", C: "DROP TABLE", D: "REMOVE TABLE" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `DROP TABLE NombreTabla;` (C) elimina la definición de la tabla y todos sus datos. (A) `DELETE` borra filas (DML). (B) `TRUNCATE` borra todas las filas (DDL) pero mantiene la tabla.",
        unidad: 5, orden: 69, subtema: "5.1. Definición de esquemas de bases de datos", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "En `CREATE TABLE Alumnos (ID INT, Nombre VARCHAR(50))`, ¿qué son `INT` y `VARCHAR(50)`?",
        opciones: { A: "Nombres de tablas.", B: "Tipos de datos (Data Types).", C: "Restricciones.", D: "Comandos DDL." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Son los 'tipos de datos' que definen el 'dominio' (qué tipo de dato) puede almacenar cada columna (atributo).",
        unidad: 5, orden: 70, subtema: "5.1. Definición de esquemas de bases de datos", tituloUnidad: "UNIDAD V. SQL"
    },
    // 5.2. Restricciones de integridad (5 preguntas)
    {
        pregunta: "¿Qué restricción (Constraint) asegura que el valor en una columna sea *único* en toda la tabla?",
        opciones: { A: "PRIMARY KEY", B: "UNIQUE", C: "NOT NULL", D: "FOREIGN KEY" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `UNIQUE` (B) (ej. en un 'Email') asegura que no haya duplicados. (A) `PRIMARY KEY` *implica* `UNIQUE` y `NOT NULL`.",
        unidad: 5, orden: 71, subtema: "5.2. Restricciones de integridad", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué restricción (Constraint) asegura que una columna *no* pueda tener un valor nulo?",
        opciones: { A: "PRIMARY KEY", B: "UNIQUE", C: "NOT NULL", D: "CHECK" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `NOT NULL` (C) fuerza a que la columna deba tener un valor en cada inserción o actualización.",
        unidad: 5, orden: 72, subtema: "5.2. Restricciones de integridad", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué restricción (Constraint) define la 'Clave Primaria' de la tabla?",
        opciones: { A: "PRIMARY KEY", B: "UNIQUE", C: "NOT NULL", D: "FOREIGN KEY" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `PRIMARY KEY` (A) es la restricción principal que identifica unívocamente cada fila y (generalmente) crea un índice.",
        unidad: 5, orden: 73, subtema: "5.2. Restricciones de integridad", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué restricción (Constraint) establece la 'Integridad Referencial' (la relación) entre dos tablas?",
        opciones: { A: "PRIMARY KEY", B: "UNIQUE", C: "NOT NULL", D: "FOREIGN KEY" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La `FOREIGN KEY` (D) (Clave Foránea) en una tabla (ej. `Facturas.ID_Cliente`) 'apunta' (REFERENCES) a la `PRIMARY KEY` de otra (ej. `Clientes.ID_Cliente`), asegurando que no se puedan crear facturas de clientes que no existen.",
        unidad: 5, orden: 74, subtema: "5.2. Restricciones de integridad", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué restricción (Constraint) permite definir una regla de negocio personalizada (ej. `Precio > 0`)?",
        opciones: { A: "DEFAULT", B: "CHECK", C: "UNIQUE", D: "NOT NULL" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `CHECK` (B) (ej. `ADD CONSTRAINT CHK_Precio CHECK (Precio > 0)`) valida que el valor cumpla una condición booleana antes de ser insertado o actualizado.",
        unidad: 5, orden: 75, subtema: "5.2. Restricciones de integridad", tituloUnidad: "UNIDAD V. SQL"
    },
    // 5.3. Actualizaciones (DML) (5 preguntas)
    {
        pregunta: "¿Qué sublenguaje de SQL (DDL, DML, DCL, TCL) se usa para *manipular* (insertar, actualizar, borrar) los datos *dentro* de las tablas?",
        opciones: { A: "DML (Data Manipulation Language)", B: "DDL (Data Definition Language)", C: "DCL (Data Control Language)", D: "DQL (Data Query Language)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. DML (A) es el lenguaje para *manipular* los datos. Sus comandos son `INSERT`, `UPDATE` y `DELETE`.",
        unidad: 5, orden: 76, subtema: "5.3. Actualizaciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando DML se utiliza para *añadir* una nueva fila (registro) a una tabla?",
        opciones: { A: "INSERT INTO", B: "UPDATE", C: "DELETE FROM", D: "CREATE" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. `INSERT INTO NombreTabla (Col1, Col2) VALUES (Val1, Val2);` (A) es el comando para crear nuevos registros.",
        unidad: 5, orden: 77, subtema: "5.3. Actualizaciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando DML se utiliza para *modificar* datos en filas *existentes*?",
        opciones: { A: "INSERT INTO", B: "UPDATE", C: "DELETE FROM", D: "ALTER" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `UPDATE NombreTabla SET Col1 = Val1 WHERE Condicion;` (B) es el comando para modificar datos. (D) `ALTER` es DDL, modifica la estructura.",
        unidad: 5, orden: 78, subtema: "5.3. Actualizaciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "Si ejecutas `UPDATE Alumnos SET Calificacion = 10;` (sin cláusula `WHERE`), ¿qué sucede?",
        opciones: { A: "Da un error de sintaxis.", B: "Actualiza solo al primer alumno.", C: "Actualiza la calificación a 10 para *todos* los alumnos en la tabla.", D: "No hace nada." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Este es un error común y peligroso. La cláusula `WHERE` es crucial en `UPDATE` y `DELETE` para filtrar qué filas se ven afectadas.",
        unidad: 5, orden: 79, subtema: "5.3. Actualizaciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando DML se utiliza para *eliminar* filas (registros) de una tabla?",
        opciones: { A: "INSERT INTO", B: "UPDATE", C: "DELETE FROM", D: "DROP" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `DELETE FROM NombreTabla WHERE Condicion;` (C) es el comando para borrar filas. (D) `DROP` es DDL, borra la tabla entera.",
        unidad: 5, orden: 80, subtema: "5.3. Actualizaciones", tituloUnidad: "UNIDAD V. SQL"
    },
    // 5.4. Consultas (cubriendo 5.4.1 - 5.4.4) (5 preguntas)
    {
        pregunta: "¿Qué comando de SQL (a veces llamado DQL - Data Query Language) se utiliza para *recuperar* (consultar) datos?",
        opciones: { A: "INSERT", B: "UPDATE", C: "DELETE", D: "SELECT" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. `SELECT` (D) es el comando central de SQL para leer y recuperar datos de la base de datos.",
        unidad: 5, orden: 81, subtema: "5.4.1. Básicas", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué cláusula de `SELECT` se utiliza para *filtrar* las filas (registros)?",
        opciones: { A: "SELECT", B: "FROM", C: "WHERE", D: "ORDER BY" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `WHERE` (C) (ej. `WHERE Edad > 18`) es el filtro que determina qué filas deben ser devueltas.",
        unidad: 5, orden: 82, subtema: "5.4.1. Básicas", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué cláusula se utiliza para *combinar* filas de dos o más tablas (basado en una reunión)?",
        opciones: { A: "WHERE", B: "GROUP BY", C: "JOIN", D: "UNION" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La cláusula `JOIN` (C) (ej. `... FROM TablaA JOIN TablaB ON A.ID = B.A_ID`) es la implementación SQL del 'Join' del álgebra relacional.",
        unidad: 5, orden: 83, subtema: "5.4.2. Con reuniones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "Una 'consulta anidada' (o 'subconsulta') es:",
        opciones: { A: "Una consulta `SELECT` dentro de otra consulta `SELECT` (ej. en la cláusula `WHERE` o `FROM`).", B: "Dos consultas ejecutadas al mismo tiempo.", C: "Una consulta que usa `JOIN`.", D: "Una consulta que usa `GROUP BY`." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. (A) Es una consulta (el 'query interno') cuyo resultado es utilizado por la consulta principal (el 'query externo'). Ej: `SELECT * FROM Alumnos WHERE ID_Carrera IN (SELECT ID FROM Carreras WHERE Nombre = 'Sistemas');`.",
        unidad: 5, orden: 84, subtema: "5.4.3. Anidadas", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué tipo de función se usa (con `GROUP BY`) para calcular un valor sobre un conjunto de filas (ej. `COUNT`, `SUM`, `AVG`)?",
        opciones: { A: "Funciones de Agregación (Aggregate Functions)", B: "Funciones de Fila (Row Functions)", C: "Funciones de Transacción (TCL)", D: "Funciones de Definición (DDL)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Las Funciones de Agregación (A) colapsan múltiples filas en un solo valor. `GROUP BY` se usa para definir los 'grupos' sobre los cuales se aplicará la función (ej. `COUNT(*)` por cada 'Carrera').",
        unidad: 5, orden: 85, subtema: "5.4.4. Con funciones agregadas", tituloUnidad: "UNIDAD V. SQL"
    },
    // 5.5. Vistas (5 preguntas)
    {
        pregunta: "¿Qué es una 'Vista' (View) en SQL?",
        opciones: { A: "Una tabla física que almacena datos.", B: "Una copia de seguridad de una tabla.", C: "Una 'tabla virtual' cuya definición (una consulta `SELECT`) se almacena en la base de datos.", D: "La interfaz gráfica de usuario." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Vista (C) es una consulta `SELECT` guardada con un nombre. No almacena datos (generalmente), sino que ejecuta la consulta cada vez que se le llama. Es útil para seguridad y simplificación.",
        unidad: 5, orden: 86, subtema: "5.5. Vistas", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Cuál es un beneficio de usar 'Vistas'?",
        opciones: { A: "Mejoran el rendimiento de *todas* las consultas.", B: "Permiten simplificar consultas complejas y restringir el acceso a los datos (seguridad).", C: "Almacenan datos duplicados para mayor velocidad.", D: "Reemplazan la necesidad de tablas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Seguridad: Se le puede dar permiso a un usuario a la 'Vista' (que solo muestra 3 columnas) pero no a la 'Tabla' base (que tiene 20). Simplificación: Una consulta `JOIN` de 5 tablas se puede guardar como una 'Vista' simple.",
        unidad: 5, orden: 87, subtema: "5.5. Vistas", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando DDL se usa para crear una Vista?",
        opciones: { A: "CREATE TABLE", B: "CREATE VIEW", C: "SELECT VIEW", D: "ALTER VIEW" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `CREATE VIEW NombreVista AS (SELECT ...);` (B) es la sintaxis para definir y guardar una nueva vista.",
        unidad: 5, orden: 88, subtema: "5.5. Vistas", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Se puede (generalmente) hacer un `INSERT` o `UPDATE` directamente sobre una 'Vista'?",
        opciones: { A: "Sí, siempre y sin problemas.", B: "Nunca, está prohibido.", C: "A veces: si la vista es 'simple' (basada en una sola tabla y sin agregaciones), puede ser actualizable.", D: "Solo si la vista tiene un `TRIGGER`." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. (C) Las vistas son 'actualizables' bajo condiciones estrictas (generalmente, 1-a-1 con la tabla base). Las vistas complejas (con `JOIN`s, `GROUP BY`, o funciones) no son actualizables.",
        unidad: 5, orden: 89, subtema: "5.5. Vistas", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "Una 'Vista Materializada' (Materialized View) se diferencia de una 'Vista' (View) normal en que...",
        opciones: { A: "Es más fácil de crear.", B: "Es virtual y no ocupa espacio.", C: "Es una 'caché': *sí* almacena físicamente el resultado de la consulta (los datos) y debe ser 'refrescada'.", D: "Solo funciona en MySQL." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. (C) Una Vista Materializada es un compromiso de rendimiento. Es 'rápida' de consultar (porque los datos ya están calculados), pero los datos pueden estar 'obsoletos' (stale) hasta que se refresque.",
        unidad: 5, orden: 90, subtema: "5.5. Vistas", tituloUnidad: "UNIDAD V. SQL"
    },
    // 5.6. Triggers (5 preguntas)
    {
        pregunta: "¿Qué es un 'Trigger' (Disparador) en SQL?",
        opciones: { A: "Un procedimiento almacenado que se ejecuta *automáticamente* cuando ocurre un evento DML (INSERT, UPDATE, DELETE) en una tabla.", B: "Una consulta `SELECT` guardada.", C: "Una restricción de integridad (Constraint).", D: "Un usuario de la base de datos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Un Trigger (A) es una 'acción reactiva'. Se 'dispara' solo cuando ocurre el evento para el que fue definido (ej. `AFTER INSERT ON Facturas...`).",
        unidad: 5, orden: 91, subtema: "5.6. Triggers", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Cuál es un uso común de un 'Trigger'?",
        opciones: { A: "Hacer consultas `SELECT` básicas.", B: "Crear una 'auditoría': guardar un registro en una 'tabla de log' cada vez que alguien modifica un dato sensible.", C: "Crear una nueva tabla.", D: "Definir una clave primaria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Los Triggers son excelentes para lógica de 'auditoría' o para mantener 'datos derivados' (ej. actualizar un 'StockTotal' en otra tabla cuando se inserta una 'Venta').",
        unidad: 5, orden: 92, subtema: "5.6. Triggers", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué significa un trigger `BEFORE INSERT`?",
        opciones: { A: "Que se ejecuta *después* de que la fila se insertó.", B: "Que se ejecuta *antes* de que la fila se inserte en la tabla (y puede modificar los datos que se van a insertar).", C: "Que borra la fila antes de insertarla.", D: "Que solo se aplica a la tabla `BEFORE`." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Un trigger `BEFORE` se ejecuta antes de la acción. Es útil para 'validar' o 'limpiar' datos (ej. convertir un email a minúsculas) antes de que toquen la tabla.",
        unidad: 5, orden: 93, subtema: "5.6. Triggers", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "Dentro de un trigger de `UPDATE` (en PostgreSQL o MySQL), ¿cómo se accede al valor *nuevo* y *antiguo* de la fila?",
        opciones: { A: "Usando `NEW.columna` (para el valor nuevo) y `OLD.columna` (para el valor antiguo).", B: "Usando `A.columna` y `B.columna`.", C: "No se puede acceder, solo se sabe que ocurrió.", D: "Usando `INSERTED.columna` y `DELETED.columna` (SQL Server)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. (A) es la sintaxis estándar (usada por PostgreSQL y MySQL). (D) es la sintaxis usada por SQL Server (que usa pseudo-tablas).",
        unidad: 5, orden: 94, subtema: "5.6. Triggers", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Cuál es una desventaja o riesgo de usar 'Triggers'?",
        opciones: { A: "Son muy lentos y nunca se deben usar.", B: "Añaden 'magia oculta' (lógica de negocio 'invisible') a la base de datos, lo que puede hacer el sistema difícil de depurar y mantener.", C: "No pueden modificar datos en otras tablas.", D: "Solo pueden usarse en una tabla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Es su principal crítica. Un desarrollador hace un simple `INSERT` y no sabe que un 'trigger' está ejecutando 10 acciones más 'por debajo'. Abusar de ellos puede crear 'cajas negras' difíciles de mantener.",
        unidad: 5, orden: 95, subtema: "5.6. Triggers", tituloUnidad: "UNIDAD V. SQL"
    },
    // 5.7. Funciones (5 preguntas)
    {
        pregunta: "¿Qué es una 'Función Definida por el Usuario' (UDF) en SQL?",
        opciones: { A: "Un trigger.", B: "Un procedimiento almacenado.", C: "Una subrutina (como en programación) que acepta parámetros, ejecuta lógica y *debe* devolver un valor (escalar o tabla).", D: "Una consulta `SELECT`." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Una Función (C) es muy similar a una función en programación. Su característica clave es que *siempre* retorna un valor ( `RETURNS` ).",
        unidad: 5, orden: 96, subtema: "5.7. Funciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Cuál es la principal diferencia entre una 'Función' y un 'Procedimiento Almacenado'?",
        opciones: { A: "Las funciones son lentas, los procedimientos son rápidos.", B: "Una 'Función' *debe* devolver un valor; un 'Procedimiento' *no* tiene que devolver un valor (y puede devolver múltiples por parámetros `OUT`).", C: "Las funciones no pueden aceptar parámetros.", D: "Los procedimientos no pueden modificar datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) es la diferencia fundamental. Las Funciones se diseñan para 'calcular' (ej. `CalcularIVA(precio)`) y devolver. Los Procedimientos se diseñan para 'actuar' (ej. `ProcesarCierreDeMes()`).",
        unidad: 5, orden: 97, subtema: "5.7. Funciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Cómo se puede usar una 'Función Escalar' (que devuelve un solo valor) en SQL?",
        opciones: { A: "Solo con el comando `CALL`.", B: "No se puede usar en SQL.", C: "Se puede usar directamente en una consulta `SELECT` (ej. `SELECT CalcularIVA(Precio) FROM Facturas`).", D: "Solo se puede usar en un `TRIGGER`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Esta es la gran ventaja de las funciones (a diferencia de los procedimientos). Se pueden integrar limpiamente en consultas `SELECT` como si fueran una columna más.",
        unidad: 5, orden: 98, subtema: "5.7. Funciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "Una 'Función de Tabla' (Table-Valued Function) es una UDF que...",
        opciones: { A: "Devuelve un solo valor (escalar).", B: "Modifica una tabla.", C: "Devuelve un conjunto de filas (una 'tabla') como resultado.", D: "Crea una tabla." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. (C) Estas funciones son poderosas. Devuelven un 'result set' y pueden ser usadas en la cláusula `FROM` de un `SELECT` como si fueran una tabla real. (Ej: `SELECT * FROM ObtenerAlumnosPorCarrera(5);`).",
        unidad: 5, orden: 99, subtema: "5.7. Funciones", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Por qué se desaconseja (generalmente) que las Funciones (UDFs) modifiquen datos (DML)?",
        opciones: { A: "Porque no pueden (tienen prohibido) modificar datos.", B: "Porque viola el principio de que las funciones 'calculan'. Si se usa en un `SELECT`, puede tener efectos secundarios inesperados.", C: "Es la mejor práctica, siempre deben modificar datos.", D: "Porque es muy lento." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. (B) Aunque *técnicamente* algunas SGBD lo permiten (con restricciones), es una pésima práctica. El `SELECT` está diseñado para 'leer' (ser 'idempotente'). Si una función llamada en un `SELECT` empieza a hacer `INSERT`s o `UPDATE`s, rompe este principio y crea efectos secundarios impredecibles.",
        unidad: 5, orden: 100, subtema: "5.7. Funciones", tituloUnidad: "UNIDAD V. SQL"
    },
    // 5.8. Procedimientos almacenados (5 preguntas)
    {
        pregunta: "¿Qué es un 'Procedimiento Almacenado' (Stored Procedure)?",
        opciones: { A: "Una consulta `SELECT` guardada (una Vista).", B: "Un conjunto de una o más sentencias SQL (DDL, DML, lógica) guardado en la base de datos bajo un nombre, que se puede 'llamar' (CALL) para ejecutar.", C: "Una función que devuelve un valor.", D: "Un trigger que se ejecuta automáticamente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) Es un 'script' o 'programa' guardado en el servidor. Se usa para encapsular lógica de negocio compleja.",
        unidad: 5, orden: 101, subtema: "5.8. Procedimientos almacenados", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué comando se utiliza para *ejecutar* un Procedimiento Almacenado?",
        opciones: { A: "SELECT", B: "RUN", C: "EXECUTE o `EXEC`", D: "PERFORM" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La sintaxis estándar (o muy común) es `EXECUTE` (C) (o su abreviatura `EXEC`) o `CALL`. (Ej: `EXEC ProcesarCierreDeMes;`).",
        unidad: 5, orden: 102, subtema: "5.8. Procedimientos almacenados", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Cuál es un beneficio clave de usar Procedimientos Almacenados?",
        opciones: { A: "Encapsulación y Reducción de Tráfico de Red: En lugar de enviar 100 comandos SQL, la aplicación solo envía 1 (`EXEC mi_proc`).", B: "Siempre son más rápidos que SQL simple.", C: "Solo pueden ser escritos por el DBA.", D: "No pueden aceptar parámetros." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. (A) Encapsulan la lógica. Si el 'proceso de cierre' cambia, solo se modifica el procedimiento, no las 10 aplicaciones que lo usan. También reducen el tráfico de red.",
        unidad: 5, orden: 103, subtema: "5.8. Procedimientos almacenados", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Pueden los Procedimientos Almacenados ejecutar DML (`INSERT`, `UPDATE`, `DELETE`)?",
        opciones: { A: "No, solo pueden leer datos (`SELECT`).", B: "Sí, es su uso principal: encapsular transacciones y lógica de negocio que modifica datos.", C: "Solo si se ejecutan como DBA.", D: "Solo si no aceptan parámetros." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. (B) A diferencia de las Funciones, los Procedimientos están *diseñados* para 'hacer cosas' y modificar datos, manejar transacciones (`COMMIT`, `ROLLBACK`), etc.",
        unidad: 5, orden: 104, subtema: "5.8. Procedimientos almacenados", tituloUnidad: "UNIDAD V. SQL"
    },
    {
        pregunta: "¿Qué es la 'Inyección SQL' (SQL Injection) y cómo ayudan a prevenirla (parcialmente) los Procedimientos Almacenados?",
        opciones: { A: "Un error de sintaxis. Los SP no ayudan.", B: "Un ataque donde el usuario 'inyecta' código SQL malicioso en un formulario (ej. `' OR 1=1 --`). Los SP (si se usan con parámetros) ayudan a prevenirlo.", C: "Inyectar más datos en la BD. Los SP lo facilitan.", D: "Un tipo de SGBD." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. (B) Es el ataque de seguridad web más común. Los SP ayudan si se usan *correctamente* (con parámetros). El SGBD trata el parámetro (ej. `' OR 1=1 --`) como 'texto', no como 'código' ejecutable, neutralizando el ataque.",
        unidad: 5, orden: 105, subtema: "5.8. Procedimientos almacenados", tituloUnidad: "UNIDAD V. SQL"
    }
];

