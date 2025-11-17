// ID del curso
export const ID_ESTRUCTURAS = "estructuras-de-datos";

export const preguntasEstructuras = [
    // --- UNIDAD 1: Fundamentos y Tipos de Listas ---
    // 1.1 Definición (Conceptos Generales)
    {
        pregunta: "¿Qué es una 'estructura de datos'?",
        opciones: { A: "Un lenguaje de programación.", B: "Una forma de organizar, almacenar y gestionar datos en una computadora para que puedan ser utilizados eficientemente.", C: "Un algoritmo para ordenar números.", D: "Un componente de hardware como un disco duro." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la definición fundamental. (A) es una herramienta para implementar estructuras. (C) es un algoritmo que opera *sobre* una estructura. (D) es hardware de almacenamiento físico.",
        unidad: 1, orden: 1, subtema: "1.1 Definición", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál es la diferencia entre una estructura 'estática' y una 'dinámica'?",
        opciones: { A: "Las estáticas son más rápidas.", B: "Las estáticas (ej. array) tienen un tamaño fijo definido en compilación; las dinámicas (ej. lista) crecen y decrecen en ejecución.", C: "Las estáticas no se pueden modificar, las dinámicas sí.", D: "Las dinámicas siempre usan menos memoria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Esta es la definición clave. (A) es relativo, el acceso en arrays estáticos es O(1). (C) es falso, sí se pueden modificar sus valores. (D) es falso, las dinámicas (listas) usan memoria extra para punteros.",
        unidad: 1, orden: 2, subtema: "1.1 Definición", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál de las siguientes es una estructura de datos 'lineal'?",
        opciones: { A: "Un Árbol (Tree).", B: "Un Grafo (Graph).", C: "Una Pila (Stack).", D: "Una Tabla Hash (Hash Table)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). En una estructura lineal (pilas, colas, listas), los elementos se suceden uno tras otro. (A) y (B) son 'no lineales' (jerárquicas/red). (D) es asociativa, no lineal.",
        unidad: 1, orden: 3, subtema: "1.1 Definición", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Qué es un 'Tipo de Dato Abstracto' (TDA o ADT)?",
        opciones: { A: "Es lo mismo que una estructura de datos.", B: "Es la implementación concreta en C++ o Java.", C: "Es la definición lógica y conceptual (operaciones) de una estructura, separada de su implementación.", D: "Es un tipo de dato que no existe." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). El TDA es la 'interfaz' (qué hace, ej. Pila), la estructura de datos es el 'cómo' (ej. array o lista). (A) es incorrecto. (B) es la implementación, no el TDA.",
        unidad: 1, orden: 4, subtema: "1.1 Definición", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "La 'Complejidad Temporal' (Notación Big O) de un algoritmo mide:",
        opciones: { A: "El tiempo exacto en segundos que tarda en ejecutarse.", B: "Cómo escala el tiempo de ejecución (crecimiento) a medida que aumenta el tamaño de la entrada.", C: "La cantidad de memoria RAM que utiliza.", D: "Qué tan difícil es de entender el código." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Mide el 'orden de crecimiento' (escalabilidad), no el tiempo exacto. (A) depende del hardware. (C) es la 'Complejidad Espacial'. (D) es subjetivo.",
        unidad: 1, orden: 5, subtema: "1.1 Definición", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    // 1.1.1 Listas enlazadas sencillas
    {
        pregunta: "¿Qué es un 'nodo' (node) en una lista enlazada sencilla?",
        opciones: { A: "Es el valor del dato únicamente.", B: "Es el puntero al siguiente elemento.", C: "Es una estructura que contiene el dato y un puntero (referencia) al siguiente nodo.", D: "Es un puntero al nodo anterior." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El nodo es la unidad básica de la lista. (A) y (B) son solo *partes* del nodo. (D) es característico de las listas *dobles*.",
        unidad: 1, orden: 6, subtema: "1.1.1 Listas enlazadas sencillas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál es la principal desventaja de una lista enlazada sencilla comparada con un array?",
        opciones: { A: "Tienen un tamaño fijo.", B: "La inserción de elementos al inicio es lenta (O(n)).", C: "El acceso aleatorio (obtener el elemento 'i') es lento (O(n)).", D: "Usan menos memoria que un array." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Para llegar al nodo 'i', debes recorrer 'i' nodos desde el inicio. (A) es falso (son dinámicas). (B) es falso (la inserción al inicio es O(1)). (D) es falso (usan más memoria por los punteros).",
        unidad: 1, orden: 7, subtema: "1.1.1 Listas enlazadas sencillas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Qué valor tiene el puntero 'siguiente' (next) del último nodo de una lista enlazada sencilla?",
        opciones: { A: "Apunta al primer nodo (head).", B: "Apunta a sí mismo.", C: "Apunta a NULL (o nullptr/None).", D: "Apunta a un valor indefinido (basura)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El valor NULL marca el final de la lista. (A) es la definición de una lista *circular*. (B) o (D) serían errores de implementación.",
        unidad: 1, orden: 8, subtema: "1.1.1 Listas enlazadas sencillas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál es la complejidad temporal (Big O) de insertar un nodo al *inicio* (head) de una lista enlazada sencilla?",
        opciones: { A: "O(1) - Constante", B: "O(n) - Lineal", C: "O(log n) - Logarítmica", D: "O(n^2) - Cuadrática" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Solo requiere crear el nodo, apuntar su 'next' al 'head' actual, y actualizar el 'head'. No depende del tamaño de la lista. (B) sería para insertar al *final* (si no se tiene puntero 'tail').",
        unidad: 1, orden: 9, subtema: "1.1.1 Listas enlazadas sencillas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Qué pasa si se pierde la referencia (puntero) al nodo 'head' de una lista enlazada sencilla?",
        opciones: { A: "La lista se invierte automáticamente.", B: "Se puede acceder a la lista a través del último nodo.", C: "La lista completa se pierde (causando una 'fuga de memoria' o 'memory leak').", D: "La lista se convierte en un array." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). El 'head' es el único punto de entrada a la lista. Sin él, no hay forma de encontrar los nodos. (A) y (D) son falsos. (B) es imposible, no se puede ir 'hacia atrás'.",
        unidad: 1, orden: 10, subtema: "1.1.1 Listas enlazadas sencillas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    // 1.1.2 Listas enlazadas dobles
    {
        pregunta: "¿Qué caracteriza al nodo de una 'lista enlazada doble'?",
        opciones: { A: "Tiene dos datos y un puntero 'next'.", B: "Tiene un dato y dos punteros 'next'.", C: "Tiene un dato, un puntero 'next' y un puntero 'prev' (anterior).", D: "Solo tiene un puntero 'prev'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La clave de la lista doble es que cada nodo sabe quién es el siguiente y quién es el anterior. (A), (B) y (D) son incorrectos.",
        unidad: 1, orden: 11, subtema: "1.1.2 Listas enlazadas dobles", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál es la principal ventaja de una lista enlazada doble sobre una sencilla?",
        opciones: { A: "Usa menos memoria.", B: "Permite la 'navegación bidireccional' (recorrerla hacia adelante y hacia atrás).", C: "El acceso aleatorio (get 'i') es O(1).", D: "Es más rápida para insertar al inicio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El puntero 'prev' permite retroceder. (A) es falso, usa más memoria. (C) es falso, sigue siendo O(n). (D) es falso, ambas son O(1).",
        unidad: 1, orden: 12, subtema: "1.1.2 Listas enlazadas dobles", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál es la principal desventaja de una lista enlazada doble?",
        opciones: { A: "No se puede recorrer hacia atrás.", B: "Es más compleja de implementar y consume más memoria (por el puntero 'prev').", C: "La inserción en el medio es imposible.", D: "No puede tener un tamaño dinámico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Hay más sobrecarga de memoria (un puntero extra por nodo) y más punteros que gestionar en las inserciones/eliminaciones. (A) es su principal ventaja. (C) y (D) son falsos.",
        unidad: 1, orden: 13, subtema: "1.1.2 Listas enlazadas dobles", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "En una lista doble, ¿cuál es la complejidad (Big O) de eliminar un nodo específico, *dado un puntero a ese nodo*?",
        opciones: { A: "O(1)", B: "O(n)", C: "O(log n)", D: "O(n^2)" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Si ya tienes el nodo, solo necesitas tomar su 'prev' y su 'next' y enlazarlos entre sí (nodoPrev.next = nodoSig; nodoSig.prev = nodoPrev). No se necesita recorrer la lista.",
        unidad: 1, orden: 14, subtema: "1.1.2 Listas enlazadas dobles", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "El puntero 'prev' del primer nodo (head) en una lista enlazada doble (no circular) apunta a:",
        opciones: { A: "Al último nodo (tail).", B: "A sí mismo.", C: "A NULL.", D: "Al segundo nodo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Así como el 'next' del último nodo es NULL, el 'prev' del primer nodo también es NULL, marcando el inicio. (A) sería una lista doble *circular*.",
        unidad: 1, orden: 15, subtema: "1.1.2 Listas enlazadas dobles", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    // 1.1.3 Listas enlazadas circulares
    {
        pregunta: "¿Qué define a una 'lista enlazada circular' sencilla?",
        opciones: { A: "El puntero 'next' del último nodo (tail) apunta al primer nodo (head).", B: "El puntero 'next' del último nodo apunta a NULL.", C: "Tiene un puntero 'prev' en cada nodo.", D: "Todos los nodos apuntan al nodo 'head'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Se 'cierra el círculo', no hay NULL al final. (B) es una lista sencilla (no circular). (C) sería una lista doble. (D) es incorrecto.",
        unidad: 1, orden: 16, subtema: "1.1.3 Listas enlazadas circulares", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál es una ventaja clave de una lista circular?",
        opciones: { A: "Es más fácil de implementar que una lista sencilla.", B: "Se puede recorrer toda la lista empezando desde *cualquier* nodo.", C: "Usa menos memoria que una lista sencilla.", D: "El acceso aleatorio (get 'i') es O(1)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Como no hay 'fin', puedes entrar en cualquier punto y, si sigues, eventualmente darás la vuelta completa. (A) es falso, es más compleja. (C) es falso. (D) es falso.",
        unidad: 1, orden: 17, subtema: "1.1.3 Listas enlazadas circulares", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Qué aplicación es ideal para una lista enlazada circular?",
        opciones: { A: "Almacenar el historial de un navegador (Back/Forward).", B: "Implementar un planificador 'Round-Robin' (turnos rotativos).", C: "Almacenar datos que nunca se borran.", D: "Implementar una Pila (Stack)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). En 'Round-Robin', das un turno (CPU) a un proceso, y luego lo mueves al 'final' (que es el 'inicio'), pasando al siguiente. (A) es ideal para una lista *doble*. (D) es ideal para lista *sencilla*.",
        unidad: 1, orden: 18, subtema: "1.1.3 Listas enlazadas circulares", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "Al recorrer una lista circular, ¿cuál es el mayor riesgo o error común?",
        opciones: { A: "Llegar a un puntero NULL.", B: "Caer en un 'bucle infinito' (infinite loop) si no se detecta la vuelta al inicio.", C: "Que la lista se borre sola.", D: "Que la lista se invierta." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Como no hay NULL, un `while (nodo != NULL)` se ejecutaría para siempre. Se debe guardar el nodo de inicio y parar cuando se regrese a él. (A) es imposible en una circular.",
        unidad: 1, orden: 19, subtema: "1.1.3 Listas enlazadas circulares", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "En una lista circular, ¿es necesario mantener un puntero 'head'?",
        opciones: { A: "No, con un puntero 'tail' (al último) es suficiente (y eficiente).", B: "Sí, es la única forma de acceder.", C: "Se necesitan 'head' y 'tail' obligatoriamente.", D: "No se usan punteros, se usa un array." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Si solo guardas 'tail', puedes acceder al 'head' (el inicio) con `tail.next`. Esto permite insertar al inicio y al final en O(1) con un solo puntero. (B) y (C) son implementaciones posibles pero menos eficientes.",
        unidad: 1, orden: 20, subtema: "1.1.3 Listas enlazadas circulares", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    // 1.2 Implementación y aplicaciones
    {
        pregunta: "¿Qué TDA (Tipo de Dato Abstracto) se implementa eficientemente usando una lista enlazada sencilla para inserciones/eliminaciones O(1)?",
        opciones: { A: "Una Pila (Stack - LIFO).", B: "Un Array dinámico.", C: "Un Árbol Binario.", D: "Una Cola (Queue - FIFO)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Una Pila (LIFO) solo inserta (push) y saca (pop) de un extremo, lo cual es O(1) en el 'head' de una lista sencilla. (D) es O(1) pero requiere punteros 'head' y 'tail'.",
        unidad: 1, orden: 21, subtema: "1.2 Implementación y aplicaciones", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "Para implementar una 'Cola' (Queue - FIFO) eficientemente (O(1) en encolar y desencolar) con listas, ¿qué se necesita?",
        opciones: { A: "Una lista circular doble.", B: "Una lista sencilla con punteros 'head' y 'tail'.", C: "Una lista sencilla con solo 'head'.", D: "Un array." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se encola (inserta) por el 'tail' (O(1)) y se desencola (elimina) por el 'head' (O(1)). (C) haría que encolar (insertar al final) fuera O(n). (D) haría que desencolar (quitar del inicio) fuera O(n).",
        unidad: 1, orden: 22, subtema: "1.2 Implementación y aplicaciones", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Qué aplicación es ideal para una 'lista enlazada doble'?",
        opciones: { A: "Un planificador de CPU 'Round-Robin'.", B: "El historial de 'Atrás' (Back) y 'Adelante' (Forward) de un navegador web.", C: "Implementar una Pila (Stack).", D: "Almacenar elementos en un disco duro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se necesita navegar en ambas direcciones (atrás y adelante). (A) es ideal para lista *circular*. (C) es ideal para lista *sencilla*. (D) es irrelevante.",
        unidad: 1, orden: 23, subtema: "1.2 Implementación y aplicaciones", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "La implementación de 'memoria dinámica' (como `malloc` en C o `new` en C++) a menudo gestiona los bloques libres usando:",
        opciones: { A: "Una lista enlazada (la 'free list').", B: "Un array estático.", C: "Un archivo de texto.", D: "Una Pila." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). El sistema operativo mantiene una lista enlazada de los bloques de memoria disponibles (libres) para asignarlos rápidamente cuando se solicitan. (B), (C) y (D) son ineficientes para esto.",
        unidad: 1, orden: 24, subtema: "1.2 Implementación y aplicaciones", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "¿Cuál es una desventaja de las listas enlazadas (comparadas con arrays) respecto a la 'localidad de caché' (Cache Locality)?",
        opciones: { A: "Tienen mejor localidad de caché.", B: "Tienen mala localidad de caché, lo que las hace lentas al recorrerlas.", C: "La localidad de caché no afecta a las listas.", D: "Solo los arrays dobles tienen localidad de caché." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Los nodos de la lista están dispersos en la memoria; un array está en bloques contiguos. La CPU es más lenta al saltar por la memoria (lista) que al leer un bloque contiguo (array).",
        unidad: 1, orden: 25, subtema: "1.2 Implementación y aplicaciones", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    // 1.3 Solución de problemas
    {
        pregunta: "PROBLEMA: Necesitas almacenar una colección de 'N' elementos. Las operaciones más frecuentes son 'insertar al inicio' y 'eliminar del inicio'. ¿Qué estructura usas?",
        opciones: { A: "Un Array.", B: "Una Lista Enlazada Sencilla.", C: "Una Lista Enlazada Doble.", D: "Una Tabla Hash." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Lista Sencilla ofrece O(1) para ambas operaciones. (A) es O(n) para ambas. (C) funciona (O(1)) pero gasta memoria extra innecesaria. (D) no es para esto.",
        unidad: 1, orden: 26, subtema: "1.3 Solución de problemas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "PROBLEMA: Necesitas 'acceso aleatorio' (leer el elemento en la posición 'i' muy rápido) y las inserciones/eliminaciones son raras. ¿Qué usas?",
        opciones: { A: "Un Array.", B: "Una Lista Enlazada.", C: "Una Lista Circular.", D: "Una Pila." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). El Array ofrece acceso O(1) por índice (ej. `arr[i]`). (B) y (C) tienen acceso O(n), lo cual es lento. (D) solo permite acceso al tope.",
        unidad: 1, orden: 27, subtema: "1.3 Solución de problemas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "PROBLEMA: ¿Cómo detectas un 'ciclo' (bucle) en una lista enlazada?",
        opciones: { A: "Recorriéndola hasta llegar a NULL.", B: "Usando el algoritmo de 'La Tortuga y la Liebre' (dos punteros, uno rápido y uno lento).", C: "Contando los elementos.", D: "Viendo si usa mucha memoria." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es el algoritmo de Floyd: un puntero avanza de 1 en 1 (tortuga) y otro de 2 en 2 (liebre). Si hay un ciclo, se encontrarán. (A) fallará (bucle infinito). (C) no detecta el ciclo.",
        unidad: 1, orden: 28, subtema: "1.3 Solución de problemas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "PROBLEMA: ¿Cómo inviertes (reverse) una lista enlazada sencilla eficientemente?",
        opciones: { A: "Creando una lista nueva y copiando los elementos en orden inverso (O(n) espacio).", B: "Usando recursión (puede causar desborde de pila O(n) espacio).", C: "De forma iterativa (O(1) espacio), reasignando los punteros 'next' en una sola pasada.", D: "No se puede invertir una lista." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Se usan tres punteros (prev, current, next) para invertir los enlaces 'in situ' sin usar memoria extra. (A) y (B) funcionan pero son menos eficientes en espacio.",
        unidad: 1, orden: 29, subtema: "1.3 Solución de problemas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    {
        pregunta: "PROBLEMA: Tienes una lista enlazada sencilla y quieres borrar un nodo del *medio*, pero solo tienes un puntero a ESE nodo. ¿Es posible en O(1)?",
        opciones: { A: "Sí, simplemente enlazas el anterior con el siguiente.", B: "No, porque no puedes acceder al nodo 'anterior' en una lista sencilla.", C: "Sí, solo se puede en listas dobles.", D: "Sí, copiando los datos del nodo siguiente y borrando el siguiente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Para borrar 'X', necesitas modificar `NodoAnterior.next = X.next`. Pero en una lista sencilla no puedes obtener 'NodoAnterior' desde 'X'. (D) es un truco que funciona *si no es el último nodo*, pero (B) es el problema fundamental.",
        unidad: 1, orden: 30, subtema: "1.3 Solución de problemas", tituloUnidad: "Fundamentos y Tipos de Listas"
    },
    // --- UNIDAD 2: Pilas (Stacks) ---
    // 2.1 Definición
    {
        pregunta: "¿Qué es una 'Pila' (Stack)?",
        opciones: { A: "Una estructura de datos LIFO (Last-In, First-Out).", B: "Una estructura de datos FIFO (First-In, First-Out).", C: "Una estructura que permite acceso por índice (O(1)).", D: "Una estructura que almacena pares clave-valor." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). LIFO significa 'El último en entrar es el primero en salir' (como una pila de platos). (B) es una Cola (Queue). (C) es un Array. (D) es un Mapa o Tabla Hash.",
        unidad: 2, orden: 31, subtema: "2.1 Definición", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Cuáles son las dos operaciones básicas y fundamentales de una Pila?",
        opciones: { A: "Insertar / Eliminar", B: "Enqueue / Dequeue", C: "Push / Pop", D: "Head / Tail" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). 'Push' (apilar) añade un elemento al tope, y 'Pop' (desapilar) lo quita del tope. (B) son las operaciones de una Cola. (A) es genérico. (D) son punteros de una lista.",
        unidad: 2, orden: 32, subtema: "2.1 Definición", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Qué hace la operación 'Peek' (o 'Top') en una Pila?",
        opciones: { A: "Elimina el elemento del tope.", B: "Devuelve el elemento del tope sin eliminarlo.", C: "Añade un elemento al tope.", D: "Revisa si la pila está vacía." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Peek' (o 'Top') permite 'ver' el elemento superior sin modificar la pila. (A) es 'Pop'. (C) es 'Push'. (D) es 'IsEmpty'.",
        unidad: 2, orden: 33, subtema: "2.1 Definición", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Qué es un 'Stack Overflow' (Desbordamiento de Pila)?",
        opciones: { A: "Cuando se intenta hacer 'Pop' en una pila vacía.", B: "Cuando se intenta hacer 'Push' en una pila que ya está llena (en implementaciones estáticas).", C: "Un sitio web para programadores.", D: "Cuando la pila tiene más de 10 elementos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Ocurre cuando se excede la capacidad de memoria asignada a la pila (ej. en un array estático o en la pila de llamadas). (A) es 'Stack Underflow'. (C) es una referencia al sitio, no el concepto.",
        unidad: 2, orden: 34, subtema: "2.1 Definición", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Qué es un 'Stack Underflow' (Subdesbordamiento de Pila)?",
        opciones: { A: "Cuando se intenta hacer 'Pop' (desapilar) de una pila que está vacía.", B: "Cuando se intenta hacer 'Push' (apilar) en una pila llena.", C: "Cuando la pila se implementa con listas.", D: "Cuando la pila tiene pocos elementos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Es un error que ocurre al intentar sacar un elemento de donde ya no hay nada. (B) es 'Stack Overflow'. (C) y (D) son irrelevantes.",
        unidad: 2, orden: 35, subtema: "2.1 Definición", tituloUnidad: "Pilas"
    },
    // 2.2 Implementación y aplicaciones
    {
        pregunta: "¿Cuál es una aplicación clásica de una Pila (Stack)?",
        opciones: { A: "La cola de impresión de una impresora.", B: "El manejo de llamadas a funciones (Call Stack) en un programa.", C: "Un sistema de turnos (ej. banco).", D: "Un algoritmo de 'Breadth-First Search' (BFS)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Cuando una función llama a otra, se 'apila' (push); cuando termina, se 'desapila' (pop). (A), (C) y (D) son ejemplos clásicos de Colas (FIFO).",
        unidad: 2, orden: 36, subtema: "2.2 Implementación y aplicaciones", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Qué aplicación común en editores de texto se implementa con una Pila?",
        opciones: { A: "La función 'Guardar'.", B: "La función 'Copiar'.", C: "La función 'Deshacer' (Undo).", D: "La función 'Buscar'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Cada acción se 'apila' (push). Al presionar 'Undo', se 'desapila' (pop) la última acción y se revierte. (A), (B) y (D) no siguen un patrón LIFO.",
        unidad: 2, orden: 37, subtema: "2.2 Implementación y aplicaciones", tituloUnidad: "Pilas"
    },
    {
        pregunta: "Si implementas una Pila (Stack) usando una Lista Enlazada Sencilla, ¿dónde realizas las operaciones 'Push' y 'Pop' para que sean O(1)?",
        opciones: { A: "Ambas en el 'tail' (final) de la lista.", B: "Ambas en el 'head' (inicio) de la lista.", C: "Push en el 'tail' y Pop en el 'head'.", D: "Push en el 'head' y Pop en el 'tail'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Insertar al inicio (Push) y eliminar del inicio (Pop) son ambas operaciones O(1) en una lista sencilla. (A) y (D) harían que 'Pop' fuera O(n). (C) es el patrón de una Cola.",
        unidad: 2, orden: 38, subtema: "2.2 Implementación y aplicaciones", tituloUnidad: "Pilas"
    },
    {
        pregunta: "Si implementas una Pila (Stack) usando un Array (estático o dinámico), 'Push' y 'Pop' se realizan en:",
        opciones: { A: "El índice 0 del array.", B: "En un índice aleatorio.", C: "En el último índice ocupado (manejado por un puntero 'top' o 'índice').", D: "En el índice del medio del array." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Se mantiene un índice 'top' que apunta al último elemento. Push incrementa 'top' y añade; Pop decrementa 'top' y (opcionalmente) devuelve. (A) sería O(n) por los desplazamientos.",
        unidad: 2, orden: 39, subtema: "2.2 Implementación y aplicaciones", tituloUnidad: "Pilas"
    },
    {
        pregunta: "¿Qué TDA usa internamente la 'Recursión' en la mayoría de los lenguajes de programación?",
        opciones: { A: "Una Cola (Queue).", B: "Una Pila (Stack), conocida como 'Call Stack' o Pila de Llamadas.", C: "Una Tabla Hash.", D: "Un Array." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Cada llamada recursiva es un 'push' a la Pila de Llamadas. Cuando la función retorna (caso base), es un 'pop'. (A), (C) y (D) no son los mecanismos base de la recursión.",
        unidad: 2, orden: 40, subtema: "2.2 Implementación y aplicaciones", tituloUnidad: "Pilas"
    },
    // 2.3 Solución de problemas
    {
        pregunta: "PROBLEMA: ¿Qué estructura de datos es ideal para verificar si los paréntesis '( [ { } ] )' en un código están balanceados?",
        opciones: { A: "Una Cola (Queue).", B: "Una Pila (Stack).", C: "Un Array.", D: "Una Tabla Hash." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se hace 'push' de los paréntesis de apertura ('(', '[', '{'). Al encontrar uno de cierre, se hace 'pop' y se compara si coincide. (A) es FIFO, no serviría para el anidamiento (LIFO).",
        unidad: 2, orden: 41, subtema: "2.3 Solución de problemas", tituloUnidad: "Pilas"
    },
    {
        pregunta: "PROBLEMA: ¿Qué estructura se usa para evaluar una expresión en 'Notación Polaca Inversa' (Postfix), ej. '4 5 + 3 *'?",
        opciones: { A: "Una Pila (Stack).", B: "Una Cola (Queue).", C: "Una Lista Doble.", D: "Un Grafo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Se hace 'push' de los operandos (4, 5). Al encontrar un operador (+), se hace 'pop' de dos operandos (5, 4), se opera (4+5=9) y se hace 'push' del resultado (9).",
        unidad: 2, orden: 42, subtema: "2.3 Solución de problemas", tituloUnidad: "Pilas"
    },
    {
        pregunta: "PROBLEMA: ¿Qué estructura se usa para implementar un algoritmo 'Depth-First Search' (DFS) o 'Recorrido en Profundidad' en un grafo?",
        opciones: { A: "Una Cola (Queue).", B: "Una Pila (Stack) (o recursión, que usa la pila de llamadas).", C: "Un Array ordenado.", D: "Una Tabla Hash." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La Pila (LIFO) asegura que se explore el camino más 'profundo' primero. (A) una Cola (FIFO) se usa para 'Breadth-First Search' (BFS).",
        unidad: 2, orden: 43, subtema: "2.3 Solución de problemas", tituloUnidad: "Pilas"
    },
    {
        pregunta: "PROBLEMA: ¿Cómo se puede invertir el orden de los elementos en una Lista o Array usando una Pila?",
        opciones: { A: "No se puede, la pila los deja igual.", B: "Se hace 'push' de todos los elementos a la Pila, y luego 'pop' de todos ellos (saldrán en orden inverso).", C: "Se usa una Cola para invertirlos.", D: "Se ordenan alfabéticamente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Debido a su naturaleza LIFO, la Pila es una estructura perfecta para invertir secuencias. (A) es falso. (C) una Cola los mantendría en el mismo orden (FIFO).",
        unidad: 2, orden: 44, subtema: "2.3 Solución de problemas", tituloUnidad: "Pilas"
    },
    {
        pregunta: "PROBLEMA: En el algoritmo 'Shunting-yard' (Infix a Postfix), ¿para qué se usa principalmente la Pila?",
        opciones: { A: "Para almacenar la salida final (la expresión Postfix).", B: "Para almacenar y gestionar la precedencia de los 'operadores' (+, -, *, /).", C: "Para almacenar los 'números' (operandos).", D: "No se usa Pila, se usa una Cola." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La Pila de operadores maneja las reglas de precedencia (ej. '*' sale antes que '+'). (A) la salida final se construye en una Cola (Queue) o lista. (C) los números van directo a la salida.",
        unidad: 2, orden: 45, subtema: "2.3 Solución de problemas", tituloUnidad: "Pilas"
    },
    // --- UNIDAD 3: Colas (Queues) ---
    // 3.1 Definición
    {
        pregunta: "¿Qué es una 'Cola' (Queue)?",
        opciones: { A: "Una estructura de datos LIFO (Last-In, First-Out).", B: "Una estructura de datos FIFO (First-In, First-Out).", C: "Una estructura que permite acceso por índice (O(1)).", D: "Una estructura que almacena datos ordenados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). FIFO significa 'El primero en entrar es el primero en salir' (como la fila del supermercado). (A) es una Pila (Stack). (C) es un Array. (D) es una lista ordenada o árbol.",
        unidad: 3, orden: 46, subtema: "3.1 Definición", tituloUnidad: "Colas"
    },
    {
        pregunta: "¿Cuáles son las dos operaciones básicas de una Cola (Queue)?",
        opciones: { A: "Push (apilar) / Pop (desapilar)", B: "Enqueue (encolar) / Dequeue (desencolar)", C: "Insertar / Buscar", D: "Add (añadir) / Peek (ver)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Enqueue' (o 'add', 'offer') añade un elemento al final, y 'Dequeue' (o 'remove', 'poll') lo quita del frente. (A) son las operaciones de una Pila.",
        unidad: 3, orden: 47, subtema: "3.1 Definición", tituloUnidad: "Colas"
    },
    {
        pregunta: "¿En qué extremo de la Cola se realiza la operación 'Enqueue' (encolar)?",
        opciones: { A: "En el 'frente' (front) o 'cabeza' (head).", B: "En el 'final' (rear) o 'cola' (tail).", C: "En cualquier posición (índice).", D: "En el mismo lugar que el Dequeue." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los nuevos elementos se forman al final de la fila. (A) es donde se realiza 'Dequeue' (desencolar). (C) es incorrecto. (D) haría que fuera una Pila.",
        unidad: 3, orden: 48, subtema: "3.1 Definición", tituloUnidad: "Colas"
    },
    {
        pregunta: "¿Qué hace la operación 'Front' (o 'Peek') en una Cola?",
        opciones: { A: "Elimina el primer elemento.", B: "Devuelve el primer elemento (el del frente) sin eliminarlo.", C: "Devuelve el último elemento (el del final).", D: "Añade un elemento al frente." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Permite 'ver' quién es el siguiente en salir, sin sacarlo de la fila. (A) es 'Dequeue'. (C) es incorrecto. (D) sería una operación de Pila (push).",
        unidad: 3, orden: 49, subtema: "3.1 Definición", tituloUnidad: "Colas"
    },
    {
        pregunta: "¿Qué es una 'Cola de Prioridad' (Priority Queue)?",
        opciones: { A: "Es una Cola FIFO normal.", B: "Es una Pila LIFO.", C: "Una estructura donde cada elemento tiene una 'prioridad' y el 'Dequeue' saca al de mayor prioridad.", D: "Una cola que solo acepta números." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). No es estrictamente FIFO; el orden de salida lo da la prioridad, no el orden de llegada. (A) es falso. (B) es incorrecto. (D) es irrelevante.",
        unidad: 3, orden: 50, subtema: "3.1 Definición", tituloUnidad: "Colas"
    },
    // 3.2 Implementación y aplicaciones
    {
        pregunta: "¿Cuál es una aplicación clásica de una Cola (Queue)?",
        opciones: { A: "La función 'Deshacer' (Undo) en un editor de texto.", B: "El 'Call Stack' (pila de llamadas) de un programa.", C: "Un 'spooler' (cola) de impresión.", D: "Verificar paréntesis balanceados." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El primer documento enviado (FIFO) es el primero en imprimirse. (A), (B) y (D) son aplicaciones clásicas de Pilas (LIFO).",
        unidad: 3, orden: 51, subtema: "3.2 Implementación y aplicaciones", tituloUnidad: "Colas"
    },
    {
        pregunta: "Si implementas una Cola (Queue) con un Array simple, ¿qué operación es ineficiente (O(n))?",
        opciones: { A: "Enqueue (Añadir al final).", B: "Dequeue (Eliminar del inicio).", C: "IsEmpty (Ver si está vacía).", D: "Todas son O(1)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Al eliminar el primer elemento (índice 0), todos los demás elementos deben 'recorrerse' una posición hacia atrás (O(n)). (A) y (C) son O(1) (si hay espacio).",
        unidad: 3, orden: 52, subtema: "3.2 Implementación y aplicaciones", tituloUnidad: "Colas"
    },
    {
        pregunta: "¿Qué es una 'Cola Circular' (Circular Queue) y qué problema resuelve?",
        opciones: { A: "Es lo mismo que una lista enlazada circular.", B: "Es una implementación con Array que resuelve el Dequeue O(n), permitiendo reutilizar el espacio al inicio.", C: "Una cola que solo acepta números.", D: "Una cola que no tiene inicio ni fin." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Resuelve el problema de O(n) del array simple, permitiendo que el 'frente' y el 'final' se muevan (usando módulo) sin recorrer elementos. (A) es una estructura diferente. (C) y (D) son falsos.",
        unidad: 3, orden: 53, subtema: "3.2 Implementación y aplicaciones", tituloUnidad: "Colas"
    },
    {
        pregunta: "Para implementar una Cola (Queue) con operaciones O(1) usando Listas Enlazadas, ¿qué se necesita?",
        opciones: { A: "Una lista sencilla con solo puntero 'head'.", B: "Una lista sencilla con punteros 'head' y 'tail'.", C: "Una lista doble.", D: "Un array." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se encola (inserta) por el 'tail' (O(1)) y se desencola (elimina) por el 'head' (O(1)). (A) haría que encolar (insertar al final) fuera O(n). (C) funciona pero es innecesaria.",
        unidad: 3, orden: 54, subtema: "3.2 Implementación y aplicaciones", tituloUnidad: "Colas"
    },
    {
        pregunta: "¿Qué es una 'Deque' (Double-Ended Queue) o Bicola?",
        opciones: { A: "Una Pila.", B: "Una Cola.", C: "Una estructura que permite Enqueue y Dequeue por *ambos* extremos (frente y final).", D: "Una cola con dos punteros 'head'." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es una 'Cola Doblemente Terminada', combinando la funcionalidad de Pila y Cola. (A) y (B) son más restrictivas. (D) es incorrecto.",
        unidad: 3, orden: 55, subtema: "3.2 Implementación y aplicaciones", tituloUnidad: "Colas"
    },
    // 3.3 Solución de problemas
    {
        pregunta: "PROBLEMA: ¿Qué estructura se usa para implementar un algoritmo 'Breadth-First Search' (BFS) o 'Recorrido por Amplitud' en un grafo?",
        opciones: { A: "Una Pila (Stack).", B: "Una Cola (Queue).", C: "Un solo puntero.", D: "Una lista ordenada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Cola (FIFO) asegura que se exploren los nodos 'nivel por nivel' (primero los vecinos, luego los vecinos de los vecinos). (A) una Pila (LIFO) se usa para 'Depth-First Search' (DFS).",
        unidad: 3, orden: 56, subtema: "3.3 Solución de problemas", tituloUnidad: "Colas"
    },
    {
        pregunta: "PROBLEMA: Necesitas gestionar los 'turnos' en un videojuego multijugador o en la atención a clientes. ¿Qué estructura es la más justa?",
        opciones: { A: "Una Pila (LIFO).", B: "Una Cola (FIFO).", C: "Una Tabla Hash.", D: "Un Array." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Cola FIFO asegura que 'el primero en llegar es el primero en ser atendido', lo cual es la definición de un sistema de turnos justo. (A) sería injusto (el último en llegar es atendido primero).",
        unidad: 3, orden: 57, subtema: "3.3 Solución de problemas", tituloUnidad: "Colas"
    },
    {
        pregunta: "PROBLEMA: Un 'buffer' (como el de streaming de video) que almacena datos temporalmente antes de ser procesados, funciona como:",
        opciones: { A: "Una Pila.", B: "Una Cola.", C: "Un Árbol.", D: "Un Grafo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los datos (bytes/frames) llegan (Enqueue) y se procesan/muestran (Dequeue) en el mismo orden (FIFO) para mantener la secuencia. (A), (C) y (D) son incorrectos para este fin.",
        unidad: 3, orden: 58, subtema: "3.3 Solución de problemas", tituloUnidad: "Colas"
    },
    {
        pregunta: "PROBLEMA: ¿Cómo se puede implementar una Pila (Stack) usando dos Colas (Queues)?",
        opciones: { A: "No es posible.", B: "Haciendo 'Push' (Enqueue) en Q1. Para 'Pop', se mueven todos los N-1 elementos de Q1 a Q2, se saca el último (Pop) de Q1, y luego se regresa todo a Q1.", C: "Usando una cola para Push y otra para Pop.", D: "Haciendo Enqueue en ambas colas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es un problema clásico. Se simula el LIFO (Pila) usando el FIFO (Cola) como almacenamiento temporal. (A) es falso. (C) y (D) no implementarían la lógica LIFO.",
        unidad: 3, orden: 59, subtema: "3.3 Solución de problemas", tituloUnidad: "Colas"
    },
    {
        pregunta: "PROBLEMA: ¿Cómo se puede implementar una Cola (Queue) usando dos Pilas (Stacks)?",
        opciones: { A: "No es posible.", B: "Para 'Enqueue' (encolar), se hace 'Push' en S1. Para 'Dequeue' (desencolar), si S2 está vacía, se pasa todo de S1 a S2, y luego se hace 'Pop' de S2.", C: "Haciendo Push en ambas pilas.", D: "Usando una pila para Enqueue y otra para Dequeue simultáneamente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). S1 actúa como la entrada (LIFO) y S2 'invierte' el orden (LIFO de LIFO = FIFO) para la salida. (A) es falso. (C) y (D) son lógicas incorrectas.",
        unidad: 3, orden: 60, subtema: "3.3 Solución de problemas", tituloUnidad: "Colas"
    },
    // --- UNIDAD 4: Árboles ---
    // 4.1 Definición
    {
        pregunta: "¿Qué es un 'Árbol' (Tree) como estructura de datos?",
        opciones: { A: "Una estructura lineal como una lista, pero más rápida.", B: "Una estructura jerárquica no lineal compuesta por nodos conectados.", C: "Una estructura que siempre tiene dos hijos por nodo.", D: "Un sinónimo de un Grafo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es la definición fundamental: no lineal y jerárquica. (A) es falso, no es lineal. (C) es la definición de un árbol binario, no de todos los árboles. (D) es falso, un árbol es un tipo *especial* de grafo (acíclico y conexo).",
        unidad: 4, orden: 61, subtema: "4.1 Definición", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es el nodo 'raíz' (root) de un árbol?",
        opciones: { A: "Cualquier nodo sin hijos.", B: "El único nodo que no tiene un 'padre'. Es el punto de inicio del árbol.", C: "El nodo con el valor más alto.", D: "El nodo que está en el nivel más profundo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es el ancestro común de todos los demás nodos. (A) es un nodo 'hoja' (leaf). (C) y (D) son propiedades de un nodo, pero no definen la raíz.",
        unidad: 4, orden: 62, subtema: "4.1 Definición", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es un nodo 'hoja' (leaf) en un árbol?",
        opciones: { A: "El nodo raíz (root).", B: "Un nodo que no tiene 'hijos' (nodos descendientes).", C: "Un nodo que tiene exactamente un hijo.", D: "Cualquier nodo que no sea la raíz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las hojas son los nodos terminales del árbol. (A) es lo opuesto. (C) es un nodo 'padre' con un solo hijo. (D) es un 'subárbol' o 'descendiente'.",
        unidad: 4, orden: 63, subtema: "4.1 Definición", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es la 'altura' (height) de un árbol?",
        opciones: { A: "El número total de nodos en el árbol.", B: "El número de aristas en el camino más largo desde la raíz hasta una hoja.", C: "El número de nodos en el primer nivel.", D: "El número de hojas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Mide la 'profundidad' máxima del árbol. (A) es el 'tamaño' del árbol. (C) siempre es 1 (la raíz). (D) es el número de nodos terminales.",
        unidad: 4, orden: 64, subtema: "4.1 Definición", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es el 'padre' (parent) de un nodo X?",
        opciones: { A: "Un nodo conectado a X que está en un nivel inferior (más profundo).", B: "Un nodo 'hermano' (sibling) de X.", C: "El nodo conectado a X que está en el nivel superior (más cerca de la raíz).", D: "Todos los nodos por encima de X." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es el nodo inmediatamente superior del cual X desciende. (A) es un 'hijo' (child). (B) es un nodo con el mismo padre. (D) son los 'ancestros' (ancestors).",
        unidad: 4, orden: 65, subtema: "4.1 Definición", tituloUnidad: "Árboles"
    },
    // 4.1.1 Árboles binarios
    {
        pregunta: "¿Qué define a un 'Árbol Binario'?",
        opciones: { A: "Es un árbol donde los nodos solo pueden tener valores 0 o 1.", B: "Es un árbol donde cada nodo puede tener como máximo dos hijos (izquierdo y derecho).", C: "Es un árbol con exactamente dos niveles.", D: "Es un árbol que siempre está balanceado." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Esta es la regla fundamental. (A) es irrelevante. (C) es incorrecto. (D) es una propiedad deseable (ej. AVL), pero no la definición de un árbol binario.",
        unidad: 4, orden: 66, subtema: "4.1.1 Árboles binarios", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es un 'Árbol Binario Lleno' (Full Binary Tree)?",
        opciones: { A: "Un árbol donde todos los niveles están completos.", B: "Un árbol donde cada nodo tiene 0 o 2 hijos.", C: "Un árbol donde todos los nodos (excepto hojas) tienen 1 hijo.", D: "Es sinónimo de un Árbol Binario de Búsqueda." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). En un árbol 'lleno', ningún nodo puede tener solo un hijo. (A) es un árbol 'perfecto'. (C) es lo opuesto. (D) es falso.",
        unidad: 4, orden: 67, subtema: "4.1.1 Árboles binarios", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es un 'Árbol Binario Completo' (Complete Binary Tree)?",
        opciones: { A: "Es sinónimo de un Árbol Binario Lleno.", B: "Un árbol donde todos los nodos tienen 2 hijos.", C: "Un árbol 'perfecto' (todos los niveles llenos).", D: "Un árbol donde todos los niveles están llenos, excepto posiblemente el último, que se llena de izquierda a derecha." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). Esta propiedad es crucial para implementar 'Heaps' (Montículos) en arrays. (A) es falso. (B) es 'lleno' y 'perfecto'. (C) es 'perfecto', que es un caso especial de 'completo'.",
        unidad: 4, orden: 68, subtema: "4.1.1 Árboles binarios", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es un 'Árbol Binario Perfecto' (Perfect Binary Tree)?",
        opciones: { A: "Un árbol donde todos los nodos internos tienen 2 hijos y todas las hojas están al mismo nivel.", B: "Cualquier árbol binario de búsqueda.", C: "Un árbol donde solo la raíz tiene 2 hijos.", D: "Un árbol 'completo' pero no 'lleno'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Es el árbol 'idealmente' lleno, simétrico y completo. (B) es falso. (C) es incorrecto. (D) es contradictorio, un árbol perfecto es tanto completo como lleno.",
        unidad: 4, orden: 69, subtema: "4.1.1 Árboles binarios", tituloUnidad: "Árboles"
    },
    {
        pregunta: "En un Árbol Binario, ¿cuál es el número máximo de nodos en el nivel 'k' (donde la raíz es nivel 0)?",
        opciones: { A: "k", B: "k + 1", C: "2k", D: "2^k (2 elevado a la k)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). Nivel 0: 2^0=1. Nivel 1: 2^1=2. Nivel 2: 2^2=4. (A), (B) y (C) son incorrectos.",
        unidad: 4, orden: 70, subtema: "4.1.1 Árboles binarios", tituloUnidad: "Árboles"
    },
    // 4.1.2 Árboles genéricos
    {
        pregunta: "¿Qué es un 'Árbol Genérico' (o Árbol n-ario)?",
        opciones: { A: "Es sinónimo de Árbol Binario.", B: "Un árbol donde los nodos pueden tener un número arbitrario (0, 1, 2 o más) de hijos.", C: "Un árbol que solo almacena strings (texto).", D: "Un árbol que solo tiene 3 niveles." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). No tienen la restricción de 'máximo 2 hijos'. (A) es falso. (C) y (D) son irrelevantes.",
        unidad: 4, orden: 71, subtema: "4.1.2 Árboles genéricos", tituloUnidad: "Árboles"
    },
    {
        pregunta: "El sistema de archivos (carpetas y subcarpetas) de un sistema operativo es un ejemplo de:",
        opciones: { A: "Un Árbol Binario Lleno.", B: "Una Pila (Stack).", C: "Un Árbol Genérico.", D: "Una Cola (Queue)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Una carpeta (nodo) puede contener 0, 1, 5, o 20 subcarpetas (hijos). (A) es falso, no hay límite de 2. (B) y (D) son estructuras lineales.",
        unidad: 4, orden: 72, subtema: "4.1.2 Árboles genéricos", tituloUnidad: "Árboles"
    },
    {
        pregunta: "Dado que un nodo en un Árbol Genérico puede tener 'n' hijos, ¿cuál es una forma de implementarlo en memoria?",
        opciones: { A: "Con un puntero 'izquierdo' y 'derecho'.", B: "Con un array estático de 100 punteros en cada nodo.", C: "Usando una 'lista enlazada de hijos' o el método 'hijo izquierdo, hermano derecho'.", D: "No se pueden implementar, son solo teóricos." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Usar un array (B) es ineficiente (desperdicia memoria). (A) solo funciona para binarios. 'Hijo izquierdo, hermano derecho' es una forma elegante de representar un árbol genérico usando nodos de tipo binario.",
        unidad: 4, orden: 73, subtema: "4.1.2 Árboles genéricos", tituloUnidad: "Árboles"
    },
    {
        pregunta: "En la implementación 'Hijo Izquierdo, Hermano Derecho' (Left-Child, Right-Sibling) de un árbol genérico:",
        opciones: { A: "El puntero 'izquierdo' apunta al primer hijo, el 'derecho' al segundo hijo.", B: "El puntero 'izquierdo' apunta al primer hijo, el 'derecho' apunta al siguiente hermano.", C: "Ambos punteros apuntan a los hijos.", D: "El puntero 'izquierdo' apunta al padre, el 'derecho' al hermano." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es una representación binaria de un árbol n-ario. (A) es incorrecto. (C) y (D) son falsos.",
        unidad: 4, orden: 74, subtema: "4.1.2 Árboles genéricos", tituloUnidad: "Árboles"
    },
    {
        pregunta: "La estructura del DOM (Document Object Model) de una página HTML es un ejemplo de:",
        opciones: { A: "Árbol Genérico.", B: "Árbol Binario de Búsqueda.", C: "Pila.", D: "Cola." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Un elemento (ej. `<div>`) puede tener múltiples hijos (ej. `<p>`, `<img>`, `<h2>`). (B) es incorrecto, no está ordenado. (C) y (D) son lineales.",
        unidad: 4, orden: 75, subtema: "4.1.2 Árboles genéricos", tituloUnidad: "Árboles"
    },
    // 4.1.3 Árboles de expresiones
    {
        pregunta: "¿Qué es un 'Árbol de Expresiones'?",
        opciones: { A: "Un árbol que evalúa expresiones de texto (strings).", B: "Un árbol binario usado para representar expresiones aritméticas.", C: "Un árbol donde todos los nodos son números.", D: "Un árbol genérico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es una aplicación de los árboles binarios para estructurar operaciones matemáticas. (A) es impreciso. (C) es falso. (D) es falso, suelen ser binarios (operadores binarios).",
        unidad: 4, orden: 76, subtema: "4.1.3 Árboles de expresiones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "En un Árbol de Expresiones, ¿qué representan los nodos 'hoja' (leaf)?",
        opciones: { A: "Los operadores (+, -, *, /).", B: "Los operandos (números o variables).", C: "Los paréntesis.", D: "El resultado final." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las hojas son los valores sobre los que se opera. (A) los operadores son los nodos *internos*. (C) los paréntesis son implícitos por la estructura. (D) el resultado se obtiene al evaluar la raíz.",
        unidad: 4, orden: 77, subtema: "4.1.3 Árboles de expresiones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "En un Árbol de Expresiones, ¿qué representan los nodos 'internos' (no-hojas)?",
        opciones: { A: "Los operandos (números).", B: "Los paréntesis.", C: "Los operadores (+, -, *, /).", D: "Valores nulos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Cada nodo interno representa una operación a realizar sobre sus hijos. (A) son las hojas. (B) son implícitos. (D) es falso.",
        unidad: 4, orden: 78, subtema: "4.1.3 Árboles de expresiones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "Si recorres un Árbol de Expresiones en 'Post-Orden', ¿qué notación de la expresión obtienes?",
        opciones: { A: "Notación Infix (Infija).", B: "Notación Prefix (Prefija, Polaca).", C: "Notación Postfix (Postfija, Polaca Inversa).", D: "La expresión evaluada (el resultado)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Post-Orden (Izquierdo-Derecho-Raíz) visita los operandos primero y el operador al final (ej. '4 5 +'), que es Postfix. (A) es In-Orden. (B) es Pre-Orden. (D) es la evaluación.",
        unidad: 4, orden: 79, subtema: "4.1.3 Árboles de expresiones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "Si recorres un Árbol de Expresiones en 'Pre-Orden', ¿qué notación de la expresión obtienes?",
        opciones: { A: "Notación Infix (Infija).", B: "Notación Prefix (Prefija, Polaca).", C: "Notación Postfix (Postfija, Polaca Inversa).", D: "La expresión evaluada (el resultado)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Pre-Orden (Raíz-Izquierdo-Derecho) visita el operador primero (ej. '+ 4 5'), que es Prefix. (A) es In-Orden. (C) es Post-Orden.",
        unidad: 4, orden: 80, subtema: "4.1.3 Árboles de expresiones", tituloUnidad: "Árboles"
    },
    // 4.1.4 Árboles de búsqueda (BST)
    {
        pregunta: "¿Cuál es la 'propiedad' fundamental de un Árbol Binario de Búsqueda' (BST)?",
        opciones: { A: "Todos los nodos izquierdos son menores que el derecho.", B: "Para cada nodo, los valores en su subárbol izquierdo son *menores* y los del subárbol derecho son *mayores*.", C: "El árbol debe estar perfectamente balanceado.", D: "Solo puede tener 2 niveles." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Esta propiedad (left < root < right) es la que permite búsquedas eficientes. (A) es incompleto. (C) es una mejora (AVL), no la definición. (D) es falso.",
        unidad: 4, orden: 81, subtema: "4.1.4 Árboles de búsqueda", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Cuál es la complejidad temporal (Big O) de 'búsqueda', 'inserción' y 'eliminación' en un BST *balanceado*?",
        opciones: { A: "O(n) - Lineal", B: "O(1) - Constante", C: "O(log n) - Logarítmica", D: "O(n^2) - Cuadrática" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). En cada paso, se descarta la mitad del árbol (similar a la búsqueda binaria), lo cual es O(log n). (A) es el peor caso (desbalanceado). (B) y (D) son incorrectos.",
        unidad: 4, orden: 82, subtema: "4.1.4 Árboles de búsqueda", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Cuál es el *peor caso* de complejidad (Big O) para la búsqueda en un BST?",
        opciones: { A: "O(log n) (balanceado).", B: "O(n) (desbalanceado, como una lista enlazada).", C: "O(1).", D: "O(n log n)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Si se insertan elementos ya ordenados (1, 2, 3, 4), el BST degenera en una lista enlazada, y la búsqueda se vuelve O(n). (A) es el mejor caso / caso promedio.",
        unidad: 4, orden: 83, subtema: "4.1.4 Árboles de búsqueda", tituloUnidad: "Árboles"
    },
    {
        pregunta: "Si recorres un Árbol Binario de Búsqueda (BST) en 'In-Orden', ¿qué obtienes?",
        opciones: { A: "Los elementos en el orden que fueron insertados.", B: "Los elementos en orden inverso.", C: "Los elementos en orden aleatorio.", D: "Los elementos ordenados de menor a mayor." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). El recorrido In-Orden (Izquierdo-Raíz-Derecho) explota la propiedad del BST, visitando el menor, luego el medio, luego el mayor, resultando en una lista ordenada.",
        unidad: 4, orden: 84, subtema: "4.1.4 Árboles de búsqueda", tituloUnidad: "Árboles"
    },
    {
        pregunta: "Al eliminar un nodo con *dos hijos* en un BST, ¿cómo se reemplaza?",
        opciones: { A: "Se reemplaza con el nodo raíz.", B: "Se reemplaza con su hijo izquierdo.", C: "Se reemplaza con el nodo 'sucesor' (el más pequeño del subárbol derecho) o 'predecesor' (el más grande del subárbol izquierdo).", D: "No se puede eliminar un nodo con dos hijos." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Esto mantiene la propiedad del BST. (A) y (B) destruirían el orden del árbol. (D) es falso.",
        unidad: 4, orden: 85, subtema: "4.1.4 Árboles de búsqueda", tituloUnidad: "Árboles"
    },
    // 4.1.5 Otros tipos de árboles
    {
        pregunta: "¿Qué es un 'Árbol AVL'?",
        opciones: { A: "Es un sinónimo de Árbol Binario de Búsqueda (BST).", B: "Un BST 'auto-balanceable' que usa 'rotaciones' para mantener una altura O(log n).", C: "Un árbol genérico usado en bases de datos.", D: "Un árbol que solo almacena letras." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Resuelve el peor caso O(n) del BST al asegurar que el árbol nunca se 'degenere' demasiado. (A) es falso, es un tipo *especial* de BST. (C) es un Árbol B.",
        unidad: 4, orden: 86, subtema: "4.1.5 Otros tipos de árboles", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué es un 'Montículo Binario' (Binary Heap)?",
        opciones: { A: "Es un BST.", B: "Un árbol binario 'completo' donde cada nodo padre es 'menor o igual' (Min-Heap) o 'mayor o igual' (Max-Heap) que sus hijos.", C: "Un árbol para bases de datos.", D: "Un árbol que no está balanceado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). No es un BST (el hijo izquierdo puede ser mayor que el derecho). Se usa para implementar 'Colas de Prioridad'. (A) es falso. (C) es Árbol B.",
        unidad: 4, orden: 87, subtema: "4.1.5 Otros tipos de árboles", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Para qué se usan principalmente los 'Árboles B' (B-Trees)?",
        opciones: { A: "Para recorridos en Pre-Orden.", B: "Para implementar el 'Call Stack'.", C: "En sistemas de archivos y bases de datos (ej. indexación) porque minimizan los accesos a disco.", D: "Para evaluar expresiones." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Son árboles genéricos (no binarios) 'anchos' y 'bajos', ideales para almacenamiento secundario (disco) donde leer un bloque es costoso. (A), (B) y (D) son incorrectos.",
        unidad: 4, orden: 88, subtema: "4.1.5 Otros tipos de árboles", tituloUnidad: "Árboles"
    },
    {
        pregunta: "En un 'Árbol AVL', ¿qué es el 'Factor de Balance' (Balance Factor)?",
        opciones: { A: "El número total de nodos.", B: "La diferencia de altura entre el subárbol izquierdo y el derecho (debe ser -1, 0, o 1).", C: "El valor del nodo raíz.", D: "El número de hojas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Altura Derecha - Altura Izquierda). Si este factor se sale de [-1, 1] (ej. 2 o -2), se disparan las 'rotaciones' para rebalancear. (A), (C) y (D) son irrelevantes.",
        unidad: 4, orden: 89, subtema: "4.1.5 Otros tipos de árboles", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué estructura de datos es ideal para implementar una 'Cola de Prioridad' (Priority Queue)?",
        opciones: { A: "Un Árbol Binario de Búsqueda (BST).", B: "Un Montículo (Heap).", C: "Una Pila (Stack).", D: "Un Array desordenado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un Min-Heap o Max-Heap permite inserción O(log n) y obtener el máximo/mínimo en O(1), ideal para prioridades. (A) es más lento (O(log n) para todo). (C) y (D) son ineficientes.",
        unidad: 4, orden: 90, subtema: "4.1.5 Otros tipos de árboles", tituloUnidad: "Árboles"
    },
    // 4.2 Implementación y aplicaciones
    {
        pregunta: "¿Cómo se implementa comúnmente un Árbol Binario en lenguajes orientados a objetos?",
        opciones: { A: "Con un único Array.", B: "Con una clase 'Nodo' que tiene un 'dato' y referencias (punteros) a 'hijoIzquierdo' e 'hijoDerecho'.", C: "Con una Lista Enlazada Sencilla.", D: "Con una Tabla Hash." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Esta es la implementación 'basada en nodos' (Node-based), la más intuitiva y flexible. (A) se usa, pero es más común para Heaps. (C) y (D) son estructuras distintas.",
        unidad: 4, orden: 91, subtema: "4.2 Implementación y aplicaciones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Qué aplicación NO suele usar una estructura de Árbol?",
        opciones: { A: "Sistemas de archivos (directorios).", B: "El 'Call Stack' (Pila de llamadas) de un programa.", C: "El DOM de una página HTML.", D: "Indexación de bases de datos (Árboles B)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El 'Call Stack' es, por definición, una 'Pila' (Stack), una estructura LIFO lineal. (A), (C) y (D) son aplicaciones clásicas de árboles (genéricos, genéricos y B-Trees, respectivamente).",
        unidad: 4, orden: 92, subtema: "4.2 Implementación y aplicaciones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "En los enrutadores (routers) de Internet, las tablas de enrutamiento (routing tables) para encontrar la ruta más rápida (ej. prefijos IP) a menudo usan:",
        opciones: { A: "Árboles (específicamente Tries o Árboles Radix).", B: "Pilas.", C: "Colas.", D: "Arrays simples." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Los 'Tries' (Árboles de Prefijos) son extremadamente eficientes para buscar la 'coincidencia de prefijo más larga', que es como funciona el enrutamiento IP. (B), (C) y (D) no son adecuados.",
        unidad: 4, orden: 93, subtema: "4.2 Implementación y aplicaciones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "¿Cómo se puede implementar un Árbol Binario 'Completo' (como un Heap) de forma muy eficiente en memoria?",
        opciones: { A: "Usando un Array, donde los hijos de 'i' están en '2i+1' y '2i+2'.", B: "Usando una lista doblemente enlazada.", C: "Usando una Tabla Hash.", D: "Solo se puede con nodos y punteros." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Esta implementación (basada en array) ahorra la memoria de los punteros y mejora la 'localidad de caché'. (B), (C) y (D) son menos eficientes para este caso específico.",
        unidad: 4, orden: 94, subtema: "4.2 Implementación y aplicaciones", tituloUnidad: "Árboles"
    },
    {
        pregunta: "La función de 'autocompletar' (autocomplete) en un buscador o celular se implementa eficientemente usando:",
        opciones: { A: "Un 'Trie' (Árbol de Prefijos).", B: "Un Árbol Binario de Búsqueda.", C: "Un Max-Heap.", D: "Una Pila." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Un 'Trie' almacena palabras por prefijos compartidos (ej. 'Auto' es prefijo de 'Automóvil' y 'Automático'), siendo ideal para sugerencias. (B), (C) y (D) no son eficientes para esto.",
        unidad: 4, orden: 95, subtema: "4.2 Implementación y aplicaciones", tituloUnidad: "Árboles"
    },
    // 4.3 Solución de problemas
    {
        pregunta: "PROBLEMA: ¿Qué recorrido de árbol (traversal) visita 'Raíz -> Izquierdo -> Derecho'?",
        opciones: { A: "In-Orden (In-Order)", B: "Pre-Orden (Pre-Order)", C: "Post-Orden (Post-Order)", D: "Por Nivel (Level-Order)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). 'Pre' (antes) significa que la Raíz se visita *antes* que sus hijos. (A) es Izquierdo-Raíz-Derecho. (C) es Izquierdo-Derecho-Raíz. (D) usa una Cola.",
        unidad: 4, orden: 96, subtema: "4.3 Solución de problemas", tituloUnidad: "Árboles"
    },
    {
        pregunta: "PROBLEMA: ¿Qué recorrido de árbol (traversal) visita 'Izquierdo -> Derecho -> Raíz'?",
        opciones: { A: "In-Orden (In-Order)", B: "Pre-Orden (Pre-Order)", C: "Post-Orden (Post-Order)", D: "Por Nivel (Level-Order)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). 'Post' (después) significa que la Raíz se visita *después* que sus hijos. (A) es Izquierdo-Raíz-Derecho. (B) es Raíz-Izquierdo-Derecho.",
        unidad: 4, orden: 97, subtema: "4.3 Solución de problemas", tituloUnidad: "Árboles"
    },
    {
        pregunta: "PROBLEMA: ¿Qué recorrido de árbol (traversal) visita 'Izquierdo -> Raíz -> Derecho'?",
        opciones: { A: "In-Orden (In-Order)", B: "Pre-Orden (Pre-Order)", C: "Post-Orden (Post-Order)", D: "Por Nivel (Level-Order)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). 'In' (en medio) significa que la Raíz se visita *en medio* de sus hijos. (B) es Raíz-Izquierdo-Derecho. (C) es Izquierdo-Derecho-Raíz.",
        unidad: 4, orden: 98, subtema: "4.3 Solución de problemas", tituloUnidad: "Árboles"
    },
    {
        pregunta: "PROBLEMA: ¿Qué recorrido de árbol usarías para eliminar (borrar) un árbol completo de la memoria de forma segura?",
        opciones: { A: "Pre-Orden (Pre-Order).", B: "Post-Orden (Post-Order).", C: "In-Orden (In-Order).", D: "Cualquiera funciona igual." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Post-Orden (Izq-Der-Raíz) asegura que borres los hijos *antes* de borrar el padre (Raíz). (A) o (C) borrarían el padre primero, perdiendo la referencia a los hijos (memory leak).",
        unidad: 4, orden: 99, subtema: "4.3 Solución de problemas", tituloUnidad: "Árboles"
    },
    {
        pregunta: "PROBLEMA: ¿Qué recorrido de árbol (traversal) utiliza una Cola (Queue) para su implementación?",
        opciones: { A: "In-Orden (recursivo).", B: "Pre-Orden (recursivo).", C: "Recorrido por Nivel (Level-Order Traversal) o BFS.", D: "Post-Orden (recursivo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El recorrido por nivel (BFS) es inherentemente FIFO: visitas la raíz, encolas a sus hijos, desencolas la raíz, encolas a los hijos de los hijos, etc. (A), (B) y (C) usan recursión (que usa la Pila de llamadas).",
        unidad: 4, orden: 100, subtema: "4.3 Solución de problemas", tituloUnidad: "Árboles"
    },
    // --- UNIDAD 5: Colas con prioridad y Montones ---
    // 5.1 Definiciones (General)
    {
        pregunta: "¿Qué es una 'Cola de Prioridad' (Priority Queue)?",
        opciones: { A: "Una Cola FIFO, donde el primero en entrar es el primero en salir.", B: "Una Pila LIFO, donde el último en entrar es el primero en salir.", C: "Un TDA donde cada elemento tiene una 'prioridad' y solo se extrae el de mayor (o menor) prioridad.", D: "Una estructura que almacena datos en orden alfabético." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Es un TDA, el orden de salida lo da la prioridad, no la llegada. (A) es una Cola normal. (B) es una Pila. (D) es una lista ordenada, no una cola de prioridad.",
        unidad: 5, orden: 101, subtema: "5.1 Definiciones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿Cuál es la relación principal entre 'Colas de Prioridad' (TDA) y 'Montones' (Estructura)?",
        opciones: { A: "No tienen relación, son conceptos opuestos.", B: "Una Cola de Prioridad es un TDA (interfaz), y un Montón (Heap) es su implementación más eficiente.", C: "Un Montón (Heap) es un TDA, y la Cola de Prioridad es su implementación.", D: "Son exactamente lo mismo, 'Montón' es el nombre en inglés." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Cola de Prioridad define el 'qué' (TDA) y el Montón define el 'cómo' (la estructura de datos). (A) es falso. (C) es al revés. (D) es falso ('Heap' es Montón).",
        unidad: 5, orden: 102, subtema: "5.1 Definiciones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "En una 'Cola de Prioridad' (Priority Queue), ¿cuáles son las operaciones clave?",
        opciones: { A: "Push / Pop (LIFO)", B: "Enqueue / Dequeue (FIFO)", C: "Insert (insertar con prioridad) / Extract-Max (o Extract-Min)", D: "Get (by index) / Set (by index)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Se 'inserta' un elemento (que encuentra su lugar por prioridad) y se 'extrae' el de máxima (o mínima) prioridad. (A) es Pila. (B) es Cola. (D) es Array.",
        unidad: 5, orden: 103, subtema: "5.1 Definiciones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿En un 'Max-Heap' (Montículo de Máximos), ¿dónde se encuentra siempre el elemento de mayor prioridad?",
        opciones: { A: "En la hoja más a la izquierda.", B: "En la hoja más a la derecha.", C: "En el nodo raíz (root) del montón.", D: "En el centro del array." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Por la 'propiedad del montón' (heap property), la raíz siempre es el elemento más grande (en un Max-Heap). (A), (B) y (D) son incorrectos.",
        unidad: 5, orden: 104, subtema: "5.1 Definiciones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "Un 'Min-Heap' (Montículo de Mínimos) es una estructura ideal para implementar:",
        opciones: { A: "Una Cola de Prioridad donde se extrae el elemento *mayor*.", B: "Una Cola de Prioridad donde se extrae el elemento *menor*.", C: "Una Pila.", D: "Una Cola FIFO." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). En un Min-Heap, la raíz es siempre el elemento más pequeño, ideal para extraer el mínimo en O(1) (acceso) y O(log n) (extracción).",
        unidad: 5, orden: 105, subtema: "5.1 Definiciones", tituloUnidad: "Colas con prioridad y Montones"
    },
    // 5.1.1 Implementación y aplicaciones de las colas con prioridad
    {
        pregunta: "Si implementas una Cola de Prioridad con un 'Array Ordenado', ¿cuál es la complejidad de 'Insertar' y 'Extraer-Max'?",
        opciones: { A: "Insertar O(1), Extraer O(n)", B: "Insertar O(n), Extraer O(1)", C: "Ambas O(log n)", D: "Ambas O(1)" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). 'Extraer-Max' es O(1) (solo se toma el final del array), pero 'Insertar' requiere O(n) para encontrar la posición y desplazar elementos.",
        unidad: 5, orden: 106, subtema: "5.1.1 Implementación y aplicaciones de las colas con prioridad", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "Si implementas una Cola de Prioridad con un 'Array Desordenado', ¿cuál es la complejidad de 'Insertar' y 'Extraer-Max'?",
        opciones: { A: "Insertar O(1), Extraer O(n)", B: "Insertar O(n), Extraer O(1)", C: "Ambas O(log n)", D: "Ambas O(n)" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). 'Insertar' es O(1) (solo se añade al final), pero 'Extraer-Max' requiere O(n) para buscar el elemento máximo en todo el array.",
        unidad: 5, orden: 107, subtema: "5.1.1 Implementación y aplicaciones de las colas con prioridad", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿Por qué un 'Montón' (Heap) es la implementación preferida para una Cola de Prioridad?",
        opciones: { A: "Porque es la única forma de implementarla.", B: "Porque ofrece el mejor balance: O(log n) tanto para 'Insertar' como para 'Extraer'.", C: "Porque ambas operaciones son O(1).", D: "Porque usa menos memoria que un array." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). A diferencia de los arrays (O(1) y O(n)), el Heap balancea ambas operaciones a O(log n). (A) es falso. (C) es falso. (D) es falso (el heap usa un array).",
        unidad: 5, orden: 108, subtema: "5.1.1 Implementación y aplicaciones de las colas con prioridad", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿Cuál es una aplicación clásica de una Cola de Prioridad?",
        opciones: { A: "El algoritmo de 'Breadth-First Search' (BFS).", B: "El 'Call Stack' (pila de llamadas).", C: "El algoritmo de Dijkstra para encontrar el camino más corto.", D: "La función 'Deshacer' (Undo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Dijkstra usa un Min-Heap (Cola de Prioridad) para procesar siempre el nodo 'más cercano' (menor prioridad) primero. (A) usa una Cola FIFO. (B) y (D) usan Pilas.",
        unidad: 5, orden: 109, subtema: "5.1.1 Implementación y aplicaciones de las colas con prioridad", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "En un hospital, un sistema de 'Triage' (urgencias) donde los pacientes más graves son atendidos primero, es un ejemplo de:",
        opciones: { A: "Una Cola de Prioridad.", B: "Una Cola FIFO.", C: "Una Pila LIFO.", D: "Un Array ordenado." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La 'gravedad' es la prioridad; no importa quién llegó primero (FIFO), sino quién está más grave (Prioridad). (B) sería injusto. (C) sería el peor sistema.",
        unidad: 5, orden: 110, subtema: "5.1.1 Implementación y aplicaciones de las colas con prioridad", tituloUnidad: "Colas con prioridad y Montones"
    },
    // 5.1.2 Montones (heaps)
    {
        pregunta: "¿Qué es un 'Montón' (Heap)?",
        opciones: { A: "Es un sinónimo de Pila (Stack).", B: "Un Árbol Binario de Búsqueda (BST) perfectamente balanceado.", C: "Un Árbol Binario 'Completo' que satisface la 'propiedad del montón' (padre > hijos o padre < hijos).", D: "Un array ordenado." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). Tiene dos propiedades: 1. Estructura (Completo) y 2. Jerarquía (Propiedad del Montón). (A) es falso. (B) es falso (no es un BST). (D) es falso (no está totalmente ordenado).",
        unidad: 5, orden: 111, subtema: "5.1.2 Montones (heaps)", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿Cuál es la 'Propiedad del Max-Heap' (Montículo de Máximos)?",
        opciones: { A: "El valor de un nodo 'padre' es siempre *mayor o igual* que el de sus 'hijos'.", B: "El valor de un nodo 'padre' es siempre *menor o igual* que el de sus 'hijos'.", C: "El subárbol izquierdo es menor que la raíz, el derecho es mayor.", D: "Todos los nodos del mismo nivel son iguales." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Esto asegura que el máximo esté en la raíz. (B) es un Min-Heap. (C) es la propiedad de un BST. (D) es falso.",
        unidad: 5, orden: 112, subtema: "5.1.2 Montones (heaps)", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿Cuál es la 'Propiedad Estructural' de un Montón Binario?",
        opciones: { A: "Debe ser un Árbol 'Lleno' (Full Tree).", B: "Debe ser un Árbol 'Perfecto' (Perfect Tree).", C: "Debe ser un Árbol Binario 'Completo' (Complete Binary Tree).", D: "Debe ser un Árbol 'Degenerado' (como una lista)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). 'Completo' significa que todos los niveles están llenos excepto el último, que se llena de izquierda a derecha. (A) y (B) son casos muy específicos, no requeridos.",
        unidad: 5, orden: 113, subtema: "5.1.2 Montones (heaps)", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿Por qué la propiedad de ser 'Completo' es vital para los Montones?",
        opciones: { A: "Porque permite que el Montón sea implementado eficientemente usando un 'Array'.", B: "Porque asegura que el árbol esté ordenado.", C: "Porque es más fácil de dibujar.", D: "Porque garantiza que la altura sea O(n)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Al ser 'completo', no hay 'huecos' en el árbol, lo que permite mapearlo 1 a 1 en un array, ahorrando memoria de punteros. (B) es falso. (D) es falso (garantiza O(log n)).",
        unidad: 5, orden: 114, subtema: "5.1.2 Montones (heaps)", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "En un Montón (Heap), ¿existe alguna relación de orden entre 'hermanos' (siblings)?",
        opciones: { A: "Sí, el izquierdo siempre es menor que el derecho.", B: "Sí, el izquierdo siempre es mayor que el derecho.", C: "No, la 'propiedad del montón' no define ningún orden entre hermanos.", D: "Sí, deben ser iguales." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). A diferencia de un BST, un Heap solo ordena verticalmente (padre-hijo). Un nodo hijo izquierdo puede ser mayor o menor que su hermano derecho. (A) y (B) son falsos.",
        unidad: 5, orden: 115, subtema: "5.1.2 Montones (heaps)", tituloUnidad: "Colas con prioridad y Montones"
    },
    // 5.2 Implementación y aplicaciones de los montones
    {
        pregunta: "En la implementación de un Heap con 'Array' (base 0), si un nodo está en el índice 'i', ¿dónde está su hijo izquierdo?",
        opciones: { A: "i / 2", B: "(i - 1) / 2", C: "2 * i + 1", D: "2 * i + 2" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es para 1-indexado. (B) es el padre. (D) es el hijo derecho.",
        unidad: 5, orden: 116, subtema: "5.2 Implementación y aplicaciones de los montones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "En la implementación de un Heap con 'Array' (base 0), si un nodo está en el índice 'i', ¿dónde está su 'padre'?",
        opciones: { A: "(i - 1) / 2 (división entera)", B: "i / 2", C: "2 * i + 1", D: "No se puede saber." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Esta fórmula matemática encuentra al padre desde cualquier hijo. (B) es para 1-indexado. (C) es el hijo izquierdo.",
        unidad: 5, orden: 117, subtema: "5.2 Implementación y aplicaciones de los montones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "El proceso de 'Insertar' en un Montón (Heap) se implementa con la operación:",
        opciones: { A: "Sift-Down (Criba hacia abajo).", B: "Sift-Up (Criba hacia arriba) o 'Bubble-Up'.", C: "Rotación simple.", D: "Búsqueda Binaria." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se inserta el nodo al final (para mantener la estructura 'completa') y luego se 'flota' (sift-up) comparándolo con su padre hasta restaurar la propiedad del montón.",
        unidad: 5, orden: 118, subtema: "5.2 Implementación y aplicaciones de los montones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "El proceso de 'Extract-Max/Min' (eliminar la raíz) en un Montón se implementa con la operación:",
        opciones: { A: "Sift-Up (Criba hacia arriba).", B: "Sift-Down (Criba hacia abajo) o 'Heapify-Down'.", C: "Rotación doble.", D: "Recorrido In-Orden." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se reemplaza la raíz con el último elemento, y luego se 'hunde' (sift-down) comparándolo con sus hijos hasta restaurar la propiedad del montón. (A) es para insertar.",
        unidad: 5, orden: 119, subtema: "5.2 Implementación y aplicaciones de los montones", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "¿Cuál es la aplicación fundamental que da nombre al algoritmo 'HeapSort'?",
        opciones: { A: "Usar un Árbol AVL para ordenar.", B: "Construir un Max-Heap y luego extraer (Extract-Max) N veces los elementos.", C: "Usar una Cola de Prioridad para ordenar.", D: "Ordenar un Árbol Binario de Búsqueda." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se construye el Max-Heap (O(n)) y luego se extrae el máximo N veces (N * O(log n)), resultando en O(n log n). (C) es lo mismo conceptualmente, pero (B) es la descripción del algoritmo.",
        unidad: 5, orden: 120, subtema: "5.2 Implementación y aplicaciones de los montones", tituloUnidad: "Colas con prioridad y Montones"
    },
    // 5.3 Solución de problemas
    {
        pregunta: "PROBLEMA: ¿Cómo encontrarías eficientemente el 'K-ésimo elemento más grande' (K-th largest) en una colección de N datos?",
        opciones: { A: "Ordenar todo (O(n log n)) y tomar el K-ésimo.", B: "Usar un 'Min-Heap' (Montículo de Mínimos) de tamaño K.", C: "Usar un 'Max-Heap' (Montículo de Máximos) de tamaño K.", D: "Usar una Pila." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es lento. (B) es O(n log k): el Min-Heap guarda los K más grandes. Si un nuevo elemento es > que el mínimo (la raíz), se extrae el min y se inserta el nuevo. (C) guardaría los K más *pequeños*.",
        unidad: 5, orden: 121, subtema: "5.3 Solución de problemas", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "PROBLEMA: ¿Cómo encontrarías la 'mediana' (median) en un 'stream' (flujo) de datos en tiempo real?",
        opciones: { A: "Guardar todo en un array y ordenarlo cada vez.", B: "Usar una Pila y una Cola.", C: "Usar dos Montones: un Max-Heap (mitad inferior) y un Min-Heap (mitad superior).", D: "Usar solo un Min-Heap." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Es la solución canónica. El Max-Heap de la izquierda y el Min-Heap de la derecha se mantienen balanceados. La mediana es la raíz de uno (o el promedio de ambas). (A) es O(n log n) por cada inserción.",
        unidad: 5, orden: 122, subtema: "5.3 Solución de problemas", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "PROBLEMA: ¿Cómo se puede 'construir' un Montón (Heapify) a partir de un array desordenado en tiempo O(n)?",
        opciones: { A: "Simplemente insertando cada elemento uno por uno (O(n log n)).", B: "Ordenando el array (O(n log n)).", C: "Procesando el array 'de abajo hacia arriba', aplicando 'Sift-Down' (criba) a cada nodo no-hoja.", D: "No es posible, construir un Heap siempre es O(n log n)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Este método (Build-Heap) es sorprendentemente O(n), más rápido que insertar N veces. (A) es funcional pero más lento. (D) es falso.",
        unidad: 5, orden: 123, subtema: "5.3 Solución de problemas", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "PROBLEMA: ¿Cuál es la mejor estructura para 'fusionar K listas ordenadas' (Merge K Sorted Lists)?",
        opciones: { A: "Un Min-Heap de tamaño K.", B: "Un Max-Heap de tamaño K.", C: "Una Pila.", D: "Concatenar todo y ordenar (O(NK log NK))." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Se inserta el primer elemento de cada lista (K elementos) en el Min-Heap. Se extrae el mínimo (la raíz), se añade al resultado, y se inserta el *siguiente* elemento de la lista de donde provino. (D) es ineficiente.",
        unidad: 5, orden: 124, subtema: "5.3 Solución de problemas", tituloUnidad: "Colas con prioridad y Montones"
    },
    {
        pregunta: "PROBLEMA: En el algoritmo 'HeapSort' (O(n log n)), la fase de 'construir el montón' (Build-Heap) toma O(n). ¿Dónde ocurre el O(n log n)?",
        opciones: { A: "La fase de construcción es O(n log n), la extracción es O(n).", B: "En la segunda fase: la 'extracción' (Extract-Max) N veces, donde cada extracción toma O(log n).", C: "Ocurre al copiar el array.", D: "Ocurre al ordenar las hojas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). HeapSort = Fase 1 (Build-Heap O(n)) + Fase 2 (N extracciones * O(log n)). El costo total es dominado por la Fase 2 (N * log n). (A) es incorrecto. (C) y (D) son falsos.",
        unidad: 5, orden: 125, subtema: "5.3 Solución de problemas", tituloUnidad: "Colas con prioridad y Montones"
    },
    // --- UNIDAD 6: Tablas Hash ---
    // 6.1 Definición
    {
        pregunta: "¿Qué es una 'Tabla Hash' (Hash Table)?",
        opciones: { A: "Una estructura de datos que almacena pares 'clave-valor' (key-value).", B: "Un Árbol Binario de Búsqueda.", C: "Una Pila (Stack).", D: "Un array que siempre está ordenado." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Es su definición fundamental. Usa una función hash para mapear claves a índices. (B), (C) y (D) son estructuras completamente diferentes.",
        unidad: 6, orden: 126, subtema: "6.1 Definición", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Cuál es la función de una 'Función Hash' (Hash Function)?",
        opciones: { A: "Ordenar los datos dentro de la tabla.", B: "Convertir una 'clave' (ej. un string) en un 'índice' (un número) para un array.", C: "Comprimir el tamaño de la tabla para ahorrar memoria.", D: "Garantizar que no haya colisiones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Su trabajo es 'traducir' la clave a un índice. (A) es falso. (C) es incorrecto. (D) es el ideal, pero imposible de garantizar en la práctica.",
        unidad: 6, orden: 127, subtema: "6.1 Definición", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Qué es una 'Colisión' (Collision) en una Tabla Hash?",
        opciones: { A: "Cuando dos claves son idénticas.", B: "Cuando la tabla hash está llena.", C: "Cuando dos claves diferentes (ej. 'Juan' y 'Ana') producen el mismo índice hash.", D: "Un error de compilación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Es el problema fundamental de las tablas hash que debe ser gestionado. (A) es un reemplazo de valor, no una colisión. (B) es un estado de la tabla.",
        unidad: 6, orden: 128, subtema: "6.1 Definición", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Cuál es la complejidad temporal (Big O) *promedio* (ideal) para 'Insertar', 'Buscar' y 'Eliminar' en una Tabla Hash?",
        opciones: { A: "O(n)", B: "O(log n)", C: "O(1)", D: "O(n log n)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El objetivo de una tabla hash es lograr tiempo constante (O(1)) en promedio. (A) es el peor caso. (B) es de los árboles balanceados. (D) es de algoritmos de ordenamiento.",
        unidad: 6, orden: 129, subtema: "6.1 Definición", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Qué mide el 'Factor de Carga' (Load Factor) en una Tabla Hash?",
        opciones: { A: "El porcentaje de colisiones.", B: "El número de elementos (N) dividido por el tamaño de la tabla (M).", C: "La velocidad de la función hash.", D: "Cuánta memoria RAM está usando." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Es N/M. Es una métrica crucial; si es muy alta (ej. > 0.75), las colisiones aumentan y el rendimiento (O(1)) se degrada, requiriendo un 'rehash'.",
        unidad: 6, orden: 130, subtema: "6.1 Definición", tituloUnidad: "Tablas Hash"
    },
    // 6.2 Implementación y aplicaciones
    {
        pregunta: "¿Qué es el 'Encadenamiento Separado' (Separate Chaining) para manejar colisiones?",
        opciones: { A: "Buscar el siguiente espacio libre en el array.", B: "Crear una 'Lista Enlazada' (o un árbol) en cada índice (bucket) del array.", C: "Hacer la tabla más grande (rehash).", D: "Rechazar la inserción si hay colisión." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Cada 'cubeta' (bucket) de la tabla hash actúa como la cabeza de una lista que almacena todos los valores que colisionaron en ese índice. (A) es 'Open Addressing'. (C) es una consecuencia.",
        unidad: 6, orden: 131, subtema: "6.2 Implementación y aplicaciones", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Qué es el 'Sondeo Lineal' (Linear Probing) o 'Direccionamiento Abierto' (Open Addressing)?",
        opciones: { A: "Crear una lista enlazada en el índice.", B: "Si hay colisión en el índice 'i', buscar secuencialmente el siguiente espacio libre (i+1, i+2...).", C: "Usar una segunda función hash.", D: "Almacenar los datos fuera de la tabla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un método de 'Direccionamiento Abierto'. Todos los datos se guardan en el array principal, buscando el siguiente 'slot' vacío. (A) es Chaining. (C) es 'Doble Hashing'.",
        unidad: 6, orden: 132, subtema: "6.2 Implementación y aplicaciones", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Cuál es una aplicación clásica y fundamental de una Tabla Hash?",
        opciones: { A: "El 'Call Stack' (pila de llamadas).", B: "Implementar un 'Diccionario' o 'Mapa' (ej. en Python, Java, C++).", C: "El algoritmo 'Breadth-First Search' (BFS).", D: "La función 'Deshacer' (Undo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los 'Mapas' (TDA) que asocian una clave a un valor (como un diccionario de palabras) son la implementación por excelencia. (A) y (D) usan Pilas. (C) usa una Cola.",
        unidad: 6, orden: 133, subtema: "6.2 Implementación y aplicaciones", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Qué es una 'función hash criptográfica' (ej. SHA-256) a diferencia de una para tablas hash?",
        opciones: { A: "No hay diferencia, se usan las mismas.", B: "Las criptográficas son lentas a propósito y es 'imposible' revertirlas (encontrar la clave).", C: "Las criptográficas son más rápidas que las de tablas hash.", D: "Las de tablas hash nunca tienen colisiones." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Las de tablas hash deben ser *rápidas* y distribuir bien. Las criptográficas (para passwords) deben ser *lentas* y seguras contra 'pre-imágenes'.",
        unidad: 6, orden: 134, subtema: "6.2 Implementación y aplicaciones", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "¿Qué es un 'HashSet' (Conjunto Hash)?",
        opciones: { A: "Es lo mismo que una Tabla Hash (HashMap).", B: "Es una Tabla Hash donde solo importa la 'clave' (key) y no hay 'valor' (value).", C: "Es una Tabla Hash que está ordenada.", D: "Es una Pila implementada con hash." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se usa para implementar el TDA 'Conjunto' (Set), que solo almacena elementos únicos (la clave) y permite verificar pertenencia en O(1). (A) es falso (no hay valor). (C) es falso (no está ordenada).",
        unidad: 6, orden: 135, subtema: "6.2 Implementación y aplicaciones", tituloUnidad: "Tablas Hash"
    },
    // 6.3 Solución de problemas
    {
        pregunta: "PROBLEMA: ¿Cuál es la forma más eficiente (O(n)) de encontrar 'duplicados' en un array de N números?",
        opciones: { A: "Comparar cada elemento con todos los demás (O(n^2)).", B: "Ordenar el array (O(n log n)) y luego revisar los elementos adyacentes (O(n)).", C: "Usar un 'HashSet': recorrer el array e insertar. Si 'insert' falla (porque ya existe), es un duplicado.", D: "Usar un Árbol Binario de Búsqueda." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El tiempo total es O(n) porque cada inserción/búsqueda en el HashSet es O(1) en promedio. (A) y (B) son más lentos. (D) sería O(n log n).",
        unidad: 6, orden: 136, subtema: "6.3 Solución de problemas", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "PROBLEMA: ¿Cuál es el *peor caso* de complejidad (Big O) para 'Buscar' en una Tabla Hash?",
        opciones: { A: "O(1)", B: "O(log n)", C: "O(n)", D: "O(n log n)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El peor caso ocurre si *todas* las claves colisionan en el mismo índice, degenerando la Tabla Hash en una Lista Enlazada. (A) es el promedio. (B) y (D) son de otras estructuras.",
        unidad: 6, orden: 137, subtema: "6.3 Solución de problemas", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "PROBLEMA: En 'Programación Dinámica', ¿qué estructura se usa para la 'memoización' (memoization) o caché de resultados?",
        opciones: { A: "Una Tabla Hash (o Mapa).", B: "Una Pila (Stack).", C: "Una Cola (Queue).", D: "Un Array estático." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Se usa una Tabla Hash para almacenar resultados (ej. `fib(5) -> 8`). Antes de calcular algo, se revisa la tabla (O(1)) si ya fue calculado. (B) y (C) no sirven para esto.",
        unidad: 6, orden: 138, subtema: "6.3 Solución de problemas", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "PROBLEMA: ¿Qué es una característica de una 'buena' función hash (para tablas hash)?",
        opciones: { A: "Debe ser muy lenta y segura.", B: "Debe ser rápida de calcular y distribuir las claves uniformemente (minimizar colisiones).", C: "Debe generar siempre el mismo índice para todas las claves.", D: "Debe ser reversible (poder obtener la clave desde el hash)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Rapidez y uniformidad son las claves. (A) es para hash criptográfico. (C) es la peor función hash posible (O(n)). (D) es indeseable e inseguro.",
        unidad: 6, orden: 139, subtema: "6.3 Solución de problemas", tituloUnidad: "Tablas Hash"
    },
    {
        pregunta: "PROBLEMA: Necesitas buscar si un email (string) existe en una base de datos de 1 millón de usuarios. ¿Qué estructura es más rápida en *promedio*?",
        opciones: { A: "Un Array (lista) de emails (búsqueda O(n)).", B: "Un Árbol Binario de Búsqueda (BST) de emails (búsqueda O(log n)).", C: "Una Tabla Hash (HashSet) de emails (búsqueda O(1)).", D: "Una Pila de emails." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La búsqueda O(1) (promedio) de la Tabla Hash supera a la O(log n) del BST y a la O(n) del Array. (D) es irrelevante.",
        unidad: 6, orden: 140, subtema: "6.3 Solución de problemas", tituloUnidad: "Tablas Hash"
    }
];