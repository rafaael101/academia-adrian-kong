// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_ANALISIS_ALGORITMOS = "analisis-algoritmos";

// --- 🤖 PREGUNTAS DE ANÁLISIS DE ALGORITMOS ---
export const preguntasAnalisisAlgoritmos = [
    // === UNIDAD 1: Conceptos básicos de algoritmos ===
    {
        pregunta: "¿Qué es un algoritmo?",
        opciones: { A: "Un lenguaje de programación.", B: "Una secuencia de pasos finitos y no ambiguos para resolver un problema.", C: "Un tipo de dato abstracto.", D: "Un error en un programa de computadora." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un algoritmo es una serie de instrucciones claras y finitas diseñadas para resolver un problema específico. (A) y (C) son incorrectas, son conceptos diferentes en computación. (D) es incorrecto, eso es un 'bug'.",
        unidad: 1, orden: 1, subtema: "1.1. Definición de algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Cuál NO es una característica esencial de un algoritmo?",
        opciones: { A: "Ser finito (terminar en algún momento).", B: "Ser eficiente (usar pocos recursos).", C: "Ser no ambiguo (cada paso debe estar claramente definido).", D: "Tener una o más salidas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Aunque la eficiencia es deseable, no es una característica *esencial* para que algo sea considerado un algoritmo. Un algoritmo ineficiente sigue siendo un algoritmo. (A), (C) y (D) son características fundamentales.",
        unidad: 1, orden: 2, subtema: "1.1. Definición de algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "La 'finitud' como propiedad de un algoritmo se refiere a que...",
        opciones: { A: "Debe usar una cantidad finita de memoria.", B: "Debe terminar después de un número finito de pasos.", C: "Debe estar escrito en un número finito de líneas de código.", D: "Solo puede resolver un número finito de problemas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La finitud asegura que el algoritmo no se ejecutará indefinidamente y siempre producirá un resultado. (A) es deseable (eficiencia espacial) pero no es la definición de finitud. (C) y (D) son incorrectas.",
        unidad: 1, orden: 3, subtema: "1.1. Definición de algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Si un paso de un algoritmo dice 'hacer esto o aquello, dependiendo', ¿qué característica podría estar violando?",
        opciones: { A: "Finitud", B: "Eficacia", C: "No ambigüedad (Definición)", D: "Entrada" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un algoritmo debe ser preciso. 'Dependiendo' es ambiguo. Cada paso debe interpretarse de una única manera. (A) es incorrecta, se refiere a si termina. (B) es incorrecta, se refiere a la eficiencia. (D) es incorrecta, se refiere a los datos de inicio.",
        unidad: 1, orden: 4, subtema: "1.1. Definición de algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Cuál es la diferencia entre un algoritmo y un programa?",
        opciones: { A: "Un algoritmo es la idea, un programa es la implementación en un lenguaje.", B: "Un programa es la idea, un algoritmo es la implementación.", C: "No hay diferencia, son sinónimos.", D: "Un algoritmo se ejecuta, un programa se analiza." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El algoritmo es la lógica abstracta (los pasos), mientras que el programa es la codificación concreta de esa lógica en un lenguaje específico (Python, Java, C++).",
        unidad: 1, orden: 5, subtema: "1.1. Definición de algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Por qué es importante analizar la eficiencia de los algoritmos?",
        opciones: { A: "Para determinar si el algoritmo es correcto.", B: "Para comparar el rendimiento de diferentes algoritmos que resuelven el mismo problema.", C: "Para saber cuántas líneas de código tiene.", D: "Para cumplir con un requisito académico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El análisis nos permite predecir cómo se comportará un algoritmo (en tiempo y espacio) a medida que crece la entrada, permitiéndonos elegir la solución más adecuada. (A) es incorrecta, la corrección se prueba, no se analiza por eficiencia.",
        unidad: 1, orden: 6, subtema: "1.2. Eficiencia de los algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué miden principalmente la 'eficiencia temporal' y la 'eficiencia espacial'?",
        opciones: { A: "Tiempo (segundos) y memoria (MB).", B: "El número de operaciones en el peor caso y la cantidad de variables.", C: "El número de líneas de código y el número de funciones.", D: "La velocidad del programador y el tamaño del archivo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La eficiencia temporal se refiere a cuánto tiempo tarda (o cuántas operaciones realiza) y la eficiencia espacial se refiere a cuánta memoria (o espacio de almacenamiento) utiliza.",
        unidad: 1, orden: 7, subtema: "1.2. Eficiencia de los algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Si el Algoritmo A tarda 1 segundo para 1000 elementos y el Algoritmo B tarda 0.1 segundos para 1000 elementos, ¿podemos asegurar que B es más eficiente?",
        opciones: { A: "Sí, porque es 10 veces más rápido.", B: "No, porque no sabemos cómo se comportan al crecer la entrada (escalabilidad).", C: "Sí, siempre que se hayan medido en la misma computadora.", D: "No, porque el tiempo en segundos no es una medida válida." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El análisis asintótico es crucial. El Algoritmo A podría ser O(n) y el B podría ser O(n^2). Para N=1000, B es más rápido, pero para N=1,000,000, A será mucho más rápido. No podemos concluir sin saber su orden de eficiencia.",
        unidad: 1, orden: 8, subtema: "1.2. Eficiencia de los algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué significa que un algoritmo tenga una eficiencia 'escalable'?",
        opciones: { A: "Que el algoritmo puede resolver problemas de cualquier tamaño.", B: "Que su rendimiento (tiempo/espacio) no se degrada drásticamente a medida que el tamaño de entrada (N) aumenta.", C: "Que está escrito en un lenguaje de programación escalable.", D: "Que solo funciona bien con entradas pequeñas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La escalabilidad es clave. Un algoritmo O(n) escala bien, uno O(2^n) escala muy mal, ya que su tiempo de ejecución se vuelve prohibitivo rápidamente al aumentar N.",
        unidad: 1, orden: 9, subtema: "1.2. Eficiencia de los algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Al analizar la eficiencia, ¿qué es más importante que el tiempo exacto de ejecución en segundos?",
        opciones: { A: "La tasa de crecimiento del tiempo de ejecución en función del tamaño de la entrada.", B: "La marca y modelo de la CPU donde se ejecutó.", C: "El lenguaje de programación utilizado.", D: "El número exacto de milisegundos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El análisis de algoritmos se enfoca en la tasa de crecimiento (ej. O(n), O(n^2)) porque es independiente de la máquina y el lenguaje, y predice el comportamiento para entradas grandes.",
        unidad: 1, orden: 10, subtema: "1.2. Eficiencia de los algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Cuál de estos NO es un tipo común de análisis de algoritmos?",
        opciones: { A: "Análisis del peor caso (Worst-case).", B: "Análisis del caso promedio (Average-case).", C: "Análisis del mejor caso (Best-case).", D: "Análisis del caso nominal (Nominal-case)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Caso nominal' no es un término estándar. El análisis se centra en los límites: el peor (garantía superior), el mejor (garantía inferior) y el promedio (comportamiento esperado).",
        unidad: 1, orden: 11, subtema: "1.2.1. Tipos de análisis de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Por qué el 'análisis del peor caso' es el más utilizado?",
        opciones: { A: "Porque es el más optimista y motiva al programador.", B: "Porque es el único que se puede calcular matemáticamente.", C: "Porque proporciona una garantía; el algoritmo nunca tardará más que eso.", D: "Porque el peor caso ocurre la mayoría del tiempo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El peor caso (Big O) nos da un límite superior. Sabemos que, sin importar la entrada, el rendimiento no será peor que ese límite. (D) es incorrecta, el caso promedio suele ser más común. (B) es incorrecta, los otros también se pueden calcular.",
        unidad: 1, orden: 12, subtema: "1.2.1. Tipos de análisis de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "En Quicksort, la entrada [1, 2, 3, 4, 5] (ya ordenada) representa qué tipo de análisis si se elige el primer elemento como pivote?",
        opciones: { A: "El mejor caso.", B: "El caso promedio.", C: "El peor caso.", D: "Un caso imposible." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Si el pivote es el primero (o el último) y el array ya está ordenado, Quicksort se degrada a O(n^2) porque las particiones son extremadamente desbalanceadas (n-1 y 0). Este es su peor caso.",
        unidad: 1, orden: 13, subtema: "1.2.1. Tipos de análisis de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "El 'análisis del caso promedio' es difícil de realizar porque...",
        opciones: { A: "Requiere ejecutar el algoritmo millones de veces.", B: "Requiere definir una distribución de probabilidad para las entradas, lo cual es complicado.", C: "Es imposible saber cuál es el promedio de algo.", D: "Es matemáticamente idéntico al peor caso." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Para calcular un 'promedio', primero se debe definir qué es una entrada 'típica' o 'promedio', lo cual implica suposiciones sobre la distribución de los datos de entrada.",
        unidad: 1, orden: 14, subtema: "1.2.1. Tipos de análisis de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "En un algoritmo de búsqueda lineal en un array de N elementos, ¿cuál es el mejor caso?",
        opciones: { A: "El elemento no se encuentra.", B: "El elemento se encuentra en la última posición.", C: "El elemento se encuentra en la primera posición.", D: "El array está vacío." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El mejor caso es el escenario más rápido posible. En una búsqueda lineal, esto ocurre si el elemento buscado está en el índice 0, requiriendo solo una comparación (O(1)).",
        unidad: 1, orden: 15, subtema: "1.2.1. Tipos de análisis de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué notación asintótica describe el LÍMITE SUPERIOR (peor caso) de la complejidad de un algoritmo?",
        opciones: { A: "Big O (O)", B: "Big Omega (Ω)", C: "Big Theta (Θ)", D: "Little o (o)" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La Notación Big O (O) se usa para describir el peor caso, es decir, el crecimiento del tiempo de ejecución no será peor que O(f(n)).",
        unidad: 1, orden: 16, subtema: "1.2.2. Notaciones asintóticas y orden de eficiencia", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Si un algoritmo tiene una complejidad de O(n^2), ¿qué significa?",
        opciones: { A: "Tarda exactamente n^2 segundos.", B: "El tiempo de ejecución es O(n) * O(n).", C: "El tiempo de ejecución crece, en el peor caso, de forma cuadrática con el tamaño de la entrada (n).", D: "Es un algoritmo muy eficiente." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. O(n^2) (cuadrático) significa que si duplicas la entrada (n), el tiempo de ejecución se multiplica aproximadamente por cuatro (2^2). (D) es incorrecta, O(n^2) es generalmente ineficiente para entradas grandes.",
        unidad: 1, orden: 17, subtema: "1.2.2. Notaciones asintóticas y orden de eficiencia", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué notación asintótica describe el LÍMITE INFERIOR (mejor caso)?",
        opciones: { A: "Big O (O)", B: "Big Omega (Ω)", C: "Big Theta (Θ)", D: "Little omega (ω)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Big Omega (Ω) describe el mejor caso, garantizando que el algoritmo no se ejecutará más rápido que Ω(f(n)).",
        unidad: 1, orden: 18, subtema: "1.2.2. Notaciones asintóticas y orden de eficiencia", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Si un algoritmo es Θ(n log n) (Theta), ¿qué significa?",
        opciones: { A: "Que el peor caso es O(n log n) y el mejor caso es Ω(1).", B: "Que el peor caso y el mejor caso crecen a la misma tasa (n log n).", C: "Que el algoritmo es más rápido que O(n^2) pero más lento que O(n).", D: "Que el algoritmo no es eficiente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Theta (Θ) es un límite 'ajustado'. Significa que el algoritmo está 'atrapado' entre c1*f(n) y c2*f(n). Es decir, tanto su límite superior (O) como su límite inferior (Ω) son n log n. Mergesort es un ejemplo.",
        unidad: 1, orden: 19, subtema: "1.2.2. Notaciones asintóticas y orden de eficiencia", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Ordena los siguientes órdenes de eficiencia de MÁS eficiente (rápido) a MENOS eficiente (lento): O(n!), O(n^2), O(log n), O(n)",
        opciones: { A: "O(n!) < O(n^2) < O(n) < O(log n)", B: "O(log n) < O(n) < O(n^2) < O(n!)", C: "O(n) < O(log n) < O(n^2) < O(n!)", D: "O(n^2) < O(n!) < O(log n) < O(n)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El orden de crecimiento (de mejor a peor) es: Logarítmico (O(log n)), Lineal (O(n)), Cuadrático (O(n^2)), Factorial (O(n!)).",
        unidad: 1, orden: 20, subtema: "1.2.2. Notaciones asintóticas y orden de eficiencia", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Cuál es el orden de eficiencia (Big O) de un bucle `for` que se ejecuta N veces?",
        opciones: { A: "O(1)", B: "O(N)", C: "O(log N)", D: "O(N^2)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si el bucle itera N veces y realiza una operación O(1) en cada iteración, la complejidad total es N * O(1), lo que es O(N) (Lineal).",
        unidad: 1, orden: 21, subtema: "1.2.3. Cálculo del orden de eficiencia de un algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Cuál es la complejidad de dos bucles `for` anidados, donde cada uno se ejecuta N veces?",
        opciones: { A: "O(2N)", B: "O(N)", C: "O(N log N)", D: "O(N^2)" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El bucle externo se ejecuta N veces, y por CADA una de esas iteraciones, el bucle interno se ejecuta N veces. El total de operaciones es N * N, lo que da O(N^2) (Cuadrático).",
        unidad: 1, orden: 22, subtema: "1.2.3. Cálculo del orden de eficiencia de un algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Si un algoritmo divide el problema a la mitad en cada paso (como la búsqueda binaria), ¿cuál es su complejidad?",
        opciones: { A: "O(N)", B: "O(N^2)", C: "O(log N)", D: "O(1)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los algoritmos que reducen el espacio de búsqueda exponencialmente (dividiendo por 2) tienen una complejidad logarítmica (O(log N)). Duplicar la entrada (N) solo añade un paso más.",
        unidad: 1, orden: 23, subtema: "1.2.3. Cálculo del orden de eficiencia de un algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Dado T(n) = 3n^2 + 100n + 50, ¿cuál es su Big O?",
        opciones: { A: "O(n^2)", B: "O(3n^2)", C: "O(100n)", D: "O(n^3)" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. En la notación Big O, se ignoran las constantes (3, 100, 50) y se conserva solo el término dominante (el que crece más rápido), que en este caso es n^2.",
        unidad: 1, orden: 24, subtema: "1.2.3. Cálculo del orden de eficiencia de un algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Cuál es la complejidad de acceder a un elemento por su índice en un array (ej. `miArray[5]`)?",
        opciones: { A: "O(N)", B: "O(log N)", C: "O(1)", D: "O(N^2)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El acceso a la memoria en un array es directo. No importa si el array tiene 10 o 10 millones de elementos, el tiempo para acceder al índice 5 es el mismo (Tiempo Constante, O(1)).",
        unidad: 1, orden: 25, subtema: "1.2.3. Cálculo del orden de eficiencia de un algoritmo", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué técnica de diseño de algoritmos implica dividir un problema en subproblemas más pequeños del mismo tipo?",
        opciones: { A: "Algoritmos Voraces (Greedy)", B: "Programación Dinámica", C: "Divide y Vencerás", D: "Fuerza Bruta" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Divide y Vencerás' (Divide and Conquer) es la técnica que rompe el problema en subproblemas, los resuelve recursivamente (vencer) y luego combina las soluciones.",
        unidad: 1, orden: 26, subtema: "1.3 Técnicas de diseño de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué técnica de diseño prueba todas las combinaciones posibles para encontrar una solución?",
        opciones: { A: "Fuerza Bruta", B: "Algoritmos Voraces (Greedy)", C: "Divide y Vencerás", D: "Programación Dinámica" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La Fuerza Bruta es el enfoque más simple (ya menudo el más lento) que consiste en probar sistemáticamente todas las soluciones posibles hasta encontrar la correcta.",
        unidad: 1, orden: 27, subtema: "1.3 Técnicas de diseño de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué técnica construye una solución paso a paso, eligiendo siempre la opción que parece mejor en ese momento?",
        opciones: { A: "Divide y Vencerás", B: "Algoritmos Voraces (Greedy)", C: "Fuerza Bruta", D: "Programación Dinámica" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los algoritmos voraces (Greedy) toman decisiones localmente óptimas con la 'esperanza' de que conducirán a una solución globalmente óptima (aunque no siempre lo logran).",
        unidad: 1, orden: 28, subtema: "1.3 Técnicas de diseño de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "¿Qué técnica resuelve subproblemas y almacena sus resultados para evitar volver a calcularlos?",
        opciones: { A: "Fuerza Bruta", B: "Divide y Vencerás", C: "Algoritmos Voraces (Greedy)", D: "Programación Dinámica" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. La Programación Dinámica se basa en los principios de 'subestructura óptima' y 'subproblemas superpuestos', utilizando la memorización (memoization) o tabulación para ser eficiente.",
        unidad: 1, orden: 29, subtema: "1.3 Técnicas de diseño de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    {
        pregunta: "Mergesort y Quicksort son ejemplos clásicos de ¿qué técnica de diseño?",
        opciones: { A: "Programación Dinámica", B: "Algoritmos Voraces (Greedy)", C: "Divide y Vencerás", D: "Fuerza Bruta" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Ambos algoritmos de ordenamiento dividen el array en sub-arrays, los ordenan (vencer) y (en el caso de Mergesort) los combinan.",
        unidad: 1, orden: 30, subtema: "1.3 Técnicas de diseño de algoritmos", tituloUnidad: "Conceptos básicos de algoritmos"
    },
    // === UNIDAD 2: Divide y vencerás ===
    {
        pregunta: "¿Cuáles son los tres pasos principales del paradigma 'Divide y Vencerás'?",
        opciones: { A: "1. Inicializar 2. Iterar 3. Terminar", B: "1. Dividir 2. Vencer (Resolver) 3. Combinar", C: "1. Voraz 2. Validar 3. Optimizar", D: "1. Memorizar 2. Recurrir 3. Tabular" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El paradigma consiste en dividir el problema en subproblemas, resolver los subproblemas (generalmente de forma recursiva) y luego combinar las soluciones de los subproblemas.",
        unidad: 2, orden: 31, subtema: "2.1. El paradigma divide y vencerás", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "En 'Divide y Vencerás', ¿qué es el 'caso base' en la recursión?",
        opciones: { A: "El problema original antes de dividirlo.", B: "El paso donde se combinan las soluciones.", C: "Un subproblema tan pequeño que se puede resolver directamente (sin más división).", D: "El peor caso del algoritmo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El caso base es la condición de parada de la recursión. Para 'Divide y Vencerás', es cuando el problema es lo suficientemente simple como para ser resuelto trivialmente (ej. ordenar un array de 1 elemento).",
        unidad: 2, orden: 32, subtema: "2.1. El paradigma divide y vencerás", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Qué estructura de datos es comúnmente utilizada para gestionar las llamadas recursivas en 'Divide y Vencerás'?",
        opciones: { A: "La Pila (Stack) de llamadas", B: "Una Cola (Queue)", C: "Un Árbol (Tree)", D: "Una Tabla Hash (Hash Table)" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La recursión se implementa implícitamente usando la pila de llamadas del sistema (Call Stack) para guardar el estado de cada llamada pendiente.",
        unidad: 2, orden: 33, subtema: "2.1. El paradigma divide y vencerás", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "La Búsqueda Binaria es un ejemplo de 'Divide y Vencerás'. ¿Cuál es el paso de 'Combinar'?",
        opciones: { A: "Comparar el elemento medio con el objetivo.", B: "Calcular el índice medio.", C: "Descartar la mitad del array.", D: "No hay paso de 'Combinar'; es trivial." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. La Búsqueda Binaria es un caso especial donde el paso de 'Vencer' (la llamada recursiva) resuelve el problema completo y el paso de 'Combinar' no es necesario. (A), (B) y (C) son parte de los pasos de 'Dividir' y 'Vencer'.",
        unidad: 2, orden: 34, subtema: "2.1. El paradigma divide y vencerás", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "La ecuación de recurrencia para Mergesort es T(n) = 2T(n/2) + O(n). ¿Qué representa O(n)?",
        opciones: { A: "El costo de dividir el array.", B: "El costo de combinar (merge) los dos sub-arrays ordenados.", C: "El costo de las dos llamadas recursivas (2T(n/2)).", D: "El caso base del algoritmo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. T(n) = 2T(n/2) + O(n) significa: El tiempo para ordenar n (T(n)) es igual a dos veces el tiempo para ordenar n/2 (2T(n/2)), MÁS el tiempo para combinar los resultados, que es O(n). El paso de 'Dividir' es O(1) (calcular el medio).",
        unidad: 2, orden: 35, subtema: "2.1. El paradigma divide y vencerás", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Qué significa que un algoritmo de clasificación (ordenamiento) sea 'estable'?",
        opciones: { A: "Que nunca falla ni produce un error.", B: "Que no utiliza memoria adicional (es in-place).", C: "Que preserva el orden relativo de los elementos con claves iguales.", D: "Que siempre tiene complejidad O(n log n)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si tenemos (5, 'a') y (5, 'b') en una lista, un ordenamiento estable garantiza que (5, 'a') seguirá apareciendo antes que (5, 'b') en la salida ordenada.",
        unidad: 2, orden: 36, subtema: "2.2. Algoritmos de clasificación (ordenamiento)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Qué significa que un algoritmo de clasificación sea 'in-place' (en el lugar)?",
        opciones: { A: "Que es muy rápido.", B: "Que es estable.", C: "Que no requiere memoria adicional significativa (usualmente O(1) o O(log n) de espacio auxiliar).", D: "Que solo funciona para números enteros." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un algoritmo 'in-place' modifica la estructura de datos original (como un array) sin necesidad de crear una copia grande. Bubble Sort y Quicksort (típico) son 'in-place', Mergesort no lo es.",
        unidad: 2, orden: 37, subtema: "2.2. Algoritmos de clasificación (ordenamiento)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuál es la complejidad temporal (peor caso) de un algoritmo de ordenamiento basado en comparaciones?",
        opciones: { A: "O(n)", B: "O(n log n)", C: "O(n^2)", D: "No se puede saber." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se ha demostrado matemáticamente que cualquier algoritmo de ordenamiento que dependa de comparar elementos (como Mergesort, Quicksort, Heapsort) tiene un límite inferior de Ω(n log n) en el peor caso o caso promedio.",
        unidad: 2, orden: 38, subtema: "2.2. Algoritmos de clasificación (ordenamiento)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuándo es útil un algoritmo de ordenamiento que es 'adaptativo'?",
        opciones: { A: "Cuando el array ya está parcial o totalmente ordenado.", B: "Cuando el array es muy grande.", C: "Cuando el array contiene números negativos.", D: "Cuando se ordena en hardware especializado." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Un algoritmo adaptativo (como Insertion Sort) se ejecuta más rápido si la entrada ya tiene cierto orden. Su mejor caso es O(n) si el array ya está ordenado.",
        unidad: 2, orden: 39, subtema: "2.2. Algoritmos de clasificación (ordenamiento)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Qué es un algoritmo de ordenamiento 'no comparativo'?",
        opciones: { A: "Un algoritmo que compara elementos pero no los ordena.", B: "Un algoritmo que es O(n^2).", C: "Un algoritmo que ordena sin comparar elementos entre sí (ej. Radix Sort).", D: "Un algoritmo que siempre es inestable." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Algoritmos como Radix Sort o Counting Sort no comparan elementos. Ordenan basándose en las propiedades de los elementos (como sus dígitos), y pueden romper la barrera de O(n log n), logrando O(nk) o O(n+k).",
        unidad: 2, orden: 40, subtema: "2.2. Algoritmos de clasificación (ordenamiento)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuál es la complejidad de tiempo (peor caso) de Bubble Sort, Insertion Sort y Selection Sort?",
        opciones: { A: "O(n log n)", B: "O(n)", C: "O(n^2)", D: "O(1)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Los tres son algoritmos cuadráticos. Requieren bucles anidados para realizar sus comparaciones e intercambios, resultando en O(n^2) en el peor caso (y caso promedio).",
        unidad: 2, orden: 41, subtema: "2.2.1. Algoritmos básicos (inserción, selección y burbuja)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuál de los algoritmos básicos (Burbuja, Inserción, Selección) tiene el mejor caso de O(n)?",
        opciones: { A: "Bubble Sort (Burbuja)", B: "Insertion Sort (Inserción)", C: "Selection Sort (Selección)", D: "Ninguno, todos son O(n^2) siempre." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Insertion Sort es adaptativo. Si el array ya está ordenado (mejor caso), solo hace N comparaciones (una por elemento) y ninguna inserción, resultando en O(n). Selection Sort y Bubble Sort (versión simple) son O(n^2) incluso en el mejor caso.",
        unidad: 2, orden: 42, subtema: "2.2.1. Algoritmos básicos (inserción, selección y burbuja)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Qué algoritmo básico funciona 'seleccionando' el elemento más pequeño y poniéndolo al principio en cada pasada?",
        opciones: { A: "Bubble Sort (Burbuja)", B: "Insertion Sort (Inserción)", C: "Selection Sort (Selección)", D: "Quicksort" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Selection Sort (Ordenamiento por Selección) itera, encuentra el mínimo del resto del array, y lo intercambia con la posición actual. (A) compara pares adyacentes. (B) inserta el elemento actual en la parte ya ordenada.",
        unidad: 2, orden: 43, subtema: "2.2.1. Algoritmos básicos (inserción, selección y burbuja)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Qué algoritmo básico funciona 'insertando' el elemento actual en su posición correcta dentro de la sub-lista ya ordenada?",
        opciones: { A: "Bubble Sort (Burbuja)", B: "Insertion Sort (Inserción)", C: "Selection Sort (Selección)", D: "Mergesort" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Insertion Sort (Ordenamiento por Inserción) mantiene una parte ordenada a la izquierda y va tomando elementos de la derecha para insertarlos en el lugar correcto.",
        unidad: 2, orden: 44, subtema: "2.2.1. Algoritmos básicos (inserción, selección y burbuja)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuál de los algoritmos O(n^2) es generalmente preferido para arrays pequeños (ej. N < 20) por su simplicidad y bajo 'overhead'?",
        opciones: { A: "Insertion Sort", B: "Bubble Sort", C: "Selection Sort", D: "Quicksort" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Insertion Sort tiene menos 'overhead' (operaciones constantes) que Quicksort o Mergesort, y es adaptativo. Muchas implementaciones de Quicksort/Mergesort cambian a Insertion Sort para sub-arrays pequeños.",
        unidad: 2, orden: 45, subtema: "2.2.1. Algoritmos básicos (inserción, selección y burbuja)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuál es la complejidad de tiempo (peor, promedio y mejor caso) de Mergesort?",
        opciones: { A: "Peor: O(n^2), Promedio: O(n log n), Mejor: O(n)", B: "Peor: O(n log n), Promedio: O(n log n), Mejor: O(n log n)", C: "Peor: O(n^2), Promedio: O(n^2), Mejor: O(n)", D: "Peor: O(n log n), Promedio: O(n log n), Mejor: O(n)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mergesort es muy consistente. Siempre divide el array por la mitad y siempre realiza la combinación O(n), independientemente de la entrada. Su complejidad es Θ(n log n) en todos los casos.",
        unidad: 2, orden: 46, subtema: "2.2.2. Algoritmos más eficientes (mergesort, quicksort, heapsort, shellsort, radixsort)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuál es la principal desventaja de Mergesort comparado con Quicksort?",
        opciones: { A: "Mergesort es O(n^2) en el peor caso.", B: "Mergesort no es estable.", C: "Mergesort no es 'in-place'; requiere O(n) de espacio auxiliar.", D: "Mergesort es mucho más lento en el caso promedio." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Mergesort necesita un array (o arrays) auxiliar del mismo tamaño que la entrada (O(n)) para realizar la combinación (merge), mientras que Quicksort (con buena implementación) es O(log n) de espacio (por la pila de recursión).",
        unidad: 2, orden: 47, subtema: "2.2.2. Algoritmos más eficientes (mergesort, quicksort, heapsort, shellsort, radixsort)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "¿Cuál es la complejidad (peor caso) de Quicksort y cuándo ocurre?",
        opciones: { A: "O(n log n), cuando la entrada es aleatoria.", B: "O(n), cuando la entrada ya está ordenada.", C: "O(n^2), cuando el pivote elegido es consistentemente el peor (ej. el mínimo o máximo).", D: "O(n^2), cuando la entrada es aleatoria." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El peor caso de Quicksort (O(n^2)) ocurre cuando las particiones son muy desbalanceadas (ej. n-1 y 0), lo que sucede si el pivote es siempre el elemento más pequeño o más grande. Su caso promedio es O(n log n).",
        unidad: 2, orden: 48, subtema: "2.2.2. Algoritmos más eficientes (mergesort, quicksort, heapsort, shellsort, radixsort)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "Heapsort utiliza una estructura de datos para ordenar. ¿Cuál es?",
        opciones: { A: "Una Pila (Stack).", B: "Un Montículo (Heap), comúnmente un Max-Heap o Min-Heap.", C: "Un Árbol de Búsqueda Binaria (BST).", D: "Una Cola (Queue)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Heapsort primero construye un Max-Heap (O(n)) y luego extrae repetidamente el máximo (O(log n) por extracción) para construir el array ordenado.",
        unidad: 2, orden: 49, subtema: "2.2.2. Algoritmos más eficientes (mergesort, quicksort, heapsort, shellsort, radixsort)", tituloUnidad: "Divide y vencerás"
    },
    {
        pregunta: "Radix Sort (Ordenamiento por Rádix) es eficiente porque...",
        opciones: { A: "Es un algoritmo 'in-place'.", B: "No se basa en comparaciones; ordena por dígitos (claves).", C: "Es un algoritmo de 'Divide y Vencerás'.", D: "Tiene un peor caso de O(n^2)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Radix Sort es un algoritmo de ordenamiento no comparativo. Su complejidad es O(d * (n + k)), donde 'd' es el número de dígitos y 'k' es el rádix (base), pudiendo ser más rápido que O(n log n) si 'd' es pequeño.",
        unidad: 2, orden: 50, subtema: "2.2.2. Algoritmos más eficientes (mergesort, quicksort, heapsort, shellsort, radixsort)", tituloUnidad: "Divide y vencerás"
    },
    // === UNIDAD 3: Algoritmos voraces ===
    {
        pregunta: "¿Cuál es el principio fundamental de la técnica voraz (greedy)?",
        opciones: { A: "Explorar todas las soluciones posibles y elegir la mejor.", B: "Dividir el problema en subproblemas, resolverlos y combinarlos.", C: "Tomar la decisión que parece localmente óptima en cada paso.", D: "Almacenar resultados de subproblemas para evitar recálculos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un algoritmo voraz toma la mejor decisión disponible en el momento actual, sin considerar las consecuencias futuras de esa decisión.",
        unidad: 3, orden: 51, subtema: "3.1. La técnica voraz (greedy)", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Garantiza siempre la técnica voraz la solución óptima global?",
        opciones: { A: "Sí, siempre.", B: "No, solo funciona para problemas de ordenamiento.", C: "No, solo encuentra una solución óptima si el problema tiene la propiedad de 'subestructura óptima' y la 'propiedad de elección voraz'.", D: "Sí, pero es muy lento." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La técnica voraz no siempre funciona. Debe demostrarse que una elección localmente óptima no impide alcanzar la solución global óptima. (Ej. Funciona para el problema del cambio, pero no para el problema de la mochila 0/1).",
        unidad: 3, orden: 52, subtema: "3.1. La técnica voraz (greedy)", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Qué es la 'propiedad de elección voraz' (greedy choice property)?",
        opciones: { A: "Que el algoritmo debe ser rápido.", B: "Que el problema debe poder dividirse.", C: "Que una elección localmente óptima debe ser parte de (o conducir a) una solución globalmente óptima.", D: "Que el algoritmo debe usar una estructura de datos 'greedy'." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Esta propiedad es clave. Demuestra que la primera decisión 'greedy' que tomamos es correcta y no necesitaremos 'deshacerla' más tarde.",
        unidad: 3, orden: 53, subtema: "3.1. La técnica voraz (greedy)", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "El 'problema de la selección de actividades' (elegir el máximo de actividades no superpuestas) es un ejemplo clásico de...",
        opciones: { A: "Técnica Voraz", B: "Divide y Vencerás", C: "Programación Dinámica", D: "Fuerza Bruta" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La estrategia voraz (ordenar por tiempo de finalización y elegir la siguiente compatible) produce la solución óptima global para este problema.",
        unidad: 3, orden: 54, subtema: "3.1. La técnica voraz (greedy)", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "En el 'problema del cambio' (dar el mínimo de monedas), ¿falla la estrategia voraz (dar la moneda de mayor valor posible) si las denominaciones son {1, 5, 8} y hay que dar 12?",
        opciones: { A: "No, la voraz da la óptima.", B: "Sí, la voraz da 8+1+1+1+1 (5 monedas) y la óptima es 5+5+1+1 (4 monedas).", C: "Sí, la voraz da 8+1+1+1+1 (5 monedas) y la óptima es 8+5 (2 monedas).", D: "Sí, la voraz da 8+5 (2 monedas) y la óptima es 5+5+1+1 (4 monedas)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La estrategia voraz elegiría el 8. Quedan 4. Elige 1, 1, 1, 1. Total: 5 monedas. La solución óptima es 5+5+1+1 = 12 (4 monedas) o 8+1+1+1+1 (5 monedas) o 5+1*7 (7 monedas) o 1*12. Ah, espera. La óptima para 12 es 8+1+1+1+1 (5 monedas) ó 5+5+1+1 (4 monedas) ó 5+1*7 (7 monedas) ó 1*12 (12 monedas). La óptima es (5, 5, 1, 1) = 4 monedas. La voraz (8, 1, 1, 1, 1) = 5 monedas. Sí, la voraz falla.",
        // Re-evaluación de la explicación:
        // Objetivo: 12. Monedas: {1, 5, 8}.
        // Voraz: 8. Restan 4. -> 1. Restan 3. -> 1. Restan 2. -> 1. Restan 1. -> 1. Resta 0. Solución: {8, 1, 1, 1, 1} (5 monedas).
        // Óptima: ¿Existe una mejor? 5. Restan 7. -> 5. Restan 2. -> 1. Restan 1. -> 1. Resta 0. Solución: {5, 5, 1, 1} (4 monedas).
        // La explicación B es correcta.
        unidad: 3, orden: 55, subtema: "3.1. La técnica voraz (greedy)", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Qué es un 'Árbol de Expansión Mínima' (MST - Minimum Spanning Tree)?",
        opciones: { A: "El camino más corto en un grafo.", B: "Un subgrafo que conecta todos los vértices con el menor peso total de aristas posible.", C: "Un grafo sin ciclos.", D: "Un grafo donde cada nodo tiene exactamente dos hijos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un MST es un 'árbol' (sin ciclos) que 'expande' (conecta) todos los vértices del grafo original, y de todos los árboles posibles, es el que tiene la suma de pesos de aristas 'mínima'.",
        unidad: 3, orden: 56, subtema: "3.2. Algoritmos voraces para grafos", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "Los algoritmos de Kruskal y Prim son ejemplos de ¿qué tipo de algoritmos?",
        opciones: { A: "Algoritmos voraces (Greedy) para encontrar el MST.", B: "Algoritmos de Programación Dinámica para el camino más corto.", C: "Algoritmos de Divide y Vencerás para ordenamiento.", D: "Algoritmos de Fuerza Bruta para grafos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Tanto Kruskal como Prim son algoritmos voraces clásicos que garantizan encontrar el Árbol de Expansión Mínima (MST) de un grafo ponderado no dirigido.",
        unidad: 3, orden: 57, subtema: "3.2. Algoritmos voraces para grafos", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿En qué se diferencia la estrategia voraz de Dijkstra de la de Prim?",
        opciones: { A: "Dijkstra encuentra el camino más corto; Prim encuentra el MST.", B: "Prim encuentra el camino más corto; Dijkstra encuentra el MST.", C: "Dijkstra es O(n^2), Prim es O(n log n).", D: "No hay diferencia, son el mismo algoritmo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Aunque su implementación es muy similar (usando una cola de prioridad), resuelven problemas diferentes. Dijkstra minimiza la distancia total desde un nodo fuente. Prim minimiza el peso total del árbol que conecta todos los nodos.",
        unidad: 3, orden: 58, subtema: "3.2. Algoritmos voraces para grafos", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "El algoritmo de Dijkstra para el camino más corto falla si...",
        opciones: { A: "El grafo tiene ciclos.", B: "El grafo tiene aristas con peso negativo.", C: "El grafo no es dirigido.", D: "El grafo tiene más de 100 nodos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La suposición voraz de Dijkstra (una vez que visito un nodo, su distancia es final) se rompe si una arista con peso negativo puede 'relajar' un camino que ya se consideraba óptimo. (A) es incorrecta, Dijkstra maneja ciclos.",
        unidad: 3, orden: 59, subtema: "3.2. Algoritmos voraces para grafos", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Qué algoritmo se debe usar para el problema del camino más corto si el grafo tiene aristas con peso negativo (pero no ciclos negativos)?",
        opciones: { A: "Dijkstra", B: "Prim", C: "Kruskal", D: "Bellman-Ford" },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Bellman-Ford (que es un algoritmo de Programación Dinámica, no voraz) está diseñado para manejar aristas con peso negativo y también puede detectar ciclos negativos.",
        unidad: 3, orden: 60, subtema: "3.2. Algoritmos voraces para grafos", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Cuál es la estrategia voraz del Algoritmo de Kruskal?",
        opciones: { A: "Crecer un solo árbol añadiendo el nodo más cercano.", B: "Ordenar todas las aristas por peso (de menor a mayor) y añadirlas si no forman un ciclo.", C: "Empezar en un nodo y explorar los vecinos.", D: "Probar todas las combinaciones de aristas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Kruskal es 'centrado en aristas'. Ordena todas las aristas y las procesa una por una, añadiéndolas al 'bosque' de MST si no conectan dos componentes que ya estaban conectadas (evitando ciclos).",
        unidad: 3, orden: 61, subtema: "3.2.1. Algoritmo Kruskal", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Qué estructura de datos es fundamental para implementar eficientemente el Algoritmo de Kruskal (para detectar ciclos)?",
        opciones: { A: "Una Pila (Stack).", B: "Un Montículo (Heap).", C: "Una estructura de 'Conjuntos Disjuntos' (Disjoint Set Union - DSU).", D: "Una Cola (Queue)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Para saber rápidamente si añadir una arista (u, v) formará un ciclo, se usa DSU (o Union-Find). Se verifica si 'u' y 'v' ya están en el mismo conjunto (componente). Si lo están, añadir la arista crearía un ciclo.",
        unidad: 3, orden: 62, subtema: "3.2.1. Algoritmo Kruskal", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "Si V es el número de vértices y E el de aristas, ¿cuál es la complejidad típica de Kruskal (con ordenamiento y DSU optimizado)?",
        opciones: { A: "O(V + E)", B: "O(V^2)", C: "O(E log E) o O(E log V)", D: "O(V * E)" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. El cuello de botella es ordenar las aristas, que es O(E log E). Las operaciones de Union-Find son casi constantes (O(α(V))), por lo que el tiempo total es dominado por el ordenamiento. Si E es mucho mayor que V, a veces se expresa como O(E log V).",
        unidad: 3, orden: 63, subtema: "3.2.1. Algoritmo Kruskal", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Cuándo es preferible Kruskal sobre Prim?",
        opciones: { A: "En grafos densos (muchas aristas).", B: "En grafos dispersos (pocas aristas).", C: "En grafos dirigidos.", D: "En grafos con pesos negativos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Kruskal (O(E log E)) es generalmente mejor para grafos dispersos (donde E es cercano a V). Prim (con montículo de Fibonacci) es O(E + V log V), que es mejor para grafos densos (donde E es cercano a V^2).",
        unidad: 3, orden: 64, subtema: "3.2.1. Algoritmo Kruskal", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "El algoritmo de Kruskal construye el MST como un...",
        opciones: { A: "Un solo árbol desde el inicio.", B: "Un bosque (múltiples árboles) que gradualmente se unen en uno solo.", C: "Un camino que visita todos los nodos.", D: "Un grafo con ciclos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Kruskal comienza con V árboles (cada nodo) y en cada paso fusiona dos árboles (componentes) al añadir la arista más barata entre ellos, hasta que solo queda un árbol.",
        unidad: 3, orden: 65, subtema: "3.2.1. Algoritmo Kruskal", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Cuál es la estrategia voraz del Algoritmo de Prim?",
        opciones: { A: "Ordenar todas las aristas y añadirlas si no forman ciclo.", B: "Empezar con un nodo y hacer crecer un solo árbol, añadiendo siempre la arista más barata que conecta un nodo 'dentro' del árbol con un nodo 'fuera'.", C: "Encontrar el camino más corto a todos los nodos.", D: "Dividir el grafo en dos mitades." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Prim es 'centrado en vértices'. Comienza en un vértice y expande el MST un vértice a la vez, eligiendo la arista más ligera que conecta el MST actual con un vértice aún no incluido.",
        unidad: 3, orden: 66, subtema: "3.2.2. Algoritmo Prim", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Qué estructura de datos es fundamental para implementar eficientemente el Algoritmo de Prim?",
        opciones: { A: "Una Pila (Stack).", B: "Una Cola de Prioridad (Priority Queue) o Montículo (Heap).", C: "Una estructura de Conjuntos Disjuntos (DSU).", D: "Una Tabla Hash." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Prim necesita encontrar eficientemente la arista más barata que sale del MST actual. Una Cola de Prioridad almacena las aristas que cruzan la 'frontera' y permite extraer la de menor peso en O(log V).",
        unidad: 3, orden: 67, subtema: "3.2.2. Algoritmo Prim", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "Si Prim se implementa con una Cola de Prioridad (montículo binario), ¿cuál es su complejidad (V=vértices, E=aristas)?",
        opciones: { A: "O(V^2)", B: "O(E log V) o O((V+E) log V)", C: "O(V + E)", D: "O(V * E)" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La complejidad es O(V log V + E log V) que se simplifica a O(E log V) en grafos conectados (E >= V-1). Se extrae V veces del montículo (V log V) y se pueden actualizar las claves E veces (E log V).",
        unidad: 3, orden: 68, subtema: "3.2.2. Algoritmo Prim", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Cuándo es preferible Prim (con montículo) sobre Kruskal?",
        opciones: { A: "En grafos densos (E es cercano a V^2).", B: "En grafos dispersos (E es cercano a V).", C: "En grafos no ponderados.", D: "En grafos que tienen ciclos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. En grafos densos, E es aprox V^2. Kruskal sería O(E log E) = O(V^2 log V^2) = O(V^2 log V). Prim (con montículo de Fibonacci) es O(E + V log V) = O(V^2 + V log V) = O(V^2), que es mejor.",
        unidad: 3, orden: 69, subtema: "3.2.2. Algoritmo Prim", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "El algoritmo de Prim es muy similar en su lógica y estructura a...",
        opciones: { A: "Quicksort", B: "El Algoritmo de Dijkstra", C: "El Algoritmo de Kruskal", D: "Búsqueda en Profundidad (DFS)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ambos (Prim y Dijkstra) son algoritmos de 'un solo árbol' que usan una cola de prioridad para explorar la frontera del grafo. La única diferencia es la 'clave' que minimizan: Prim minimiza el peso de la arista; Dijkstra minimiza la distancia total desde el origen.",
        unidad: 3, orden: 70, subtema: "3.2.2. Algoritmo Prim", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Qué problema resuelve el Algoritmo de Dijkstra?",
        opciones: { A: "El Árbol de Expansión Mínima (MST).", B: "El problema del Vendedor Viajero (TSP).", C: "El problema del 'Camino Más Corto desde un Único Origen' (Single-Source Shortest Path).", D: "La detección de ciclos negativos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Dijkstra encuentra la distancia (camino más corto) desde un nodo 'fuente' especificado a todos los demás nodos en un grafo ponderado.",
        unidad: 3, orden: 71, subtema: "3.2.3. Algoritmo Dijkstra", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Cuál es la suposición clave (y la principal limitación) del Algoritmo de Dijkstra?",
        opciones: { A: "Solo funciona en grafos no dirigidos.", B: "El grafo no debe tener ciclos.", C: "El grafo no debe tener aristas con peso negativo.", D: "El grafo debe ser pequeño." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La estrategia voraz de Dijkstra (marcar un nodo como 'visitado' y su distancia como final) falla si una arista negativa futura puede ofrecer un camino más corto a ese nodo 'visitado'.",
        unidad: 3, orden: 72, subtema: "3.2.3. Algoritmo Dijkstra", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "En Dijkstra, el proceso de 'relajación' (relax) de una arista (u, v) con peso w significa:",
        opciones: { A: "Eliminar la arista (u, v) del grafo.", B: "Comprobar si ir de u a v es más corto que el camino actual conocido a v.", C: "Visitar el nodo u.", D: "Añadir (u, v) a la cola de prioridad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Relajación es: `if (distancia[u] + peso(u,v) < distancia[v]) { distancia[v] = distancia[u] + peso(u,v); }`. Es decir, ¿hemos encontrado un atajo a 'v' pasando por 'u'?",
        unidad: 3, orden: 73, subtema: "3.2.3. Algoritmo Dijkstra", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "Si Dijkstra se implementa con una Cola de Prioridad (montículo binario), ¿cuál es su complejidad (V=vértices, E=aristas)?",
        opciones: { A: "O(V^2)", B: "O(E log V) o O((V+E) log V)", C: "O(V + E)", D: "O(V * E)" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es la misma complejidad que Prim con montículo binario. O(V log V) por las extracciones del montículo y O(E log V) por las operaciones de 'decrease-key' (relajación).",
        unidad: 3, orden: 74, subtema: "3.2.3. Algoritmo Dijkstra", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "En un grafo no ponderado (todas las aristas pesan 1), ¿qué algoritmo es más eficiente que Dijkstra para el camino más corto?",
        opciones: { A: "Búsqueda en Anchura (Breadth-First Search - BFS)", B: "Búsqueda en Profundidad (Depth-First Search - DFS)", C: "Prim", D: "Kruskal" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. BFS explora el grafo por 'capas' desde el origen. Esto garantiza que el primer camino que encuentra a cualquier nodo es el más corto (en número de aristas). Su complejidad es O(V+E), que es mejor que O(E log V) de Dijkstra.",
        unidad: 3, orden: 75, subtema: "3.2.3. Algoritmo Dijkstra", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Qué es una 'heurística greedy'?",
        opciones: { A: "Un algoritmo voraz que garantiza encontrar la solución óptima.", B: "Un algoritmo voraz que no garantiza la solución óptima, pero encuentra una solución 'suficientemente buena' de forma rápida.", C: "Un algoritmo que es lento pero siempre correcto.", D: "Un algoritmo que solo funciona en grafos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una heurística es un 'atajo' o una 'regla general'. Una heurística greedy aplica una lógica voraz para obtener una solución rápida, aunque se sepa que puede no ser la mejor posible. Es útil para problemas NP-difíciles.",
        unidad: 3, orden: 76, subtema: "3.2.4. Heurísticas greedy", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Para qué tipo de problemas son útiles las heurísticas greedy?",
        opciones: { A: "Problemas O(log n) que necesitan ser optimizados.", B: "Problemas NP-difíciles (como el Vendedor Viajero) donde encontrar la solución óptima tomaría demasiado tiempo.", C: "Problemas que ya han sido resueltos por Programación Dinámica.", D: "Problemas que no tienen solución." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Para problemas como el TSP (Vendedor Viajero), encontrar la ruta óptima es O(n!). Una heurística greedy (ej. 'ir siempre a la ciudad más cercana no visitada') da una solución O(n^2) que, aunque no óptima, es una aproximación útil.",
        unidad: 3, orden: 77, subtema: "3.2.4. Heurísticas greedy", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "La heurística 'Nearest Neighbor' (Vecino más Cercano) para el Problema del Vendedor Viajero (TSP) es un ejemplo de...",
        opciones: { A: "Heurística Greedy", B: "Algoritmo Óptimo", C: "Programación Dinámica", D: "Divide y Vencerás" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La decisión localmente óptima (voraz) es 'ir a la ciudad más cercana'. Esto es rápido, pero puede llevar a un camino global muy subóptimo.",
        unidad: 3, orden: 78, subtema: "3.2.4. Heurísticas greedy", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "La principal ventaja de una heurística greedy sobre un algoritmo de programación dinámica para el mismo problema (ej. Mochila) es...",
        opciones: { A: "La corrección (garantiza el óptimo).", B: "La velocidad (generalmente mucho más rápido).", C: "La facilidad de implementación.", D: "B y C." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. La heurística (ej. Mochila Fraccionaria) es mucho más simple y rápida (ej. O(n log n)) que la solución de PD (ej. O(nW) para Mochila 0/1). Su desventaja es que no siempre da la solución óptima (depende del problema).",
        unidad: 3, orden: 79, subtema: "3.2.4. Heurísticas greedy", tituloUnidad: "Algoritmos voraces"
    },
    {
        pregunta: "¿Puede una heurística greedy ser también un algoritmo óptimo?",
        opciones: { A: "No, 'heurística' significa que no es óptimo.", B: "Sí, si el problema tiene la propiedad de elección voraz (como el algoritmo de Dijkstra o Prim).", C: "Solo si el grafo es muy pequeño.", D: "Solo si se combina con Programación Dinámica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los algoritmos como Dijkstra, Prim y Kruskal son 'algoritmos voraces' que, gracias a la estructura del problema (MST, SSSP sin pesos negativos), también demuestran ser algoritmos óptimos.",
        unidad: 3, orden: 80, subtema: "3.2.4. Heurísticas greedy", tituloUnidad: "Algoritmos voraces"
    },
    // === UNIDAD 4: Algoritmos para grafos ===
    {
        pregunta: "¿Cuál es el propósito principal de un algoritmo de recorrido de grafos (como BFS o DFS)?",
        opciones: { A: "Encontrar el camino más corto entre dos nodos.", B: "Encontrar el Árbol de Expansión Mínima.", C: "Visitar sistemáticamente todos los vértices y aristas del grafo.", D: "Ordenar los nodos del grafo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un recorrido (traversal) es un método para explorar el grafo, asegurándose de visitar cada nodo (y/o arista) exactamente una vez.",
        unidad: 4, orden: 81, subtema: "4.1. Recorrido sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Cuál es la complejidad de tiempo de un recorrido BFS o DFS en un grafo con V vértices y E aristas (usando listas de adyacencia)?",
        opciones: { A: "O(V * E)", B: "O(V log E)", C: "O(V + E)", D: "O(V^2)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Cada vértice (V) se visita una vez, y cada arista (E) se revisa una vez (o dos veces en grafos no dirigidos). Por lo tanto, la complejidad es lineal con respecto al tamaño del grafo, O(V+E).",
        unidad: 4, orden: 82, subtema: "4.1. Recorrido sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "Si representamos un grafo con una Matriz de Adyacencia, ¿cuál es la complejidad de un recorrido (BFS o DFS)?",
        opciones: { A: "O(V + E)", B: "O(V^2)", C: "O(E log V)", D: "O(V)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Con una matriz de adyacencia, para encontrar los vecinos de un nodo, debemos revisar la fila entera (V columnas). Como hacemos esto para V nodos, la complejidad es O(V*V) = O(V^2), independientemente del número de aristas (E).",
        unidad: 4, orden: 83, subtema: "4.1. Recorrido sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué recorrido de grafo es útil para encontrar componentes conectados en un grafo no dirigido?",
        opciones: { A: "Tanto BFS como DFS.", B: "Solo BFS.", C: "Solo DFS.", D: "Ni BFS ni DFS." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Se puede ejecutar un bucle que llame a BFS o DFS. Si un nodo no ha sido visitado, se inicia un nuevo recorrido (BFS/DFS) desde él y se marca un nuevo componente conectado. Todos los nodos alcanzables desde allí pertenecerán a ese componente.",
        unidad: 4, orden: 84, subtema: "4.1. Recorrido sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué recorrido es la base para el 'Ordenamiento Topológico' en un Grafo Dirigido Acíclico (DAG)?",
        opciones: { A: "Búsqueda en Profundidad (DFS)", B: "Búsqueda en Anchura (BFS)", C: "Algoritmo de Dijkstra", D: "Algoritmo de Prim" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Un ordenamiento topológico se puede obtener ejecutando DFS y ordenando los vértices en orden inverso a su tiempo de finalización (cuando terminan de ser procesados por la recursión).",
        unidad: 4, orden: 85, subtema: "4.1. Recorrido sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué es 'Backtracking' (Vuelta atrás)?",
        opciones: { A: "Un algoritmo de ordenamiento O(n log n).", B: "Una técnica de Fuerza Bruta optimizada que explora el 'espacio de soluciones' de forma recursiva.", C: "Un algoritmo voraz para grafos.", D: "Un sinónimo de Búsqueda en Anchura (BFS)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Backtracking es una forma de DFS. Construye una solución candidata paso a paso y, si en algún punto determina que la solución no puede completarse por ese camino, 'retrocede' (backtrack) y prueba otra opción.",
        unidad: 4, orden: 86, subtema: "4.1.1. Vuelta atrás (backtracking)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "El problema de las '8 Reinas' (colocar 8 reinas en un tablero de ajedrez sin que se ataquen) es un ejemplo clásico de...",
        opciones: { A: "Backtracking", B: "Algoritmo Voraz", C: "Divide y Vencerás", D: "Programación Dinámica" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Se intenta colocar una reina en una columna. Si es válido, se llama recursivamente a la siguiente columna. Si no hay lugar válido en una columna, se 'retrocede' a la columna anterior y se mueve la reina de esa columna.",
        unidad: 4, orden: 87, subtema: "4.1.1. Vuelta atrás (backtracking)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Cómo 'poda' (pruning) el Backtracking el árbol de búsqueda de Fuerza Bruta?",
        opciones: { A: "Explorando solo la mitad del árbol.", B: "Usando una cola de prioridad.", C: "Descartando ramas enteras del árbol de búsqueda tan pronto como se determina que no pueden llevar a una solución válida.", D: "Solo funciona en árboles binarios." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La 'poda' es clave. Si la Fuerza Bruta explora todas las permutaciones, el Backtracking deja de explorar una rama (ej. colocar una segunda reina en la misma fila) en cuanto la solución parcial es inválida, ahorrando mucho tiempo.",
        unidad: 4, orden: 88, subtema: "4.1.1. Vuelta atrás (backtracking)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "El Backtracking se implementa más naturalmente usando...",
        opciones: { A: "Recursión (o una Pila explícita)", B: "Una Cola (Queue)", C: "Programación Dinámica (Tabulación)", D: "Un Algoritmo Voraz" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La naturaleza de 'intentar algo, llamar recursivamente, deshacer el intento' se mapea perfectamente a la recursión, que utiliza la Pila de llamadas del sistema para gestionar el estado.",
        unidad: 4, orden: 89, subtema: "4.1.1. Vuelta atrás (backtracking)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "Resolver un Sudoku usando un algoritmo es un ejemplo de...",
        opciones: { A: "Algoritmo de Kruskal", B: "Problema de la Mochila", C: "Algoritmo de Backtracking", D: "Algoritmo de Dijkstra" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El algoritmo encuentra una celda vacía, prueba un número (1-9). Si es válido (fila, columna, caja), llama recursivamente. Si la recursión falla, 'retrocede', borra el número y prueba el siguiente.",
        unidad: 4, orden: 90, subtema: "4.1.1. Vuelta atrás (backtracking)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Para qué tipo de problemas se utiliza 'Ramificación y Poda' (Branch and Bound)?",
        opciones: { A: "Problemas de ordenamiento.", B: "Problemas de optimización (encontrar el mínimo o máximo).", C: "Problemas de decisión (sí/no).", D: "Problemas de recorrido de grafos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Branch and Bound (B&B) se usa para encontrar la solución óptima (ej. el TSP) explorando el espacio de soluciones, pero 'podando' ramas que se sabe que no pueden contener una solución mejor que la mejor encontrada hasta ahora.",
        unidad: 4, orden: 91, subtema: "4.1.2. Ramificación y poda (branch and bound)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿En qué se diferencia 'Ramificación y Poda' (B&B) del 'Backtracking'?",
        opciones: { A: "B&B es para problemas de decisión; Backtracking es para optimización.", B: "B&B es para optimización; Backtracking es (generalmente) para encontrar todas o una solución de decisión.", C: "B&B usa una Cola; Backtracking usa una Pila.", D: "B&B y Backtracking son exactamente lo mismo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Backtracking busca soluciones que satisfagan restricciones (ej. 8 Reinas). B&B busca la *mejor* solución (ej. el camino más corto). B&B usa una 'cota' (bound) para podar ramas que son peores que la mejor solución actual.",
        unidad: 4, orden: 92, subtema: "4.1.2. Ramificación y poda (branch and bound)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué es la 'cota' (bound) en 'Ramificación y Poda'?",
        opciones: { A: "El número máximo de nodos en el grafo.", B: "El tiempo máximo de ejecución permitido.", C: "Una estimación (optimista o pesimista) del costo de la solución en una rama del árbol de búsqueda.", D: "El número de aristas." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La cota (bound) es crucial. Si buscamos un mínimo y la 'cota inferior' (la estimación más optimista) de una rama ya es peor que la mejor solución completa encontrada (incumbent), podemos podar esa rama.",
        unidad: 4, orden: 93, subtema: "4.1.2. Ramificación y poda (branch and bound)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "A diferencia del Backtracking (que es como DFS), 'Ramificación y Poda' (B&B) puede implementarse como...",
        opciones: { A: "Una búsqueda tipo 'Best-First' (usando una cola de prioridad).", B: "Un algoritmo voraz.", C: "Un algoritmo de 'Divide y Vencerás' puro.", D: "Un algoritmo de Programación Dinámica." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Mientras que Backtracking (DFS) explora profundamente, B&B a menudo usa una cola de prioridad para explorar el nodo 'más prometedor' (el que tiene la mejor cota), lo que es una estrategia 'Best-First'. También puede usar BFS (Cola) o DFS (Pila).",
        unidad: 4, orden: 94, subtema: "4.1.2. Ramificación y poda (branch and bound)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "El Problema del Vendedor Viajero (TSP) puede resolverse de forma óptima usando...",
        opciones: { A: "Algoritmo de Dijkstra.", B: "Algoritmo de Prim.", C: "Ramificación y Poda (Branch and Bound).", D: "Heurística Greedy (Vecino más Cercano)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. B&B es un método para encontrar la solución óptima al TSP, aunque su complejidad sigue siendo exponencial en el peor caso. (D) es una heurística, no óptima. (A) y (B) resuelven problemas diferentes.",
        unidad: 4, orden: 95, subtema: "4.1.2. Ramificación y poda (branch and bound)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué representan los 'Árboles de Juego' (Game Trees)?",
        opciones: { A: "El ordenamiento de los jugadores.", B: "Todas las posibles jugadas y contra-jugadas en un juego de dos personas (como ajedrez o tres en raya).", C: "El camino más corto para ganar.", D: "Un Árbol de Expansión Mínima para juegos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un árbol de juego es un grafo dirigido donde los nodos son posiciones del juego y las aristas son movimientos. Representa el espacio de búsqueda completo del juego.",
        unidad: 4, orden: 96, subtema: "4.1.3. Arboles de juego", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué algoritmo se utiliza comúnmente para encontrar el mejor movimiento en un Árbol de Juego?",
        opciones: { A: "Minimax", B: "Dijkstra", C: "Kruskal", D: "BFS" },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Minimax es un algoritmo recursivo (basado en DFS) que asume que ambos jugadores juegan de forma óptima. Un jugador (MAX) intenta maximizar su puntuación, y el oponente (MIN) intenta minimizarla.",
        unidad: 4, orden: 97, subtema: "4.1.3. Arboles de juego", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué es la 'Poda Alfa-Beta' (Alpha-Beta Pruning)?",
        opciones: { A: "Una forma de ordenar el árbol de juego.", B: "Un algoritmo diferente a Minimax.", C: "Una optimización del algoritmo Minimax que 'poda' ramas del árbol que no necesitan ser exploradas.", D: "Una heurística greedy para juegos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Alfa-Beta es una mejora de Minimax. Mantiene dos valores (alfa y beta) y si determina que una rama no puede (bajo ninguna circunstancia) ser mejor que una opción ya encontrada, deja de explorarla.",
        unidad: 4, orden: 98, subtema: "4.1.3. Arboles de juego", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "En Minimax, los niveles del árbol de juego alternan entre...",
        opciones: { A: "Nodos MAX (maximizador) y nodos MIN (minimizador).", B: "Nodos BFS y nodos DFS.", C: "Nodos O(n) y nodos O(log n).", D: "Nodos de poda y nodos de no poda." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Si es mi turno (MAX), elegiré el movimiento que lleve a la puntuación más alta. Si es el turno de mi oponente (MIN), asumiré que elegirá el movimiento que lleve a la puntuación más baja (para mí).",
        unidad: 4, orden: 99, subtema: "4.1.3. Arboles de juego", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "Para juegos complejos como el ajedrez, ¿es posible explorar el árbol de juego completo?",
        opciones: { A: "Sí, con supercomputadoras.", B: "No, el árbol es demasiado grande (complejidad de juego). Se usa Minimax con límite de profundidad y funciones de evaluación.", C: "Sí, usando BFS.", D: "No, se usa un algoritmo voraz." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El número de posiciones en ajedrez es astronómico. Las IA de ajedrez exploran 'N' movimientos de profundidad usando Alfa-Beta y luego usan una 'función de evaluación' (heurística) para puntuar la posición final.",
        unidad: 4, orden: 100, subtema: "4.1.3. Arboles de juego", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué es la 'Búsqueda sobre grafos'?",
        opciones: { A: "Es lo mismo que 'Recorrido sobre grafos'.", B: "Es el proceso de encontrar un nodo específico, o un camino entre nodos, que cumple ciertos criterios.", C: "Es un sinónimo del Algoritmo de Dijkstra.", D: "Es el proceso de ordenar los nodos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mientras que un 'recorrido' visita todo, una 'búsqueda' (search) tiene un objetivo: encontrar el nodo 'X' o encontrar el mejor camino al nodo 'Y'.",
        unidad: 4, orden: 101, subtema: "4.2 Búsqueda sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué tipo de búsqueda (BFS o DFS) usarías para encontrar el camino más corto en un laberinto (grafo no ponderado)?",
        opciones: { A: "BFS (Búsqueda en Anchura)", B: "DFS (Búsqueda en Profundidad)", C: "Cualquiera de los dos, dan el mismo resultado.", D: "Ninguno, se necesita Dijkstra." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. BFS explora por capas. Garantiza que la primera vez que encuentra el nodo 'Salida', lo ha hecho por el camino con el menor número de pasos (aristas). DFS puede encontrar una salida, pero es probable que sea un camino largo y sinuoso.",
        unidad: 4, orden: 102, subtema: "4.2 Búsqueda sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué tipo de búsqueda (BFS o DFS) usarías para verificar si un grafo es 'Bipartito'?",
        opciones: { A: "BFS (Búsqueda en Anchura)", B: "DFS (Búsqueda en Profundidad)", C: "Tanto BFS como DFS pueden usarse.", D: "Ninguno, se necesita Kruskal." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Ambos recorridos pueden usarse. Se asigna un 'color' (ej. 1) al nodo inicial, el color opuesto (ej. 2) a sus vecinos, el color 1 a los vecinos de los vecinos, etc. Si en algún momento se encuentra una arista que conecta dos nodos del mismo color, el grafo no es bipartito.",
        unidad: 4, orden: 103, subtema: "4.2 Búsqueda sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué tipo de búsqueda (BFS o DFS) es preferible si quieres encontrar una solución en un árbol de búsqueda muy profundo, pero sabes que la solución está relativamente 'cerca' de la raíz?",
        opciones: { A: "BFS", B: "DFS", C: "Da igual.", D: "Backtracking" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. BFS explora nivel por nivel (Nivel 0, Nivel 1, Nivel 2...). Encontrará la solución 'cercana' (poco profunda) rápidamente. DFS se iría 'profundo' por una rama y podría tardar mucho en encontrarla.",
        unidad: 4, orden: 104, subtema: "4.2 Búsqueda sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué tipo de búsqueda (BFS o DFS) requiere más memoria, en general, para un grafo 'ancho' (con muchos vecinos por nodo)?",
        opciones: { A: "DFS (usa una pila)", B: "BFS (usa una cola)", C: "Ambos usan la misma memoria O(V).", D: "Ambos usan memoria O(1)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La cola de BFS debe almacenar todos los nodos de la 'frontera'. En un grafo ancho, la frontera puede crecer hasta O(V) nodos. La pila de DFS (recursión) solo necesita almacenar el camino actual, que en el peor caso es O(V), pero en promedio suele ser menos.",
        unidad: 4, orden: 105, subtema: "4.2 Búsqueda sobre grafos", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué estructura de datos utiliza la Búsqueda en Profundidad (Depth-First Search - DFS)?",
        opciones: { A: "Una Cola (Queue).", B: "Una Pila (Stack), ya sea implícita (recursión) o explícita.", C: "Una Cola de Prioridad.", D: "Una Tabla Hash." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. DFS explora 'profundo' primero. Sigue un camino hasta que no puede más, luego retrocede (pop de la pila) y prueba otro camino. La recursión utiliza la pila de llamadas del sistema para esto.",
        unidad: 4, orden: 106, subtema: "4.2.1 Búsqueda en profundidad (Depth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Para cuál de las siguientes tareas es ideal el DFS?",
        opciones: { A: "Encontrar el camino más corto en un grafo no ponderado.", B: "Encontrar el Árbol de Expansión Mínima.", C: "Detección de ciclos y ordenamiento topológico en grafos dirigidos.", D: "Encontrar el camino más corto en un grafo ponderado." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. DFS es excelente para explorar la topología de un grafo. Si durante un DFS encontramos una arista a un nodo ya 'visitado' (pero aún en la pila de recursión), hemos encontrado un ciclo (una 'back-edge').",
        unidad: 4, orden: 107, subtema: "4.2.1 Búsqueda en profundidad (Depth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "Si DFS se usa en un árbol binario, ¿a qué recorrido equivale?",
        opciones: { A: "Recorrido por nivel (Level-order).", B: "Recorrido Pre-orden (Pre-order).", C: "Recorrido In-orden (In-order).", D: "Recorrido Post-orden (Post-order)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un DFS estándar (visitar el nodo, luego llamar recursivamente a los hijos) es análogo a un recorrido Pre-orden (Visitar Raíz, Izquierda, Derecha). (C) e (D) también son tipos de DFS, pero el 'Pre-orden' es el más directo.",
        unidad: 4, orden: 108, subtema: "4.2.1 Búsqueda en profundidad (Depth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Cuál es una desventaja de DFS en un grafo/árbol muy profundo?",
        opciones: { A: "Puede requerir mucha memoria (O(V)) para la pila.", B: "Es muy lento (O(V^2)).", C: "Encontrará el camino más largo primero.", D: "No puede manejar ciclos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Si el grafo es un camino largo (una lista enlazada de V nodos), la pila de recursión crecerá a O(V), lo que puede causar un 'Stack Overflow' si V es muy grande. (D) es incorrecta, DFS maneja (y detecta) ciclos.",
        unidad: 4, orden: 109, subtema: "4.2.1 Búsqueda en profundidad (Depth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "El Backtracking es esencialmente una forma de...",
        opciones: { A: "BFS (Búsqueda en Anchura)", B: "DFS (Búsqueda en Profundidad)", C: "Dijkstra", D: "Kruskal" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Backtracking explora un camino 'profundamente' hasta que es inválido o es una solución. Luego 'retrocede' (pop de la pila de recursión) y prueba la siguiente opción. Esta es la definición de DFS.",
        unidad: 4, orden: 110, subtema: "4.2.1 Búsqueda en profundidad (Depth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Qué estructura de datos utiliza la Búsqueda en Anchura (Breadth-First Search - BFS)?",
        opciones: { A: "Una Cola (Queue).", B: "Una Pila (Stack).", C: "Una Cola de Prioridad.", D: "Una Tabla Hash." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. BFS explora 'ancho' (por niveles). Utiliza una Cola (FIFO - First-In, First-Out) para gestionar los nodos a visitar. Se añaden los vecinos a la cola y se procesan en el orden en que se añadieron.",
        unidad: 4, orden: 111, subtema: "4.2.2 Búsqueda en anchura (Breadth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Para cuál de las siguientes tareas es ideal el BFS?",
        opciones: { A: "Encontrar el camino más corto en un grafo no ponderado.", B: "Ordenamiento topológico.", C: "Encontrar componentes fuertemente conectados.", D: "Resolver un Sudoku." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. BFS explora por capas desde el origen. El primer nodo del Nivel 1 está a 1 paso. El primer nodo del Nivel 2 está a 2 pasos. Esto garantiza encontrar el camino con el menor número de aristas.",
        unidad: 4, orden: 112, subtema: "4.2.2 Búsqueda en anchura (Breadth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "En un árbol binario, ¿a qué recorrido equivale un BFS?",
        opciones: { A: "Recorrido por Nivel (Level-order).", B: "Recorrido Pre-orden.", C: "Recorrido In-orden.", D: "Recorrido Post-orden." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. BFS visita la Raíz (Nivel 0), luego todos los hijos (Nivel 1), luego todos los nietos (Nivel 2), etc. Esto es exactamente lo que hace un recorrido por nivel.",
        unidad: 4, orden: 113, subtema: "4.2.2 Búsqueda en anchura (Breadth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "¿Cuál es una desventaja de BFS en un grafo muy 'ancho' (alto grado de salida)?",
        opciones: { A: "Puede causar un 'Stack Overflow'.", B: "Puede requerir mucha memoria (O(V)) para la Cola.", C: "Es muy lento (O(V^2)).", D: "No puede encontrar el camino más corto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si un nodo tiene O(V) vecinos (un grafo estrella), la Cola de BFS crecerá a O(V) en un solo paso, requiriendo mucha memoria. (A) es incorrecta, eso es un problema de DFS.",
        unidad: 4, orden: 114, subtema: "4.2.2 Búsqueda en anchura (Breadth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    {
        pregunta: "Si necesitas encontrar si existe un camino (cualquier camino) entre el nodo A y el nodo Z...",
        opciones: { A: "Solo BFS funciona.", B: "Solo DFS funciona.", C: "Tanto BFS como DFS funcionan.", D: "Se necesita Dijkstra." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Ambos son algoritmos de recorrido. Si Z es alcanzable desde A, ambos algoritmos eventualmente lo encontrarán (suponiendo un grafo finito).",
        unidad: 4, orden: 115, subtema: "4.2.2 Búsqueda en anchura (Breadth-first search)", tituloUnidad: "Algoritmos para grafos"
    },
    // === UNIDAD 5: Programación dinámica ===
    {
        pregunta: "¿Cuáles son los dos elementos (propiedades) clave que debe tener un problema para ser resuelto con Programación Dinámica?",
        opciones: { A: "Elección Voraz y Subestructura Óptima.", B: "Subproblemas Superpuestos (Overlapping Subproblems) y Subestructura Óptima.", C: "Divide y Vencerás.", D: "Una Pila y una Cola." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 1. Subestructura Óptima: la solución óptima al problema global se compone de soluciones óptimas a subproblemas. 2. Subproblemas Superpuestos: los mismos subproblemas se resuelven una y otra vez.",
        unidad: 5, orden: 116, subtema: "5.1. Elementos de la programación dinámica", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿En qué se diferencia la Programación Dinámica (PD) de 'Divide y Vencerás' (DV)?",
        opciones: { A: "PD es recursivo, DV es iterativo.", B: "DV resuelve subproblemas que son independientes; PD resuelve subproblemas que se superponen.", C: "PD es para grafos, DV es para arrays.", D: "No hay diferencia, son lo mismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mergesort (DV) divide en dos mitades que no tienen nada que ver la una con la otra. Fibonacci (PD) calcula F(5) y F(4), y para F(5) necesita F(4) y F(3). F(4) es un subproblema superpuesto.",
        unidad: 5, orden: 117, subtema: "5.1. Elementos de la programación dinámica", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué es la 'Memorización' (Memoization) en el contexto de la Programación Dinámica?",
        opciones: { A: "La solución iterativa (Bottom-Up) usando una tabla.", B: "La solución recursiva (Top-Down) que almacena los resultados de los subproblemas para no volver a calcularlos.", C: "El proceso de escribir el algoritmo.", D: "Una técnica de algoritmo voraz." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La memorización es la optimización de una solución recursiva. Antes de calcular F(n), se comprueba si ya está en un 'memo' (ej. array o tabla hash). Si está, se devuelve; si no, se calcula y se guarda.",
        unidad: 5, orden: 118, subtema: "5.1. Elementos de la programación dinámica", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué es la 'Tabulación' (Tabulation) en el contexto de la Programación Dinámica?",
        opciones: { A: "La solución recursiva (Top-Down).", B: "La solución iterativa (Bottom-Up) que construye una tabla de soluciones a subproblemas desde el caso base hacia arriba.", C: "Dibujar el grafo del problema.", D: "Una técnica de Backtracking." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La tabulación es la versión iterativa. Para Fibonacci, se crea una tabla (array) y se llena: F[0]=0, F[1]=1, F[2]=F[1]+F[0], F[3]=F[2]+F[1], etc., hasta F[n].",
        unidad: 5, orden: 119, subtema: "5.1. Elementos de la programación dinámica", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "Calcular el N-ésimo número de Fibonacci (sin optimización) tiene complejidad O(2^n). Con Programación Dinámica (Memorización o Tabulación), ¿cuál es su complejidad?",
        opciones: { A: "O(n^2)", B: "O(log n)", C: "O(n)", D: "O(2^n) todavía." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Con PD, solo calculamos cada subproblema (F(1), F(2), ..., F(n)) una sola vez. Esto requiere N cálculos (y O(N) de espacio para la tabla/memo).",
        unidad: 5, orden: 120, subtema: "5.1. Elementos de la programación dinámica", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué problema resuelve la 'Multiplicación encadenada de matrices'?",
        opciones: { A: "Cómo multiplicar dos matrices individuales de la forma más rápida.", B: "Encontrar el orden óptimo (la parentización) para multiplicar una cadena de matrices, minimizando el número de multiplicaciones escalares.", C: "Encontrar la matriz identidad.", D: "Invertir una matriz." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El problema no es *cómo* multiplicar, sino en *qué orden*. (A*B)*C puede tener un costo muy diferente a A*(B*C) si las dimensiones son diferentes. La PD encuentra el costo mínimo.",
        unidad: 5, orden: 121, subtema: "5.2.1. Multiplicación encadenada de matrices", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "Si tenemos matrices A(10x100), B(100x5), C(5x50), ¿cuál es el costo de (A*B)*C?",
        opciones: { A: "10*100*5 + 10*5*50 = 5000 + 2500 = 7500", B: "100*5*50 + 10*100*50 = 25000 + 50000 = 75000", C: "10*100*5 + 100*5*50 = 5000 + 25000 = 30000", D: "10*5*50 = 2500" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (A*B) -> Matriz (10x5). Costo: 10*100*5 = 5000. (AB)*C -> (10x5) * (5x50) -> Matriz (10x50). Costo: 10*5*50 = 2500. Costo total: 5000 + 2500 = 7500.",
        unidad: 5, orden: 122, subtema: "5.2.1. Multiplicación encadenada de matrices", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "Si tenemos matrices A(10x100), B(100x5), C(5x50), ¿cuál es el costo de A*(B*C)?",
        opciones: { A: "100*5*50 + 10*100*50 = 25000 + 50000 = 75000", B: "10*100*5 + 10*5*50 = 5000 + 2500 = 7500", C: "10*100*50 = 50000", D: "5000 + 25000 = 30000" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. (B*C) -> Matriz (100x50). Costo: 100*5*50 = 25000. A*(BC) -> (10x100) * (100x50) -> Matriz (10x50). Costo: 10*100*50 = 50000. Costo total: 25000 + 50000 = 75000. (Mucho peor que los 7500 de (A*B)*C).",
        unidad: 5, orden: 123, subtema: "5.2.1. Multiplicación encadenada de matrices", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "La solución de PD para la multiplicación encadenada de matrices tiene una complejidad de...",
        opciones: { A: "O(n^2)", B: "O(n log n)", C: "O(n^3)", D: "O(2^n)" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Requiere llenar una tabla de O(n^2) celdas, y cada celda requiere una iteración O(n) para encontrar el 'k' (punto de división) óptimo, resultando en O(n^3).",
        unidad: 5, orden: 124, subtema: "5.2.1. Multiplicación encadenada de matrices", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿La 'Multiplicación encadenada de matrices' es un ejemplo de qué propiedad de PD?",
        opciones: { A: "Solo Subproblemas Superpuestos.", B: "Solo Subestructura Óptima.", C: "Ambas: Subestructura Óptima y Subproblemas Superpuestos.", D: "Ninguna." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La subestructura óptima (el costo óptimo de (i a j) depende del costo óptimo de (i a k) y (k+1 a j)) y los subproblemas se superponen (ej. el costo de (2 a 4) se necesita para (1 a 4) y (2 a 5)).",
        unidad: 5, orden: 125, subtema: "5.2.1. Multiplicación encadenada de matrices", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "En el problema de 'Subsecuencia de mayor longitud' (LCS - Longest Common Subsequence), ¿cuál es la LCS de 'ABCDE' y 'ACE'?",
        opciones: { A: "A, E", B: "A, C, E", C: "A, B, C", D: "E, C, A" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una subsecuencia no necesita ser contigua. 'A', 'C', y 'E' aparecen en ese orden en ambas cadenas. (Longitud 3).",
        unidad: 5, orden: 126, subtema: "5.2.2. Subsecuencia de mayor longitud", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "La solución de PD para LCS de dos cadenas de longitud M y N (respectivamente) tiene una complejidad de...",
        opciones: { A: "O(M + N)", B: "O(M * N)", C: "O(M log N)", D: "O(2^N)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Requiere llenar una tabla de 2D de tamaño (M+1) x (N+1), donde cada celda se calcula en O(1) tiempo basándose en sus vecinos.",
        unidad: 5, orden: 127, subtema: "5.2.2. Subsecuencia de mayor longitud", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "La recursión para LCS(i, j) (LCS de X[1..i] y Y[1..j]) es: Si X[i] == Y[j], entonces...",
        opciones: { A: "1 + LCS(i-1, j-1)", B: "max(LCS(i-1, j), LCS(i, j-1))", C: "0", D: "1 + max(LCS(i-1, j), LCS(i, j-1))" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Si los caracteres coinciden, sabemos que este carácter es parte de la LCS, así que tomamos 1 + la LCS del resto de las cadenas (i-1, j-1).",
        unidad: 5, orden: 128, subtema: "5.2.2. Subsecuencia de mayor longitud", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "La recursión para LCS(i, j) (LCS de X[1..i] y Y[1..j]) es: Si X[i] != Y[j], entonces...",
        opciones: { A: "1 + LCS(i-1, j-1)", B: "max(LCS(i-1, j), LCS(i, j-1))", C: "0", D: "1 + LCS(i-1, j)" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si los caracteres no coinciden, la LCS debe estar en una de las dos subcadenas: o quitando el carácter de X (LCS(i-1, j)) o quitando el de Y (LCS(i, j-1)). Tomamos el máximo de esos dos.",
        unidad: 5, orden: 129, subtema: "5.2.2. Subsecuencia de mayor longitud", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "El 'problema de la subsecuencia creciente más larga' (LIS - Longest Increasing Subsequence) se puede resolver con PD en...",
        opciones: { A: "O(n^2) o O(n log n)", B: "O(n)", C: "O(n^3)", D: "O(2^n)" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La solución de PD estándar (más simple) es O(n^2). Existe una solución más avanzada (que utiliza una forma de búsqueda binaria) que lo resuelve en O(n log n).",
        unidad: 5, orden: 130, subtema: "5.2.2. Subsecuencia de mayor longitud", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué es el problema de 'Selección de actividades con pesos' (Weighted Interval Scheduling)?",
        opciones: { A: "Encontrar el MST de un grafo ponderado.", B: "Seleccionar un conjunto de actividades (intervalos) compatibles (que no se superponen) tal que la suma de sus pesos sea máxima.", C: "Encontrar la actividad con el mayor peso.", D: "Ordenar las actividades por peso." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una versión más compleja del problema de selección de actividades (donde todas las actividades valían 1). Aquí, una actividad corta puede valer mucho más que una larga.",
        unidad: 5, orden: 131, subtema: "5.2.3. Selección de actividades con pesos", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Se puede resolver el problema de 'Selección de actividades con pesos' con un algoritmo voraz (ej. ordenar por tiempo de finalización)?",
        opciones: { A: "Sí, el mismo algoritmo voraz funciona.", B: "No, la estrategia voraz falla. Se requiere Programación Dinámica.", C: "Sí, pero se debe ordenar por peso.", D: "Sí, pero se debe ordenar por duración." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La estrategia voraz (elegir la que termina primero) falla. Una actividad que termina pronto pero tiene peso muy bajo (ej. 1) podría impedir seleccionar una actividad posterior con peso muy alto (ej. 100).",
        unidad: 5, orden: 132, subtema: "5.2.3. Selección de actividades con pesos", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "La solución de PD para 'Selección de actividades con pesos' (n actividades) implica ordenar las actividades (por tiempo de finalización) y luego...",
        opciones: { A: "Aplicar un algoritmo voraz.", B: "Resolver una recursión O(n^2).", C: "Resolver una recursión O(n log n) (con búsqueda binaria para encontrar la última compatible).", D: "Aplicar Quicksort." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La recursión es: OPT(j) = max( peso[j] + OPT(p[j]), OPT(j-1) ). Donde p[j] es la última actividad compatible con 'j'. Encontrar p[j] toma O(log n) con búsqueda binaria (en el array ordenado), y la recursión es O(n). Total O(n log n).",
        unidad: 5, orden: 133, subtema: "5.2.3. Selección de actividades con pesos", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "Si OPT(j) es el valor máximo para las actividades {1..j}, la recursión de PD es: OPT(j) = max( ... , ... )",
        opciones: { A: "max( peso[j] + OPT(p[j]), OPT(j-1) )", B: "peso[j] + OPT(j-1)", C: "max( peso[j], OPT(j-1) )", D: "peso[j] + OPT(p[j])" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La elección es: 1. NO incluir la actividad 'j', el valor es OPT(j-1). 2. SÍ incluir la actividad 'j', el valor es peso[j] + el valor óptimo de las compatibles (OPT(p[j])). Se toma el máximo de esas dos opciones.",
        unidad: 5, orden: 134, subtema: "5.2.3. Selección de actividades con pesos", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "El problema de 'Selección de actividades' (sin pesos) es un caso especial de PD donde...",
        opciones: { A: "La PD no funciona.", B: "El algoritmo voraz resulta ser óptimo.", C: "Todos los pesos son 1.", D: "B y C." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. Si todos los pesos son 1, el problema de PD se simplifica. Y resulta que, en ese caso específico, la estrategia voraz (ordenar por tiempo de finalización) sí produce la solución óptima (que la PD también encontraría).",
        unidad: 5, orden: 135, subtema: "5.2.3. Selección de actividades con pesos", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Cuál es la diferencia entre el 'Problema de la Mochila 0/1' y el 'Problema de la Mochila Fraccionaria'?",
        opciones: { A: "0/1 es con Programación Dinámica, Fraccionaria es Voraz.", B: "En 0/1, debes tomar el objeto completo o no tomarlo; en Fraccionaria, puedes tomar partes de un objeto.", C: "0/1 es O(n log n), Fraccionaria es O(nW).", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Mochila 0/1 (Knapsack 0/1) es la versión difícil (NP-Completo) donde la decisión es binaria (sí/no). La Fraccionaria es la versión fácil (Polinomial) donde puedes tomar, por ejemplo, 0.5 kg de un objeto.",
        unidad: 5, orden: 136, subtema: "5.2.4. Problema de la mochila", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Cómo se resuelve el 'Problema de la Mochila Fraccionaria'?",
        opciones: { A: "Con Programación Dinámica O(nW).", B: "Con un algoritmo Voraz: calcular la 'densidad' (valor/peso) y tomar los más densos primero.", C: "Con Backtracking.", D: "Con Divide y Vencerás." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La estrategia voraz (ordenar por valor/peso) es óptima para la versión Fraccionaria. Simplemente se toma todo lo posible del más denso, luego del siguiente, etc., hasta llenar la mochila.",
        unidad: 5, orden: 137, subtema: "5.2.4. Problema de la mochila", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Cómo se resuelve el 'Problema de la Mochila 0/1'?",
        opciones: { A: "Con un algoritmo Voraz (ordenar por densidad).", B: "Con Programación Dinámica, usando una tabla de K[i][w].", C: "Con el Algoritmo de Dijkstra.", D: "Con el Algoritmo de Prim." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La estrategia voraz falla en 0/1. La solución óptima requiere Programación Dinámica, donde K[i][w] es el valor máximo usando los primeros 'i' objetos con una capacidad de 'w'.",
        unidad: 5, orden: 138, subtema: "5.2.4. Problema de la mochila", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "La solución de PD para la Mochila 0/1 (N objetos, Capacidad W) tiene una complejidad de...",
        opciones: { A: "O(N + W)", B: "O(N * W)", C: "O(N log N)", D: "O(2^N)" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se debe llenar una tabla de N * W. Esto es 'pseudo-polinomial', porque si W es muy grande (ej. 2^N), la complejidad es exponencial.",
        unidad: 5, orden: 139, subtema: "5.2.4. Problema de la mochila", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "La recursión de PD para la Mochila 0/1 (K[i, w]) es:",
        opciones: { A: "max( K[i-1, w], valor[i] + K[i-1, w - peso[i]] )", B: "K[i-1, w] + K[i, w-1]", C: "valor[i] + K[i-1, w - peso[i]]", D: "K[i-1, w]" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La elección es: 1. NO tomar el objeto 'i', el valor es el óptimo sin él (K[i-1, w]). 2. SÍ tomar el objeto 'i' (si cabe), el valor es valor[i] + el óptimo del resto (K[i-1, w-peso[i]]). Se toma el máximo.",
        unidad: 5, orden: 140, subtema: "5.2.4. Problema de la mochila", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué problema resuelve el algoritmo de Floyd-Warshall?",
        opciones: { A: "El camino más corto desde un único origen (Single-Source).", B: "El Árbol de Expansión Mínima (MST).", C: "El camino más corto entre 'Todos los Pares' (All-Pairs Shortest Path).", D: "El problema de la Mochila." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Floyd-Warshall (un algoritmo de PD) calcula la distancia más corta entre cada par de nodos (i, j) en el grafo.",
        unidad: 5, orden: 141, subtema: "5.2.5. Caminos mínimos (Floyd y Bellman-Ford)", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Cuál es la complejidad del algoritmo de Floyd-Warshall (V=vértices)?",
        opciones: { A: "O(V^2)", B: "O(V^3)", C: "O(V + E)", D: "O(E log V)" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Utiliza tres bucles anidados (para k, para i, para j) para llenar una matriz de adyacencia V x V con las distancias mínimas.",
        unidad: 5, orden: 142, subtema: "5.2.5. Caminos mínimos (Floyd y Bellman-Ford)", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué problema resuelve el algoritmo de Bellman-Ford?",
        opciones: { A: "El camino más corto desde un único origen (Single-Source), incluso con aristas de peso negativo.", B: "El camino más corto entre 'Todos los Pares' (All-Pairs).", C: "El Árbol de Expansión Mínima (MST).", D: "El Ordenamiento Topológico." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la alternativa a Dijkstra cuando existen aristas con peso negativo. También puede detectar ciclos de peso negativo.",
        unidad: 5, orden: 143, subtema: "5.2.5. Caminos mínimos (Floyd y Bellman-Ford)", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Cuál es la complejidad del algoritmo de Bellman-Ford (V=vértices, E=aristas)?",
        opciones: { A: "O(V^2)", B: "O(V^3)", C: "O(V * E)", D: "O(E log V)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El algoritmo 'relaja' todas las E aristas, V-1 veces. Por lo tanto, su complejidad es O(V * E).",
        unidad: 5, orden: 144, subtema: "5.2.5. Caminos mínimos (Floyd y Bellman-Ford)", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Cómo puede Bellman-Ford detectar un ciclo de peso negativo?",
        opciones: { A: "Si el algoritmo no termina.", B: "Si después de V-1 iteraciones, en una iteración V, todavía es posible 'relajar' una arista.", C: "Si encuentra un peso negativo.", D: "No puede detectar ciclos negativos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El camino más corto en un grafo sin ciclos negativos tiene como máximo V-1 aristas. Si después de V-1 pasadas, una pasada adicional (la V-ésima) aún mejora un camino, significa que se está 'atrapado' en un ciclo de peso negativo.",
        unidad: 5, orden: 145, subtema: "5.2.5. Caminos mínimos (Floyd y Bellman-Ford)", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué es la 'Alineación de Secuencias'?",
        opciones: { A: "Un problema de ordenamiento.", B: "Un problema de Programación Dinámica para encontrar la similitud entre dos secuencias (ej. ADN o proteínas).", C: "Un algoritmo voraz para grafos.", D: "Un problema de multiplicación de matrices." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es fundamental en bioinformática. Se busca alinear dos cadenas (ej. 'AGTC' y 'ATC') introduciendo 'gaps' (ej. 'AGTC' y 'A-TC') para maximizar una puntuación de similitud.",
        unidad: 5, orden: 146, subtema: "5.3. Alineación de secuencias y sus aplicaciones", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "El 'problema de la distancia de edición' (Edit Distance o Levenshtein) es un ejemplo de...",
        opciones: { A: "Alineación de Secuencias (Programación Dinámica).", B: "Algoritmo Voraz.", C: "Divide y Vencerás.", D: "Backtracking." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La distancia de edición (mínimo de inserciones, borrados, sustituciones para transformar la cadena A en B) se resuelve con PD de una manera casi idéntica a LCS.",
        unidad: 5, orden: 147, subtema: "5.3. Alineación de secuencias y sus aplicaciones", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Qué problema es muy similar al de 'Alineación de Secuencias'?",
        opciones: { A: "Problema de la Mochila.", B: "Subsecuencia de mayor longitud (LCS).", C: "Algoritmo de Dijkstra.", D: "Multiplicación encadenada de matrices." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La estructura de la tabla de PD y la recursión para la Alineación de Secuencias (ej. Needleman-Wunsch) y LCS son extremadamente similares (O(MN)).",
        unidad: 5, orden: 148, subtema: "5.3. Alineación de secuencias y sus aplicaciones", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "En la recursión de Distancia de Edición (Edit Distance), E(i, j) es el min de tres opciones:",
        opciones: { A: "E(i-1, j-1), E(i-1, j), E(i, j-1)", B: "E(i-1, j-1) + costo_sustitucion, E(i-1, j) + costo_borrado, E(i, j-1) + costo_insercion", C: "E(i-1, j) + 1", D: "E(i, j-1) + 1" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La distancia E(i, j) se calcula como el mínimo de: 1. Alinear X[i] con Y[j] (costo de sustitución + E(i-1, j-1)). 2. Alinear X[i] con un 'gap' (costo de borrado + E(i-1, j)). 3. Alinear Y[j] con un 'gap' (costo de inserción + E(i, j-1)).",
        unidad: 5, orden: 149, subtema: "5.3. Alineación de secuencias y sus aplicaciones", tituloUnidad: "Programación dinámica"
    },
    {
        pregunta: "¿Cuál es una aplicación común de la 'Alineación de Secuencias'?",
        opciones: { A: "Ordenar servidores web.", B: "Bioinformática (comparar secuencias de ADN o proteínas).", C: "Calcular la ruta más corta en un mapa.", D: "Optimizar la multiplicación de matrices." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una de las técnicas más importantes en bioinformática para encontrar similitudes evolutivas, identificar genes, etc.",
        unidad: 5, orden: 150, subtema: "5.3. Alineación de secuencias y sus aplicaciones", tituloUnidad: "Programación dinámica"
    }
];

