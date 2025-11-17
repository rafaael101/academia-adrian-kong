// ID del curso
export const ID_MATEMATICAS_DISCRETAS = "matematicas-discretas";

// Array de preguntas
export const preguntasMatematicasDiscretas = [
    // --- UNIDAD 1: Lógica formal y demostraciones ---
    // 1.1 Proposiciones simples (atómicas) y compuestas
    {
        pregunta: "¿Qué es una proposición simple (atómica)?",
        opciones: { A: "Una oración que puede ser verdadera o falsa, pero no ambas.", B: "Una oración que contiene operadores lógicos.", C: "Una pregunta.", D: "Una opinión." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Una proposición simple o atómica es una declaración declarativa que tiene un valor de verdad (verdadero o falso) inequívoco.",
        unidad: 1, orden: 1, subtema: "1.1 Proposiciones simples (atómicas) y compuestas", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Cuál de las siguientes es una proposición simple?",
        opciones: { A: "¡Qué calor hace!", B: "La capital de Francia es París.", C: "x + 5 = 10", D: "El color azul es bonito." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'La capital de Francia es París' es una declaración que puede ser verificada como verdadera. (A) es una exclamación, (C) es una ecuación abierta y (D) es una opinión.",
        unidad: 1, orden: 2, subtema: "1.1 Proposiciones simples (atómicas) y compuestas", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Qué es una proposición compuesta?",
        opciones: { A: "Una proposición que es muy larga.", B: "Dos o más proposiciones simples unidas por conectivos lógicos.", C: "Una proposición que siempre es falsa.", D: "Una proposición sobre un tema complejo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se forma combinando proposiciones atómicas usando operadores como 'y' (AND), 'o' (OR), 'no' (NOT), etc.",
        unidad: 1, orden: 3, subtema: "1.1 Proposiciones simples (atómicas) y compuestas", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Cuál es el operador lógico para la 'conjunción' (Y)?",
        opciones: { A: "∨", B: "→", C: "¬", D: "∧" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El símbolo `∧` representa la conjunción lógica, que es verdadera solo si ambas proposiciones son verdaderas.",
        unidad: 1, orden: 4, subtema: "1.1 Proposiciones simples (atómicas) y compuestas", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Cuál es el operador lógico para la 'disyunción' (O inclusivo)?",
        opciones: { A: "∧", B: "∨", C: "⊕", D: "¬" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El símbolo `∨` representa la disyunción inclusiva, que es verdadera si al menos una de las proposiciones es verdadera.",
        unidad: 1, orden: 5, subtema: "1.1 Proposiciones simples (atómicas) y compuestas", tituloUnidad: "Lógica formal y demostraciones"
    },
    // 1.2 Proposiciones condicionales
    {
        pregunta: "¿Cómo se representa la proposición condicional 'Si P, entonces Q'?",
        opciones: { A: "P ∧ Q", B: "P ∨ Q", C: "P → Q", D: "P ↔ Q" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La flecha `→` representa la implicación o condicional, donde P es el antecedente y Q es el consecuente.",
        unidad: 1, orden: 6, subtema: "1.2 Proposiciones condicionales", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "En la proposición condicional 'P → Q', ¿cómo se le llama a 'P'?",
        opciones: { A: "Consecuente", B: "Conclusión", C: "Hipótesis (o antecedente)", D: "Argumento" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. A 'P' se le llama la hipótesis, premisa o antecedente. Es la condición que se asume.",
        unidad: 1, orden: 7, subtema: "1.2 Proposiciones condicionales", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "En la proposición condicional 'P → Q', ¿cómo se le llama a 'Q'?",
        opciones: { A: "Hipótesis", B: "Antecedente", C: "Premisa", D: "Conclusión (o consecuente)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. A 'Q' se le llama la conclusión o consecuente. Es el resultado que se sigue de la hipótesis.",
        unidad: 1, orden: 8, subtema: "1.2 Proposiciones condicionales", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿En qué único caso una proposición condicional (P → Q) es FALSA?",
        opciones: { A: "Cuando P es Verdadera y Q es Falsa.", B: "Cuando P es Falsa y Q es Verdadera.", C: "Cuando P y Q son Falsas.", D: "Cuando P y Q son Verdaderas." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Una implicación solo es falsa si la hipótesis (P) es verdadera pero la conclusión (Q) es falsa. En todos los demás casos, es verdadera.",
        unidad: 1, orden: 9, subtema: "1.2 Proposiciones condicionales", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Qué significa la proposición bicondicional 'P ↔ Q'?",
        opciones: { A: "P o Q, pero no ambas.", B: "Si P entonces Q, pero no al revés.", C: "P si y solo si Q.", D: "Ni P ni Q." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El bicondicional `↔` significa 'P si y solo si Q', lo cual es lógicamente equivalente a `(P → Q) ∧ (Q → P)`.",
        unidad: 1, orden: 10, subtema: "1.2 Proposiciones condicionales", tituloUnidad: "Lógica formal y demostraciones"
    },
    // 1.3 Proposiciones equivalentes
    {
        pregunta: "¿Cuándo se dice que dos proposiciones son 'lógicamente equivalentes'?",
        opciones: { A: "Cuando suenan parecido.", B: "Cuando tienen las mismas variables.", C: "Cuando tienen la misma tabla de verdad.", D: "Cuando ambas son verdaderas." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Dos proposiciones son lógicamente equivalentes si y solo si tienen los mismos valores de verdad para todas las combinaciones posibles de sus variables.",
        unidad: 1, orden: 11, subtema: "1.3 Proposiciones equivalentes", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Qué es una 'tautología'?",
        opciones: { A: "Una proposición que siempre es falsa.", B: "Una proposición que a veces es verdadera.", C: "Una proposición que siempre es verdadera.", D: "Una proposición sin operadores lógicos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Una tautología (ej. `P ∨ ¬P`) es una proposición compuesta que es verdadera para todas las asignaciones de valores de verdad de sus componentes.",
        unidad: 1, orden: 12, subtema: "1.3 Proposiciones equivalentes", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Qué es una 'contradicción'?",
        opciones: { A: "Una proposición que siempre es verdadera.", B: "Una proposición que a veces es falsa.", C: "Un argumento inválido.", D: "Una proposición que siempre es falsa." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. Una contradicción (ej. `P ∧ ¬P`) es una proposición compuesta que es falsa para todas las asignaciones de valores de verdad de sus componentes.",
        unidad: 1, orden: 13, subtema: "1.3 Proposiciones equivalentes", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Cuál es la 'contrapositiva' (o contrarecíproca) de la proposición P → Q?",
        opciones: { A: "Q → P (Recíproca)", B: "¬P → ¬Q (Inversa)", C: "¬Q → ¬P", D: "¬P ∧ ¬Q" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La contrapositiva `¬Q → ¬P` es lógicamente equivalente a la proposición original `P → Q`. Es una herramienta fundamental para las demostraciones.",
        unidad: 1, orden: 14, subtema: "1.3 Proposiciones equivalentes", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Cuál es la equivalencia de `¬(P ∧ Q)` según las Leyes de De Morgan?",
        opciones: { A: "¬P ∧ ¬Q", B: "¬P ∨ ¬Q", C: "P ∨ Q", D: "P ∧ ¬Q" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La Ley de De Morgan establece que la negación de una conjunción es la disyunción de las negaciones.",
        unidad: 1, orden: 15, subtema: "1.3 Proposiciones equivalentes", tituloUnidad: "Lógica formal y demostraciones"
    },
    // 1.4 Argumentos y demostraciones
    {
        pregunta: "¿Qué es un 'argumento' en lógica formal?",
        opciones: { A: "Una discusión o pelea.", B: "Una sola proposición.", C: "Una secuencia de proposiciones (premisas) que conducen a una conclusión.", D: "Una opinión sin fundamento." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un argumento consiste en un conjunto de premisas (suposiciones) y una conclusión que se deriva de ellas.",
        unidad: 1, orden: 16, subtema: "1.4 Argumentos y demostraciones", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Cuándo se considera que un argumento es 'válido'?",
        opciones: { A: "Cuando la conclusión es verdadera.", B: "Cuando las premisas son verdaderas.", C: "Cuando es imposible que todas las premisas sean verdaderas y la conclusión sea falsa.", D: "Cuando es persuasivo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La validez de un argumento depende de su forma, no del contenido. Si las premisas *implican* lógicamente la conclusión, el argumento es válido.",
        unidad: 1, orden: 17, subtema: "1.4 Argumentos y demostraciones", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿Qué es una 'demostración directa' para probar P → Q?",
        opciones: { A: "Asumir que Q es falsa y llegar a que P es falsa.", B: "Asumir que P es verdadera y usar lógica para demostrar que Q también debe ser verdadera.", C: "Probarlo con ejemplos.", D: "Asumir que P y Q son verdaderas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una demostración directa comienza asumiendo la hipótesis (P) como verdadera y, mediante pasos lógicos, deduce que la conclusión (Q) debe ser verdadera.",
        unidad: 1, orden: 18, subtema: "1.4 Argumentos y demostraciones", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿En qué consiste una 'demostración por contradicción' (reductio ad absurdum)?",
        opciones: { A: "Encontrar un ejemplo que contradiga la proposición.", B: "Asumir que la proposición es *falsa* y llegar a una contradicción lógica (ej. P ∧ ¬P).", C: "Demostrar lo contrario.", D: "Usar una tautología." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se asume lo opuesto a lo que se quiere probar. Si esa suposición lleva a un absurdo lógico, entonces la suposición original debe ser falsa.",
        unidad: 1, orden: 19, subtema: "1.4 Argumentos y demostraciones", tituloUnidad: "Lógica formal y demostraciones"
    },
    {
        pregunta: "¿En qué consiste una 'demostración por contrapositiva' para probar P → Q?",
        opciones: { A: "Asumir P y llegar a Q.", B: "Probar la proposición lógicamente equivalente: ¬Q → ¬P.", C: "Asumir P y ¬Q y llegar a una contradicción.", D: "Probar la recíproca Q → P." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Dado que `P → Q` es lógicamente equivalente a su contrapositiva `¬Q → ¬P`, a veces es más fácil asumir que Q es falsa y demostrar que P debe ser falsa.",
        unidad: 1, orden: 20, subtema: "1.4 Argumentos y demostraciones", tituloUnidad: "Lógica formal y demostraciones"
    },
    // --- UNIDAD 2: Teoría de conjuntos y funciones ---
    // 2.1 Conjuntos
    {
        pregunta: "¿Qué es un 'conjunto'?",
        opciones: { A: "Una lista de números en orden.", B: "Una colección de objetos únicos y bien definidos, llamados elementos.", C: "Una variable con un valor.", D: "Una proposición lógica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un conjunto es una colección no ordenada de elementos distintos. 'Bien definidos' significa que podemos saber si algo pertenece o no al conjunto.",
        unidad: 2, orden: 21, subtema: "2.1 Conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "Si A = {1, 2, 3}, ¿cuál de las siguientes afirmaciones es VERDADERA?",
        opciones: { A: "1 ⊂ A", B: "{1} ∈ A", C: "1 ∈ A", D: "A ∈ 1" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El símbolo `∈` (pertenece a) se usa para indicar que un elemento (1) está dentro de un conjunto (A). `⊂` es para subconjuntos.",
        unidad: 2, orden: 22, subtema: "2.1 Conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es el 'conjunto vacío'?",
        opciones: { A: "Un conjunto con el elemento cero, {0}.", B: "Un conjunto que no existe.", C: "Un conjunto que no tiene ningún elemento, representado por ∅ o {}.", D: "Un conjunto con un elemento nulo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El conjunto vacío es un conjunto que carece de elementos. Es un subconjunto de todos los conjuntos.",
        unidad: 2, orden: 23, subtema: "2.1 Conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es el 'conjunto potencia' (o partes) de A, P(A)?",
        opciones: { A: "El conjunto de todos los elementos de A elevados a una potencia.", B: "El conjunto de todos los subconjuntos de A.", C: "El número de elementos en A.", D: "El conjunto A multiplicado por sí mismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El conjunto potencia P(A) es el conjunto formado por todos los posibles subconjuntos de A, incluyendo el conjunto vacío y el propio A.",
        unidad: 2, orden: 24, subtema: "2.1 Conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "Si A = {a, b}, ¿cuál es su conjunto potencia, P(A)?",
        opciones: { A: "{{a}, {b}}", B: "{∅, {a}, {b}, {a, b}}", C: "{{a}, {b}, {a, b}}", D: "{a, b, ∅}" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Los subconjuntos de {a, b} son: el conjunto vacío (∅), los subconjuntos de un elemento ({a}, {b}) y el subconjunto de dos elementos ({a, b}).",
        unidad: 2, orden: 25, subtema: "2.1 Conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // 2.2 Operaciones con conjuntos
    {
        pregunta: "¿Qué es la 'unión' de dos conjuntos (A ∪ B)?",
        opciones: { A: "El conjunto de elementos que están solo en A.", B: "El conjunto de elementos que están en A y en B al mismo tiempo.", C: "El conjunto de elementos que están en A, o en B, o en ambos.", D: "El conjunto de elementos que están solo en B." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La unión (∪) 'junta' todos los elementos de ambos conjuntos, sin repetir.",
        unidad: 2, orden: 26, subtema: "2.2 Operaciones con conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es la 'intersección' de dos conjuntos (A ∩ B)?",
        opciones: { A: "El conjunto de elementos que están en A o en B.", B: "El conjunto de elementos que no están en A.", C: "El conjunto de elementos que están en A y en B (elementos comunes).", D: "El conjunto de todos los elementos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La intersección (∩) contiene únicamente los elementos que ambos conjuntos comparten.",
        unidad: 2, orden: 27, subtema: "2.2 Operaciones con conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es la 'diferencia' de dos conjuntos (A - B)?",
        opciones: { A: "Los elementos que están en A pero NO en B.", B: "Los elementos que están en B pero NO en A.", C: "Los elementos comunes a A y B.", D: "Todos los elementos de A y B." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La diferencia A - B 'quita' de A todos los elementos que también se encuentren en B.",
        unidad: 2, orden: 28, subtema: "2.2 Operaciones con conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es el 'complemento' de un conjunto A (representado como A' o Aᶜ)?",
        opciones: { A: "Es el mismo conjunto A.", B: "El conjunto vacío.", C: "El conjunto de elementos que están en el conjunto Universal (U) pero NO en A.", D: "Los elementos que están en A." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El complemento (A') son 'todos los elementos que no están en A', con respecto a un conjunto Universal U definido.",
        unidad: 2, orden: 29, subtema: "2.2 Operaciones con conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "Si A = {1, 2, 3} y B = {3, 4, 5}, ¿cuál es la 'diferencia simétrica' (A Δ B)?",
        opciones: { A: "{3}", B: "{1, 2, 4, 5}", C: "{1, 2, 3, 4, 5}", D: "{}" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La diferencia simétrica son los elementos que están en A o en B, pero NO en ambos. Es (A ∪ B) - (A ∩ B).",
        unidad: 2, orden: 30, subtema: "2.2 Operaciones con conjuntos", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // 2.3 Diagramas de Venn
    {
        pregunta: "¿Qué es un Diagrama de Venn?",
        opciones: { A: "Un tipo de gráfico de barras.", B: "Una representación gráfica, usualmente con círculos, que muestra las relaciones lógicas entre conjuntos.", C: "Una demostración lógica.", D: "Una operación de conjuntos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los Diagramas de Venn usan formas superpuestas (generalmente círculos) para ilustrar visualmente las operaciones entre conjuntos.",
        unidad: 2, orden: 31, subtema: "2.3 Diagramas de Venn", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "En un Diagrama de Venn con dos conjuntos A y B, ¿qué representa el área donde los dos círculos se superponen?",
        opciones: { A: "A ∪ B (Unión)", B: "A - B (Diferencia)", C: "A ∩ B (Intersección)", D: "A' (Complemento de A)" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El área de superposición representa los elementos que son comunes a ambos conjuntos, lo cual es la definición de intersección.",
        unidad: 2, orden: 32, subtema: "2.3 Diagramas de Venn", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "En un Diagrama de Venn, ¿qué representa el área total que ocupan *ambos* círculos A y B?",
        opciones: { A: "A ∩ B (Intersección)", B: "A Δ B (Diferencia Simétrica)", C: "A ∪ B (Unión)", D: "El conjunto universal U" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La unión es la suma de todas las áreas de los conjuntos involucrados (el área de A, el área de B y el área de la intersección).",
        unidad: 2, orden: 33, subtema: "2.3 Diagramas de Venn", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "En un Diagrama de Venn con un conjunto A dentro de un rectángulo U (Universo), ¿qué representa el área *fuera* de A pero *dentro* de U?",
        opciones: { A: "A", B: "A' (Complemento de A)", C: "∅ (Conjunto Vacío)", D: "A ∩ U" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El área fuera del conjunto A, pero dentro del universo, representa todos los elementos que no pertenecen a A, es decir, su complemento.",
        unidad: 2, orden: 34, subtema: "2.3 Diagramas de Venn", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué significa si en un Diagrama de Venn el círculo A está completamente *dentro* del círculo B?",
        opciones: { A: "A = B", B: "A ∩ B = ∅", C: "A es un subconjunto de B (A ⊂ B)", D: "B es un subconjunto de A (B ⊂ A)" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si todo el círculo A está contenido en B, significa que todos los elementos de A también son elementos de B, que es la definición de subconjunto.",
        unidad: 2, orden: 35, subtema: "2.3 Diagramas de Venn", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // 2.4 Algebra booleana
    {
        pregunta: "¿En qué valores se basa el Álgebra Booleana?",
        opciones: { A: "En números decimales (0-9).", B: "En dos valores: Verdadero (1) y Falso (0).", C: "En números complejos.", D: "En letras (A-Z)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El Álgebra Booleana es un sistema matemático que opera sobre valores binarios (1/0, Verdadero/Falso). Es la base de los circuitos digitales.",
        unidad: 2, orden: 36, subtema: "2.4 Algebra booleana", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué operación booleana es análoga a la 'intersección' (∩) de conjuntos?",
        opciones: { A: "OR (+)", B: "NOT (')", C: "XOR (⊕)", D: "AND (·)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. La operación AND (multiplicación booleana) da 1 solo si ambas entradas son 1, al igual que la intersección solo contiene elementos si están en ambos conjuntos.",
        unidad: 2, orden: 37, subtema: "2.4 Algebra booleana", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué operación booleana es análoga a la 'unión' (∪) de conjuntos?",
        opciones: { A: "AND (·)", B: "NOT (')", C: "OR (+)", D: "NAND" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La operación OR (suma booleana) da 1 si al menos una entrada es 1, al igual que la unión contiene elementos si están en al menos un conjunto.",
        unidad: 2, orden: 38, subtema: "2.4 Algebra booleana", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué operación booleana es análoga al 'complemento' (A') de conjuntos?",
        opciones: { A: "OR", B: "AND", C: "NOT (')", D: "XOR" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El operador NOT (negación o complemento) invierte el valor de verdad (0 se vuelve 1, 1 se vuelve 0), al igual que el complemento de conjunto.",
        unidad: 2, orden: 39, subtema: "2.4 Algebra booleana", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "Según las Leyes de De Morgan en Álgebra Booleana, ¿a qué es equivalente (A + B)'?",
        opciones: { A: "A' · B'", B: "A' + B'", C: "A · B", D: "A + B'" },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La negación de una suma (OR) es igual al producto (AND) de las negaciones: (A + B)' = A' · B'.",
        unidad: 2, orden: 40, subtema: "2.4 Algebra booleana", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // 2.5 Relaciones
    {
        pregunta: "¿Qué es una 'relación binaria' R de un conjunto A a un B?",
        opciones: { A: "Una función de A a B.", B: "Un subconjunto del producto cartesiano A × B.", C: "Una operación booleana.", D: "Un conjunto de números." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El producto cartesiano A × B son todos los pares ordenados (a, b). Una relación es cualquier subconjunto de esos pares.",
        unidad: 2, orden: 41, subtema: "2.5 Relaciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "Si A = {1, 2} y B = {a, b}, ¿qué es el producto cartesiano A × B?",
        opciones: { A: "{{1, a}, {2, b}}", B: "{1, 2, a, b}", C: "{(1, a), (1, b), (2, a), (2, b)}", D: "{(a, 1), (b, 2)}" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El producto cartesiano A × B es el conjunto de todos los pares ordenados donde el primer elemento es de A y el segundo es de B.",
        unidad: 2, orden: 42, subtema: "2.5 Relaciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué propiedad cumple una relación R en A si (a, a) ∈ R para todo a ∈ A?",
        opciones: { A: "Simétrica", B: "Transitiva", C: "Reflexiva", D: "Antisimétrica" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Una relación es reflexiva si cada elemento está relacionado consigo mismo.",
        unidad: 2, orden: 43, subtema: "2.5 Relaciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué propiedad cumple una relación R si (a, b) ∈ R implica que (b, a) ∈ R?",
        opciones: { A: "Reflexiva", B: "Simétrica", C: "Transitiva", D: "Antisimétrica" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una relación es simétrica si la relación se mantiene en la dirección opuesta.",
        unidad: 2, orden: 44, subtema: "2.5 Relaciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué propiedad cumple una relación R si (a, b) ∈ R y (b, c) ∈ R implican que (a, c) ∈ R?",
        opciones: { A: "Reflexiva", B: "Simétrica", C: "Antisimétrica", D: "Transitiva" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. La transitividad es como un 'puente': si puedes ir de 'a' a 'b', y de 'b' a 'c', debes poder ir de 'a' a 'c'.",
        unidad: 2, orden: 45, subtema: "2.5 Relaciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // 2.6 Conjuntos parcialmente ordenados
    {
        pregunta: "¿Qué es un 'conjunto parcialmente ordenado' (POSET)?",
        opciones: { A: "Un conjunto que es reflexivo y simétrico.", B: "Un conjunto con una relación que es reflexiva, antisimétrica y transitiva.", C: "Un conjunto donde todos los elementos están ordenados.", D: "Un conjunto que es simétrico y transitivo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un POSET (Partially Ordered Set) requiere estas tres propiedades. 'Parcialmente' significa que puede haber elementos que no sean comparables entre sí.",
        unidad: 2, orden: 46, subtema: "2.6 Conjuntos parcialmente ordenados", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué propiedad cumple una relación R si (a, b) ∈ R y (b, a) ∈ R implican que a = b?",
        opciones: { A: "Simétrica", B: "Reflexiva", C: "Antisimétrica", D: "Transitiva" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La antisimetría significa que la relación no puede ir en ambas direcciones, a menos que los elementos sean idénticos. Es lo opuesto a la simetría.",
        unidad: 2, orden: 47, subtema: "2.6 Conjuntos parcialmente ordenados", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "La relación 'divide a' (ej. 2 divide a 4) en el conjunto de enteros positivos {1, 2, 3, 4} es:",
        opciones: { A: "Un orden parcial.", B: "Solo simétrica.", C: "Solo reflexiva.", D: "No es una relación." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Es reflexiva (a|a), antisimétrica (si a|b y b|a, a=b) y transitiva (si a|b y b|c, a|c). Es 'parcial' porque 2 y 3 no se dividen entre sí.",
        unidad: 2, orden: 48, subtema: "2.6 Conjuntos parcialmente ordenados", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es un 'diagrama de Hasse'?",
        opciones: { A: "Un Diagrama de Venn.", B: "Una forma de dibujar un POSET, omitiendo las flechas de reflexividad y transitividad.", C: "Un tipo de árbol.", D: "Una tabla de verdad." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una visualización simplificada de un orden parcial, donde los nodos se dibujan de abajo hacia arriba y solo se muestran las relaciones directas.",
        unidad: 2, orden: 49, subtema: "2.6 Conjuntos parcialmente ordenados", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "En el POSET ({1, 2, 3, 6}, 'divide a'), ¿cuál es un 'elemento maximal'?",
        opciones: { A: "1", B: "2", C: "3", D: "6" },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto. Un elemento maximal es aquel que no está relacionado con ningún otro por encima de él. En este caso, 6 'divide a' sí mismo, pero no divide a ningún otro elemento del conjunto.",
        unidad: 2, orden: 50, subtema: "2.6 Conjuntos parcialmente ordenados", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // 2.7 Relaciones equivalentes
    {
        pregunta: "¿Qué es una 'relación de equivalencia'?",
        opciones: { A: "Una relación que es reflexiva, antisimétrica y transitiva.", B: "Una relación que es solo simétrica.", C: "Una relación que es reflexiva, simétrica y transitiva.", D: "Una relación que es solo transitiva." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Una relación de equivalencia (como el signo '=') debe cumplir estas tres propiedades.",
        unidad: 2, orden: 51, subtema: "2.7 Relaciones equivalentes", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Cuál de las siguientes SÍ es una relación de equivalencia?",
        opciones: { A: "La relación '≤' (menor o igual) en los enteros.", B: "La relación 'es padre de' en las personas.", C: "La relación 'tiene el mismo color' en un conjunto de coches.", D: "La relación 'divide a' en los enteros." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es reflexiva (coche A tiene el mismo color que A), simétrica (si A tiene el color de B, B tiene el color de A) y transitiva (si A=B y B=C, A=C).",
        unidad: 2, orden: 52, subtema: "2.7 Relaciones equivalentes", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es una 'clase de equivalencia' de un elemento 'a'?",
        opciones: { A: "El elemento 'a' solamente.", B: "El conjunto de todos los elementos 'x' tales que 'x' está relacionado con 'a'.", C: "El conjunto vacío.", D: "El conjunto universal." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La clase de equivalencia [a] agrupa a todos los elementos del conjunto que están relacionados con 'a' bajo la relación de equivalencia.",
        unidad: 2, orden: 53, subtema: "2.7 Relaciones equivalentes", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "Una relación de equivalencia divide a un conjunto en...",
        opciones: { A: "Dos mitades.", B: "Una 'partición' (clases de equivalencia que son disjuntas y cubren todo el conjunto).", C: "Un orden parcial.", D: "Un solo elemento." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Las clases de equivalencia (ej. 'todos los coches rojos', 'todos los coches azules') no se superponen (disjuntas) y juntas forman el conjunto original.",
        unidad: 2, orden: 54, subtema: "2.7 Relaciones equivalentes", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "La relación R = {(a,a), (b,b), (c,c), (a,b), (b,a)} en el conjunto {a, b, c}. ¿Es de equivalencia?",
        opciones: { A: "Sí, es reflexiva, simétrica y transitiva.", B: "No, porque falta (a, c).", C: "No, porque no es transitiva.", D: "No, porque no es reflexiva." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Es reflexiva (a,a; b,b; c,c). Es simétrica (a,b y b,a). Es transitiva (a,b y b,a -> a,a; b,a y a,b -> b,b). Las clases son [a]={a,b} y [c]={c}.",
        unidad: 2, orden: 55, subtema: "2.7 Relaciones equivalentes", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // 2.8 Funciones
    {
        pregunta: "¿Qué es una 'función' f de A a B?",
        opciones: { A: "Una relación donde cada elemento de B se relaciona con uno de A.", B: "Una relación donde cada elemento de A se relaciona con *exactamente un* elemento de B.", C: "Una relación donde un elemento de A puede relacionarse con varios de B.", D: "Una relación que es simétrica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La regla clave de una función es que a cada entrada (de A) le corresponde *una y solo una* salida (de B).",
        unidad: 2, orden: 56, subtema: "2.8 Funciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "En una función f: A → B, ¿cómo se llama al conjunto A?",
        opciones: { A: "Rango", B: "Imagen", C: "Codominio", D: "Dominio" },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. El Dominio (A) es el conjunto de todas las posibles entradas de la función.",
        unidad: 2, orden: 57, subtema: "2.8 Funciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "En una función f: A → B, ¿cómo se llama al conjunto B?",
        opciones: { A: "Dominio", B: "Imagen", C: "Codominio (o Contradominio)", D: "Rango" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El Codominio (B) es el conjunto de todas las posibles salidas de la función.",
        unidad: 2, orden: 58, subtema: "2.8 Funciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es una función 'inyectiva' (uno a uno)?",
        opciones: { A: "Una función donde todo el codominio es usado.", B: "Una función donde entradas diferentes producen salidas diferentes (f(a) ≠ f(b) si a ≠ b).", C: "Una función donde todas las entradas dan la misma salida.", D: "Una función que es simétrica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es 'uno a uno' porque a cada elemento del rango le llega *como máximo* una flecha desde el dominio. No hay salidas repetidas.",
        unidad: 2, orden: 59, subtema: "2.8 Funciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    {
        pregunta: "¿Qué es una función 'suprayectiva' (o sobreyectiva)?",
        opciones: { A: "Una función donde no hay salidas repetidas.", B: "Una función donde el Rango es igual al Codominio (todos los elementos de B son usados).", C: "Una función donde todas las entradas van a una sola salida.", D: "Una función del dominio a sí mismo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es 'sobreyectiva' porque 'cubre' todo el codominio. A cada elemento de B le llega *al menos* una flecha desde A.",
        unidad: 2, orden: 60, subtema: "2.8 Funciones", tituloUnidad: "Teoría de conjuntos y funciones"
    },
    // --- UNIDAD 3: Grafos ---
    // 3.1 Grafos Dirigidos
    {
        pregunta: "¿Qué es un 'grafo dirigido' (digrafo)?",
        opciones: { A: "Un grafo donde las aristas tienen dos direcciones.", B: "Un grafo donde las aristas son pares ordenados de vértices, indicando una dirección (ej. A → B).", C: "Un grafo donde no hay ciclos.", D: "Un grafo donde todas las aristas son iguales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. En un digrafo, la arista (u, v) es distinta de (v, u). La relación tiene un sentido, como una calle de un solo sentido.",
        unidad: 3, orden: 61, subtema: "3.1 Grafos Dirigidos", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es el 'grado de salida' (out-degree) de un vértice en un digrafo?",
        opciones: { A: "El número de aristas que llegan a él.", B: "El número total de aristas en el grafo.", C: "El número de aristas que salen de él.", D: "La suma de aristas que entran y salen." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El grado de salida (o grado emisor) cuenta cuántas aristas tienen a ese vértice como su punto de partida.",
        unidad: 3, orden: 62, subtema: "3.1 Grafos Dirigidos", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es el 'grado de entrada' (in-degree) de un vértice en un digrafo?",
        opciones: { A: "El número de aristas que llegan a él.", B: "El número de aristas que salen de él.", C: "El número de vecinos.", D: "Un valor siempre igual a cero." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El grado de entrada (o grado receptor) cuenta cuántas aristas tienen a ese vértice como su punto final o destino.",
        unidad: 3, orden: 63, subtema: "3.1 Grafos Dirigidos", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es una 'matriz de adyacencia' para un digrafo G con 'n' vértices?",
        opciones: { A: "Una matriz de n x 2 que lista las aristas.", B: "Una matriz de n x n donde M[i][j] = 1 si hay una arista de 'i' a 'j', y 0 si no la hay.", C: "Un arreglo con los grados de todos los vértices.", D: "Una lista de todos los ciclos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una representación matricial del grafo donde las filas indican el vértice de 'salida' y las columnas el vértice de 'llegada'.",
        unidad: 3, orden: 64, subtema: "3.1 Grafos Dirigidos", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Un grafo *no* dirigido puede ser representado por un grafo dirigido?",
        opciones: { A: "No, son conceptos totalmente opuestos.", B: "Solo si el grafo no dirigido no tiene ciclos.", C: "Sí, reemplazando cada arista no dirigida {u, v} por dos aristas dirigidas (u, v) y (v, u).", D: "Solo si el grafo es muy pequeño." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Un grafo no dirigido puede verse como un caso especial de digrafo donde, por cada arista que va en una dirección, existe otra de regreso (relación simétrica).",
        unidad: 3, orden: 65, subtema: "3.1 Grafos Dirigidos", tituloUnidad: "Grafos"
    },
    // 3.2 Circuitos y caminos de Euler
    {
        pregunta: "¿Qué es un 'camino de Euler'?",
        opciones: { A: "Un camino que visita cada vértice exactamente una vez.", B: "Un camino que usa cada arista exactamente una vez.", C: "El camino más corto entre dos vértices.", D: "Un camino que no contiene ciclos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un camino de Euler es un 'paseo' por el grafo que recorre todas las aristas, pero solo una vez por cada arista.",
        unidad: 3, orden: 66, subtema: "3.2 Circuitos y caminos de Euler", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es un 'circuito de Euler'?",
        opciones: { A: "Un camino de Euler que empieza y termina en vértices diferentes.", B: "Un ciclo que visita todos los vértices.", C: "Un camino de Euler que empieza y termina en el mismo vértice.", D: "Cualquier ciclo en un grafo." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un camino de Euler (usa todas las aristas una vez) que además es un ciclo (termina donde empezó).",
        unidad: 3, orden: 67, subtema: "3.2 Circuitos y caminos de Euler", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Cuál es la condición para que un grafo *conexo* tenga un *circuito* de Euler?",
        opciones: { A: "Todos sus vértices deben tener grado par.", B: "Todos sus vértices deben tener grado impar.", C: "Debe tener exactamente dos vértices de grado impar.", D: "El grafo debe ser un árbol." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Si cada vértice tiene grado par, por cada arista que usas para 'entrar' a un vértice, siempre habrá una nueva arista para 'salir' de él.",
        unidad: 3, orden: 68, subtema: "3.2 Circuitos y caminos de Euler", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Cuál es la condición para que un grafo *conexo* tenga un *camino* de Euler (pero no un circuito)?",
        opciones: { A: "Todos sus vértices deben tener grado par.", B: "Todos sus vértices deben tener grado impar.", C: "Debe tener exactamente dos vértices de grado impar (y los demás pares).", D: "El grafo debe ser completo." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El camino debe empezar en uno de los vértices de grado impar y terminará forzosamente en el otro.",
        unidad: 3, orden: 69, subtema: "3.2 Circuitos y caminos de Euler", tituloUnidad: "Grafos"
    },
    {
        pregunta: "El famoso problema de 'Los Puentes de Königsberg', resuelto por Euler, dio origen a la teoría de grafos. ¿Cuál era la pregunta?",
        opciones: { A: "¿Cuál es el camino más corto para cruzar los 7 puentes?", B: "¿Se puede cruzar cada uno de los 7 puentes exactamente una vez y volver al inicio?", C: "¿Cuántos puentes se pueden construir?", D: "¿Se pueden visitar las 4 zonas de la ciudad?" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Euler modeló el problema como un grafo y demostró que era imposible, ya que los vértices (zonas de tierra) tenían grados impares, por lo que no existía un circuito de Euler.",
        unidad: 3, orden: 70, subtema: "3.2 Circuitos y caminos de Euler", tituloUnidad: "Grafos"
    },
    // 3.3 Circuitos de Hamilton
    {
        pregunta: "¿Qué es un 'camino de Hamilton'?",
        opciones: { A: "Un camino que visita cada arista exactamente una vez.", B: "Un camino que visita cada vértice exactamente una vez.", C: "El camino más corto en un grafo.", D: "Un camino en un grafo dirigido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. A diferencia de Euler (aristas), Hamilton se enfoca en los vértices. Un camino de Hamilton visita todos los vértices una sola vez.",
        unidad: 3, orden: 71, subtema: "3.3 Circuitos de Hamilton", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es un 'circuito de Hamilton'?",
        opciones: { A: "Un camino de Hamilton que empieza y termina en el mismo vértice.", B: "Un circuito que usa todas las aristas.", C: "Un camino de Hamilton que no puede volver al inicio.", D: "Un circuito de Euler." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un ciclo que visita cada vértice del grafo exactamente una vez y regresa al vértice de partida.",
        unidad: 3, orden: 72, subtema: "3.3 Circuitos de Hamilton", tituloUnidad: "Grafos"
    },
    {
        pregunta: "El 'Problema del Vendedor Viajero' (TSP) está relacionado con encontrar...",
        opciones: { A: "Un circuito de Euler.", B: "El circuito de Hamilton con el menor peso (costo) total.", C: "Un camino de Hamilton.", D: "El camino más corto entre dos ciudades." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El TSP busca una ruta que visite cada ciudad (vértice) una vez y regrese al inicio, minimizando la distancia total (peso de las aristas).",
        unidad: 3, orden: 73, subtema: "3.3 Circuitos de Hamilton", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Existe una regla simple (como la de los grados pares/impares de Euler) para saber si un grafo tiene un circuito de Hamilton?",
        opciones: { A: "Sí, si todos los vértices tienen grado par.", B: "Sí, si todos los vértices tienen grado mayor a 2.", C: "No, determinar si existe un circuito de Hamilton es un problema 'NP-Completo'.", D: "Sí, si el grafo es conexo." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. No existe una condición simple. Es uno de los problemas más famosos en computación, ya que no se conoce un algoritmo eficiente para resolverlo.",
        unidad: 3, orden: 74, subtema: "3.3 Circuitos de Hamilton", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué dice el Teorema de Dirac (una condición *suficiente* para un circuito de Hamilton)?",
        opciones: { A: "Si G tiene n vértices (n≥3) y el grado de cada vértice es *menor* que n/2.", B: "Si G tiene n vértices (n≥3) y el grado de cada vértice es *al menos* n/2.", C: "Si G tiene n vértices y n aristas.", D: "Si G es un árbol." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El Teorema de Dirac garantiza que si un grafo tiene 'suficientes' aristas (el grado de cada vértice es al menos la mitad del total de vértices), entonces un circuito de Hamilton debe existir.",
        unidad: 3, orden: 75, subtema: "3.3 Circuitos de Hamilton", tituloUnidad: "Grafos"
    },
    // 3.4 Árboles
    {
        pregunta: "¿Qué es un 'árbol' en teoría de grafos?",
        opciones: { A: "Un grafo que tiene más aristas que vértices.", B: "Cualquier grafo que no tenga vértices de grado 0.", C: "Un grafo conexo que no contiene ciclos.", D: "Un grafo dirigido." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un árbol es un tipo especial de grafo que cumple dos condiciones: está 'conexo' (todo en una pieza) y es 'acíclico' (no tiene bucles).",
        unidad: 3, orden: 76, subtema: "3.4 Árboles", tituloUnidad: "Grafos"
    },
    {
        pregunta: "Un grafo con 'n' vértices es un árbol si y solo si es conexo y tiene...",
        opciones: { A: "n aristas", B: "n-1 aristas", C: "n+1 aristas", D: "n*2 aristas" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Esta es una propiedad fundamental: un árbol siempre tiene exactamente un vértice menos que el número de aristas.",
        unidad: 3, orden: 77, subtema: "3.4 Árboles", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es un 'árbol generador' (spanning tree) de un grafo conexo G?",
        opciones: { A: "Un subgrafo de G que es un árbol e incluye todos los vértices de G.", B: "El árbol más grande que se puede hacer con G.", C: "Un ciclo que pasa por todos los vértices.", D: "Un grafo G que es un árbol." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es el 'esqueleto' del grafo. Se obtiene quitando aristas de G hasta que no queden ciclos, pero manteniendo todos los vértices conectados.",
        unidad: 3, orden: 78, subtema: "3.4 Árboles", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es un 'árbol generador mínimo' (MST)?",
        opciones: { A: "El árbol generador con el menor número de aristas.", B: "El árbol generador con el menor número de vértices.", C: "En un grafo con pesos, el árbol generador cuya suma de pesos de aristas es la mínima posible.", D: "Un árbol con un solo nivel." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es muy usado en redes. Algoritmos como Kruskal o Prim encuentran el MST, que es la forma más 'barata' de conectar todos los nodos.",
        unidad: 3, orden: 79, subtema: "3.4 Árboles", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué es un 'árbol con raíz' (rooted tree)?",
        opciones: { A: "Un árbol que tiene un ciclo.", B: "Un árbol donde un vértice ha sido designado como la 'raíz', y las aristas tienen una dirección (padre-hijo).", C: "Un árbol plantado en el suelo.", D: "Un grafo que no es un árbol." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la estructura de datos de árbol que se usa en computación (como árboles binarios o sistemas de archivos), donde hay una jerarquía.",
        unidad: 3, orden: 80, subtema: "3.4 Árboles", tituloUnidad: "Grafos"
    },
    // 3.5 Redes
    {
        pregunta: "¿Qué es una 'red' en el contexto de la teoría de grafos?",
        opciones: { A: "Cualquier grafo con más de 10 vértices.", B: "Un grafo (usualmente dirigido) donde las aristas tienen 'capacidades' o 'pesos' (costos).", C: "Una red social como Facebook.", D: "Un sinónimo de 'árbol'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una 'red' o 'grafo ponderado' es un grafo donde cada arista tiene un valor numérico asociado (costo, distancia, capacidad, etc.).",
        unidad: 3, orden: 81, subtema: "3.5 Redes", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Para qué sirve el 'Algoritmo de Dijkstra'?",
        opciones: { A: "Para encontrar un circuito de Hamilton.", B: "Para encontrar el camino más corto (de menor peso) desde un vértice 'fuente' a todos los demás vértices.", C: "Para encontrar un circuito de Euler.", D: "Para encontrar el flujo máximo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el algoritmo fundamental para problemas de ruteo (como en GPS), que encuentra el camino de costo mínimo desde un origen a todos los destinos.",
        unidad: 3, orden: 82, subtema: "3.5 Redes", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Qué problema resuelve el 'Algoritmo de Flujo Máximo' (ej. Ford-Fulkerson)?",
        opciones: { A: "Encontrar el camino más corto.", B: "Encontrar la cantidad máxima de 'algo' (ej. datos, líquido) que puede fluir desde un vértice 'fuente' a un 'sumidero' sin exceder la capacidad de las aristas.", C: "Encontrar el árbol generador mínimo.", D: "Encontrar todos los ciclos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Modela problemas de redes de tuberías, tráfico o redes de datos, buscando la máxima capacidad de transporte del sistema.",
        unidad: 3, orden: 83, subtema: "3.5 Redes", tituloUnidad: "Grafos"
    },
    {
        pregunta: "¿Para qué sirven los 'Algoritmos de Kruskal' o 'Prim'?",
        opciones: { A: "Para encontrar el camino más corto.", B: "Para encontrar el 'Árbol Generador Mínimo' (MST) en un grafo ponderado.", C: "Para encontrar el flujo máximo.", D: "Para encontrar circuitos de Hamilton." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ambos son algoritmos clásicos que encuentran la forma más 'barata' (menor suma de pesos) de conectar todos los vértices de un grafo.",
        unidad: 3, orden: 84, subtema: "3.5 Redes", tituloUnidad: "Grafos"
    },
    {
        pregunta: "El 'Problema del Vendedor Viajero' (TSP) es un problema clásico en...",
        opciones: { A: "Redes (grafos ponderados).", B: "Grafos no dirigidos simples.", C: "Conjuntos.", D: "Lógica proposicional." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. El TSP busca el circuito de Hamilton de *costo mínimo* en un grafo ponderado (una red), donde los pesos son las distancias entre ciudades.",
        unidad: 3, orden: 85, subtema: "3.5 Redes", tituloUnidad: "Grafos"
    },
    // --- UNIDAD 4: Máquinas de estado finito ---
    // 4.1 Autómatas finitos deterministas
    {
        pregunta: "¿Qué es un 'Autómata Finito Determinista' (AFD)?",
        opciones: { A: "Un grafo con un solo estado.", B: "Un modelo computacional que acepta o rechaza cadenas de símbolos, basándose en un conjunto finito de estados y transiciones *únicas* para cada entrada.", C: "Un tipo de lenguaje de programación.", D: "Una máquina que puede tener múltiples transiciones para un mismo símbolo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un AFD es un modelo simple de cómputo. Es 'determinista' porque para cualquier estado y símbolo de entrada, hay *exactamente una* transición posible.",
        unidad: 4, orden: 86, subtema: "4.1 Autómatas finitos deterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "¿Cuál de los siguientes NO es un componente de la 5-tupla que define a un AFD?",
        opciones: { A: "Q (un conjunto finito de estados)", B: "Σ (un alfabeto de entrada)", C: "q₀ (el estado inicial)", D: "P (un conjunto de producciones)" },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. 'P' (producciones) es un componente de las Gramáticas. Los 5 componentes de un AFD son: Q (estados), Σ (alfabeto), δ (función de transición), q₀ (estado inicial) y F (estados finales).",
        unidad: 4, orden: 87, subtema: "4.1 Autómatas finitos deterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "¿Qué significa que un AFD 'acepte' una cadena?",
        opciones: { A: "Que la cadena es muy corta.", B: "Que después de procesar toda la cadena, el autómata se encuentra en un estado de aceptación (o final).", C: "Que la cadena no contiene ceros.", D: "Que el autómata pasa por todos sus estados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un AFD 'acepta' una cadena si, comenzando en el estado inicial y siguiendo las transiciones según los símbolos de la cadena, termina en un estado perteneciente al conjunto F.",
        unidad: 4, orden: 88, subtema: "4.1 Autómatas finitos deterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "En un AFD, ¿qué pasa si desde un estado 'q' no hay una transición definida para un símbolo 'a'?",
        opciones: { A: "El autómata espera.", B: "El autómata se reinicia.", C: "Esto no puede pasar; un AFD debe tener una transición definida para *cada* símbolo en *cada* estado.", D: "El autómata acepta la cadena." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. La 'D' de Determinista implica que la función de transición (δ) es total. A menudo, las transiciones faltantes van a un 'estado sumidero' (un estado no final del que no se puede salir).",
        unidad: 4, orden: 89, subtema: "4.1 Autómatas finitos deterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "El conjunto de todas las cadenas que acepta un AFD se llama...",
        opciones: { A: "El alfabeto del AFD.", B: "El lenguaje regular reconocido por el AFD.", C: "La tabla de transición.", D: "El conjunto de estados finales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Autómatas Finitos (tanto deterministas como no deterministas) reconocen exactamente la familia de lenguajes conocida como 'lenguajes regulares'.",
        unidad: 4, orden: 90, subtema: "4.1 Autómatas finitos deterministas", tituloUnidad: "Máquinas de estado finito"
    },
    // 4.2 Autómatas finitos indeterministas
    {
        pregunta: "¿Qué es un 'Autómata Finito No Determinista' (AFN o AFND)?",
        opciones: { A: "Un autómata que da resultados aleatorios.", B: "Un autómata que no puede aceptar ninguna cadena.", C: "Un modelo donde un estado puede tener *múltiples* transiciones para el mismo símbolo, o transiciones 'vacías' (ε).", D: "Un sinónimo de AFD." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El 'no determinismo' significa que, ante una entrada, el autómata puede 'bifurcarse' en múltiples caminos posibles a la vez.",
        unidad: 4, orden: 91, subtema: "4.2 Autómatas finitos indeterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "¿Qué es una 'transición épsilon' (ε) en un AFN?",
        opciones: { A: "Una transición que consume el símbolo 'ε'.", B: "Una transición que se puede tomar *sin* consumir ningún símbolo de la entrada.", C: "Una transición que lleva a un estado de error.", D: "Una transición que acepta la cadena." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las transiciones-ε permiten al AFN cambiar de estado 'espontáneamente', lo cual es una fuente clave de no determinismo.",
        unidad: 4, orden: 92, subtema: "4.2 Autómatas finitos indeterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "¿Cómo 'acepta' una cadena un AFN?",
        opciones: { A: "Si *todos* los caminos posibles terminan en un estado de aceptación.", B: "Si *al menos uno* de los posibles caminos de cómputo termina en un estado de aceptación.", C: "Si la cadena es corta.", D: "Si no usa transiciones-ε." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El AFN explora todos los caminos en paralelo. Si *cualquiera* de esas exploraciones termina en un estado final después de leer la cadena, esta es aceptada.",
        unidad: 4, orden: 93, subtema: "4.2 Autómatas finitos indeterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "En términos de poder computacional, ¿cuál es la relación entre AFD y AFN?",
        opciones: { A: "Los AFN son más potentes (reconocen más lenguajes).", B: "Los AFD son más potentes.", C: "Son equivalentes: para todo AFN existe un AFD que reconoce el mismo lenguaje.", D: "No son comparables." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Aunque los AFN parecen más potentes, se ha demostrado que cualquier lenguaje reconocido por un AFN puede ser reconocido por un AFD (aunque el AFD pueda tener más estados).",
        unidad: 4, orden: 94, subtema: "4.2 Autómatas finitos indeterministas", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "¿Por qué se usan los AFN si son equivalentes a los AFD?",
        opciones: { A: "Son más rápidos de ejecutar.", B: "Son mucho más fáciles de diseñar y suelen ser más pequeños y simples que su AFD equivalente.", C: "Son más potentes.", D: "Es solo un concepto teórico sin uso práctico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es mucho más intuitivo diseñar un AFN (ej. para una expresión regular) y luego, si es necesario, convertirlo algorítmicamente en un AFD.",
        unidad: 4, orden: 95, subtema: "4.2 Autómatas finitos indeterministas", tituloUnidad: "Máquinas de estado finito"
    },
    // 4.3 Expresiones regulares
    {
        pregunta: "¿Qué es una 'Expresión Regular' (regex)?",
        opciones: { A: "Un tipo de autómata finito.", B: "Un lenguaje de programación completo.", C: "Una secuencia de caracteres que define un patrón de búsqueda, describiendo un lenguaje regular.", D: "Una función matemática." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Las expresiones regulares son una forma textual de describir un conjunto de cadenas (un lenguaje), como 'todos los correos electrónicos válidos'.",
        unidad: 4, orden: 96, subtema: "4.3 Expresiones regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "En una expresión regular, ¿qué significa el operador `*` (Cierre de Kleene)?",
        opciones: { A: "Cero o más repeticiones del elemento anterior.", B: "Una o más repeticiones del elemento anterior.", C: "Exactamente una repetición.", D: "El elemento es opcional (cero o una vez)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. `a*` significa 'cero 'a's, o una 'a', o 'aa', 'aaa', etc.'.",
        unidad: 4, orden: 97, subtema: "4.3 Expresiones regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "En una expresión regular, ¿qué significa el operador `+` (Cierre positivo)?",
        opciones: { A: "Cero o más repeticiones.", B: "Una o más repeticiones del elemento anterior.", C: "El elemento es opcional.", D: "Representa el operador OR." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `a+` es un atajo para `aa*` (una 'a' obligatoria seguida de cero o más 'a's).",
        unidad: 4, orden: 98, subtema: "4.3 Expresiones regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "En una expresión regular, ¿qué significa el operador `|` (barra vertical)?",
        opciones: { A: "AND", B: "Cierre de Kleene", C: "O (alternancia).", D: "Concatenación" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. `a|b` significa 'una 'a' o una 'b''. Describe la unión de los lenguajes.",
        unidad: 4, orden: 99, subtema: "4.3 Expresiones regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "¿Cuál es la relación entre Autómatas Finitos y Expresiones Regulares?",
        opciones: { A: "No tienen relación.", B: "Son equivalentes: los lenguajes descritos por Expresiones Regulares son exactamente los mismos que los reconocidos por Autómatas Finitos.", C: "Las regex son más potentes que los AFN.", D: "Los AFD son más potentes que las regex." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Este es el Teorema de Kleene. Se puede convertir cualquier regex en un AFN, y cualquier AFD en una regex, demostrando que describen la misma familia de lenguajes (regulares).",
        unidad: 4, orden: 100, subtema: "4.3 Expresiones regulares", tituloUnidad: "Máquinas de estado finito"
    },
    // 4.4 El lema del sondeo para lenguajes regulares
    {
        pregunta: "¿Cuál es el propósito principal del 'Lema del Sondeo' (Pumping Lemma) para lenguajes regulares?",
        opciones: { A: "Para *demostrar* que un lenguaje SÍ es regular.", B: "Para *demostrar* que un lenguaje NO es regular.", C: "Para construir un AFD.", D: "Para contar el número de estados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una herramienta de demostración negativa. Si un lenguaje *no* cumple la propiedad del lema, entonces se puede asegurar que *no* es regular.",
        unidad: 4, orden: 101, subtema: "4.4 El lema del sondeo para lenguajes regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "El Lema del Sondeo se basa en el hecho de que si una cadena es 'suficientemente larga'...",
        opciones: { A: "El autómata debe usar transiciones-ε.", B: "El autómata debe tener un solo estado.", C: "El autómata debe *repetir* un estado (creando un ciclo).", D: "El autómata debe terminar en el estado inicial." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Si un AFD tiene 'n' estados y procesa una cadena de longitud 'n' o más, por el 'principio del palomar', debe haber visitado al menos un estado dos veces, formando un ciclo.",
        unidad: 4, orden: 102, subtema: "4.4 El lema del sondeo para lenguajes regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "Si un lenguaje L es regular, el Lema del Sondeo dice que una cadena larga `s` puede dividirse en `xyz` tal que...",
        opciones: { A: "La parte 'y' (el ciclo) puede ser 'bombeada' (repetida): `xyyz`, `xyyyz`, etc., siguen en el lenguaje.", B: "Solo 'x' puede repetirse.", C: "Solo 'z' puede repetirse.", D: "La cadena `xyz` es la más larga del lenguaje." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La parte 'y' corresponde al ciclo encontrado. Se puede 'bombear' (repetir 0 o más veces) y la cadena resultante seguirá siendo aceptada por el autómata.",
        unidad: 4, orden: 103, subtema: "4.4 El lema del sondeo para lenguajes regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "¿Qué lenguaje se usa comúnmente como ejemplo para demostrar que NO es regular usando el Lema del Sondeo?",
        opciones: { A: "El lenguaje de todas las cadenas que terminan en 'a'.", B: "El lenguaje {aⁿbⁿ | n ≥ 0} (ej. 'ab', 'aabb', 'aaabbb').", C: "El lenguaje de todas las cadenas con un número par de 'a's.", D: "El lenguaje de la expresión regular `a*b*`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Este lenguaje requiere 'contar' las 'a's y luego 'recordar' ese conteo para las 'b's. Un autómata finito (con memoria finita) no puede hacer esto.",
        unidad: 4, orden: 104, subtema: "4.4 El lema del sondeo para lenguajes regulares", tituloUnidad: "Máquinas de estado finito"
    },
    {
        pregunta: "Si un lenguaje SÍ cumple la propiedad del Lema del Sondeo, ¿podemos asegurar que es regular?",
        opciones: { A: "Sí, es una prueba definitiva.", B: "No, el lema es una condición *necesaria* pero no *suficiente*. (Existen lenguajes no regulares que sí lo cumplen).", C: "Solo si el alfabeto es {0, 1}.", D: "Sí, pero solo si no tiene transiciones-ε." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Esta es una trampa común. Si el lema falla, NO es regular. Si el lema se cumple, *no se sabe nada con certeza* (podría ser regular o no).",
        unidad: 4, orden: 105, subtema: "4.4 El lema del sondeo para lenguajes regulares", tituloUnidad: "Máquinas de estado finito"
    },
    // --- UNIDAD 5: Gramáticas ---
    // 5.1 Gramáticas libres del contexto
    {
        pregunta: "¿Qué es una 'gramática' en ciencias de la computación?",
        opciones: { A: "Las reglas de ortografía de un lenguaje.", B: "Un conjunto formal de reglas (producciones) para generar cadenas en un lenguaje.", C: "Un autómata finito.", D: "Un tipo de árbol." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una gramática es un conjunto de reglas de reescritura que definen la sintaxis de un lenguaje, especificando cómo formar cadenas válidas.",
        unidad: 5, orden: 106, subtema: "5.1 Gramáticas libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Qué es una 'Gramática Libre del Contexto' (GLC)?",
        opciones: { A: "Una gramática donde las reglas solo se aplican si el contexto es libre.", B: "Una gramática donde el lado izquierdo de cada regla es una *única* variable no terminal.", C: "Una gramática que no tiene reglas.", D: "Una gramática que describe lenguajes regulares." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se llama 'libre del contexto' porque la regla (ej. A → aB) se puede aplicar a la variable 'A' sin importar qué símbolos la rodean (su contexto).",
        unidad: 5, orden: 107, subtema: "5.1 Gramáticas libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Qué familia de lenguajes describen las Gramáticas Libres del Contexto?",
        opciones: { A: "Lenguajes regulares (los de los AFD).", B: "Lenguajes libres del contexto (que incluyen a los regulares).", C: "Lenguajes sensibles al contexto.", D: "Lenguajes recursivamente enumerables." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las GLC son más potentes que las expresiones regulares. Pueden describir lenguajes que requieren 'contar' o 'anidar', como {aⁿbⁿ}.",
        unidad: 5, orden: 108, subtema: "5.1 Gramáticas libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Para qué se usan principalmente las Gramáticas Libres del Contexto en computación?",
        opciones: { A: "Para definir la sintaxis de la mayoría de los lenguajes de programación.", B: "Para diseñar circuitos digitales.", C: "Para optimizar bases de datos.", D: "Para encriptar datos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La estructura anidada de los lenguajes de programación (if-else, bucles, paréntesis) se describe perfectamente con GLCs. Son la base de los 'parsers'.",
        unidad: 5, orden: 109, subtema: "5.1 Gramáticas libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Cuál de estos lenguajes SÍ puede ser generado por una GLC, pero NO por una expresión regular?",
        opciones: { A: "El lenguaje `a*b*`.", B: "El lenguaje {aⁿbⁿ | n ≥ 0} (ej. 'ab', 'aabb').", C: "El lenguaje de cadenas con un número par de 'a's.", D: "El lenguaje de cadenas que terminan en 'b'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. {aⁿbⁿ} requiere 'recordar' cuántas 'a's se generaron, lo cual necesita una memoria de pila (como la de las GLC) y no puede hacerse con memoria finita (AFDs).",
        unidad: 5, orden: 110, subtema: "5.1 Gramáticas libres del contexto", tituloUnidad: "Gramáticas"
    },
    // 5.2 Autómatas de pila
    {
        pregunta: "¿Qué es un 'Autómata de Pila' (Pushdown Automaton - PDA)?",
        opciones: { A: "Un AFD con dos estados.", B: "Un AFN al que se le añade una pila (stack) como memoria auxiliar.", C: "Un tipo de gramática.", D: "Un autómata que solo puede 'apilar' (push) pero no 'desapilar' (pop)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un autómata de pila es un autómata finito no determinista (AFN) equipado con una pila, lo que le da memoria ilimitada (aunque de acceso restringido).",
        unidad: 5, orden: 111, subtema: "5.2 Autómatas de pila", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Qué familia de lenguajes reconocen los Autómatas de Pila?",
        opciones: { A: "Lenguajes regulares.", B: "Lenguajes libres del contexto.", C: "Lenguajes sensibles al contexto.", D: "Todos los lenguajes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los Autómatas de Pila son el modelo de máquina equivalente a las Gramáticas Libres del Contexto. Ambos describen la misma familia de lenguajes.",
        unidad: 5, orden: 112, subtema: "5.2 Autómatas de pila", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Para qué utiliza la pila un autómata de pila al reconocer {aⁿbⁿ}?",
        opciones: { A: "No usa la pila para ese lenguaje.", B: "Para contar las 'b's y luego las 'a's.", C: "Para apilar (push) un símbolo por cada 'a' y luego desapilar (pop) un símbolo por cada 'b'.", D: "Para almacenar toda la cadena de entrada." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La pila actúa como un contador. Si al terminar de leer las 'b's la pila queda vacía, significa que el número de 'a's y 'b's coincidió.",
        unidad: 5, orden: 113, subtema: "5.2 Autómatas de pila", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Cuál es la diferencia entre un Autómata de Pila Determinista (APD) y uno No Determinista (APND)?",
        opciones: { A: "Son equivalentes en poder, como los AFD y AFN.", B: "El APD es más potente que el APND.", C: "El APND es *más potente* que el APD (pueden reconocer lenguajes que el APD no puede).", D: "Los APD no existen." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. A diferencia de los autómatas finitos, el no determinismo *sí* añade poder a los autómatas de pila. Hay lenguajes libres del contexto (ej. palíndromos de longitud par) que no pueden ser reconocidos por un APD.",
        unidad: 5, orden: 114, subtema: "5.2 Autómatas de pila", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Qué componente de un compilador se modela comúnmente con un Autómata de Pila?",
        opciones: { A: "El analizador léxico (scanner).", B: "El analizador sintáctico (parser).", C: "El generador de código.", D: "El optimizador." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El analizador sintáctico (parser) verifica que la estructura del código (ej. paréntesis anidados) sea correcta, lo cual requiere una pila. El léxico usa un AFD.",
        unidad: 5, orden: 115, subtema: "5.2 Autómatas de pila", tituloUnidad: "Gramáticas"
    },
    // 5.3 El lema del sondeo para lenguajes libres del contexto
    {
        pregunta: "¿Cuál es el propósito del 'Lema del Sondeo' (Pumping Lemma) para Lenguajes Libres del Contexto (LLC)?",
        opciones: { A: "Demostrar que un lenguaje SÍ es un LLC.", B: "Demostrar que un lenguaje NO es un LLC.", C: "Construir un autómata de pila.", D: "Demostrar que un lenguaje es regular." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al igual que su contraparte para lenguajes regulares, es una herramienta de demostración negativa. Si un lenguaje falla el lema, no es un LLC.",
        unidad: 5, orden: 116, subtema: "5.3 El lema del sondeo para lenguajes libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "El Lema del Sondeo para LLC dice que una cadena larga `s` se puede dividir en 5 partes: `uvwxy`, tal que...",
        opciones: { A: "`u` y `w` se pueden bombear.", B: "`v` y `x` (juntas) se pueden bombear: `uv²wx²y`, `uv³wx³y`, etc.", C: "Solo `w` se puede bombear.", D: "Toda la cadena `uvwxy` se puede repetir." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El lema establece que `v` y `x` (que no pueden estar ambas vacías) pueden repetirse un número igual de veces y la cadena resultante seguirá en el lenguaje.",
        unidad: 5, orden: 117, subtema: "5.3 El lema del sondeo para lenguajes libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "La división `uvwxy` del lema para LLC se basa en la idea de que un árbol de derivación 'suficientemente alto'...",
        opciones: { A: "Debe ser binario.", B: "Debe usar todas las reglas de la gramática.", C: "Debe tener una variable no terminal que se repite en un camino desde la raíz.", D: "Debe ser muy ancho." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Si el árbol es muy alto (cadena larga), una variable 'A' debe aparecer al menos dos veces en un camino. Esto crea una 'auto-anidación' (un ciclo) que permite el bombeo.",
        unidad: 5, orden: 118, subtema: "5.3 El lema del sondeo para lenguajes libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Qué lenguaje se usa como ejemplo clásico para demostrar que NO es Libre del Contexto?",
        opciones: { A: "{aⁿbⁿ | n ≥ 0}", B: "{aⁿbⁿcⁿ | n ≥ 0} (ej. 'abc', 'aabbcc').", C: "El lenguaje de los palíndromos (ej. 'radar').", D: "El lenguaje `a*b*c*`." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. {aⁿbⁿcⁿ} no es un LLC. Un autómata de pila puede 'contar' las 'a's y compararlas con las 'b's, pero no puede 'reusar' la pila para comparar simultáneamente con las 'c's.",
        unidad: 5, orden: 119, subtema: "5.3 El lema del sondeo para lenguajes libres del contexto", tituloUnidad: "Gramáticas"
    },
    {
        pregunta: "¿Cuál de estas afirmaciones sobre la jerarquía de Chomsky es verdadera?",
        opciones: { A: "Regulares ⊂ Libres del Contexto ⊂ Sensibles al Contexto", B: "Libres del Contexto ⊂ Regulares ⊂ Sensibles al Contexto", C: "Regulares ⊂ Sensibles al Contexto ⊂ Libres del Contexto", D: "Todos los lenguajes son regulares." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La jerarquía de Chomsky clasifica los lenguajes. Todos los lenguajes regulares son también libres del contexto, y todos los libres del contexto son también sensibles al contexto.",
        unidad: 5, orden: 120, subtema: "5.3 El lema del sondeo para lenguajes libres del contexto", tituloUnidad: "Gramáticas"
    },
];