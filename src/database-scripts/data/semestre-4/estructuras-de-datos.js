// ID del curso
export const ID_ESTRUCTURAS = "estructuras-de-datos";

// 5. 🌳 ESTRUCTURAS DE DATOS (10 Preguntas Secuenciales - Primeros 10 Subtemas)
export const preguntasEstructuras = [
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