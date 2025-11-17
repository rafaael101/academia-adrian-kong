// ID del curso
export const ID_ESTADISTICA_AVANZADA = "estadistica-avanzada";

// Array de preguntas
export const preguntasEstadisticaAvanzada = [
    // --- UNIDAD 1: Métodos de inferencia estadística ---
    // 1.1 Inferencia Estadística (Estimación y Prueba de Hipótesis)
    {
        pregunta: "¿Qué es la Inferencia Estadística?",
        opciones: { A: "Calcular el promedio de todos los datos.", B: "El proceso de sacar conclusiones sobre una población basándose en el análisis de una muestra.", C: "Dibujar gráficas de barras.", D: "Recolectar datos de toda la población (censo)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La inferencia busca generalizar los hallazgos de un pequeño grupo (muestra) a todo el grupo de interés (población) con un grado de incertidumbre medible.",
        unidad: 1, orden: 1, subtema: "1.1 Inferencia Estadística", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué es una 'estimación puntual'?",
        opciones: { A: "Un rango de valores.", B: "Un solo valor numérico calculado a partir de la muestra que sirve como la mejor aproximación del parámetro poblacional.", C: "Una hipótesis nula.", D: "Un error estándar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Por ejemplo, usar el promedio muestral (x̄) para estimar el promedio poblacional (μ) es una estimación puntual.",
        unidad: 1, orden: 2, subtema: "1.1 Inferencia Estadística", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué es un 'intervalo de confianza'?",
        opciones: { A: "Un solo número exacto.", B: "Un rango de valores dentro del cual se espera que se encuentre el parámetro poblacional con una cierta probabilidad (ej. 95%).", C: "El error de la muestra.", D: "La desviación estándar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Reconoce que la estimación puntual puede no ser exacta, por lo que ofrece un rango (ej. 10 ± 2) con un nivel de confianza.",
        unidad: 1, orden: 3, subtema: "1.1 Inferencia Estadística", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "En una prueba de hipótesis, ¿qué es la 'Hipótesis Nula' (H0)?",
        opciones: { A: "La hipótesis que el investigador quiere probar.", B: "La afirmación de que 'no hay efecto' o 'no hay diferencia'; se asume verdadera hasta que la evidencia indique lo contrario.", C: "Una hipótesis falsa.", D: "La conclusión del estudio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En ciencia, siempre intentamos rechazar la hipótesis nula (el status quo) a favor de la hipótesis alternativa (H1).",
        unidad: 1, orden: 4, subtema: "1.1 Inferencia Estadística", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué es el 'Error Tipo I' en una prueba de hipótesis?",
        opciones: { A: "Rechazar la hipótesis nula cuando en realidad es verdadera (Falso Positivo).", B: "Aceptar la hipótesis nula cuando es falsa (Falso Negativo).", C: "Un error de cálculo.", D: "Usar la fórmula incorrecta." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Es como condenar a un inocente. El nivel de significancia (α) controla la probabilidad de cometer este error.",
        unidad: 1, orden: 5, subtema: "1.1 Inferencia Estadística", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.2 Propiedades de los estimadores
    {
        pregunta: "¿Qué significa que un estimador sea 'insesgado' (unbiased)?",
        opciones: { A: "Que siempre da el valor exacto.", B: "Que el valor esperado (promedio) del estimador es igual al verdadero valor del parámetro poblacional.", C: "Que tiene la varianza más pequeña.", D: "Que la muestra es grande." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Significa que el estimador no tiende a sobreestimar ni subestimar el valor real sistemáticamente.",
        unidad: 1, orden: 6, subtema: "1.2 Propiedades de los estimadores", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué propiedad se refiere a que un estimador tenga la menor varianza posible entre todos los estimadores insesgados?",
        opciones: { A: "Consistencia.", B: "Eficiencia.", C: "Suficiencia.", D: "Robustez." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un estimador 'eficiente' varía menos de una muestra a otra, por lo que es más preciso.",
        unidad: 1, orden: 7, subtema: "1.2 Propiedades de los estimadores", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué significa que un estimador sea 'consistente'?",
        opciones: { A: "Que a medida que aumenta el tamaño de la muestra (n), el valor del estimador se acerca cada vez más al parámetro real.", B: "Que es fácil de calcular.", C: "Que siempre da el mismo número.", D: "Que no tiene sesgo." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La consistencia garantiza que con suficientes datos (n -> ∞), el error de estimación tiende a cero.",
        unidad: 1, orden: 8, subtema: "1.2 Propiedades de los estimadores", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Cuál de los siguientes es el mejor estimador puntual para la media poblacional (μ)?",
        opciones: { A: "La mediana de la muestra.", B: "La moda de la muestra.", C: "La media muestral (x̄).", D: "El rango de la muestra." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La media muestral (x̄) es un estimador insesgado, consistente y eficiente de la media poblacional.",
        unidad: 1, orden: 9, subtema: "1.2 Propiedades de los estimadores", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Por qué al calcular la varianza muestral (s²) se divide entre (n-1) y no entre n?",
        opciones: { A: "Para simplificar la fórmula.", B: "Para hacer que el estimador sea insesgado (Corrección de Bessel).", C: "Es un error común.", D: "Para obtener un número más pequeño." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Dividir por 'n' subestimaría la varianza real. Usar 'n-1' corrige este sesgo.",
        unidad: 1, orden: 10, subtema: "1.2 Propiedades de los estimadores", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.3 Inferencia relacionada con la media
    {
        pregunta: "Para muestras grandes (n > 30), ¿qué distribución se utiliza para la inferencia de la media según el Teorema del Límite Central?",
        opciones: { A: "Distribución t de Student.", B: "Distribución Normal (Z).", C: "Distribución Chi-cuadrada.", D: "Distribución F." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si n es grande, la distribución de las medias muestrales se aproxima a una Normal, independientemente de la distribución original.",
        unidad: 1, orden: 11, subtema: "1.3 Inferencia relacionada con la media", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Para muestras pequeñas (n < 30) con varianza desconocida, ¿qué distribución se debe usar?",
        opciones: { A: "Normal Estándar (Z).", B: "t de Student.", C: "Binomial.", D: "Poisson." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La t de Student tiene 'colas más pesadas' para compensar la incertidumbre adicional de estimar la desviación estándar con pocos datos.",
        unidad: 1, orden: 12, subtema: "1.3 Inferencia relacionada con la media", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué se necesita para calcular el estadístico Z para la media?",
        opciones: { A: "Solo la media muestral.", B: "La media muestral, la media poblacional (hipotética), la desviación estándar y el tamaño de muestra.", C: "Dos varianzas.", D: "Una tabla de contingencia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La fórmula es Z = (x̄ - μ) / (σ / √n).",
        unidad: 1, orden: 13, subtema: "1.3 Inferencia relacionada con la media", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué pasa con el intervalo de confianza si aumentas el tamaño de la muestra (n)?",
        opciones: { A: "Se hace más ancho (menos preciso).", B: "Se hace más estrecho (más preciso).", C: "No cambia.", D: "Desaparece." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al dividir por la raíz de n, el error estándar disminuye, haciendo la estimación más precisa.",
        unidad: 1, orden: 14, subtema: "1.3 Inferencia relacionada con la media", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "En la distribución t de Student, ¿qué parámetro determina la forma de la curva?",
        opciones: { A: "La media.", B: "Los grados de libertad (n-1).", C: "La varianza.", D: "El valor p." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. A medida que los grados de libertad aumentan, la distribución t se parece cada vez más a la distribución Normal estándar.",
        unidad: 1, orden: 15, subtema: "1.3 Inferencia relacionada con la media", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.4 Inferencia relacionada con la proporción
    {
        pregunta: "¿Qué distribución se usa para aproximar la proporción muestral (p̂) en muestras grandes?",
        opciones: { A: "Normal.", B: "t de Student.", C: "Chi-cuadrada.", D: "Uniforme." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Aunque la proporción viene de una Binomial, para n grande se aproxima muy bien con una Normal.",
        unidad: 1, orden: 16, subtema: "1.4 Inferencia relacionada con la proporción", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Si quieres estimar qué porcentaje de usuarios prefiere el 'Modo Oscuro' en tu software, estás haciendo inferencia sobre...",
        opciones: { A: "Una media.", B: "Una varianza.", C: "Una proporción.", D: "Una diferencia." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una variable cualitativa binaria (Prefiere/No prefiere), por lo que se analiza el porcentaje o proporción.",
        unidad: 1, orden: 17, subtema: "1.4 Inferencia relacionada con la proporción", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "La condición `np ≥ 5` y `n(1-p) ≥ 5` se usa para verificar que...",
        opciones: { A: "La muestra es aleatoria.", B: "La aproximación Normal a la Binomial es válida.", C: "La varianza es constante.", D: "No hay sesgo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Asegura que la distribución no esté demasiado sesgada y que la curva de campana sea una buena aproximación.",
        unidad: 1, orden: 18, subtema: "1.4 Inferencia relacionada con la proporción", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Cuál es el estimador puntual de la proporción poblacional (P)?",
        opciones: { A: "x̄", B: "s", C: "p̂ (p-sombrero) = x/n", D: "μ" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el número de éxitos (x) dividido entre el tamaño de la muestra (n).",
        unidad: 1, orden: 19, subtema: "1.4 Inferencia relacionada con la proporción", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué estadístico de prueba se usa para probar una hipótesis sobre una proporción (ej. H0: p = 0.5)?",
        opciones: { A: "Z (Normal).", B: "t (Student).", C: "F (Fisher).", D: "Chi-cuadrada." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Se usa Z porque, bajo la hipótesis nula y con muestra grande, la distribución muestral es Normal.",
        unidad: 1, orden: 20, subtema: "1.4 Inferencia relacionada con la proporción", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.5 Inferencias relacionadas con la varianza
    {
        pregunta: "¿Qué distribución se utiliza para hacer inferencias sobre la varianza (σ²) de una población normal?",
        opciones: { A: "Normal.", B: "t de Student.", C: "Chi-cuadrada (χ²).", D: "F de Fisher." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La suma de cuadrados de variables normales estándar sigue una distribución Chi-cuadrada.",
        unidad: 1, orden: 21, subtema: "1.5 Inferencias relacionadas con la varianza", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "La distribución Chi-cuadrada es...",
        opciones: { A: "Simétrica y centrada en 0.", B: "Asimétrica positiva (solo valores positivos).", C: "Uniforme.", D: "Igual a la Normal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Como la varianza es un término al cuadrado, nunca puede ser negativa. La distribución empieza en 0 y tiene cola a la derecha.",
        unidad: 1, orden: 22, subtema: "1.5 Inferencias relacionadas con la varianza", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Por qué es importante hacer inferencia sobre la varianza en ingeniería?",
        opciones: { A: "Para saber el promedio.", B: "Para controlar la calidad y consistencia (ej. asegurar que las piezas fabricadas no varíen demasiado de tamaño).", C: "No es importante.", D: "Para contar datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La varianza mide la dispersión o el error. En procesos industriales o de software (latencia), la consistencia (baja varianza) es clave.",
        unidad: 1, orden: 23, subtema: "1.5 Inferencias relacionadas con la varianza", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Cuántos grados de libertad se usan para la prueba de varianza de una sola muestra?",
        opciones: { A: "n", B: "n - 1", C: "n - 2", D: "2n" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Al igual que con la t de Student, se pierde un grado de libertad al estimar la media muestral.",
        unidad: 1, orden: 24, subtema: "1.5 Inferencias relacionadas con la varianza", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Si el intervalo de confianza para la varianza incluye el 1, ¿qué significa?",
        opciones: { A: "Que la varianza es 1.", B: "Nada especial.", C: "Depende del contexto, pero generalmente se usa el 1 como referencia al comparar *dos* varianzas (cociente).", D: "Que la varianza es nula." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Para una sola varianza no es relevante. Pero al comparar dos (F-test), si el intervalo del cociente incluye el 1, las varianzas son iguales.",
        unidad: 1, orden: 25, subtema: "1.5 Inferencias relacionadas con la varianza", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.6 Inferencias relacionadas con la relación entre dos medias
    {
        pregunta: "Al comparar dos medias con muestras independientes y varianzas conocidas, ¿qué estadístico se usa?",
        opciones: { A: "Z", B: "t", C: "F", D: "Chi-cuadrada" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Si conocemos σ1 y σ2 (varianzas poblacionales), podemos usar la distribución Normal (Z).",
        unidad: 1, orden: 26, subtema: "1.6 Inferencias relacionadas con la relación entre dos medias", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Si comparas dos medias con varianzas desconocidas pero que se asumen iguales (homocedasticidad), se usa...",
        opciones: { A: "Una prueba Z.", B: "Una prueba t con varianza agrupada (pooled variance).", C: "Una prueba t con grados de libertad de Welch.", D: "Una prueba F." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se calcula un promedio ponderado de las varianzas muestrales para obtener una mejor estimación de la varianza común.",
        unidad: 1, orden: 27, subtema: "1.6 Inferencias relacionadas con la relación entre dos medias", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué prueba se usa para comparar el rendimiento promedio de dos algoritmos diferentes en dos grupos de computadoras distintos?",
        opciones: { A: "Prueba de una proporción.", B: "Diferencia de medias con muestras independientes.", C: "Muestras pareadas.", D: "Chi-cuadrada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son dos grupos distintos (independientes), y la variable de interés (tiempo/rendimiento) es cuantitativa (medias).",
        unidad: 1, orden: 28, subtema: "1.6 Inferencias relacionadas con la relación entre dos medias", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Si el intervalo de confianza para la diferencia de medias (μ1 - μ2) incluye el cero, ¿qué se concluye?",
        opciones: { A: "Que la media 1 es mayor.", B: "Que la media 2 es mayor.", C: "Que no hay evidencia suficiente para decir que las medias son diferentes.", D: "Que el estudio falló." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si la diferencia puede ser 0, entonces es posible que μ1 = μ2.",
        unidad: 1, orden: 29, subtema: "1.6 Inferencias relacionadas con la relación entre dos medias", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué suposición es clave para la prueba t de dos muestras?",
        opciones: { A: "Que las poblaciones son Normales (o n es grande).", B: "Que las varianzas son cero.", C: "Que las muestras son dependientes.", D: "Que los datos son cualitativos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La prueba t asume normalidad, aunque es robusta si el tamaño de muestra es grande (TLC).",
        unidad: 1, orden: 30, subtema: "1.6 Inferencias relacionadas con la relación entre dos medias", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.7 Diferencia de dos proporciones
    {
        pregunta: "¿Para qué sirve la prueba de diferencia de dos proporciones?",
        opciones: { A: "Comparar promedios.", B: "Comparar porcentajes o tasas entre dos grupos (ej. Tasa de error en Versión A vs Versión B).", C: "Comparar varianzas.", D: "Predecir el futuro." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la base del A/B Testing en software. Compara p1 vs p2.",
        unidad: 1, orden: 31, subtema: "1.7 Diferencia de dos proporciones", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "La distribución utilizada para probar la diferencia de proporciones (muestras grandes) es...",
        opciones: { A: "Chi-cuadrada.", B: "F de Fisher.", C: "Normal (Z).", D: "t de Student." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La diferencia de dos variables normales (aproximadas) sigue siendo normal.",
        unidad: 1, orden: 32, subtema: "1.7 Diferencia de dos proporciones", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Qué es la 'proporción combinada' (pooled proportion) p̂?",
        opciones: { A: "La suma de las proporciones.", B: "Un promedio ponderado de las proporciones de ambas muestras, usado bajo la asunción de H0 (p1=p2).", C: "La diferencia de las proporciones.", D: "El producto de las proporciones." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si asumimos que p1=p2, la mejor estimación de esa proporción común es combinar todos los éxitos de ambos grupos entre el total de observaciones.",
        unidad: 1, orden: 33, subtema: "1.7 Diferencia de dos proporciones", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Si en un test A/B, la versión A convirtió al 20% y la B al 22%, ¿qué prueba nos dice si esa diferencia es real?",
        opciones: { A: "Prueba de diferencia de medias.", B: "Prueba de diferencia de proporciones.", C: "ANOVA.", D: "Regresión lineal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Estamos comparando tasas (porcentajes), por lo que es un problema de proporciones.",
        unidad: 1, orden: 34, subtema: "1.7 Diferencia de dos proporciones", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "La hipótesis nula típica en una prueba de dos proporciones es...",
        opciones: { A: "p1 - p2 = 0", B: "p1 > p2", C: "p1 != p2", D: "p1 + p2 = 1" },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. H0 asume que no hay diferencia entre los grupos (p1 = p2, o p1 - p2 = 0).",
        unidad: 1, orden: 35, subtema: "1.7 Diferencia de dos proporciones", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.8 Inferencia para dos varianzas
    {
        pregunta: "¿Qué distribución se usa para comparar el cociente de dos varianzas?",
        opciones: { A: "Normal.", B: "t de Student.", C: "Chi-cuadrada.", D: "F de Fisher." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. La distribución F se define como el cociente de dos variables Chi-cuadrada independientes. Se usa para comparar varianzas.",
        unidad: 1, orden: 36, subtema: "1.8 Inferencia para dos varianzas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Si la prueba F da un valor cercano a 1, indica que...",
        opciones: { A: "Las varianzas son muy diferentes.", B: "Las varianzas son probablemente iguales.", C: "Las medias son iguales.", D: "Hay un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. F = s1² / s2². Si son iguales, el cociente es 1.",
        unidad: 1, orden: 37, subtema: "1.8 Inferencia para dos varianzas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Para qué sirve comparar dos varianzas antes de hacer una prueba t de medias?",
        opciones: { A: "No sirve para nada.", B: "Para decidir si usar la prueba t de varianzas iguales (pooled) o varianzas desiguales (Welch).", C: "Para calcular la media.", D: "Para rechazar la hipótesis." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un paso preliminar importante. La prueba de medias cambia su fórmula dependiendo de si las varianzas son homogéneas o no.",
        unidad: 1, orden: 38, subtema: "1.8 Inferencia para dos varianzas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "La distribución F depende de...",
        opciones: { A: "Un grado de libertad.", B: "Dos grados de libertad (uno del numerador y otro del denominador).", C: "La media.", D: "La desviación estándar." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se escribe como F(v1, v2), donde v1 = n1-1 y v2 = n2-1.",
        unidad: 1, orden: 39, subtema: "1.8 Inferencia para dos varianzas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Es la distribución F simétrica?",
        opciones: { A: "Sí, como la Normal.", B: "No, es asimétrica positiva (empieza en 0 y tiene cola a la derecha).", C: "Sí, como la t.", D: "Depende." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al ser un cociente de cuadrados, no puede ser negativa.",
        unidad: 1, orden: 40, subtema: "1.8 Inferencia para dos varianzas", tituloUnidad: "Métodos de inferencia estadística"
    },
    // 1.9 Prueba para la diferencia de medias con muestras pareadas
    {
        pregunta: "¿Qué son las 'muestras pareadas' (o dependientes)?",
        opciones: { A: "Dos grupos de personas diferentes.", B: "Datos donde cada observación en una muestra está emparejada o relacionada directamente con una observación en la otra (ej. 'Antes' y 'Después' en el mismo sujeto).", C: "Muestras aleatorias.", D: "Muestras de diferentes tamaños." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El ejemplo clásico es medir el rendimiento del MISMO programador antes y después de un curso.",
        unidad: 1, orden: 41, subtema: "1.9 Prueba para la diferencia de medias con muestras pareadas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "En una prueba pareada, ¿qué variable se analiza realmente?",
        opciones: { A: "La media del grupo 1.", B: "La media del grupo 2.", C: "La diferencia (d) entre cada par de observaciones (d = x1 - x2).", D: "La varianza global." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El problema de dos muestras se reduce a una prueba de una sola muestra sobre las *diferencias*.",
        unidad: 1, orden: 42, subtema: "1.9 Prueba para la diferencia de medias con muestras pareadas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Cuál es la ventaja de usar un diseño pareado en lugar de independiente?",
        opciones: { A: "Es más fácil calcular.", B: "Elimina la variabilidad externa debida a diferencias entre sujetos, aumentando la potencia estadística.", C: "Requiere más sujetos.", D: "No tiene ventaja." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Al comparar a un sujeto consigo mismo, eliminas el 'ruido' de que un sujeto sea naturalmente más rápido que otro. Solo mides el cambio.",
        unidad: 1, orden: 43, subtema: "1.9 Prueba para la diferencia de medias con muestras pareadas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "Si estás probando si un nuevo compilador mejora el tiempo de ejecución, ejecutando 10 programas diferentes con el compilador viejo y luego los MISMOS 10 con el nuevo, ¿qué prueba usas?",
        opciones: { A: "t de Student para muestras independientes.", B: "t de Student para muestras pareadas.", C: "Prueba Z de proporciones.", D: "ANOVA." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los datos están pareados por 'programa'. Comparas el tiempo del Programa 1 (Viejo) vs Programa 1 (Nuevo).",
        unidad: 1, orden: 44, subtema: "1.9 Prueba para la diferencia de medias con muestras pareadas", tituloUnidad: "Métodos de inferencia estadística"
    },
    {
        pregunta: "¿Cuántos grados de libertad tiene una prueba t pareada con n pares?",
        opciones: { A: "n", B: "2n - 2", C: "n - 1", D: "n + 1" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Como se analiza la muestra de diferencias, los grados de libertad son el número de diferencias (pares) menos 1.",
        unidad: 1, orden: 45, subtema: "1.9 Prueba para la diferencia de medias con muestras pareadas", tituloUnidad: "Métodos de inferencia estadística"
    },
    // --- UNIDAD 2: Regresión lineal simple ---
    // 2.1 Recta de mínimos cuadrados
    {
        pregunta: "¿Qué es la 'Regresión Lineal Simple'?",
        opciones: { A: "Un método para clasificar datos.", B: "Una técnica estadística para modelar la relación lineal entre una variable dependiente (Y) y una única variable independiente (X).", C: "Un cálculo de promedios.", D: "Una prueba de hipótesis para la media." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Busca encontrar la línea recta que mejor describe cómo cambia 'Y' cuando cambia 'X'.",
        unidad: 2, orden: 46, subtema: "2.1 Recta de mínimos cuadrados", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué significa el método de 'Mínimos Cuadrados'?",
        opciones: { A: "Elegir los números más pequeños.", B: "Un método para encontrar la recta que minimiza la suma de los cuadrados de las distancias verticales (errores) entre los puntos observados y la recta.", C: "Dividir el cuadrado de la media.", D: "Minimizar la varianza de X." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el criterio matemático estándar para decidir cuál es la 'mejor' línea de ajuste: la que comete el menor error cuadrático total.",
        unidad: 2, orden: 47, subtema: "2.1 Recta de mínimos cuadrados", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "En la ecuación de la recta `Y = β0 + β1*X + ε`, ¿qué representa `β1`?",
        opciones: { A: "La intersección con el eje Y.", B: "La pendiente de la recta (cuánto cambia Y por cada unidad que aumenta X).", C: "El error.", D: "El promedio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La pendiente indica la tasa de cambio. Si es positiva, la relación es directa; si es negativa, es inversa.",
        unidad: 2, orden: 48, subtema: "2.1 Recta de mínimos cuadrados", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "En la ecuación de regresión, ¿qué representa el término `ε` (épsilon)?",
        opciones: { A: "La pendiente.", B: "El error aleatorio o residual (la parte de Y que X no puede explicar).", C: "La media de Y.", D: "El número de datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El modelo asume que los datos reales no caerán exactamente en la línea recta debido a factores aleatorios no medidos (ruido).",
        unidad: 2, orden: 49, subtema: "2.1 Recta de mínimos cuadrados", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Cuál variable es la 'Variable Independiente' (o Predictora)?",
        opciones: { A: "La variable Y.", B: "El error.", C: "La variable X.", D: "La constante." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. X es la variable que controlamos o usamos para predecir el valor de la variable dependiente Y.",
        unidad: 2, orden: 50, subtema: "2.1 Recta de mínimos cuadrados", tituloUnidad: "Regresión lineal simple"
    },
    // 2.1.1 Estimación de los parámetros y significancia
    {
        pregunta: "Para estimar los parámetros poblacionales (β0 y β1), usamos los estimadores muestrales...",
        opciones: { A: "μ y σ.", B: "b0 (intersección) y b1 (pendiente).", C: "X y Y.", D: "z y t." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Calculamos b0 y b1 con los datos de la muestra para construir la ecuación de predicción Ŷ = b0 + b1*X.",
        unidad: 2, orden: 51, subtema: "2.1.1 Estimación de los parámetros y significancia", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "En el análisis de varianza (ANOVA) para regresión, si el Valor-P (P-value) es menor que 0.05, concluimos que...",
        opciones: { A: "El modelo NO es significativo.", B: "El modelo ES estadísticamente significativo (la regresión explica una parte importante de la variabilidad).", C: "La pendiente es cero.", D: "Los datos son incorrectos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un P-value bajo rechaza la hipótesis nula de que el modelo no sirve. Indica que la relación lineal es real.",
        unidad: 2, orden: 52, subtema: "2.1.1 Estimación de los parámetros y significancia", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué prueba estadística se usa para determinar la significancia individual de la pendiente (b1)?",
        opciones: { A: "Prueba Z.", B: "Prueba t de Student.", C: "Prueba Chi-cuadrada.", D: "No se prueba." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se usa una prueba t para ver si la pendiente b1 es significativamente diferente de cero.",
        unidad: 2, orden: 53, subtema: "2.1.1 Estimación de los parámetros y significancia", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué es un 'residuo' (e) en el contexto de la estimación?",
        opciones: { A: "El valor de X.", B: "La diferencia entre el valor real observado (y) y el valor predicho por la recta (ŷ).", C: "El promedio de Y.", D: "La varianza." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. `e = y - ŷ`. Es el error que comete el modelo en cada punto específico.",
        unidad: 2, orden: 54, subtema: "2.1.1 Estimación de los parámetros y significancia", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "Si la significancia del modelo es alta, ¿qué implica sobre la predicción?",
        opciones: { A: "Que el modelo es inútil.", B: "Que las predicciones serán siempre 100% exactas.", C: "Que el modelo es útil para predecir Y basado en X, mejor que usar solo el promedio.", D: "Que X y Y no tienen relación." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La significancia estadística valida que existe una relación lineal que aporta información predictiva.",
        unidad: 2, orden: 55, subtema: "2.1.1 Estimación de los parámetros y significancia", tituloUnidad: "Regresión lineal simple"
    },
    // 2.2 Coeficiente de correlación y determinación
    {
        pregunta: "¿Qué mide el Coeficiente de Correlación de Pearson (r)?",
        opciones: { A: "La causa y el efecto.", B: "La fuerza y dirección de la relación lineal entre dos variables cuantitativas.", C: "El porcentaje de error.", D: "La pendiente de la recta." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. `r` varía de -1 a +1. Mide qué tan fuerte se alinean los puntos en una recta.",
        unidad: 2, orden: 56, subtema: "2.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "Si r = -0.90, ¿qué tipo de relación existe?",
        opciones: { A: "Una relación lineal negativa (inversa) muy fuerte.", B: "Una relación positiva débil.", C: "No hay relación.", D: "Una relación perfecta positiva." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. El signo negativo indica que cuando X sube, Y baja. El valor cercano a 1 indica fuerza.",
        unidad: 2, orden: 57, subtema: "2.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué representa el Coeficiente de Determinación (R²)?",
        opciones: { A: "La raíz cuadrada de la varianza.", B: "La proporción (porcentaje) de la variabilidad total de Y que es explicada por el modelo de regresión (por X).", C: "El error estándar.", D: "La media de los datos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si R² = 0.80, significa que el 80% de las variaciones en Y se deben a X. Es una medida de la 'bondad de ajuste'.",
        unidad: 2, orden: 58, subtema: "2.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Cuál es la relación matemática entre r y R² en regresión simple?",
        opciones: { A: "R² es la raíz cuadrada de r.", B: "R² es el cuadrado del coeficiente de correlación r.", C: "Son valores independientes.", D: "R² = 1 - r." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. En regresión simple, elevar el coeficiente de correlación al cuadrado te da el coeficiente de determinación.",
        unidad: 2, orden: 59, subtema: "2.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "Si R² = 0, ¿qué indica sobre la línea de regresión?",
        opciones: { A: "Que pasa por todos los puntos.", B: "Que la línea es horizontal y X no ayuda en nada a predecir Y.", C: "Que la correlación es 1.", D: "Que hay un error de cálculo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Indica que el modelo no explica ninguna variabilidad; la mejor predicción sería simplemente usar el promedio de Y.",
        unidad: 2, orden: 60, subtema: "2.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal simple"
    },
    // 2.3 Predicción de nuevas observaciones
    {
        pregunta: "¿Cómo se realiza una 'predicción puntual' para un nuevo valor de X?",
        opciones: { A: "Adivinando.", B: "Sustituyendo el valor de X en la ecuación de regresión estimada (Ŷ = b0 + b1*X).", C: "Usando el promedio de Y.", D: "Mirando el gráfico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La recta de regresión es la herramienta de predicción.",
        unidad: 2, orden: 61, subtema: "2.3 Predicción de nuevas observaciones", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué es la 'interpolación' en regresión?",
        opciones: { A: "Predecir valores de Y para una X que está *dentro* del rango de los datos originales.", B: "Predecir valores fuera del rango.", C: "Borrar datos.", D: "Cambiar la fórmula." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es segura porque tenemos datos alrededor. Lo opuesto es la 'extrapolación' (predecir fuera del rango), que es riesgosa.",
        unidad: 2, orden: 62, subtema: "2.3 Predicción de nuevas observaciones", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Por qué es peligroso 'extrapolar' un modelo de regresión?",
        opciones: { A: "Porque la computadora se traba.", B: "Porque no podemos asegurar que la relación lineal se mantenga fuera del rango de datos observados.", C: "Porque R² disminuye.", D: "No es peligroso." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Por ejemplo, predecir el crecimiento de un niño a los 30 años basándose en datos de 0 a 10 años daría una altura imposible.",
        unidad: 2, orden: 63, subtema: "2.3 Predicción de nuevas observaciones", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué es un 'Intervalo de Predicción'?",
        opciones: { A: "Un rango para el promedio de Y.", B: "Un rango de valores donde esperamos que caiga una *observación individual futura* de Y para una X dada, con cierta probabilidad.", C: "El rango de X.", D: "El error estándar." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es más ancho que el intervalo de confianza de la media, porque debe tener en cuenta la variabilidad individual de los datos (el ruido ε).",
        unidad: 2, orden: 64, subtema: "2.3 Predicción de nuevas observaciones", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué afecta el ancho del intervalo de predicción?",
        opciones: { A: "Solo el tamaño de la muestra.", B: "El nivel de confianza, la dispersión de los datos (error estándar) y qué tan lejos está la X del promedio de las X.", C: "El color de la gráfica.", D: "La pendiente." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Las predicciones son más precisas cerca del centro de los datos (media de X) y se vuelven más inciertas (intervalo más ancho) en los extremos.",
        unidad: 2, orden: 65, subtema: "2.3 Predicción de nuevas observaciones", tituloUnidad: "Regresión lineal simple"
    },
    // 2.3.1 Inferencia acerca de la pendiente de la recta
    {
        pregunta: "Si en una prueba de hipótesis para la pendiente, no podemos rechazar H0: β1 = 0, significa que...",
        opciones: { A: "La pendiente es positiva.", B: "Existe una fuerte relación lineal.", C: "No hay evidencia de una relación lineal significativa entre X y Y.", D: "El modelo es perfecto." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si la pendiente podría ser 0, entonces cambios en X no producen cambios predecibles en Y, por lo tanto no hay regresión útil.",
        unidad: 2, orden: 66, subtema: "2.3.1 Inferencia acerca de la pendiente de la recta", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Cuál es la Hipótesis Alternativa (H1) típica para probar si existe relación lineal?",
        opciones: { A: "β1 = 0", B: "β1 ≠ 0 (La pendiente es diferente de cero).", C: "β0 = 0", D: "R² = 0" },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Queremos demostrar que la pendiente *no* es cero, es decir, que X sí afecta a Y.",
        unidad: 2, orden: 67, subtema: "2.3.1 Inferencia acerca de la pendiente de la recta", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "El 'Error Estándar de la Estimación' (Se) mide...",
        opciones: { A: "La desviación estándar de los valores de X.", B: "La dispersión promedio de los datos observados alrededor de la recta de regresión.", C: "El error del usuario.", D: "La pendiente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Indica qué tan lejos, en promedio, caen los puntos reales de la línea predicha.",
        unidad: 2, orden: 68, subtema: "2.3.1 Inferencia acerca de la pendiente de la recta", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué distribución se usa para construir intervalos de confianza para la pendiente?",
        opciones: { A: "Z Normal.", B: "t de Student con n-2 grados de libertad.", C: "Chi-cuadrada.", D: "F de Fisher." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se usa t porque la varianza del error es desconocida y debe estimarse. Se pierden 2 grados de libertad por estimar β0 y β1.",
        unidad: 2, orden: 69, subtema: "2.3.1 Inferencia acerca de la pendiente de la recta", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "Si el intervalo de confianza del 95% para la pendiente es [2.5, 4.8], ¿qué concluyes?",
        opciones: { A: "Que la pendiente podría ser 0.", B: "Que hay una relación positiva significativa entre X y Y (la pendiente es positiva y no incluye el 0).", C: "Que la relación es negativa.", D: "No se puede concluir nada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Como el intervalo no contiene el 0 y ambos límites son positivos, confirmamos con 95% de confianza que X aumenta a Y.",
        unidad: 2, orden: 70, subtema: "2.3.1 Inferencia acerca de la pendiente de la recta", tituloUnidad: "Regresión lineal simple"
    },
    // 2.4 Prueba de la normalidad del error
    {
        pregunta: "¿Cuál es un supuesto fundamental sobre los 'errores' (residuos) en la regresión lineal?",
        opciones: { A: "Que sean todos positivos.", B: "Que sigan una Distribución Normal con media 0.", C: "Que sean iguales a X.", D: "Que aumenten conforme aumenta X." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Para que las pruebas de hipótesis (t, F) sean válidas, los residuos deben distribuirse normalmente.",
        unidad: 2, orden: 71, subtema: "2.4 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué es la 'Homocedasticidad'?",
        opciones: { A: "Que los errores tienen varianza constante (la dispersión de los puntos alrededor de la recta es igual en todo el rango).", B: "Que los errores tienen varianza variable (forma de cono).", C: "Que los datos son normales.", D: "Que hay muchos datos." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un supuesto clave. Si la varianza cambia (heterocedasticidad), el modelo puede ser inválido.",
        unidad: 2, orden: 72, subtema: "2.4 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué herramienta gráfica se usa para verificar visualmente la normalidad de los residuos?",
        opciones: { A: "Diagrama de barras.", B: "Gráfico Q-Q (Quantile-Quantile) Normal.", C: "Gráfico de pastel.", D: "Mapa de calor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si los puntos en un Q-Q plot caen sobre una línea diagonal recta, los residuos son normales.",
        unidad: 2, orden: 73, subtema: "2.4 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "¿Qué prueba estadística formal se usa para verificar la normalidad de los residuos?",
        opciones: { A: "Prueba t.", B: "Prueba de Shapiro-Wilk o Kolmogorov-Smirnov.", C: "Prueba de Pearson.", D: "ANOVA." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Estas pruebas evalúan la hipótesis nula de que los datos provienen de una distribución normal.",
        unidad: 2, orden: 74, subtema: "2.4 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal simple"
    },
    {
        pregunta: "Si los residuos NO son normales, ¿qué consecuencia tiene?",
        opciones: { A: "La ecuación de la recta cambia.", B: "Los intervalos de confianza y las pruebas de significancia (valores P) pueden no ser confiables.", C: "No pasa nada.", D: "R² se vuelve 0." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La estimación de mínimos cuadrados (la línea) sigue siendo la mejor, pero la estadística inferencial (la confianza en esa línea) se rompe.",
        unidad: 2, orden: 75, subtema: "2.4 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal simple"
    },
    // --- UNIDAD 3: Regresión lineal múltiple ---
    // 3.1 Método de mínimos cuadrados (Estimación)
    {
        pregunta: "¿En qué se diferencia la Regresión Lineal Múltiple de la Simple?",
        opciones: { A: "La múltiple usa más datos de Y.", B: "La múltiple modela la relación entre una variable dependiente (Y) y *dos o más* variables independientes (X1, X2...)", C: "La múltiple no usa una línea recta.", D: "La simple es más precisa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La regresión múltiple extiende el concepto para predecir Y usando múltiples factores explicativos simultáneamente.",
        unidad: 3, orden: 76, subtema: "3.1 Método de mínimos cuadrados", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Cuál es la ecuación general de un modelo de regresión lineal múltiple?",
        opciones: { A: "Y = β0 + β1*X1", B: "Y = X^2 + C", C: "Y = β0 + β1*X1 + β2*X2 + ... + βk*Xk + ε", D: "Y = β0 * β1" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es una suma lineal donde cada variable independiente (X) tiene su propio coeficiente (β) que indica su peso en la predicción.",
        unidad: 3, orden: 77, subtema: "3.1 Método de mínimos cuadrados", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "En el modelo múltiple, ¿cómo se interpretan los coeficientes parciales de regresión (ej. β1)?",
        opciones: { A: "Es el cambio en Y por cada unidad que aumenta X1, *manteniendo constantes las demás variables independientes*.", B: "Es el promedio de X1.", C: "Es el cambio total en Y ignorando las otras variables.", D: "Es el error." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. La clave es 'ceteris paribus' (todo lo demás constante). Mide el efecto *aislado* de esa variable específica.",
        unidad: 3, orden: 78, subtema: "3.1 Método de mínimos cuadrados", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "El método de mínimos cuadrados en regresión múltiple busca minimizar...",
        opciones: { A: "La suma de los coeficientes.", B: "La suma de los cuadrados de los errores (SSE) entre los puntos observados y el *plano* (o hiperplano) de regresión.", C: "El número de variables.", D: "La varianza de X." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El concepto es el mismo que en la simple, pero en lugar de ajustar una línea en 2D, ajusta un plano en 3D (o hiperplano en n-dimensiones).",
        unidad: 3, orden: 79, subtema: "3.1 Método de mínimos cuadrados", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué es el 'plano de regresión'?",
        opciones: { A: "Un mapa.", B: "La representación geométrica del modelo cuando hay dos variables independientes (X1, X2) y una dependiente (Y).", C: "Una línea curva.", D: "Una tabla de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Con dos predictores, la solución ya no es una línea, sino una superficie plana en un espacio tridimensional.",
        unidad: 3, orden: 80, subtema: "3.1 Método de mínimos cuadrados", tituloUnidad: "Regresión lineal múltiple"
    },
    // 3.2 Coeficiente de correlación y determinación
    {
        pregunta: "¿Qué es el Coeficiente de Determinación Múltiple (R²)?",
        opciones: { A: "El promedio de las correlaciones.", B: "La proporción de la variación total de Y explicada por el *conjunto* de variables independientes del modelo.", C: "El error estándar.", D: "La suma de cuadrados." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Indica qué tan bien se ajusta el modelo globalmente. Un R² de 0.85 significa que el 85% de la variación de Y se explica por las X incluidas.",
        unidad: 3, orden: 81, subtema: "3.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Por qué se prefiere usar el 'R² Ajustado' en lugar del R² normal en regresión múltiple?",
        opciones: { A: "Porque es más fácil de calcular.", B: "Porque el R² normal *siempre* aumenta al agregar más variables (aunque sean basura), mientras que el Ajustado penaliza la complejidad innecesaria.", C: "Porque el R² ajustado siempre es 1.", D: "No hay diferencia." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El R² Ajustado es una métrica más honesta para comparar modelos con diferente número de variables.",
        unidad: 3, orden: 82, subtema: "3.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué es la 'Multicolinealidad'?",
        opciones: { A: "Tener muchas líneas.", B: "Un problema donde dos o más variables independientes están altamente correlacionadas entre sí, dificultando separar sus efectos individuales.", C: "Un buen ajuste del modelo.", D: "Tener muchas variables Y." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si X1 y X2 son casi iguales (ej. peso en kg y peso en libras), el modelo se confunde y los coeficientes se vuelven inestables.",
        unidad: 3, orden: 83, subtema: "3.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué indicador se usa para detectar la multicolinealidad?",
        opciones: { A: "El valor P.", B: "El VIF (Factor de Inflación de la Varianza).", C: "La media.", D: "La prueba t." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un VIF alto (generalmente > 5 o 10) indica que una variable independiente es redundante porque está correlacionada con otras.",
        unidad: 3, orden: 84, subtema: "3.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "Si agregas una variable irrelevante al modelo, ¿qué pasa con el R² Ajustado?",
        opciones: { A: "Aumenta.", B: "Disminuye (o se mantiene igual).", C: "Se vuelve cero.", D: "Se vuelve 1." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Como la variable no explica varianza nueva pero sí consume un grado de libertad, la penalización hace que el R² Ajustado baje.",
        unidad: 3, orden: 85, subtema: "3.2 Coeficiente de correlación y determinación", tituloUnidad: "Regresión lineal múltiple"
    },
    // 3.3 Regresión lineal múltiple en notación matricial
    {
        pregunta: "¿Por qué se usa notación matricial en regresión múltiple?",
        opciones: { A: "Para complicarlo.", B: "Porque permite representar y resolver el sistema de ecuaciones para 'k' variables de forma compacta y eficiente.", C: "Porque las computadoras solo entienden matrices.", D: "Solo se usa en álgebra." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Escribir `Y = Xβ + ε` es mucho más limpio que escribir el sistema de 'n' ecuaciones.",
        unidad: 3, orden: 86, subtema: "3.3 Regresión lineal múltiple en notación matricial", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "En la ecuación matricial `Y = Xβ + ε`, ¿qué es la matriz `X`?",
        opciones: { A: "La matriz de resultados.", B: "La matriz de diseño, que contiene los datos de todas las variables independientes (con una columna de 1s para la intersección).", C: "La matriz de errores.", D: "La matriz de coeficientes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una matriz de dimensión n x (k+1) que organiza todos los datos de entrada.",
        unidad: 3, orden: 87, subtema: "3.3 Regresión lineal múltiple en notación matricial", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Cuál es la fórmula matricial para encontrar el vector de coeficientes `b` (estimadores de β)?",
        opciones: { A: "b = Y / X", B: "b = (X'X)⁻¹ X'Y", C: "b = X'Y", D: "b = (XY)⁻¹" },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es la 'Ecuación Normal' en forma matricial: (X Transpuesta por X) Inversa, por X Transpuesta por Y.",
        unidad: 3, orden: 88, subtema: "3.3 Regresión lineal múltiple en notación matricial", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "Para que la solución matricial `b = (X'X)⁻¹ X'Y` funcione, es necesario que...",
        opciones: { A: "La matriz (X'X) sea invertible (no singular).", B: "La matriz sea cuadrada.", C: "Todos los datos sean positivos.", D: "Y sea cero." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Si hay multicolinealidad perfecta, (X'X) no tiene inversa y el sistema no se puede resolver.",
        unidad: 3, orden: 89, subtema: "3.3 Regresión lineal múltiple en notación matricial", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué dimensión tiene el vector `β` si hay 3 variables independientes?",
        opciones: { A: "3 x 1", B: "4 x 1 (b0, b1, b2, b3)", C: "1 x 1", D: "n x 1" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Incluye los 3 coeficientes de las variables más el término de intersección (el intercepto b0).",
        unidad: 3, orden: 90, subtema: "3.3 Regresión lineal múltiple en notación matricial", tituloUnidad: "Regresión lineal múltiple"
    },
    // 3.4 Matriz de varianzas y covarianzas
    {
        pregunta: "¿Qué es la 'Matriz de Varianzas-Covarianzas' de los estimadores?",
        opciones: { A: "Una matriz que contiene los errores estándar de los coeficientes y cómo se relacionan entre sí.", B: "La varianza de los datos originales.", C: "Una matriz de ceros.", D: "La matriz X." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es fundamental para hacer inferencia. La diagonal principal contiene las varianzas de cada `bi`.",
        unidad: 3, orden: 91, subtema: "3.4 Matriz de varianzas y covarianzas", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué elementos se encuentran en la diagonal principal de esta matriz?",
        opciones: { A: "Las covarianzas.", B: "Las varianzas de los coeficientes de regresión (Var(bi)).", C: "Los coeficientes de correlación.", D: "Los valores de Y." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La raíz cuadrada de estos valores diagonales nos da el 'Error Estándar' de cada coeficiente, usado para las pruebas t.",
        unidad: 3, orden: 92, subtema: "3.4 Matriz de varianzas y covarianzas", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué indican los elementos fuera de la diagonal (off-diagonal)?",
        opciones: { A: "Las covarianzas entre los coeficientes (ej. Cov(b1, b2)).", B: "Errores.", C: "Valores nulos.", D: "La media." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Indican si las estimaciones de los coeficientes están relacionadas (si una sube, la otra tiende a subir/bajar).",
        unidad: 3, orden: 93, subtema: "3.4 Matriz de varianzas y covarianzas", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "La fórmula para la matriz de varianzas-covarianzas es `σ²(X'X)⁻¹`. ¿Qué es `σ²`?",
        opciones: { A: "La varianza de la variable X.", B: "La varianza del error (MSE - Mean Squared Error).", C: "El R cuadrado.", D: "La media de Y." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es la estimación de la varianza del 'ruido' o error del modelo.",
        unidad: 3, orden: 94, subtema: "3.4 Matriz de varianzas y covarianzas", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Para qué sirve esta matriz en la práctica?",
        opciones: { A: "Para graficar la recta.", B: "Para construir intervalos de confianza y realizar pruebas de hipótesis sobre los coeficientes.", C: "Para recolectar datos.", D: "Para eliminar outliers." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sin esta matriz, no podríamos saber si un coeficiente es estadísticamente significativo.",
        unidad: 3, orden: 95, subtema: "3.4 Matriz de varianzas y covarianzas", tituloUnidad: "Regresión lineal múltiple"
    },
    // 3.5 Inferencias con el modelo de regresión lineal
    {
        pregunta: "¿Qué evalúa la 'Prueba F Global' (ANOVA) en regresión múltiple?",
        opciones: { A: "Si el modelo en su conjunto es significativo (al menos una X sirve para predecir Y).", B: "Si la intersección es cero.", C: "Si todas las variables son inútiles.", D: "Si los datos son normales." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La H0 es que *todos* los coeficientes (β1, β2...) son cero. Si se rechaza, al menos uno es diferente de cero.",
        unidad: 3, orden: 96, subtema: "3.5 Inferencias con el modelo de regresión lineal", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué evalúan las 'Pruebas t Individuales' para cada coeficiente?",
        opciones: { A: "Si el modelo global sirve.", B: "Si una variable específica (Xi) aporta información significativa al modelo, dado que las otras variables ya están presentes.", C: "Si la variable es normal.", D: "Si la variable es positiva." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Evalúa la contribución *marginal* de cada variable. Una variable puede ser importante sola, pero no significativa si otra variable correlacionada ya está en el modelo.",
        unidad: 3, orden: 97, subtema: "3.5 Inferencias con el modelo de regresión lineal", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "Si la Prueba F es significativa pero ninguna prueba t individual lo es, es un síntoma clásico de...",
        opciones: { A: "Un modelo perfecto.", B: "Multicolinealidad severa.", C: "Falta de datos.", D: "Errores de cálculo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Las variables en conjunto explican Y, pero como están tan correlacionadas entre sí, el modelo no puede distinguir *cuál* es la responsable, inflando los errores estándar.",
        unidad: 3, orden: 98, subtema: "3.5 Inferencias con el modelo de regresión lineal", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué son las 'Variables Dummy' (ficticias)?",
        opciones: { A: "Variables tontas.", B: "Variables usadas para incluir datos cualitativos (categóricos) en el modelo de regresión (0 o 1).", C: "Variables de error.", D: "Variables continuas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Permiten usar regresión múltiple con categorías como 'Género' o 'Tipo de Software'.",
        unidad: 3, orden: 99, subtema: "3.5 Inferencias con el modelo de regresión lineal", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué significa un coeficiente β negativo en regresión múltiple?",
        opciones: { A: "Error de cálculo.", B: "Relación inversa: cuando esa X aumenta (manteniendo las otras constantes), Y disminuye.", C: "Relación directa.", D: "Que la variable debe eliminarse." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Igual que en regresión simple, el signo indica la dirección del efecto.",
        unidad: 3, orden: 100, subtema: "3.5 Inferencias con el modelo de regresión lineal", tituloUnidad: "Regresión lineal múltiple"
    },
    // 3.6 Prueba de la normalidad del error
    {
        pregunta: "¿Por qué es importante que los errores (residuos) sigan una distribución normal?",
        opciones: { A: "Para que la ecuación se vea bonita.", B: "Para que las pruebas de hipótesis (t y F) y los intervalos de confianza sean válidos.", C: "Para calcular la media.", D: "No es importante." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El método de mínimos cuadrados no requiere normalidad para estimar la línea, pero la *inferencia* estadística sí la asume.",
        unidad: 3, orden: 101, subtema: "3.6 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué gráfico se usa para inspeccionar los residuos?",
        opciones: { A: "Gráfico de residuos contra valores ajustados (predichos).", B: "Gráfico circular.", C: "Gráfico de barras de X.", D: "Mapa." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Este gráfico ayuda a detectar patrones no lineales, heterocedasticidad (forma de cono) o valores atípicos.",
        unidad: 3, orden: 102, subtema: "3.6 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué son los 'Outliers' (valores atípicos) y cómo afectan la regresión?",
        opciones: { A: "Son datos normales.", B: "Puntos de datos extremos que pueden 'jalar' la línea de regresión desproporcionadamente, sesgando el modelo.", C: "Errores de tipeo que no importan.", D: "Variables extra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mínimos cuadrados es muy sensible a outliers porque eleva los errores al cuadrado, penalizando mucho los errores grandes.",
        unidad: 3, orden: 103, subtema: "3.6 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "¿Qué es la 'Autocorrelación' de los errores?",
        opciones: { A: "Cuando los errores se corrigen solos.", B: "Cuando los residuos no son independientes (el error de hoy depende del error de ayer), común en series de tiempo.", C: "Cuando los errores son normales.", D: "Cuando R² es alto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Viola el supuesto de independencia. Se detecta con la prueba de Durbin-Watson.",
        unidad: 3, orden: 104, subtema: "3.6 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal múltiple"
    },
    {
        pregunta: "Para validar completamente un modelo de regresión múltiple, se debe verificar:",
        opciones: { A: "Solo el R².", B: "Linealidad, Normalidad de residuos, Homocedasticidad, Independencia y ausencia de Multicolinealidad.", C: "Que tenga muchas variables.", D: "Que los datos sean positivos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Estos son los supuestos clave (LINE + Multicolinealidad) para asegurar que el modelo sea robusto y confiable.",
        unidad: 3, orden: 105, subtema: "3.6 Prueba de la normalidad del error", tituloUnidad: "Regresión lineal múltiple"
    },
    // --- UNIDAD 4: Pruebas de bondad de ajuste y análisis de varianza ---
    // 4.1 Tablas de contingencia
    {
        pregunta: "¿Para qué sirve una 'Tabla de Contingencia' (o tablas cruzadas)?",
        opciones: { A: "Para listar variables continuas.", B: "Para analizar la relación entre dos o más variables categóricas (cualitativas), mostrando la frecuencia de cada combinación.", C: "Para calcular la media.", D: "Para hacer regresión lineal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Organiza los datos en filas y columnas (ej. Género vs. Preferencia de Software) para ver si están relacionados.",
        unidad: 4, orden: 106, subtema: "4.1 Tablas de contingencia", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "En una tabla de contingencia, ¿qué es la 'frecuencia esperada'?",
        opciones: { A: "El dato real observado.", B: "El valor que deberíamos observar si las variables fueran totalmente independientes.", C: "El promedio de la tabla.", D: "Un error de cálculo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se calcula como (Total Fila * Total Columna) / Gran Total. Es la base para calcular el estadístico Chi-cuadrado.",
        unidad: 4, orden: 107, subtema: "4.1 Tablas de contingencia", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué es la 'probabilidad condicional' en este contexto?",
        opciones: { A: "La probabilidad de que ocurra un evento A, dado que ya ocurrió un evento B.", B: "La probabilidad de que ocurra A o B.", C: "La suma de probabilidades.", D: "Una probabilidad negativa." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Se lee P(A|B). Las tablas de contingencia son herramientas excelentes para calcular estas probabilidades directamente.",
        unidad: 4, orden: 108, subtema: "4.1 Tablas de contingencia", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué son las 'frecuencias marginales'?",
        opciones: { A: "Los errores.", B: "Los totales de las filas y de las columnas (que están en los márgenes de la tabla).", C: "Los datos del centro de la tabla.", D: "Las probabilidades." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Representan la distribución de frecuencia de cada variable por separado, ignorando a la otra.",
        unidad: 4, orden: 109, subtema: "4.1 Tablas de contingencia", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "Si dos variables son independientes, la probabilidad conjunta P(A y B) es igual a...",
        opciones: { A: "P(A) + P(B)", B: "P(A) * P(B)", C: "P(A) / P(B)", D: "0" },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Esta es la definición matemática de independencia. Si no se cumple en la tabla, hay asociación entre las variables.",
        unidad: 4, orden: 110, subtema: "4.1 Tablas de contingencia", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    // 4.2 Pruebas de bondad de ajuste (Chi-cuadrada)
    {
        pregunta: "¿Cuál es el objetivo de una 'Prueba de Bondad de Ajuste'?",
        opciones: { A: "Ver si la ropa te queda bien.", B: "Determinar si una muestra de datos se ajusta a una distribución teórica específica (ej. ¿mis datos siguen una distribución Normal?).", C: "Ajustar la recta de regresión.", D: "Comparar dos medias." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Compara lo 'Observado' vs. lo 'Esperado' bajo una distribución teórica para ver si coinciden.",
        unidad: 4, orden: 111, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué estadístico se usa en la Prueba de Independencia de dos variables categóricas?",
        opciones: { A: "t de Student.", B: "F de Fisher.", C: "Chi-cuadrada (χ²) de Pearson.", D: "Z normal." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La prueba Chi-cuadrada suma las diferencias cuadradas estandarizadas entre frecuencias observadas y esperadas.",
        unidad: 4, orden: 112, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "En una prueba de independencia Chi-cuadrada, la Hipótesis Nula (H0) afirma que...",
        opciones: { A: "Las variables son dependientes.", B: "Las variables son independientes (no hay relación entre ellas).", C: "Las medias son iguales.", D: "La varianza es cero." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Asumimos independencia. Si el valor p es bajo, rechazamos H0 y concluimos que sí hay relación (dependencia).",
        unidad: 4, orden: 113, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué requisito deben cumplir las frecuencias esperadas para usar Chi-cuadrada?",
        opciones: { A: "Ser mayores a 5 (generalmente).", B: "Ser números enteros.", C: "Ser negativas.", D: "Ser iguales a las observadas." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Si las frecuencias esperadas son muy pequeñas (< 5), la aproximación Chi-cuadrada no es fiable y se deben usar pruebas exactas (como Fisher).",
        unidad: 4, orden: 114, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Los grados de libertad en una tabla de contingencia (r filas, c columnas) son...?",
        opciones: { A: "r + c", B: "r * c", C: "(r - 1) * (c - 1)", D: "n - 1" },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Es el número de celdas que puedes llenar libremente dado que los totales marginales están fijos.",
        unidad: 4, orden: 115, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    // 4.2.3 - 4.2.5 Pruebas de Normalidad (K-S, A-D, S-W)
    {
        pregunta: "¿Para qué sirven las pruebas de Kolmogorov-Smirnov, Anderson-Darling y Shapiro-Wilk?",
        opciones: { A: "Para probar si dos medias son iguales.", B: "Específicamente para probar si un conjunto de datos proviene de una Distribución Normal.", C: "Para análisis de varianza.", D: "Para regresión." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son pruebas formales de normalidad, un requisito clave para muchas otras pruebas estadísticas (como la prueba t o ANOVA).",
        unidad: 4, orden: 116, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Cuál de estas pruebas es considerada la más potente para muestras pequeñas (n < 50)?",
        opciones: { A: "Kolmogorov-Smirnov.", B: "Shapiro-Wilk.", C: "Chi-cuadrada.", D: "Prueba Z." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Shapiro-Wilk es generalmente preferida por su mayor potencia para detectar desviaciones de la normalidad en muestras pequeñas.",
        unidad: 4, orden: 117, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "La prueba de Anderson-Darling es una modificación de Kolmogorov-Smirnov que...",
        opciones: { A: "Es menos precisa.", B: "Da más peso a las colas de la distribución (valores extremos).", C: "Solo sirve para la distribución Poisson.", D: "No requiere datos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. K-S es menos sensible en los extremos; A-D corrige esto, siendo mejor para detectar problemas en las colas.",
        unidad: 4, orden: 118, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "En una prueba de normalidad, si P-value < 0.05, ¿qué concluimos?",
        opciones: { A: "Que los datos SON normales.", B: "Que los datos NO siguen una distribución normal (rechazamos H0).", C: "Que la prueba falló.", D: "Que la media es cero." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La H0 es 'los datos son normales'. Un P bajo rechaza la normalidad. (Es al revés de lo que uno a veces espera intuitivamente).",
        unidad: 4, orden: 119, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué son las 'Pruebas No Paramétricas'?",
        opciones: { A: "Pruebas que no usan números.", B: "Técnicas estadísticas que no asumen una distribución específica (como la Normal) para los datos.", C: "Pruebas muy precisas.", D: "Pruebas sin parámetros." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si tus datos fallan la prueba de normalidad (S-W, K-S), debes usar pruebas no paramétricas (ej. Mann-Whitney en lugar de prueba t).",
        unidad: 4, orden: 120, subtema: "4.2 Pruebas de bondad ajuste", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    // 4.3 Análisis de varianza (ANOVA)
    {
        pregunta: "¿Cuál es el objetivo del ANOVA (Analysis of Variance)?",
        opciones: { A: "Analizar una sola varianza.", B: "Comparar las medias de *tres o más* grupos para ver si al menos una es diferente.", C: "Comparar dos medias (para eso es la prueba t).", D: "Hacer regresión." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Aunque se llama 'Análisis de Varianza', se usa para probar hipótesis sobre medias de múltiples grupos.",
        unidad: 4, orden: 121, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Por qué no hacer simplemente muchas pruebas t para comparar varios grupos par a par?",
        opciones: { A: "Es mucho trabajo.", B: "Aumenta drásticamente el error Tipo I (probabilidad de encontrar falsos positivos).", C: "La prueba t es inexacta.", D: "ANOVA es más viejo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Cada prueba t tiene un riesgo de error del 5%. Si haces 10 pruebas, el riesgo acumulado se dispara. ANOVA mantiene el riesgo controlado.",
        unidad: 4, orden: 122, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "En ANOVA, ¿qué compara el estadístico F?",
        opciones: { A: "La media contra la mediana.", B: "La varianza *entre* los grupos (debida al tratamiento) contra la varianza *dentro* de los grupos (debida al error).", C: "La suma de los datos.", D: "El número de grupos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si la varianza 'entre' grupos es mucho mayor que la varianza 'dentro' (ruido), entonces los grupos son realmente diferentes.",
        unidad: 4, orden: 123, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Cuál es la Hipótesis Nula (H0) de un ANOVA de un solo factor?",
        opciones: { A: "Todas las medias son diferentes.", B: "μ1 = μ2 = μ3 = ... = μk (Todas las medias son iguales).", C: "Al menos una media es diferente.", D: "Las varianzas son iguales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. H0 asume que el factor no tiene efecto y todos los grupos son iguales.",
        unidad: 4, orden: 124, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "Si el ANOVA rechaza H0 (P < 0.05), ¿sabemos qué grupo es diferente?",
        opciones: { A: "Sí, el ANOVA nos dice exactamente cuál.", B: "No, solo nos dice que *al menos uno* es diferente; se requieren pruebas 'Post-hoc' para saber cuál.", C: "Significa que todos son diferentes.", D: "Significa que el experimento falló." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El ANOVA es una prueba global. Para detalles específicos (ej. Grupo A vs Grupo B), necesitas Tukey, Bonferroni, etc.",
        unidad: 4, orden: 125, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    // 4.3.3 - 4.3.4 Diseños Experimentales (Bloques y Factorial)
    {
        pregunta: "¿Qué es un 'Diseño de bloques completamente aleatorizados'?",
        opciones: { A: "Un diseño aleatorio simple.", B: "Un diseño donde se agrupan las unidades experimentales en 'bloques' homogéneos para reducir la variabilidad de una fuente de ruido conocida.", C: "Un diseño de construcción.", D: "Usar bloques de cemento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ej: Si pruebas software en diferentes PCs, 'Tipo de PC' puede ser un bloque para aislar su efecto del rendimiento del software.",
        unidad: 4, orden: 126, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué permite analizar un 'Diseño Factorial' (ANOVA de dos vías o más)?",
        opciones: { A: "Solo un factor a la vez.", B: "El efecto de dos o más factores simultáneamente y, crucialmente, la *interacción* entre ellos.", C: "Factoriales matemáticos (!).", D: "Solo datos cualitativos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Permite ver si el efecto de un factor (ej. Memoria RAM) depende del nivel de otro factor (ej. Velocidad de CPU).",
        unidad: 4, orden: 127, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué es una 'interacción' entre factores en un diseño factorial?",
        opciones: { A: "Cuando los factores se hablan.", B: "Cuando el efecto de un factor sobre la variable dependiente cambia según el nivel del otro factor.", C: "La suma de los efectos.", D: "Un error experimental." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Ej: La 'Medicina A' funciona mejor que la 'B' en hombres, pero peor en mujeres. Hay interacción entre 'Medicina' y 'Sexo'.",
        unidad: 4, orden: 128, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Qué son las 'pruebas de rangos múltiples' o 'Post-hoc' (ej. Tukey, Scheffé)?",
        opciones: { A: "Pruebas que se hacen antes del experimento.", B: "Pruebas que se realizan *después* de que un ANOVA resulta significativo para determinar qué pares de medias difieren específicamente.", C: "Pruebas de normalidad.", D: "Pruebas de hardware." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son necesarias para completar el análisis cuando hay más de 2 grupos.",
        unidad: 4, orden: 129, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
    {
        pregunta: "¿Cuál es la ventaja de usar un diseño factorial sobre mover un factor a la vez (OFAT)?",
        opciones: { A: "Es más fácil.", B: "Es más eficiente (requiere menos datos para la misma precisión) y permite detectar interacciones que OFAT no puede ver.", C: "No requiere estadística.", D: "Es más barato." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Cambiar una cosa a la vez es ineficiente y ciego a las interacciones complejas de los sistemas reales.",
        unidad: 4, orden: 130, subtema: "4.3 Análisis de varianza", tituloUnidad: "Pruebas de bondad de ajuste y análisis de varianza"
    },
];