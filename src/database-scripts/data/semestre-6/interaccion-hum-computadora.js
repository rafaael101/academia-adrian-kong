// --- I. IDS Y NOMBRES DE CURSOS ---
export const ID_INTERACCION_HUMANO_COMPUTADORA = "interaccion-hum-computadora";

// --- 🤖 PREGUNTAS DE ADMINISTRACIÓN DE SISTEMAS OPERATIVOS ---
export const preguntasInteraccionHumanoComputadora = [
    // --- UNIDAD 1: Psicología de la Interacción Humano – Computadora ---
    // 1.1. Proceso cognitivo humano
    {
        pregunta: "¿Por qué es importante entender el 'Proceso Cognitivo Humano' en HCI?",
        opciones: { A: "Para programar el cerebro.", B: "Porque las limitaciones de la memoria, atención y percepción del usuario determinan cómo deben diseñarse las interfaces para ser usables.", C: "Para reemplazar a los humanos con IA.", D: "Para hacer el software más rápido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si diseñamos una interfaz que exige recordar 20 cosas a la vez, fallará porque la memoria de trabajo humana es limitada (7 ± 2 elementos).",
        unidad: 1, orden: 1, subtema: "1.1. Proceso cognitivo humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es la 'Carga Cognitiva' en una interfaz?",
        opciones: { A: "El peso del monitor.", B: "La cantidad de esfuerzo mental necesario para utilizar el sistema.", C: "La velocidad de descarga.", D: "El número de imágenes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un buen diseño busca minimizar la carga cognitiva, haciendo que las tareas sean intuitivas y no requieran un esfuerzo de pensamiento excesivo.",
        unidad: 1, orden: 2, subtema: "1.1. Proceso cognitivo humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué papel juega la 'Atención' en la interacción?",
        opciones: { A: "El usuario siempre presta atención a todo.", B: "La atención es un recurso limitado; el diseño debe guiarla hacia lo importante y evitar distracciones innecesarias.", C: "No es relevante.", D: "El software debe exigir atención total siempre." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Elementos parpadeantes o desordenados pueden fragmentar la atención y provocar errores.",
        unidad: 1, orden: 3, subtema: "1.1. Proceso cognitivo humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es un 'Modelo Mental'?",
        opciones: { A: "Un diagrama UML.", B: "La representación interna que el usuario construye en su mente sobre cómo funciona el sistema, basada en su experiencia previa.", C: "El código fuente.", D: "Un diseño 3D." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si el modelo mental del usuario difiere del modelo conceptual del diseño (ej. cree que arrastrar un archivo lo borra en lugar de moverlo), habrá problemas de usabilidad.",
        unidad: 1, orden: 4, subtema: "1.1. Proceso cognitivo humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "En términos de percepción visual, ¿qué principio psicológico explica por qué agrupamos elementos cercanos como si fueran una unidad?",
        opciones: { A: "Leyes de la Gestalt (Proximidad).", B: "Ley de Moore.", C: "Ley de Murphy.", D: "Teoría del Color." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La psicología de la Gestalt define cómo percibimos patrones. La proximidad indica que objetos cercanos están relacionados.",
        unidad: 1, orden: 5, subtema: "1.1. Proceso cognitivo humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    // 1.2. Proceso de aprendizaje humano
    {
        pregunta: "¿Qué es el aprendizaje 'por exploración' en el uso de software?",
        opciones: { A: "Leer el manual completo antes de usarlo.", B: "Aprender a usar el sistema interactuando con él, probando opciones y viendo qué pasa ('Learning by doing').", C: "Tomar un curso.", D: "Memorizar comandos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La mayoría de los usuarios prefieren explorar. Un sistema seguro permite 'deshacer' (undo) para fomentar este aprendizaje sin miedo a errores.",
        unidad: 1, orden: 6, subtema: "1.2. Proceso de aprendizaje humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es la 'Transferencia de Aprendizaje' positiva?",
        opciones: { A: "Copiar archivos.", B: "Cuando el conocimiento previo de otros sistemas ayuda a aprender a usar el nuevo sistema más rápido (ej. Ctrl+C siempre es copiar).", C: "Olvidar cómo usar algo.", D: "Enseñar a otro usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Aprovechar las convenciones estándar facilita la transferencia positiva.",
        unidad: 1, orden: 7, subtema: "1.2. Proceso de aprendizaje humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es el 'Andamiaje' (Scaffolding) en una interfaz?",
        opciones: { A: "Construir el código.", B: "Proporcionar ayudas temporales (tooltips, guías, tutoriales) que asisten al usuario novato y pueden retirarse o ignorarse a medida que se vuelve experto.", C: "Un error de diseño.", D: "Bloquear funciones." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Apoya el proceso de aprendizaje gradual sin abrumar al usuario.",
        unidad: 1, orden: 8, subtema: "1.2. Proceso de aprendizaje humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Cómo afecta la retroalimentación (feedback) al aprendizaje del usuario?",
        opciones: { A: "No afecta.", B: "La retroalimentación inmediata y clara confirma si una acción fue correcta o errónea, reforzando el aprendizaje.", C: "Confunde al usuario.", D: "Hace el sistema lento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sin feedback (ej. un botón que no parece hundirse al hacer clic), el usuario no sabe si aprendió la acción correcta.",
        unidad: 1, orden: 9, subtema: "1.2. Proceso de aprendizaje humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es la 'Ceguera al cambio' en el aprendizaje de interfaces?",
        opciones: { A: "No ver el monitor.", B: "La incapacidad de notar cambios visuales en la interfaz si ocurren durante una interrupción o parpadeo, o si no están donde se centra la atención.", C: "Quedarse ciego por el brillo.", D: "No querer aprender." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El diseño debe resaltar los cambios importantes para que el usuario aprenda que el estado del sistema ha cambiado.",
        unidad: 1, orden: 10, subtema: "1.2. Proceso de aprendizaje humano", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    // 1.3. Artefactos cognitivos
    {
        pregunta: "¿Qué es un 'Artefacto Cognitivo' (definición de Donald Norman)?",
        opciones: { A: "Un implante cerebral.", B: "Una herramienta artificial (física o digital) diseñada para mantener, mostrar o manipular información y ayudar a la inteligencia humana.", C: "Un error de pensamiento.", D: "Un videojuego." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ejemplos: una lista de tareas, una calculadora, un calendario, un icono de notificación.",
        unidad: 1, orden: 11, subtema: "1.3. Artefactos cognitivos", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Cómo actúa una interfaz gráfica como artefacto cognitivo?",
        opciones: { A: "No actúa.", B: "Externaliza la memoria y el procesamiento, permitiendo al usuario manipular representaciones visuales en lugar de recordar comandos abstractos.", C: "Hace pensar más al usuario.", D: "Reemplaza al cerebro." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Reduce la carga de la 'memoria interna' del usuario pasándola a la 'memoria externa' (la pantalla).",
        unidad: 1, orden: 12, subtema: "1.3. Artefactos cognitivos", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "Una lista de pendientes (To-Do list) en una app es un artefacto cognitivo porque...",
        opciones: { A: "Es bonita.", B: "Amplifica la capacidad de memoria prospectiva del usuario (recordar hacer algo en el futuro).", C: "Es difícil de usar.", D: "Consume batería." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Nos permite 'olvidar' la tarea temporalmente sabiendo que el artefacto la recordará por nosotros.",
        unidad: 1, orden: 13, subtema: "1.3. Artefactos cognitivos", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es la 'Cognición Distribuida'?",
        opciones: { A: "Tener la mente dispersa.", B: "La idea de que el conocimiento no está solo en la cabeza del usuario, sino distribuido entre el usuario, sus herramientas (artefactos) y el entorno.", C: "Computación en la nube.", D: "Redes sociales." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un piloto no vuela el avión solo con su mente; piensa *con* la cabina y sus instrumentos.",
        unidad: 1, orden: 14, subtema: "1.3. Artefactos cognitivos", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "Un mal artefacto cognitivo es aquel que...",
        opciones: { A: "Es barato.", B: "Aumenta la carga de trabajo mental en lugar de reducirla (ej. requiere recordar pasos complejos sin pistas visuales).", C: "Es digital.", D: "Es físico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si la herramienta te hace trabajar más para usarla que para resolver el problema, falla como ayuda cognitiva.",
        unidad: 1, orden: 15, subtema: "1.3. Artefactos cognitivos", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    // 1.4. Curvas de aprendizaje en uso del software
    {
        pregunta: "¿Qué representa una 'Curva de Aprendizaje'?",
        opciones: { A: "Una carretera.", B: "La relación gráfica entre el tiempo/experiencia de uso y la eficiencia/desempeño del usuario.", C: "El precio del software en el tiempo.", D: "La velocidad de la computadora." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Muestra qué tan rápido un usuario pasa de novato a experto.",
        unidad: 1, orden: 16, subtema: "1.4. Curvas de aprendizaje en uso del software", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "Si se dice que un software tiene una 'curva de aprendizaje empinada' (steep), coloquialmente significa...",
        opciones: { A: "Que es muy fácil de aprender.", B: "Que es difícil de aprender al principio (requiere mucho esfuerzo para ganar poca competencia inicial).", C: "Que es gratis.", D: "Que no sirve." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Aunque técnicamente 'empinada' significaría aprendizaje rápido, en la jerga común de software, implica una barrera de entrada alta y difícil.",
        unidad: 1, orden: 17, subtema: "1.4. Curvas de aprendizaje en uso del software", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es el efecto 'meseta' (plateau) en la curva de aprendizaje?",
        opciones: { A: "El inicio del aprendizaje.", B: "Un punto donde el rendimiento del usuario deja de mejorar a pesar de seguir practicando.", C: "Cuando el usuario abandona.", D: "El punto más alto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Puede indicar que la interfaz limita al usuario experto y no le permite ser más eficiente (ej. falta de atajos de teclado).",
        unidad: 1, orden: 18, subtema: "1.4. Curvas de aprendizaje en uso del software", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "Un diseño con 'baja barrera de entrada' busca...",
        opciones: { A: "Que el usuario sea productivo rápidamente desde el primer uso (curva inicial suave).", B: "Que el usuario estudie mucho antes de usarlo.", C: "Que el software sea barato.", D: "Que no tenga contraseña." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es ideal para apps de consumo masivo donde la paciencia del usuario es baja.",
        unidad: 1, orden: 19, subtema: "1.4. Curvas de aprendizaje en uso del software", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Cómo ayudan los 'Atajos de Teclado' (shortcuts) a la curva de aprendizaje?",
        opciones: { A: "Confunden al novato.", B: "Permiten que el usuario experto siga mejorando su eficiencia, evitando la meseta de rendimiento del uso del ratón.", C: "No ayudan.", D: "Son obligatorios para todos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los atajos permiten una interacción experta mucho más veloz, extendiendo la curva de aprendizaje hacia una mayor productividad.",
        unidad: 1, orden: 20, subtema: "1.4. Curvas de aprendizaje en uso del software", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    // 1.5. Importancia de las convenciones
    {
        pregunta: "¿Qué es una 'Convención' en HCI?",
        opciones: { A: "Una reunión de programadores.", B: "Un patrón de diseño o comportamiento estándar ampliamente aceptado y reconocido por los usuarios (ej. icono de disquete = guardar).", C: "Una ley del gobierno.", D: "Un error común." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las convenciones permiten al usuario adivinar cómo funciona algo sin que nadie se lo explique.",
        unidad: 1, orden: 21, subtema: "1.5. Importancia de las convenciones", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "La 'Ley de Jakob' establece que...",
        opciones: { A: "Los usuarios pasan la mayor parte de su tiempo en otros sitios/apps, por lo que esperan que el tuyo funcione igual que los que ya conocen.", B: "El software siempre falla.", C: "El usuario siempre tiene la razón.", D: "El diseño debe ser azul." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Romper convenciones (reinventar la rueda) aumenta la carga cognitiva porque obliga al usuario a aprender un nuevo sistema.",
        unidad: 1, orden: 22, subtema: "1.5. Importancia de las convenciones", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Cuándo es aceptable romper una convención de diseño?",
        opciones: { A: "Siempre, para ser original.", B: "Nunca.", C: "Solo cuando la nueva forma ofrece una mejora significativa en eficiencia o usabilidad que justifica el costo de aprendizaje.", D: "Cuando el diseñador se aburre." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si vas a romper una convención, la nueva solución debe ser mucho mejor; si es solo 'diferente', frustrará al usuario.",
        unidad: 1, orden: 23, subtema: "1.5. Importancia de las convenciones", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es la 'Consistencia Externa'?",
        opciones: { A: "Que el software se vea bien por fuera.", B: "La consistencia del software con las convenciones y estándares de la plataforma o la industria.", C: "La consistencia dentro de la misma app.", D: "El precio." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ej. En Windows, el botón 'Aceptar' suele estar a la izquierda; una app consistente respetará eso.",
        unidad: 1, orden: 24, subtema: "1.5. Importancia de las convenciones", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "El uso del color rojo para 'Error' o 'Peligro' es un ejemplo de...",
        opciones: { A: "Una convención cultural.", B: "Una ley física.", C: "Preferencia personal.", D: "Un error." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una convención fuertemente arraigada. Usar rojo para 'Éxito' causaría confusión inmediata.",
        unidad: 1, orden: 25, subtema: "1.5. Importancia de las convenciones", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    // 1.6. Pruebas de interacción
    {
        pregunta: "¿Qué evalúan las 'Pruebas de Interacción'?",
        opciones: { A: "El código fuente.", B: "Cómo fluye el diálogo entre el usuario y el sistema, midiendo la respuesta del sistema a las acciones del usuario.", C: "La base de datos.", D: "La instalación." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se centran en la dinámica: ¿El botón reacciona? ¿La navegación es fluida? ¿El feedback es claro?",
        unidad: 1, orden: 26, subtema: "1.6. Pruebas de interacción", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es la técnica del 'Mago de Oz' en pruebas de interacción?",
        opciones: { A: "Usar magia.", B: "Una prueba donde un humano oculto simula las respuestas del sistema (ej. voz o chat) para probar la interacción antes de programarla.", C: "Un test automatizado.", D: "Una película." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Permite probar conceptos avanzados (como IA) de forma barata y temprana.",
        unidad: 1, orden: 27, subtema: "1.6. Pruebas de interacción", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es el 'tiempo de respuesta' en la interacción y por qué importa?",
        opciones: { A: "Es irrelevante.", B: "El tiempo que tarda el sistema en reaccionar. Si es muy alto (>0.1s para inmediatez), rompe la sensación de manipulación directa.", C: "El tiempo que tarda el usuario.", D: "La hora del día." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Retrasos imperceptibles pueden hacer que una interfaz se sienta 'lenta' o 'rota'.",
        unidad: 1, orden: 28, subtema: "1.6. Pruebas de interacción", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "En una prueba de interacción, ¿qué se busca con el 'Think Aloud' (Pensar en voz alta)?",
        opciones: { A: "Que el usuario hable fuerte.", B: "Conocer los pensamientos, dudas y expectativas del usuario en tiempo real mientras usa la interfaz.", C: "Grabar audio.", D: "Distraer al usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Revela *por qué* un usuario hace lo que hace, algo que los clics no dicen.",
        unidad: 1, orden: 29, subtema: "1.6. Pruebas de interacción", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    {
        pregunta: "¿Qué es un 'Prototipo de Baja Fidelidad' en pruebas de interacción?",
        opciones: { A: "Un software terminado.", B: "Bocetos en papel o wireframes simples usados para probar flujos de navegación básicos de forma rápida y barata.", C: "Un diseño 4K.", D: "Un código con bugs." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite iterar y descartar ideas de interacción antes de invertir en diseño visual o código.",
        unidad: 1, orden: 30, subtema: "1.6. Pruebas de interacción", tituloUnidad: "Psicología de la Interacción Humano – Computadora"
    },
    // --- UNIDAD 2: Necesidades y requisitos de los usuarios ---
    // 2.1. El usuario
    {
        pregunta: "¿Quién es el 'Usuario' en el contexto de HCI?",
        opciones: { A: "El que paga por el software.", B: "La persona que interactúa directamente con el sistema para lograr un objetivo.", C: "El desarrollador.", D: "El administrador de la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El usuario es el foco central. Es quien usa la interfaz, no necesariamente quien la compra (cliente).",
        unidad: 2, orden: 31, subtema: "2.1. El usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Por qué se dice que 'El usuario no eres tú'?",
        opciones: { A: "Porque yo soy un robot.", B: "Una regla de diseño que recuerda a los desarrolladores que sus conocimientos y modelos mentales son diferentes a los del usuario final.", C: "Porque el usuario siempre tiene la razón.", D: "Es una frase de marketing." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El diseñador sabe cómo funciona el sistema internamente; el usuario no. Asumir que el usuario piensa como tú es el error #1 en diseño.",
        unidad: 2, orden: 32, subtema: "2.1. El usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué significa el 'Diseño Centrado en el Usuario' (UCD)?",
        opciones: { A: "Diseñar lo que el usuario pida literalmente.", B: "Un enfoque de diseño que involucra activamente a los usuarios en todas las etapas del proceso de desarrollo para asegurar que el producto final cumpla sus necesidades.", C: "Poner una foto del usuario en la oficina.", D: "Diseñar solo la interfaz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. No es solo preguntar qué quieren, es estudiar sus necesidades, probar con ellos y refinar.",
        unidad: 2, orden: 33, subtema: "2.1. El usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es un 'Stakeholder' (Interesado) en HCI?",
        opciones: { A: "Solo el usuario final.", B: "Cualquier persona afectada por el éxito o fracaso del sistema (usuarios directos, indirectos, gerentes, soporte técnico).", C: "El dueño de la empresa.", D: "El proveedor de internet." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Aunque diseñamos para el usuario final, debemos considerar las necesidades de todos los afectados.",
        unidad: 2, orden: 34, subtema: "2.1. El usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué pasa si se ignora al usuario durante el diseño?",
        opciones: { A: "El proyecto sale más barato.", B: "El sistema puede ser técnicamente perfecto pero inútil en la práctica, llevando al rechazo o fracaso del producto.", C: "El usuario se adapta.", D: "No pasa nada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La historia del software está llena de fracasos costosos porque nadie preguntó al usuario si la solución le servía.",
        unidad: 2, orden: 35, subtema: "2.1. El usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.2. Proceso para conocer al usuario
    {
        pregunta: "¿Cuál es el primer paso para conocer al usuario?",
        opciones: { A: "Escribir código.", B: "Identificar quiénes son (población objetivo) y qué objetivos quieren lograr.", C: "Hacer un logo.", D: "Diseñar la base de datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Antes de diseñar *cómo* interactuarán, debes saber *quiénes* son y *qué* necesitan.",
        unidad: 2, orden: 36, subtema: "2.2. Proceso para conocer al usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es la 'Empatía' en el proceso de diseño?",
        opciones: { A: "Sentir lástima.", B: "La capacidad de comprender y compartir los sentimientos, frustraciones y contexto del usuario para diseñar soluciones que realmente le ayuden.", C: "Ser simpático.", D: "Hacer amigos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la base del Design Thinking. Tienes que 'ponerte en los zapatos' del usuario.",
        unidad: 2, orden: 37, subtema: "2.2. Proceso para conocer al usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es el 'Contexto de Uso'?",
        opciones: { A: "El lugar, las condiciones físicas, sociales y técnicas bajo las cuales el usuario interactúa con el sistema.", B: "El manual de usuario.", C: "El sistema operativo.", D: "La hora del día." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. No es lo mismo diseñar una app para usar en una oficina tranquila que para usar en una fábrica ruidosa y con guantes.",
        unidad: 2, orden: 38, subtema: "2.2. Proceso para conocer al usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Por qué no basta con preguntarle al usuario qué quiere?",
        opciones: { A: "Porque mienten.", B: "Porque a menudo los usuarios no saben articular lo que necesitan o piden soluciones ('quiero un caballo más rápido') en lugar de expresar el problema raíz ('quiero llegar antes').", C: "Porque no saben de tecnología.", D: "Sí basta, hay que hacer lo que digan." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Como decía Henry Ford (supuestamente). El trabajo del diseñador es descubrir la necesidad latente detrás de la petición.",
        unidad: 2, orden: 39, subtema: "2.2. Proceso para conocer al usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es un 'Mapa de Empatía'?",
        opciones: { A: "Un mapa geográfico.", B: "Una herramienta visual que organiza lo que sabemos del usuario: Qué dice, Qué piensa, Qué hace y Qué siente.", C: "Un diagrama de flujo.", D: "Un organigrama." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a sintetizar la investigación de usuarios y encontrar 'insights' emocionales.",
        unidad: 2, orden: 40, subtema: "2.2. Proceso para conocer al usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.3. Técnicas de recolección de información del usuario
    {
        pregunta: "¿Qué es una 'Entrevista Contextual'?",
        opciones: { A: "Entrevistar al usuario en su propio entorno de trabajo mientras realiza sus tareas habituales.", B: "Una entrevista por teléfono.", C: "Una encuesta online.", D: "Leer libros sobre el tema." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Combina la observación con la entrevista. Ves lo que hacen (que a veces contradice lo que dicen).",
        unidad: 2, orden: 41, subtema: "2.3. Técnicas de recolección de información del usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Cuándo es útil usar una 'Encuesta' (Survey)?",
        opciones: { A: "Para entender el 'por qué' profundo.", B: "Para recolectar datos cuantitativos de una gran cantidad de usuarios de forma rápida y barata.", C: "Para diseñar la interfaz.", D: "Para probar el código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las encuestas responden al 'qué' y 'cuánto', pero son malas para el 'por qué' profundo.",
        unidad: 2, orden: 42, subtema: "2.3. Técnicas de recolección de información del usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es un 'Focus Group' (Grupo Focal)?",
        opciones: { A: "Enfocar una cámara.", B: "Una discusión moderada con un grupo de usuarios para obtener opiniones y actitudes sobre un tema.", C: "Una prueba de usabilidad.", D: "Una reunión de equipo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Útil para explorar ideas, pero tiene el riesgo del 'pensamiento grupal' (uno opina y los demás le siguen).",
        unidad: 2, orden: 43, subtema: "2.3. Técnicas de recolección de información del usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es la 'Observación Directa' (Shadowing)?",
        opciones: { A: "Seguir al usuario como una sombra, observando su comportamiento sin interferir.", B: "Hackear su cámara.", C: "Preguntarle qué hizo ayer.", D: "Mirar las estadísticas de uso." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Permite descubrir problemas o 'trucos' que el usuario ha inventado para rodear limitaciones del sistema actual.",
        unidad: 2, orden: 44, subtema: "2.3. Técnicas de recolección de información del usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es el 'Análisis de Tareas'?",
        opciones: { A: "Una lista de pendientes.", B: "El proceso de descomponer las actividades del usuario en pasos lógicos y jerárquicos para entender cómo logran sus objetivos.", C: "Un diagrama de Gantt.", D: "Analizar el código." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Entender la tarea (independiente de la tecnología) es clave para diseñar una interfaz que la soporte eficazmente.",
        unidad: 2, orden: 45, subtema: "2.3. Técnicas de recolección de información del usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.4. Modelado de usuario
    {
        pregunta: "¿Qué es una 'Persona' en el modelado de usuario?",
        opciones: { A: "Un usuario real.", B: "Un personaje ficticio, basado en datos de investigación, que representa a un segmento de usuarios clave (arquetipo).", C: "El jefe del proyecto.", D: "Una cuenta de usuario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las 'Personas' (ej. 'María, la contadora ocupada') ayudan al equipo a empatizar y tomar decisiones de diseño concretas.",
        unidad: 2, orden: 46, subtema: "2.4. Modelado de usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Para qué sirve crear un 'User Journey Map' (Mapa de viaje del usuario)?",
        opciones: { A: "Para planear vacaciones.", B: "Para visualizar la experiencia completa del usuario con el producto a lo largo del tiempo, identificando puntos de contacto y emociones.", C: "Para hacer un mapa del sitio web.", D: "Para rastrear la ubicación GPS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Muestra la historia de la interacción, desde que descubre el producto hasta que cumple su meta, destacando los puntos de dolor.",
        unidad: 2, orden: 47, subtema: "2.4. Modelado de usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es un 'Escenario' en el modelado?",
        opciones: { A: "Una historia narrativa que describe cómo una 'Persona' específica usa el sistema para lograr un objetivo en un contexto determinado.", B: "Un caso de prueba.", C: "El fondo de pantalla.", D: "Una predicción futura." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Los escenarios ponen a la 'Persona' en acción, dando contexto al diseño.",
        unidad: 2, orden: 48, subtema: "2.4. Modelado de usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "Las 'Personas' deben basarse en...",
        opciones: { A: "La imaginación del diseñador.", B: "Datos reales obtenidos de la investigación (entrevistas, observaciones).", C: "Estereotipos.", D: "Lo que quiere el cliente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si no se basan en datos (Proto-personas o Personas fantasma), pueden llevar a decisiones erróneas basadas en suposiciones.",
        unidad: 2, orden: 49, subtema: "2.4. Modelado de usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es un 'Anti-Persona'?",
        opciones: { A: "Un usuario que odia el sistema.", B: "Una representación de un grupo de usuarios para los que explícitamente NO estamos diseñando.", C: "Un hacker.", D: "Un error de modelado." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Ayuda a delimitar el alcance. Ej: 'No diseñamos para expertos en TI, diseñamos para el usuario común'.",
        unidad: 2, orden: 50, subtema: "2.4. Modelado de usuario", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.5.1. Perfil de usuario: Demográficos
    {
        pregunta: "¿Qué incluyen los datos 'Demográficos' en un perfil de usuario?",
        opciones: { A: "Sus sentimientos.", B: "Edad, género, ubicación geográfica, idioma, nivel educativo, ocupación.", C: "Su historial de navegación.", D: "Su velocidad de tecleo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Son datos estadísticos básicos que segmentan la población.",
        unidad: 2, orden: 51, subtema: "2.5.1. Demográficos", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Cómo influye la 'Edad' en el diseño de interfaces?",
        opciones: { A: "No influye.", B: "Usuarios mayores pueden necesitar fuentes más grandes y mayor contraste; niños necesitan interfaces más visuales y menos texto.", C: "Solo cambia el color.", D: "Los jóvenes no leen." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La demografía dicta restricciones físicas y cognitivas generales.",
        unidad: 2, orden: 52, subtema: "2.5.1. Demográficos", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Por qué es importante el 'Idioma/Cultura' (localización) en el perfil demográfico?",
        opciones: { A: "Para traducir el texto.", B: "Porque afecta la dirección de lectura (izq-der vs der-izq), el significado de los colores y los formatos de fecha/moneda.", C: "Para cobrar más.", D: "No es importante." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una interfaz diseñada para occidente puede ser inutilizable en árabe o chino si no se considera la cultura.",
        unidad: 2, orden: 53, subtema: "2.5.1. Demográficos", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "El 'Nivel Educativo' o de alfabetización impacta en...",
        opciones: { A: "El precio del software.", B: "La complejidad del lenguaje utilizado en los textos, instrucciones y mensajes de error.", C: "El tamaño de los botones.", D: "La velocidad del sistema." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se debe usar un lenguaje apropiado para el nivel de lectura del usuario objetivo.",
        unidad: 2, orden: 54, subtema: "2.5.1. Demográficos", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Los datos demográficos por sí solos son suficientes para diseñar?",
        opciones: { A: "Sí, definen todo.", B: "No, dos personas de la misma edad y cargo pueden tener comportamientos y necesidades digitales totalmente opuestas.", C: "Sí, si son detallados.", D: "Son lo único que importa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Por eso se complementan con psicografía, comportamiento y objetivos (Personas).",
        unidad: 2, orden: 55, subtema: "2.5.1. Demográficos", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.5.2. Perfil de usuario: Experiencia
    {
        pregunta: "¿Qué caracteriza a un usuario 'Novato'?",
        opciones: { A: "Sabe todo.", B: "Baja experiencia con el sistema; necesita guías claras, interfaces simples y protección contra errores.", C: "Usa atajos de teclado.", D: "Prefiere la línea de comandos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El novato necesita 'llevado de la mano'.",
        unidad: 2, orden: 56, subtema: "2.5.2. Experiencia", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué caracteriza a un usuario 'Experto'?",
        opciones: { A: "Lee todos los manuales.", B: "Conoce el sistema a fondo; busca eficiencia, atajos, personalización y velocidad, aunque la interfaz sea compleja.", C: "Se pierde fácil.", D: "Necesita tutoriales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El experto valora la eficiencia sobre la facilidad de aprendizaje.",
        unidad: 2, orden: 57, subtema: "2.5.2. Experiencia", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es la experiencia 'de Dominio' vs la experiencia 'Técnica'?",
        opciones: { A: "Son lo mismo.", B: "Dominio: conocimiento sobre la tarea profesional (ej. contabilidad). Técnica: conocimiento sobre computadoras.", C: "Dominio es internet.", D: "Técnica es saber reparar PCs." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Un usuario puede ser un experto contable (alto dominio) pero pésimo usando computadoras (baja técnica).",
        unidad: 2, orden: 58, subtema: "2.5.2. Experiencia", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Cómo se diseña para usuarios 'Intermedios' (la mayoría)?",
        opciones: { A: "Ignorándolos.", B: "No necesitan ayuda.", C: "Proporcionando acceso fácil a las funciones comunes y permitiendo descubrir funciones avanzadas progresivamente.", D: "Haciendo todo difícil." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Alan Cooper dice 'diseña para el intermedio'. Ni tan simple que aburra, ni tan complejo que asuste.",
        unidad: 2, orden: 59, subtema: "2.5.2. Experiencia", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Por qué los usuarios expertos prefieren la línea de comandos o atajos?",
        opciones: { A: "Porque son viejos.", B: "Porque permite mayor control, precisión y velocidad que navegar por menús gráficos.", C: "Porque no tienen mouse.", D: "Porque se ve 'hacker'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La GUI es mejor para aprender (reconocimiento), la CLI/atajos para ejecutar (recuerdo/velocidad).",
        unidad: 2, orden: 60, subtema: "2.5.2. Experiencia", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.5.3. Perfil de usuario: Motivación
    {
        pregunta: "¿Qué es la 'Motivación Intrínseca' en un usuario?",
        opciones: { A: "Le pagan por usar el software.", B: "Usa el sistema por placer, curiosidad o satisfacción personal (ej. videojuegos, redes sociales).", C: "Es obligatorio.", D: "Tiene miedo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El diseño debe ser atractivo y enganchante (gamificación).",
        unidad: 2, orden: 61, subtema: "2.5.3. Motivación.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es la 'Motivación Extrínseca'?",
        opciones: { A: "Usa el sistema por una recompensa externa o para evitar un castigo (ej. software del trabajo, pagar impuestos).", B: "Le gusta el software.", C: "Es un hobby.", D: "Es divertido." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Aquí la eficiencia es clave. El usuario quiere terminar la tarea lo más rápido posible para irse.",
        unidad: 2, orden: 62, subtema: "2.5.3. Motivación.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "Si un usuario tiene baja motivación (ej. llenar un formulario largo), el diseño debe...",
        opciones: { A: "Hacerlo más largo.", B: "Minimizar el esfuerzo, eliminar barreras, mostrar progreso y dar recompensas claras.", C: "Poner música.", D: "Esconder el botón de enviar." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Hay que reducir la fricción al máximo para que no abandone.",
        unidad: 2, orden: 63, subtema: "2.5.3. Motivación.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué papel juegan las 'emociones' en la motivación de uso?",
        opciones: { A: "Ninguno, el software es lógico.", B: "Crucial. Un diseño estético y una buena UX generan emociones positivas que aumentan la tolerancia a errores y la lealtad.", C: "Solo importa que funcione.", D: "Las emociones distraen." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el 'Diseño Emocional' de Donald Norman.",
        unidad: 2, orden: 64, subtema: "2.5.3. Motivación.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "Para usuarios altamente motivados pero con poca experiencia, el sistema debe...",
        opciones: { A: "Frenarlos.", B: "Canalizar ese entusiasmo facilitando el aprendizaje rápido y la exploración segura ('safe exploration').", C: "Hacerlo aburrido.", D: "Bloquear funciones." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Quieren aprender; dales las herramientas para hacerlo sin romper nada.",
        unidad: 2, orden: 65, subtema: "2.5.3. Motivación.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.5.4. Perfil de usuario: Cognitivos
    {
        pregunta: "¿Qué limitación cognitiva es crítica para el diseño de menús?",
        opciones: { A: "La visión.", B: "La memoria de trabajo (o corto plazo), que solo puede retener 7 ± 2 elementos a la vez.", C: "La inteligencia.", D: "La creatividad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Menús con 20 opciones seguidas abruman al usuario. Hay que agrupar.",
        unidad: 2, orden: 66, subtema: "2.5.4. Cognitivos.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es la 'Carga Cognitiva'?",
        opciones: { A: "El peso del cerebro.", B: "La cantidad de esfuerzo mental que se requiere para usar el sistema.", C: "La velocidad de pensamiento.", D: "El dolor de cabeza." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un buen diseño reduce la carga cognitiva 'innecesaria' (ej. recordar dónde está un botón).",
        unidad: 2, orden: 67, subtema: "2.5.4. Cognitivos.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es el principio de 'Reconocimiento sobre Recuerdo'?",
        opciones: { A: "Es mejor que el usuario reconozca una opción en un menú a que tenga que recordar un comando de memoria.", B: "El usuario debe memorizar todo.", C: "Es mejor recordar.", D: "Usar línea de comandos es mejor." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es la base de las interfaces gráficas (GUI). Ver el icono de imprimir es más fácil que recordar 'Ctrl+P'.",
        unidad: 2, orden: 68, subtema: "2.5.4. Cognitivos.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Cómo afecta la 'Atención' al diseño?",
        opciones: { A: "El usuario ve todo a la vez.", B: "La atención es selectiva y limitada; el diseño debe jerarquizar la información visualmente para guiar el ojo a lo importante.", C: "No importa.", D: "Hay que poner todo en rojo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Demasiados estímulos (ruido visual) provocan que el usuario ignore lo importante.",
        unidad: 2, orden: 69, subtema: "2.5.4. Cognitivos.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es un 'Modelo Mental'?",
        opciones: { A: "Un dibujo del cerebro.", B: "La imagen interna que el usuario tiene de cómo funciona el sistema, basada en sus experiencias previas.", C: "El código del sistema.", D: "La documentación." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si el diseño contradice el modelo mental del usuario (ej. 'la papelera debería devolver archivos, no borrarlos'), habrá errores.",
        unidad: 2, orden: 70, subtema: "2.5.4. Cognitivos.", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.5.5. Perfil de usuario: Sensoriales
    {
        pregunta: "¿Qué aspecto sensorial es el más dominante en las interfaces actuales?",
        opciones: { A: "Olfato.", B: "Gusto.", C: "Visual (Vista).", D: "Tacto." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. La mayoría de la información se transmite por pantalla.",
        unidad: 2, orden: 71, subtema: "2.5.5. Sensoriales", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué consideración de diseño atiende al 'Daltonismo' (deficiencia en la visión del color)?",
        opciones: { A: "Usar solo blanco y negro.", B: "No usar el color como *único* medio para transmitir información (ej. usar también iconos o texto en los mensajes de error).", C: "Usar colores muy brillantes.", D: "Ignorarlo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si un error solo se marca en rojo, un daltónico no lo verá. Necesita un icono de alerta o texto.",
        unidad: 2, orden: 72, subtema: "2.5.5. Sensoriales", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Cómo afecta la edad a la capacidad sensorial visual?",
        opciones: { A: "Mejora la visión.", B: "Reduce la agudeza visual, la capacidad de enfoque cercano (presbicia) y la sensibilidad al contraste.", C: "No cambia.", D: "Ven mejor en la oscuridad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Para adultos mayores, se requiere texto más grande y mayor contraste.",
        unidad: 2, orden: 73, subtema: "2.5.5. Sensoriales", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es el canal 'Háptico'?",
        opciones: { A: "El sonido.", B: "El tacto y la percepción de vibración o fuerza (feedback físico).", C: "La vista.", D: "El olfato." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Clave en móviles (vibrar al tocar) y VR.",
        unidad: 2, orden: 74, subtema: "2.5.5. Sensoriales", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Por qué es importante el 'Feedback Auditivo'?",
        opciones: { A: "Para escuchar música.", B: "Puede alertar de eventos fuera de la pantalla o reforzar acciones, pero debe ser opcional para usuarios con discapacidad auditiva o entornos ruidosos.", C: "Es molesto.", D: "Para leer el texto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El sonido complementa lo visual, pero no debe ser el único canal.",
        unidad: 2, orden: 75, subtema: "2.5.5. Sensoriales", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.5.6. Perfil de usuario: Motrices
    {
        pregunta: "¿Qué describe la 'Ley de Fitts' en el ámbito motriz?",
        opciones: { A: "Que los usuarios son lentos.", B: "El tiempo para alcanzar un objetivo depende de la distancia al objetivo y del *tamaño* del objetivo.", C: "Que el mouse es mejor.", D: "La velocidad de internet." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Botones más grandes y cercanos son más rápidos y fáciles de clicar.",
        unidad: 2, orden: 76, subtema: "2.5.6. Motrices", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Cómo afecta el temblor de manos (ej. Parkinson) al uso del mouse/touch?",
        opciones: { A: "No afecta.", B: "Dificulta la precisión al hacer clic en objetivos pequeños o menús desplegables que se cierran rápido.", C: "Hacen clics más rápidos.", D: "Mejora la puntería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se soluciona con zonas de clic más grandes y tolerantes.",
        unidad: 2, orden: 77, subtema: "2.5.6. Motrices", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es la 'Navegación por Teclado'?",
        opciones: { A: "Escribir en pantalla.", B: "La capacidad de usar todo el software usando solo el teclado (Tab, Enter, Flechas), esencial para usuarios con discapacidades motrices que no pueden usar mouse.", C: "Jugar videojuegos.", D: "Usar atajos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un requisito básico de accesibilidad.",
        unidad: 2, orden: 78, subtema: "2.5.6. Motrices", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "En interfaces táctiles, ¿por qué es importante el tamaño del 'área táctil' (touch target)?",
        opciones: { A: "Para que se vea bonito.", B: "Porque el dedo humano ('graso') es menos preciso que un cursor de mouse; objetivos pequeños causan errores de 'dedo gordo'.", C: "Para ocupar espacio.", D: "No importa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se recomienda un mínimo de 44x44 pixeles (iOS) o 48dp (Android).",
        unidad: 2, orden: 79, subtema: "2.5.6. Motrices", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué tecnología asiste a usuarios con parálisis motriz severa?",
        opciones: { A: "Mouse gamer.", B: "Tecnologías de asistencia como seguimiento ocular (Eye Tracking), comandos de voz o interruptores de soplo (Sip-and-puff).", C: "Pantallas 4K.", D: "Teclados mecánicos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El software debe ser compatible con estas entradas alternativas.",
        unidad: 2, orden: 80, subtema: "2.5.6. Motrices", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // 2.6. Requerimientos de usuarios
    {
        pregunta: "¿Qué son los 'Requisitos Funcionales'?",
        opciones: { A: "Cómo se ve el sistema.", B: "Lo que el sistema *debe hacer* (las funciones y tareas específicas) para satisfacer al usuario.", C: "Qué tan rápido es.", D: "El color del logo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ej: 'El sistema debe permitir registrar un nuevo cliente'.",
        unidad: 2, orden: 81, subtema: "2.6. Requerimientos de usuarios", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué son los 'Requisitos No Funcionales' (o de Usabilidad/Calidad)?",
        opciones: { A: "Lo que el sistema no hace.", B: "Restricciones y atributos de calidad: *cómo* debe comportarse el sistema (rápido, fácil de aprender, seguro, accesible).", C: "Funciones extra.", D: "Requisitos legales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. En HCI, estos son críticos. Ej: 'El usuario debe poder completar la tarea en menos de 3 clics'.",
        unidad: 2, orden: 82, subtema: "2.6. Requerimientos de usuarios", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "Una 'Historia de Usuario' es un formato para especificar requisitos que se enfoca en...",
        opciones: { A: "La base de datos.", B: "El valor para el usuario ('Como [rol], quiero [acción], para [beneficio]').", C: "El código.", D: "El presupuesto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mantiene el foco en la necesidad humana, no en la técnica.",
        unidad: 2, orden: 83, subtema: "2.6. Requerimientos de usuarios", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Cómo se validan los requisitos de usuario?",
        opciones: { A: "Programando todo.", B: "Mediante prototipos (wireframes, mockups) que se muestran al usuario para confirmar si entendimos su necesidad antes de construir.", C: "Adivinando.", D: "Lanzando el producto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El prototipado rápido es esencial en UCD para validar requisitos.",
        unidad: 2, orden: 84, subtema: "2.6. Requerimientos de usuarios", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    {
        pregunta: "¿Qué es la 'Priorización de Requisitos' (ej. MoSCoW)?",
        opciones: { A: "Hacer todo a la vez.", B: "Decidir qué es crítico (Must have) y qué es opcional (Could have), basándose en las necesidades reales del usuario y el presupuesto.", C: "Ignorar al usuario.", D: "Ordenar alfabéticamente." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. No se puede hacer todo. Hay que enfocarse en lo que aporta más valor al usuario.",
        unidad: 2, orden: 85, subtema: "2.6. Requerimientos de usuarios", tituloUnidad: "Necesidades y requisitos de los usuarios"
    },
    // --- UNIDAD 3: Diseño de interfaces de usuario ---
    // 3.1. Tipos de interfaces de usuario
    {
        pregunta: "¿Qué caracteriza a una 'Interfaz de Línea de Comandos' (CLI)?",
        opciones: { A: "Uso de iconos y ratón.", B: "Interacción basada exclusivamente en texto, donde el usuario escribe comandos y recibe respuestas textuales.", C: "Control por voz.", D: "Uso de pantallas táctiles." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es potente y eficiente para expertos, pero tiene una alta carga de memoria (hay que recordar los comandos).",
        unidad: 3, orden: 86, subtema: "3.1. Tipos de interfaces de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es una GUI (Interfaz Gráfica de Usuario)?",
        opciones: { A: "Una interfaz basada en metáforas visuales (ventanas, iconos, menús) y manipulación directa mediante un dispositivo apuntador.", B: "Una interfaz de texto.", C: "Una interfaz cerebral.", D: "Una interfaz invisible." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Popularizada por Xerox PARC y Apple, es el estándar actual en escritorio.",
        unidad: 3, orden: 87, subtema: "3.1. Tipos de interfaces de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es una NUI (Interfaz Natural de Usuario)?",
        opciones: { A: "Una interfaz hecha de madera.", B: "Una interfaz invisible o transparente donde el usuario interactúa mediante habilidades naturales como gestos, tacto, habla o movimiento (ej. Kinect, pantallas táctiles).", C: "Una consola de comandos.", D: "Un teclado mecánico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Busca eliminar la barrera del dispositivo (ratón/teclado) para una interacción más intuitiva.",
        unidad: 3, orden: 88, subtema: "3.1. Tipos de interfaces de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es una VUI (Interfaz de Voz)?",
        opciones: { A: "Ver una interfaz.", B: "Interfaces donde la interacción principal es mediante comandos hablados y respuestas auditivas (ej. Siri, Alexa).", C: "Videojuegos.", D: "Realidad Virtual." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Presenta desafíos únicos de diseño porque no hay 'pantalla' para mostrar opciones (invisibilidad).",
        unidad: 3, orden: 89, subtema: "3.1. Tipos de interfaces de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "La Realidad Aumentada (AR) es un tipo de interfaz que...",
        opciones: { A: "Te lleva a otro mundo.", B: "Superpone información digital (gráficos, texto) sobre la visión del mundo real en tiempo real.", C: "Es solo audio.", D: "Es una línea de comandos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mezcla lo físico y lo digital, requiriendo diseño espacial.",
        unidad: 3, orden: 90, subtema: "3.1. Tipos de interfaces de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.2. Principios del buen diseño
    {
        pregunta: "¿Qué es el principio de 'Visibilidad' (Visibility)?",
        opciones: { A: "Que la pantalla brille mucho.", B: "Cuanto más visible es una función, más probable es que el usuario sepa qué hacer a continuación (lo que no se ve, no existe).", C: "Esconder opciones.", D: "Usar fuentes grandes." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un control oculto en un menú profundo tiene baja visibilidad.",
        unidad: 3, orden: 91, subtema: "3.2. Principios del buen diseño", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Affordance' (Permisibilidad)?",
        opciones: { A: "El precio del producto.", B: "La propiedad de un objeto (físico o digital) que indica visualmente cómo se puede interactuar con él (ej. un botón con sombra 'invita' a ser presionado).", C: "La velocidad.", D: "El color." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un buen diseño tiene affordances claras: las cosas que se pueden clicar *parecen* clicables.",
        unidad: 3, orden: 92, subtema: "3.2. Principios del buen diseño", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Mapeo' (Mapping) en diseño?",
        opciones: { A: "Usar Google Maps.", B: "La relación lógica y espacial entre los controles y su efecto en el mundo real (ej. flecha arriba sube el volumen).", C: "Dibujar un mapa.", D: "Programar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un buen mapeo es natural (ej. girar el volante a la derecha gira el coche a la derecha).",
        unidad: 3, orden: 93, subtema: "3.2. Principios del buen diseño", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el principio de 'Restricción' (Constraint)?",
        opciones: { A: "Prohibir usar el software.", B: "Limitar las acciones posibles del usuario en un momento dado para evitar errores (ej. deshabilitar un botón si el formulario está vacío).", C: "Hacer el sistema lento.", D: "Cobrar por funciones." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las restricciones físicas o lógicas guían al usuario hacia la acción correcta.",
        unidad: 3, orden: 94, subtema: "3.2. Principios del buen diseño", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es la 'Retroalimentación' (Feedback) como principio?",
        opciones: { A: "Que el usuario opine.", B: "Proporcionar información inmediata y clara sobre el resultado de cada acción (ej. sonido al hacer clic, spinner de carga).", C: "Criticar al usuario.", D: "Enviar correos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El usuario siempre debe saber: '¿El sistema recibió mi orden? ¿Está haciendo algo?'.",
        unidad: 3, orden: 95, subtema: "3.2. Principios del buen diseño", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.3. Diseño de interfaces gráficas de usuario
    {
        pregunta: "¿Qué es la metáfora del 'Escritorio' (Desktop)?",
        opciones: { A: "Poner la computadora en una mesa.", B: "Una analogía visual usada en GUIs que representa archivos como 'documentos' y directorios como 'carpetas' sobre una superficie de trabajo.", C: "Un fondo de pantalla.", D: "Un mueble." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ayuda a los usuarios a transferir su conocimiento del mundo físico al digital.",
        unidad: 3, orden: 96, subtema: "3.3. Diseño de interfaces gráficas de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué significa WIMP en la historia de las GUIs?",
        opciones: { A: "Windows, Icons, Menus, Pointer.", B: "Web, Internet, Mouse, Program.", C: "Wireless, Input, Media, Process.", D: "Weak, Impossible, Mouse, Pad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es el paradigma clásico de interacción gráfica de escritorio.",
        unidad: 3, orden: 97, subtema: "3.3. Diseño de interfaces gráficas de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es la 'Manipulación Directa'?",
        opciones: { A: "Hackear.", B: "Interactuar directamente con los objetos en pantalla (arrastrar, soltar, estirar) en lugar de escribir comandos para modificarlos.", C: "Usar el teclado.", D: "Tocar la pantalla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Da la sensación de control físico sobre los datos.",
        unidad: 3, orden: 98, subtema: "3.3. Diseño de interfaces gráficas de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es WYSIWYG?",
        opciones: { A: "Un error de teclado.", B: "What You See Is What You Get (Lo que ves es lo que obtienes); la representación en pantalla es idéntica al resultado final (impreso o publicado).", C: "Un formato de imagen.", D: "Un protocolo de red." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Fundamental en editores de texto y diseño gráfico.",
        unidad: 3, orden: 99, subtema: "3.3. Diseño de interfaces gráficas de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "En el diseño GUI moderno (Material Design, Flat), se tiende a usar...",
        opciones: { A: "Skeuomorfismo extremo (texturas de madera y cuero).", B: "Metáforas visuales más abstractas, colores planos, tipografía clara y animaciones significativas.", C: "Solo texto.", D: "Gráficos 3D complejos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El diseño ha evolucionado del realismo (skeuomorfismo) a la claridad y abstracción (flat design).",
        unidad: 3, orden: 100, subtema: "3.3. Diseño de interfaces gráficas de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.4. Los actores de una interfaz gráfica de usuario (Widgets/Controles)
    {
        pregunta: "¿Cuándo se debe usar un 'Radio Button' (Botón de opción)?",
        opciones: { A: "Para seleccionar múltiples opciones.", B: "Cuando el usuario debe seleccionar exactamente UNA opción de un conjunto mutuamente excluyente.", C: "Para escribir texto.", D: "Para enviar un formulario." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ej. Seleccionar género: Hombre O Mujer (no ambos).",
        unidad: 3, orden: 101, subtema: "3.4. Los actores de una interfaz gráfica de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Cuándo se debe usar un 'Checkbox' (Casilla de verificación)?",
        opciones: { A: "Para opciones mutuamente excluyentes.", B: "Cuando el usuario puede seleccionar CERO, UNA o MÚLTIPLES opciones de una lista independiente.", C: "Para navegar.", D: "Para cerrar la ventana." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ej. Intereses: [x] Deportes [ ] Cine [x] Música.",
        unidad: 3, orden: 102, subtema: "3.4. Los actores de una interfaz gráfica de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es un 'Tooltip'?",
        opciones: { A: "Una herramienta de reparación.", B: "Un pequeño mensaje emergente que aparece al pasar el cursor sobre un elemento, ofreciendo una descripción breve o ayuda.", C: "Un botón grande.", D: "Un menú principal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un mecanismo de 'ayuda contextual' muy útil.",
        unidad: 3, orden: 103, subtema: "3.4. Los actores de una interfaz gráfica de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es un 'Dropdown' (Lista desplegable) y cuándo usarlo?",
        opciones: { A: "Un botón que baja.", B: "Un control para seleccionar una opción de una lista larga, ahorrando espacio en pantalla.", C: "Un error de sistema.", D: "Para escribir párrafos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si tienes 50 países, usas un dropdown, no 50 radio buttons.",
        unidad: 3, orden: 104, subtema: "3.4. Los actores de una interfaz gráfica de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es un 'Slider' (Deslizador)?",
        opciones: { A: "Una hamburguesa.", B: "Un control que permite seleccionar un valor dentro de un rango continuo (o discreto) deslizando un indicador.", C: "Un botón de encendido.", D: "Una barra de progreso." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ideal para volumen, brillo o rangos de precios.",
        unidad: 3, orden: 105, subtema: "3.4. Los actores de una interfaz gráfica de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.5. Mensajes de retroalimentación
    {
        pregunta: "¿Cuál es una característica esencial de un buen 'Mensaje de Error'?",
        opciones: { A: "Culpar al usuario ('Usted hizo algo mal').", B: "Usar códigos técnicos (Error 0x0043).", C: "Ser claro, explicar qué pasó, ser cortés y, lo más importante, ofrecer una solución o vía de escape.", D: "Ser rojo y grande." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un error debe ser constructivo. 'No se pudo guardar. Verifique su conexión e intente de nuevo'.",
        unidad: 3, orden: 106, subtema: "3.5. Mensajes de retroalimentación", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Para qué sirven los 'Indicadores de Progreso' (barras o spinners)?",
        opciones: { A: "Para decorar.", B: "Para reducir la incertidumbre del usuario durante operaciones que toman tiempo (>1 seg), asegurando que el sistema no se ha congelado.", C: "Para medir la velocidad.", D: "Para distraer." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La regla es: <1s inmediato, >1s spinner, >10s barra de progreso.",
        unidad: 3, orden: 107, subtema: "3.5. Mensajes de retroalimentación", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es una 'Confirmación de Acción'?",
        opciones: { A: "Un certificado.", B: "Un mensaje que pide verificación antes de una acción destructiva o crítica (ej. '¿Seguro que desea eliminar?').", C: "Un recibo.", D: "Un login." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Previene errores graves por clics accidentales (slips).",
        unidad: 3, orden: 108, subtema: "3.5. Mensajes de retroalimentación", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "El tono de los mensajes del sistema debe ser...",
        opciones: { A: "Robótico y técnico.", B: "Humano, útil y consistente con la marca.", C: "Agresivo.", D: "Gracioso siempre." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La 'Voz y Tono' (Microcopy) es parte fundamental de la UX.",
        unidad: 3, orden: 109, subtema: "3.5. Mensajes de retroalimentación", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es un 'Mensaje de Estado' (Toast/Snackbar)?",
        opciones: { A: "Un mensaje de desayuno.", B: "Una notificación leve y transitoria que informa de un suceso (ej. 'Guardado') sin interrumpir el flujo de trabajo del usuario.", C: "Un error fatal.", D: "Una ventana modal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Provee feedback de éxito sin obligar al usuario a hacer clic en 'Aceptar'.",
        unidad: 3, orden: 110, subtema: "3.5. Mensajes de retroalimentación", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.6. Evaluación de una interfaz de usuario
    {
        pregunta: "¿Qué es la 'Evaluación Heurística'?",
        opciones: { A: "Probar con usuarios reales.", B: "Un método de inspección donde expertos evalúan la interfaz contra una lista de principios de diseño reconocidos (heurísticas, como las de Nielsen).", C: "Una prueba de código.", D: "Una encuesta." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es barato y rápido porque no requiere reclutar usuarios.",
        unidad: 3, orden: 111, subtema: "3.6. Evaluación de una interfaz de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué son las 'Pruebas con Usuarios' (Usability Testing)?",
        opciones: { A: "Observar a usuarios reales intentando completar tareas específicas en el sistema para identificar problemas de uso.", B: "Preguntarles si les gusta.", C: "Probar el código.", D: "Hacer focus groups." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es la prueba definitiva de la usabilidad.",
        unidad: 3, orden: 112, subtema: "3.6. Evaluación de una interfaz de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Eye Tracking' (Seguimiento Ocular)?",
        opciones: { A: "Cuidar los ojos.", B: "Una tecnología que registra dónde mira el usuario en la pantalla, revelando qué elementos llaman la atención y cuáles se ignoran.", C: "Usar lentes.", D: "Un mouse ocular." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Genera mapas de calor (heatmaps) de la atención visual.",
        unidad: 3, orden: 113, subtema: "3.6. Evaluación de una interfaz de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'A/B Testing' en interfaces?",
        opciones: { A: "Probar el abecedario.", B: "Lanzar dos versiones ligeramente diferentes de una interfaz a grupos distintos para medir estadísticamente cuál funciona mejor (ej. más clics).", C: "Probar alfa y beta.", D: "Probar colores." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el método científico aplicado a la optimización de diseño.",
        unidad: 3, orden: 114, subtema: "3.6. Evaluación de una interfaz de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Recorrido Cognitivo' (Cognitive Walkthrough)?",
        opciones: { A: "Caminar pensando.", B: "Un método donde los evaluadores simulan ser usuarios y recorren paso a paso una tarea, preguntándose en cada paso si el usuario sabría qué hacer.", C: "Una inspección de código.", D: "Un paseo por la oficina." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se enfoca en la facilidad de aprendizaje y exploración.",
        unidad: 3, orden: 115, subtema: "3.6. Evaluación de una interfaz de usuario", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.7.1. Énfasis
    {
        pregunta: "¿Qué es el 'Énfasis' o Punto Focal en diseño?",
        opciones: { A: "Gritar.", B: "El elemento de la interfaz que más destaca y atrae la atención del ojo primero.", C: "El fondo de pantalla.", D: "El pie de página." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. El diseño debe guiar al ojo hacia la acción principal (ej. el botón 'Comprar').",
        unidad: 3, orden: 116, subtema: "3.7.1. Énfasis", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Cómo se logra énfasis visual?",
        opciones: { A: "Haciendo todo igual.", B: "Mediante contraste de tamaño, color, posición, aislamiento (espacio blanco) o forma.", C: "Usando mucho texto.", D: "Escondiendo cosas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si todo es grande y rojo, nada destaca. El énfasis requiere contraste.",
        unidad: 3, orden: 117, subtema: "3.7.1. Énfasis", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es la 'Jerarquía Visual'?",
        opciones: { A: "El organigrama de la empresa.", B: "Organizar los elementos de modo que su importancia visual corresponda a su importancia conceptual.", C: "Poner todo en una lista.", D: "Usar números." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Título grande > Subtítulo mediano > Texto pequeño. El usuario escanea, no lee.",
        unidad: 3, orden: 118, subtema: "3.7.1. Énfasis", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Call to Action' (CTA)?",
        opciones: { A: "Llamar por teléfono.", B: "El elemento (botón o enlace) con mayor énfasis que indica al usuario la acción principal que se espera que realice.", C: "Un error.", D: "Un título." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Ej. 'Registrarse', 'Agregar al carrito'. Debe ser inconfundible.",
        unidad: 3, orden: 119, subtema: "3.7.1. Énfasis", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "Si hay demasiados puntos de énfasis en una pantalla, ¿qué ocurre?",
        opciones: { A: "Se ve bonito.", B: "El usuario se confunde, se abruma y no sabe a dónde mirar (ruido visual).", C: "Es más fácil de usar.", D: "Es más rápido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. 'Si todo es importante, nada es importante'.",
        unidad: 3, orden: 120, subtema: "3.7.1. Énfasis", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.7.2. Composición
    {
        pregunta: "¿Qué es el 'Espacio en Blanco' (Negative Space) en composición?",
        opciones: { A: "Espacio desperdiciado.", B: "El área vacía entre elementos. Es vital para dar respiro visual, agrupar elementos y mejorar la legibilidad.", C: "El color blanco.", D: "Un error de carga." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El espacio en blanco no es vacío, es un elemento activo de diseño.",
        unidad: 3, orden: 121, subtema: "3.7.2. Composición", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Para qué sirve una 'Retícula' (Grid System)?",
        opciones: { A: "Para atrapar cosas.", B: "Una estructura invisible de líneas y columnas que ayuda a alinear y organizar los elementos de la interfaz de forma coherente.", C: "Para dibujar tablas.", D: "Para hacer Excel." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Da orden y consistencia matemática al layout.",
        unidad: 3, orden: 122, subtema: "3.7.2. Composición", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué dice la 'Regla de los Tercios'?",
        opciones: { A: "Que todo debe dividirse entre 3.", B: "Una guía de composición que sugiere que los puntos de interés deben colocarse en las intersecciones de una cuadrícula de 3x3.", C: "Que hay 3 colores primarios.", D: "Que la pantalla se divide en 3 ventanas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Viene de la fotografía y ayuda a crear composiciones equilibradas y dinámicas.",
        unidad: 3, orden: 123, subtema: "3.7.2. Composición", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Equilibrio' (Balance) en una interfaz?",
        opciones: { A: "Que no se caiga el monitor.", B: "La distribución visual del peso de los elementos (simétrica o asimétrica) para que la pantalla se sienta estable.", C: "Tener el mismo número de botones a cada lado.", D: "Usar colores iguales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Una pantalla desequilibrada se siente incómoda.",
        unidad: 3, orden: 124, subtema: "3.7.2. Composición", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el principio de 'Proximidad' en la composición?",
        opciones: { A: "Acercarse a la pantalla.", B: "Agrupar visualmente los elementos relacionados acercándolos entre sí y separándolos de los no relacionados.", C: "Usar zoom.", D: "Hacer todo grande." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la forma más potente de indicar relación (Gestalt).",
        unidad: 3, orden: 125, subtema: "3.7.2. Composición", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.7.3. Tipografía
    {
        pregunta: "¿Cuál es la diferencia entre 'Legibilidad' (Legibility) y 'Lecturabilidad' (Readability)?",
        opciones: { A: "Son lo mismo.", B: "Legibilidad: qué tan fácil es distinguir una letra de otra. Lecturabilidad: qué tan fácil es leer un bloque de texto completo.", C: "Legibilidad es para libros, Lecturabilidad para web.", D: "Legibilidad es el tamaño." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Una fuente puede ser legible (letras claras) pero tener mala lecturabilidad (muy apretada).",
        unidad: 3, orden: 126, subtema: "3.7.3. Tipografía", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué tipo de fuente se recomienda tradicionalmente para pantallas digitales?",
        opciones: { A: "Serif (con remates, ej. Times New Roman).", B: "Sans Serif (paloseco, sin remates, ej. Arial, Roboto) por su limpieza en baja resolución.", C: "Script (manuscrita).", D: "Gótica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Aunque las pantallas HD actuales manejan bien las Serif, las Sans Serif siguen siendo el estándar de UI moderna.",
        unidad: 3, orden: 127, subtema: "3.7.3. Tipografía", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Interlineado' (Leading)?",
        opciones: { A: "El espacio vertical entre líneas de texto.", B: "El espacio entre letras.", C: "El ancho de la letra.", D: "El color del texto." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Un interlineado adecuado (ej. 1.5x el tamaño de fuente) es crucial para que el usuario no se pierda al leer.",
        unidad: 3, orden: 128, subtema: "3.7.3. Tipografía", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Por qué se recomienda limitar el número de tipografías en un diseño?",
        opciones: { A: "Porque son caras.", B: "Para mantener la coherencia visual y no distraer al usuario; usualmente 1 o 2 familias son suficientes.", C: "Porque la computadora se alenta.", D: "Para ahorrar tinta." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Demasiadas fuentes crean caos visual.",
        unidad: 3, orden: 129, subtema: "3.7.3. Tipografía", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "Para establecer jerarquía tipográfica se usa...",
        opciones: { A: "Solo mayúsculas.", B: "Variaciones en tamaño, peso (negrita) y color.", C: "Subrayado siempre.", D: "Fuentes diferentes para cada palabra." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Título Grande y Negrita vs Cuerpo pequeño y regular.",
        unidad: 3, orden: 130, subtema: "3.7.3. Tipografía", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // 3.7.4. Colores
    {
        pregunta: "¿Qué es la regla 60-30-10 en el uso del color?",
        opciones: { A: "Medidas de la pantalla.", B: "Una proporción de equilibrio: 60% color dominante (neutro), 30% color secundario, 10% color de acento (para llamadas a la acción).", C: "La edad de los usuarios.", D: "Códigos RGB." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ayuda a crear paletas de color equilibradas y funcionales.",
        unidad: 3, orden: 131, subtema: "3.7.4. Colores", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es el 'Contraste' de color y por qué es vital?",
        opciones: { A: "Usar colores opuestos.", B: "La diferencia de luminosidad entre el texto y el fondo; es vital para la legibilidad y accesibilidad.", C: "Usar muchos colores.", D: "El brillo del monitor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Texto gris claro sobre fondo blanco es ilegible. Se requieren ratios mínimos (ej. 4.5:1) según WCAG.",
        unidad: 3, orden: 132, subtema: "3.7.4. Colores", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué dice la 'Psicología del Color'?",
        opciones: { A: "Que el color es una ilusión.", B: "Que los colores evocan emociones y asociaciones (ej. Azul=Confianza, Naranja=Energía) que pueden influir en la percepción de la marca.", C: "Que todos ven los colores igual.", D: "Que el color no importa." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se usa para alinear la interfaz con el propósito del software (ej. banco = azul, comida = rojo/naranja).",
        unidad: 3, orden: 133, subtema: "3.7.4. Colores", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué son los colores 'Semánticos' en una interfaz?",
        opciones: { A: "Colores con significado funcional estándar (Verde=Éxito, Rojo=Error, Amarillo=Advertencia).", B: "Colores bonitos.", C: "Colores aleatorios.", D: "Colores pastel." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Ayudan al usuario a entender el estado del sistema rápidamente.",
        unidad: 3, orden: 134, subtema: "3.7.4. Colores", tituloUnidad: "Diseño de interfaces de usuario"
    },
    {
        pregunta: "¿Qué es una paleta de colores 'Monocromática'?",
        opciones: { A: "Blanco y negro.", B: "Uso de un solo color base y sus variaciones en saturación y brillo.", C: "Todos los colores del arcoíris.", D: "Colores opuestos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una apuesta segura para un diseño limpio y elegante.",
        unidad: 3, orden: 135, subtema: "3.7.4. Colores", tituloUnidad: "Diseño de interfaces de usuario"
    },
    // --- UNIDAD 4: Usabilidad (Expandida) ---
    // 4.1.1. Atributos de usabilidad
    {
        pregunta: "Según la ISO 9241, ¿cuáles son los tres pilares fundamentales que definen la usabilidad?",
        opciones: { A: "Rapidez, Costo, Belleza.", B: "Eficacia, Eficiencia y Satisfacción.", C: "Hardware, Software, Usuario.", D: "Entrada, Proceso, Salida." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un sistema es usable si permite lograr objetivos (eficacia) con el mínimo recursos (eficiencia) y es agradable de usar (satisfacción).",
        unidad: 4, orden: 136, subtema: "4.1.1. Atributos", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué describe el atributo de 'Aprendizaje' (Learnability) según Nielsen?",
        opciones: { A: "Qué tan rápido corre el sistema.", B: "Qué tan fácil es para los usuarios realizar tareas básicas la primera vez que se enfrentan al diseño.", C: "Cuántos libros hay que leer.", D: "La capacidad del sistema de aprender del usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es crucial para la primera impresión y la adopción del software.",
        unidad: 4, orden: 137, subtema: "4.1.1. Atributos", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿A qué se refiere el atributo de 'Eficiencia' en usabilidad?",
        opciones: { A: "A que el código sea corto.", B: "A la velocidad con la que un usuario experto puede realizar tareas una vez que ha aprendido el sistema.", C: "A que no gaste batería.", D: "A que el usuario no se canse." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se mide usualmente en tiempo por tarea o número de clics/pasos.",
        unidad: 4, orden: 138, subtema: "4.1.1. Atributos", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué es la 'Memorabilidad'?",
        opciones: { A: "La cantidad de RAM.", B: "La facilidad con la que un usuario puede restablecer su competencia en el uso del sistema después de un periodo de inactividad.", C: "Guardar datos en disco.", D: "Recordar la contraseña." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un sistema con alta memorabilidad no requiere 'reaprender' todo cada vez que se usa.",
        unidad: 4, orden: 139, subtema: "4.1.1. Atributos", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "El atributo de 'Errores' se enfoca en...",
        opciones: { A: "Eliminar todos los bugs.", B: "Cuántos errores comete el usuario, qué tan graves son y la facilidad para recuperarse de ellos.", C: "Los errores de compilación.", D: "Culpar al usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un sistema usable debe ser tolerante a fallos y permitir 'deshacer' acciones fácilmente.",
        unidad: 4, orden: 140, subtema: "4.1.1. Atributos", tituloUnidad: "Usabilidad"
    },
    // 4.1.2 Propiedades y 4.1.3 Patrones
    {
        pregunta: "¿Qué es un 'Patrón de Diseño de Interacción'?",
        opciones: { A: "Un fondo de pantalla repetido.", B: "Una solución general y reutilizable a un problema de diseño común (ej. 'Carrito de compras', 'Mago/Wizard', 'Migajas de pan').", C: "Una regla estricta.", D: "Un algoritmo de código." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los patrones aprovechan la familiaridad del usuario para mejorar la usabilidad.",
        unidad: 4, orden: 141, subtema: "4.1.3. Patrones", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué propiedad de usabilidad se viola si un botón 'Guardar' a veces está arriba y a veces abajo?",
        opciones: { A: "Consistencia.", B: "Flexibilidad.", C: "Seguridad.", D: "Estética." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. La consistencia (interna y externa) permite al usuario predecir dónde están las cosas.",
        unidad: 4, orden: 142, subtema: "4.1.2. Propiedades", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "El patrón 'Breadcrumbs' (Migajas de pan) ayuda a la propiedad de...",
        opciones: { A: "Navegación y orientación (saber dónde estoy).", B: "Edición de texto.", C: "Reproducción de video.", D: "Seguridad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Muestra la ruta jerárquica (ej. Inicio > Productos > Electrónica > TV).",
        unidad: 4, orden: 143, subtema: "4.1.3. Patrones", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué propiedad de usabilidad aporta el 'Autocompletado' en búsquedas?",
        opciones: { A: "Eficiencia y prevención de errores.", B: "Estética.", C: "Seguridad.", D: "Privacidad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Reduce la cantidad de tecleo (eficiencia) y evita errores ortográficos (prevención).",
        unidad: 4, orden: 144, subtema: "4.1.2. Propiedades", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué es el patrón 'Lazy Loading' (Carga perezosa)?",
        opciones: { A: "Un programador perezoso.", B: "Retrasar la carga de contenido (ej. imágenes) hasta que el usuario hace scroll hacia ellas, mejorando la velocidad percibida.", C: "Cargar todo al inicio.", D: "Un error de carga." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Mejora la experiencia en conexiones lentas o listas largas.",
        unidad: 4, orden: 145, subtema: "4.1.3. Patrones", tituloUnidad: "Usabilidad"
    },
    // 4.2. Ingeniería de la usabilidad (Objetivos y Ciclo de vida)
    {
        pregunta: "¿Cuál es el objetivo principal de la Ingeniería de la Usabilidad?",
        opciones: { A: "Hacer el software bonito.", B: "Garantizar que el producto sea fácil de usar y satisfaga las necesidades del usuario mediante un proceso sistemático.", C: "Escribir el código rápido.", D: "Vender más licencias." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Transforma la usabilidad de un 'arte' a una disciplina ingenieril con procesos y métricas.",
        unidad: 4, orden: 146, subtema: "4.2.1. Objetivos de la ingeniería de la usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "En el ciclo de vida de la usabilidad, ¿qué se hace en la fase de 'Análisis de Usuarios'? ",
        opciones: { A: "Dibujar la interfaz.", B: "Definir los perfiles de usuario (Personas) y sus objetivos (Tareas).", C: "Programar el backend.", D: "Lanzar el producto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el punto de partida: entender para quién diseñamos.",
        unidad: 4, orden: 147, subtema: "4.2.2. Ciclo de vida de la ingeniería de la usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué caracteriza al ciclo de vida de la ingeniería de usabilidad?",
        opciones: { A: "Es lineal y rígido.", B: "Es iterativo: Diseño -> Prototipo -> Evaluación -> Rediseño.", C: "No tiene evaluación.", D: "Se hace solo al final." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La iteración es clave; es imposible acertar al diseño perfecto en el primer intento.",
        unidad: 4, orden: 148, subtema: "4.2.2. Ciclo de vida de la ingeniería de la usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué es el 'Prototipado' en este ciclo?",
        opciones: { A: "El producto final.", B: "Crear versiones preliminares (baja o alta fidelidad) para probar ideas antes de construir el software real.", C: "Escribir la documentación.", D: "Hacer el logo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite fallar rápido y barato.",
        unidad: 4, orden: 149, subtema: "4.2.2. Ciclo de vida de la ingeniería de la usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué rol juega la 'Evaluación' en el ciclo de usabilidad?",
        opciones: { A: "Ninguno.", B: "Validar si el diseño cumple con los objetivos de usabilidad mediante pruebas con usuarios o inspecciones.", C: "Calcular el costo.", D: "Decidir el nombre de la app." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Sin evaluación, el diseño se basa solo en suposiciones.",
        unidad: 4, orden: 150, subtema: "4.2.2. Ciclo de vida de la ingeniería de la usabilidad", tituloUnidad: "Usabilidad"
    },
    // 4.3. Requerimientos de usabilidad
    {
        pregunta: "¿Cómo se debe redactar un Requerimiento de Usabilidad?",
        opciones: { A: "De forma vaga ('que sea fácil').", B: "De forma cuantificable y verificable (ej. 'El 90% de usuarios podrá completar la tarea X en menos de 30 segundos').", C: "Usando términos técnicos.", D: "No se escriben." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Deben ser medibles para poder verificar si se cumplieron o no.",
        unidad: 4, orden: 151, subtema: "4.3. Requerimientos de usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué tipo de métrica se usa para un requerimiento de 'Eficacia'?",
        opciones: { A: "Tiempo.", B: "Tasa de éxito (porcentaje de tareas completadas correctamente).", C: "Escala de satisfacción.", D: "Número de clics." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Eficacia = ¿Se logró el objetivo?",
        unidad: 4, orden: 152, subtema: "4.3. Requerimientos de usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué métrica define un requerimiento de 'Eficiencia'?",
        opciones: { A: "Tasa de éxito.", B: "Tiempo empleado en la tarea (Time on Task).", C: "Color del botón.", D: "Satisfacción." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Eficiencia = ¿Cuánto recurso (tiempo) costó lograr el objetivo?",
        unidad: 4, orden: 153, subtema: "4.3. Requerimientos de usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué mide la escala SUS (System Usability Scale) en un requerimiento?",
        opciones: { A: "Velocidad.", B: "Satisfacción subjetiva del usuario.", C: "Errores.", D: "Accesibilidad." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un estándar para medir qué tan 'cómodo' se siente el usuario con el sistema.",
        unidad: 4, orden: 154, subtema: "4.3. Requerimientos de usabilidad", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "Un requerimiento de usabilidad para un cajero automático podría ser...",
        opciones: { A: "Que tenga pantalla táctil.", B: "Que un usuario pueda retirar dinero en menos de 45 segundos.", C: "Que use Windows.", D: "Que sea gris." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Define un criterio de desempeño (tiempo) crítico para ese contexto de uso.",
        unidad: 4, orden: 155, subtema: "4.3. Requerimientos de usabilidad", tituloUnidad: "Usabilidad"
    },
    // 4.4. Métodos para la inspección de usabilidad (Heurísticas y Evaluación)
    {
        pregunta: "¿En qué consisten las 'Heurísticas de Nielsen'?",
        opciones: { A: "Son leyes físicas.", B: "Son 10 principios generales de diseño de interacción usados para inspeccionar problemas de usabilidad en una interfaz.", C: "Son reglas de programación.", D: "Son encuestas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Incluyen principios como 'Visibilidad del estado' y 'Prevención de errores'.",
        unidad: 4, orden: 156, subtema: "4.4.1. Heurísticas", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "La heurística 'Reconocimiento antes que recuerdo' sugiere...",
        opciones: { A: "Que el usuario memorice comandos.", B: "Hacer visibles los objetos, acciones y opciones; el usuario no debería tener que recordar información de una parte del diálogo a otra.", C: "Usar línea de comandos.", D: "Ocultar los menús." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es más fácil elegir de una lista (menú) que recordar el nombre del comando.",
        unidad: 4, orden: 157, subtema: "4.4.1. Heurísticas", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué es una 'Evaluación Heurística'?",
        opciones: { A: "Una prueba con 100 usuarios.", B: "Un método de inspección donde un pequeño grupo de expertos evalúa la interfaz contra una lista de principios reconocidos.", C: "Una prueba automatizada.", D: "Una entrevista." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un método de descuento (barato y rápido) que no requiere usuarios reales.",
        unidad: 4, orden: 158, subtema: "4.4.2. Evaluación", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "¿Qué es un 'Recorrido Cognitivo' (Cognitive Walkthrough)?",
        opciones: { A: "Caminar por la oficina.", B: "Un método de inspección donde los evaluadores simulan ser usuarios recorriendo paso a paso una tarea para ver si sabrían qué hacer.", C: "Una prueba de memoria.", D: "Un diagrama de flujo." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se enfoca en la facilidad de aprendizaje y exploración del sistema.",
        unidad: 4, orden: 159, subtema: "4.4.2. Evaluación", tituloUnidad: "Usabilidad"
    },
    {
        pregunta: "La heurística 'Control y libertad del usuario' implica...",
        opciones: { A: "Que el usuario haga lo que quiera.", B: "Proporcionar 'salidas de emergencia' claras (ej. Deshacer, Cancelar) para salir de estados no deseados sin tener que pasar por un diálogo extendido.", C: "No poner botones de salir.", D: "Bloquear al usuario." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los usuarios cometen errores; el sistema debe permitirles rectificar fácilmente.",
        unidad: 4, orden: 160, subtema: "4.4.1. Heurísticas", tituloUnidad: "Usabilidad"
    },
    // --- UNIDAD 5: Tecnologías y herramientas para apoyo en la interacción humano-computadora ---
    
    // 5.1. Acelerómetros
    {
        pregunta: "¿Qué es un acelerómetro en el contexto de dispositivos móviles?",
        opciones: { A: "Un sensor que mide la velocidad de internet.", B: "Un dispositivo electromecánico (MEMS) que mide las fuerzas de aceleración, incluyendo la gravedad, que actúan sobre el dispositivo.", C: "Un sensor que mide la rotación.", D: "Un GPS interno." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mide la fuerza de aceleración lineal en m/s² aplicada al dispositivo en los ejes X, Y y Z.",
        unidad: 5, orden: 161, subtema: "5.1. Acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿En qué unidad de medida reporta datos típicamente un acelerómetro estándar?",
        opciones: { A: "Metros por segundo (m/s).", B: "Metros por segundo al cuadrado (m/s²).", C: "Grados por segundo.", D: "Radianes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Al medir aceleración (cambio de velocidad), la unidad física estándar es m/s².",
        unidad: 5, orden: 162, subtema: "5.1. Acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué tecnología permite integrar acelerómetros diminutos en los smartphones?",
        opciones: { A: "Tubos de vacío.", B: "MEMS (Sistemas Microelectromecánicos).", C: "Transistores gigantes.", D: "Láseres." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Los MEMS permiten crear estructuras mecánicas microscópicas en silicio que detectan el movimiento.",
        unidad: 5, orden: 163, subtema: "5.1. Acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuántos ejes de movimiento mide un acelerómetro estándar en un teléfono?",
        opciones: { A: "1 eje (X).", B: "2 ejes (X, Y).", C: "3 ejes (X, Y, Z).", D: "6 ejes." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Mide el movimiento tridimensional: izquierda-derecha, arriba-abajo y adelante-atrás.",
        unidad: 5, orden: 164, subtema: "5.1. Acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "Si un teléfono está en caída libre (en el vacío), ¿qué marca el acelerómetro?",
        opciones: { A: "9.8 m/s².", B: "Cerca de 0 m/s² en todos los ejes.", C: "100 m/s².", D: "-9.8 m/s²." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. En caída libre, la gravedad tira del marco y de la masa interna igual, por lo que el sensor no detecta fuerza relativa (ingravidez).",
        unidad: 5, orden: 165, subtema: "5.1. Acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.1.1. Generalidades de los acelerómetros
    {
        pregunta: "¿Cuál es una limitación común de los acelerómetros 'baratos'?",
        opciones: { A: "No miden la gravedad.", B: "Sufren de 'ruido' (jitter) y deriva en las mediciones, requiriendo filtros de software.", C: "Solo funcionan de día.", D: "Gastan mucha batería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los datos crudos suelen oscilar mucho, por lo que se necesita suavizarlos.",
        unidad: 5, orden: 166, subtema: "5.1.1. Generalidades de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'frecuencia de muestreo' (sampling rate) en un acelerómetro?",
        opciones: { A: "El volumen del sonido.", B: "Cuántas veces por segundo el sensor lee y reporta datos de aceleración (ej. 50Hz).", C: "La velocidad del procesador.", D: "La resolución de pantalla." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Para juegos se requiere una frecuencia alta (ej. 60Hz o más) para detectar movimientos rápidos.",
        unidad: 5, orden: 167, subtema: "5.1.1. Generalidades de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿El acelerómetro consume más o menos energía que el GPS?",
        opciones: { A: "Mucho más.", B: "Significativamente menos.", C: "Igual.", D: "El acelerómetro no usa energía." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un sensor de muy bajo consumo, ideal para monitoreo continuo (ej. contar pasos en segundo plano).",
        unidad: 5, orden: 168, subtema: "5.1.1. Generalidades de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Puede un acelerómetro por sí solo medir la rotación pura (girar sobre su eje)?",
        opciones: { A: "Sí, con alta precisión.", B: "No, mide cambios de velocidad lineal; para rotación pura se necesita un giroscopio.", C: "Sí, si el teléfono es caro.", D: "Solo si gira rápido." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El acelerómetro no distingue bien un giro sobre el propio eje si no hay cambio en la orientación respecto a la gravedad.",
        unidad: 5, orden: 169, subtema: "5.1.1. Generalidades de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el 'Rango Dinámico' de un acelerómetro?",
        opciones: { A: "Los colores que ve.", B: "La amplitud máxima de aceleración que puede medir antes de saturarse (ej. ±2g, ±4g, ±16g).", C: "La distancia al suelo.", D: "La duración de la batería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Para detectar choques de auto se necesita un rango alto (ej. ±16g); para rotar pantalla basta uno bajo (±2g).",
        unidad: 5, orden: 170, subtema: "5.1.1. Generalidades de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.1.2. Acelerómetros y el Sistema de Coordenadas
    {
        pregunta: "En el sistema de coordenadas estándar de Android/iOS, ¿hacia dónde apunta el eje Z positivo?",
        opciones: { A: "Hacia la derecha.", B: "Hacia arriba.", C: "Saliendo de la pantalla hacia el usuario.", D: "Entrando a la pantalla." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. El eje Z es perpendicular a la pantalla.",
        unidad: 5, orden: 171, subtema: "5.1.2. Acelerómetros y el Sistema de Coordenadas", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "Si pones el teléfono plano sobre una mesa boca arriba, ¿qué eje mide la gravedad?",
        opciones: { A: "Eje X.", B: "Eje Y.", C: "Eje Z (+9.8 m/s²).", D: "Ninguno." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La gravedad empuja el teléfono 'hacia abajo', lo que el sensor reporta como una fuerza positiva en Z (reacción normal).",
        unidad: 5, orden: 172, subtema: "5.1.2. Acelerómetros y el Sistema de Coordenadas", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué sucede con las coordenadas del acelerómetro cuando giras el dispositivo?",
        opciones: { A: "Se quedan fijas respecto al mundo.", B: "Giran con el dispositivo; son relativas al cuerpo del teléfono, no a la Tierra.", C: "Se apagan.", D: "Se invierten." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El eje 'Y' siempre es el 'largo' del teléfono, aunque lo pongas de cabeza.",
        unidad: 5, orden: 173, subtema: "5.1.2. Acelerómetros y el Sistema de Coordenadas", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "En posición vertical normal (Portrait), el eje Y positivo apunta...",
        opciones: { A: "Hacia la derecha.", B: "Hacia la parte superior del teléfono (auricular).", C: "Hacia abajo.", D: "Hacia atrás." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Y+ es 'arriba' en el teléfono, X+ es 'derecha'.",
        unidad: 5, orden: 174, subtema: "5.1.2. Acelerómetros y el Sistema de Coordenadas", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Por qué es importante 'remapear' las coordenadas al cambiar la orientación de pantalla?",
        opciones: { A: "Para ahorrar batería.", B: "Porque si la app cambia a Landscape, lo que antes era 'abajo' (Y-) ahora es 'izquierda' (X-); la lógica del juego debe ajustarse.", C: "No es importante.", D: "Para calibrar el sensor." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Si no remapeas, mover el teléfono a la derecha podría mover el personaje hacia abajo en el juego.",
        unidad: 5, orden: 175, subtema: "5.1.2. Acelerómetros y el Sistema de Coordenadas", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.1.3. Acelerómetros y la orientación de la pantalla
    {
        pregunta: "¿Cómo sabe el sistema cuándo rotar la pantalla de vertical a horizontal?",
        opciones: { A: "Usando el GPS.", B: "Analizando los vectores de gravedad del acelerómetro para ver qué lado del teléfono apunta al suelo.", C: "Usando la cámara.", D: "Adivinando." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Si la fuerza de gravedad se mueve del eje Y al eje X, el sistema deduce que el teléfono se giró.",
        unidad: 5, orden: 176, subtema: "5.1.3. Acelerómetros y la orientación de la pantalla", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'Histéresis' en el cambio de orientación?",
        opciones: { A: "Un error de historia.", B: "Un retardo o umbral intencional para evitar que la pantalla rote frenéticamente con movimientos pequeños o vibraciones.", C: "La velocidad de rotación.", D: "Un virus." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Evita que la pantalla 'baile' si inclinas el teléfono justo en el límite de 45 grados.",
        unidad: 5, orden: 177, subtema: "5.1.3. Acelerómetros y la orientación de la pantalla", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuál es el problema de usar el acelerómetro para la orientación cuando el usuario está acostado de lado?",
        opciones: { A: "El acelerómetro se apaga.", B: "La gravedad sigue apuntando al suelo real, pero la 'vertical' relativa del usuario ha cambiado, causando rotaciones no deseadas.", C: "No funciona en la cama.", D: "La pantalla se pone negra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un problema clásico de usabilidad. El sensor conoce la gravedad, no la posición de tu cabeza.",
        unidad: 5, orden: 178, subtema: "5.1.3. Acelerómetros y la orientación de la pantalla", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué función de usabilidad soluciona los cambios de orientación no deseados?",
        opciones: { A: "El bloqueo de orientación (Orientation Lock).", B: "Apagar el teléfono.", C: "El modo avión.", D: "Bajar el brillo." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Permite al usuario forzar el modo Retrato o Paisaje ignorando al sensor.",
        unidad: 5, orden: 179, subtema: "5.1.3. Acelerómetros y la orientación de la pantalla", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "Para juegos, ¿qué orientación se suele forzar?",
        opciones: { A: "Ninguna, debe ser libre.", B: "Landscape (Horizontal) o Portrait (Vertical) fija, para asegurar que los controles táctiles tengan espacio suficiente.", C: "Diagonal.", D: "Invertida." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Cambiar el layout de un juego en tiempo real es complejo y suele afectar la jugabilidad.",
        unidad: 5, orden: 180, subtema: "5.1.3. Acelerómetros y la orientación de la pantalla", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.1.4. Acelerómetros y la medición de la gravedad
    {
        pregunta: "Cuando el dispositivo está en reposo, ¿qué fuerza detecta el acelerómetro?",
        opciones: { A: "Ninguna (0).", B: "Solo la fuerza de la gravedad de la Tierra (~9.8 m/s²).", C: "La fuerza de rotación de la Tierra.", D: "La fuerza magnética." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un acelerómetro no distingue entre aceleración por movimiento y aceleración por gravedad estática.",
        unidad: 5, orden: 181, subtema: "5.1.4. Acelerómetros y la medición de la gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "Para detectar un 'movimiento de usuario' (ej. lanzar el teléfono), ¿qué se debe hacer con el dato de gravedad?",
        opciones: { A: "Multiplicarlo por 2.", B: "Filtrarlo (restarlo) de los datos brutos del acelerómetro para obtener la aceleración lineal pura.", C: "Sumarlo.", D: "Ignorarlo no es necesario." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Dato Crudo = Gravedad + Movimiento Usuario. Para saber el movimiento, debes restar la gravedad.",
        unidad: 5, orden: 182, subtema: "5.1.4. Acelerómetros y la medición de la gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué tipo de filtro se usa para aislar la gravedad?",
        opciones: { A: "Filtro de paso alto (High-pass).", B: "Filtro de paso bajo (Low-pass).", C: "Filtro de café.", D: "Filtro de spam." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La gravedad es una fuerza constante (baja frecuencia). El filtro de paso bajo deja pasar lo constante y elimina los movimientos rápidos.",
        unidad: 5, orden: 183, subtema: "5.1.4. Acelerómetros y la medición de la gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cómo se usa la gravedad para nivelar cuadros (app de Nivel de Burbuja)?",
        opciones: { A: "Usando la cámara.", B: "Midiendo las componentes de la gravedad en X e Y; si ambas son 0, el teléfono está perfectamente plano.", C: "Usando el micrófono.", D: "Usando el GPS." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una aplicación directa de la medición vectorial de la gravedad.",
        unidad: 5, orden: 184, subtema: "5.1.4. Acelerómetros y la medición de la gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "Si el acelerómetro marca 0 m/s² en los tres ejes, significa que...",
        opciones: { A: "El teléfono está apagado.", B: "El teléfono está en reposo.", C: "El teléfono está en caída libre.", D: "El teléfono está cargando." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Es la única situación donde la fuerza de gravedad se cancela con la aceleración de caída.",
        unidad: 5, orden: 185, subtema: "5.1.4. Acelerómetros y la medición de la gravedad", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.1.5. Otras aplicaciones de los acelerómetros vinculadas a la usabilidad
    {
        pregunta: "¿Qué es el gesto 'Shake to Undo' (Agitar para deshacer)?",
        opciones: { A: "Un comando de voz.", B: "Una interacción basada en acelerómetro donde un movimiento brusco revierte la última acción de texto.", C: "Un error de sistema.", D: "Una función de cámara." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Popularizado por iOS, usa picos de aceleración para detectar el gesto.",
        unidad: 5, orden: 186, subtema: "5.1.5. Otras aplicaciones de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cómo ayuda el acelerómetro en el ahorro de energía?",
        opciones: { A: "Recarga la batería con movimiento.", B: "Detecta si el teléfono está quieto sobre una mesa por mucho tiempo para entrar en modo de suspensión profunda (Doze mode).", C: "Enfría el procesador.", D: "Apaga el WiFi." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Si no hay movimiento, el sistema asume que no se está usando.",
        unidad: 5, orden: 187, subtema: "5.1.5. Otras aplicaciones de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cómo funciona un podómetro básico (contador de pasos) con acelerómetro?",
        opciones: { A: "Usa GPS.", B: "Detecta los picos rítmicos de aceleración vertical que ocurren cada vez que el pie impacta el suelo.", C: "Mide la distancia.", D: "Escucha los pasos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Identifica patrones cíclicos en la señal del sensor.",
        unidad: 5, orden: 188, subtema: "5.1.5. Otras aplicaciones de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "El control de juegos de carreras inclinando el teléfono es un ejemplo de...",
        opciones: { A: "Entrada por teclado.", B: "Entrada gestual continua basada en acelerómetro.", C: "Realidad virtual.", D: "Mala usabilidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mapea la inclinación (gravedad) a la dirección del volante.",
        unidad: 5, orden: 189, subtema: "5.1.5. Otras aplicaciones de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la función 'Levantar para despertar' (Raise to wake)?",
        opciones: { A: "Una alarma.", B: "Usar el acelerómetro para detectar el gesto de levantar el teléfono y encender la pantalla automáticamente sin tocar botones.", C: "Un comando de voz.", D: "Un sensor de luz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mejora la usabilidad al eliminar un paso (presionar botón) para ver notificaciones.",
        unidad: 5, orden: 190, subtema: "5.1.5. Otras aplicaciones de los acelerómetros", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.2. GPS
    {
        pregunta: "¿Qué significa GPS?",
        opciones: { A: "General Position System.", B: "Global Positioning System.", C: "Geographic Place Search.", D: "Global Phone Standard." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Sistema de Posicionamiento Global.",
        unidad: 5, orden: 191, subtema: "5.2. GPS", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuántos satélites mínimos necesita el GPS para determinar una posición 3D (latitud, longitud y altitud)?",
        opciones: { A: "2", B: "3", C: "4", D: "1" },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Se requieren 4 para resolver las incógnitas (X, Y, Z y Tiempo).",
        unidad: 5, orden: 192, subtema: "5.2. GPS", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el A-GPS (GPS Asistido)?",
        opciones: { A: "Un GPS mejor.", B: "Un sistema que usa datos de la red celular/WiFi para acelerar el cálculo de la posición inicial (Time to First Fix).", C: "Un GPS analógico.", D: "Un mapa de papel." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El GPS puro tarda minutos en arrancar; A-GPS baja datos de efemérides por internet para ser casi instantáneo.",
        unidad: 5, orden: 193, subtema: "5.2. GPS", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuál es una desventaja crítica del GPS para la usabilidad en interiores?",
        opciones: { A: "Es muy preciso.", B: "La señal satelital no atraviesa bien techos y paredes, por lo que no funciona o es muy impreciso dentro de edificios.", C: "Es muy barato.", D: "Gasta poca batería." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Para interiores se usan otras tecnologías como WiFi RTT o Beacons.",
        unidad: 5, orden: 194, subtema: "5.2. GPS", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Por qué las apps de mapas piden permiso de ubicación 'Solo al usarse'?",
        opciones: { A: "Para molestar.", B: "Para proteger la privacidad del usuario y ahorrar batería, evitando el rastreo constante en segundo plano.", C: "Porque el GPS se calienta.", D: "Es un error." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un patrón de diseño de privacidad y eficiencia energética.",
        unidad: 5, orden: 195, subtema: "5.2. GPS", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3. Sensores (General)
    {
        pregunta: "¿Qué es un 'Sensor Virtual' o sintético?",
        opciones: { A: "Un sensor falso.", B: "Un sensor que no existe físicamente, sino que obtiene datos procesando y combinando información de uno o más sensores físicos (ej. Gravedad, Orientación).", C: "Un virus.", D: "Un sensor de realidad virtual." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Abstrae la complejidad matemática para el desarrollador.",
        unidad: 5, orden: 196, subtema: "5.3. Sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'frecuencia de muestreo' en sensores?",
        opciones: { A: "El volumen.", B: "El intervalo de tiempo entre cada lectura de datos del sensor (ej. SENSOR_DELAY_GAME).", C: "La vida útil.", D: "El precio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una frecuencia alta da datos suaves pero gasta batería; una baja ahorra energía.",
        unidad: 5, orden: 197, subtema: "5.3. Sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el 'Sensor Batching' (Agrupamiento)?",
        opciones: { A: "Un lote de sensores defectuosos.", B: "Una técnica para ahorrar batería donde el hardware acumula lecturas y las envía al procesador en grupos, permitiendo que la CPU duerma más tiempo.", C: "Mezclar sensores.", D: "Calibrar sensores." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Clave para monitoreo de actividad (pasos) de bajo consumo.",
        unidad: 5, orden: 198, subtema: "5.3. Sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el 'Sensor de Eventos' (ej. detector de pasos)?",
        opciones: { A: "Un sensor que graba video.", B: "Un sensor que solo reporta datos cuando ocurre algo específico, en lugar de enviar un flujo continuo de datos.", C: "Un calendario.", D: "Una alarma." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es mucho más eficiente que leer el acelerómetro crudo constantemente.",
        unidad: 5, orden: 199, subtema: "5.3. Sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'Latencia de reporte'?",
        opciones: { A: "El tiempo que tarda un evento físico en ser reportado a la aplicación.", B: "La velocidad de la luz.", C: "La duración de la batería.", D: "El tamaño del sensor." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. En aplicaciones de Realidad Virtual, una latencia alta causa mareos.",
        unidad: 5, orden: 200, subtema: "5.3. Sensores", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.1. Sensor de Luz y Sensor de Proximidad
    {
        pregunta: "¿Qué mide el sensor de luz ambiental?",
        opciones: { A: "La temperatura de color.", B: "La iluminancia en Lux.", C: "Los rayos X.", D: "La distancia." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Lux es la unidad estándar de iluminancia.",
        unidad: 5, orden: 201, subtema: "5.3.1. Sensor de Luz y Sensor de Proximidad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuál es el uso principal de usabilidad del sensor de luz?",
        opciones: { A: "Tomar fotos.", B: "Ajuste automático del brillo de pantalla.", C: "Medir el sol.", D: "Detectar movimiento." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Mejora la legibilidad y ahorra batería.",
        unidad: 5, orden: 202, subtema: "5.3.1. Sensor de Luz y Sensor de Proximidad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cómo funciona generalmente el sensor de proximidad en un celular?",
        opciones: { A: "Con cámara.", B: "Con un LED infrarrojo y un receptor que mide la luz reflejada por un objeto cercano (la oreja).", C: "Con sonido.", D: "Con calor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un sistema óptico simple.",
        unidad: 5, orden: 203, subtema: "5.3.1. Sensor de Luz y Sensor de Proximidad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "La mayoría de los sensores de proximidad en móviles son...",
        opciones: { A: "Analógicos de alta precisión.", B: "Binarios (Cerca / Lejos).", C: "De largo alcance (metros).", D: "Térmicos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Generalmente solo dicen 'hay algo pegado a la pantalla' o 'no hay nada', con un rango de pocos centímetros.",
        unidad: 5, orden: 204, subtema: "5.3.1. Sensor de Luz y Sensor de Proximidad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué función de usabilidad habilita el sensor de proximidad?",
        opciones: { A: "Apagar la pantalla en llamadas para evitar toques accidentales con la cara.", B: "Medir distancias largas.", C: "Mejorar el audio.", D: "Detectar gestos complejos." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Previene colgar la llamada con la mejilla.",
        unidad: 5, orden: 205, subtema: "5.3.1. Sensor de Luz y Sensor de Proximidad", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.2. Sensor de Temperatura
    {
        pregunta: "¿Qué mide típicamente el sensor de temperatura 'interno'?",
        opciones: { A: "La temperatura del cuarto.", B: "La temperatura de la CPU o la batería.", C: "La temperatura del usuario.", D: "El clima." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Se usa para protección térmica del hardware.",
        unidad: 5, orden: 206, subtema: "5.3.2. Sensor de Temperatura", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Por qué es difícil medir la temperatura ambiente con un celular?",
        opciones: { A: "No tienen sensores.", B: "El calor generado por la propia batería y procesador del teléfono afecta la lectura, requiriendo calibración compleja.", C: "Es ilegal.", D: "Nadie lo necesita." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El teléfono 'se calienta a sí mismo', sesgando la medición del entorno.",
        unidad: 5, orden: 207, subtema: "5.3.2. Sensor de Temperatura", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Para qué serviría un sensor de temperatura ambiente externo?",
        opciones: { A: "Para estaciones meteorológicas personales o aplicaciones industriales.", B: "Para cocinar.", C: "Para juegos.", D: "Para el GPS." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Algunos teléfonos especializados lo incluyen.",
        unidad: 5, orden: 208, subtema: "5.3.2. Sensor de Temperatura", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué acción toma el sistema si el sensor térmico detecta sobrecalentamiento?",
        opciones: { A: "Explota.", B: "Reduce la velocidad del procesador (Throttling) o apaga el dispositivo para evitar daños.", C: "Sube el brillo.", D: "Envía un mensaje." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un mecanismo de seguridad crítico.",
        unidad: 5, orden: 209, subtema: "5.3.2. Sensor de Temperatura", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿En qué unidad se reporta la temperatura?",
        opciones: { A: "Fahrenheit.", B: "Grados Celsius.", C: "Kelvin.", D: "Joules." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el estándar en APIs de sensores.",
        unidad: 5, orden: 210, subtema: "5.3.2. Sensor de Temperatura", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.3. Sensor de Presión y Sensor Giroscopio
    {
        pregunta: "¿Qué es un Barómetro en un celular?",
        opciones: { A: "Sensor de presión atmosférica.", B: "Sensor de humedad.", C: "Sensor de luz.", D: "Sensor de peso." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Mide la presión del aire en hPa o mbar.",
        unidad: 5, orden: 211, subtema: "5.3.3. Sensor de Presión y Sensor Giroscopio", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuál es el uso principal de usabilidad del barómetro?",
        opciones: { A: "Predecir lluvia.", B: "Ayudar al GPS a determinar la altitud (eje Z) más rápido, detectando cambios de piso en interiores.", C: "Medir la presión arterial.", D: "Detectar toques." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Detectar si subiste escaleras es posible gracias al cambio de presión.",
        unidad: 5, orden: 212, subtema: "5.3.3. Sensor de Presión y Sensor Giroscopio", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué mide un Giroscopio?",
        opciones: { A: "Velocidad lineal.", B: "Velocidad angular (tasa de rotación) alrededor de los ejes.", C: "Posición.", D: "Gravedad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mide qué tan rápido está girando el dispositivo (en rad/s).",
        unidad: 5, orden: 213, subtema: "5.3.3. Sensor de Presión y Sensor Giroscopio", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿En qué se diferencia el giroscopio del acelerómetro?",
        opciones: { A: "No hay diferencia.", B: "El acelerómetro mide movimiento lineal e inclinación estática; el giroscopio mide giros y rotaciones complejas con mayor precisión.", C: "El giroscopio es para GPS.", D: "El acelerómetro es digital." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. El giroscopio es esencial para juegos y VR, donde el acelerómetro es lento o ruidoso.",
        unidad: 5, orden: 214, subtema: "5.3.3. Sensor de Presión y Sensor Giroscopio", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'Deriva' (Drift) en un giroscopio?",
        opciones: { A: "Moverse en auto.", B: "Un error acumulativo donde la orientación calculada se desvía lentamente de la realidad con el tiempo.", C: "Un modo de juego.", D: "Una calibración." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Se corrige usando datos del acelerómetro (fusión de sensores).",
        unidad: 5, orden: 215, subtema: "5.3.3. Sensor de Presión y Sensor Giroscopio", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.4. Sensor de Campo Magnético y Sensor de Orientación
    {
        pregunta: "¿Qué mide el Magnetómetro?",
        opciones: { A: "La fuerza del campo magnético terrestre en los ejes X, Y, Z.", B: "Imanes de refrigerador.", C: "La gravedad.", D: "La electricidad." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Mide el campo en micro-Teslas (uT).",
        unidad: 5, orden: 216, subtema: "5.3.4. Sensor de Campo Magnético y Sensor de Orientación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuál es el uso principal del magnetómetro?",
        opciones: { A: "Detectar metales.", B: "Funcionar como brújula digital para encontrar el Norte.", C: "Cargar batería.", D: "Medir la luz." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Esencial para la orientación en mapas.",
        unidad: 5, orden: 217, subtema: "5.3.4. Sensor de Campo Magnético y Sensor de Orientación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la interferencia 'Hard Iron'?",
        opciones: { A: "Un metal duro.", B: "Interferencia magnética causada por componentes magnetizados dentro del propio dispositivo (ej. altavoz).", C: "Un error de software.", D: "Una carcasa de hierro." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Requiere calibración (el movimiento de 'ocho') para corregirse.",
        unidad: 5, orden: 218, subtema: "5.3.4. Sensor de Campo Magnético y Sensor de Orientación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el sensor de Orientación (obsoleto en Android)?",
        opciones: { A: "Un sensor físico.", B: "Un sensor virtual antiguo que daba Azimuth, Pitch y Roll, ahora reemplazado por el Vector de Rotación.", C: "Un GPS.", D: "Un mapa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Daba datos en grados, pero tenía problemas matemáticos (Gimbal Lock).",
        unidad: 5, orden: 219, subtema: "5.3.4. Sensor de Campo Magnético y Sensor de Orientación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el 'Azimuth'?",
        opciones: { A: "El ángulo respecto al Norte (0=Norte, 90=Este, etc.).", B: "La inclinación vertical.", C: "El giro del teléfono.", D: "La altura." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es la dirección de la brújula.",
        unidad: 5, orden: 220, subtema: "5.3.4. Sensor de Campo Magnético y Sensor de Orientación", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.5. Sensor de Gravedad
    {
        pregunta: "¿Qué es el sensor de Gravedad (virtual)?",
        opciones: { A: "Un sensor físico.", B: "Un sensor de software que aísla la fuerza de gravedad de los datos del acelerómetro, eliminando el movimiento del usuario.", C: "Mide el peso.", D: "No existe." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Provee un vector 3D que apunta al centro de la Tierra.",
        unidad: 5, orden: 221, subtema: "5.3.5. Sensor de Gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Para qué sirve el sensor de gravedad en juegos?",
        opciones: { A: "Para nada.", B: "Para controlar la inclinación sin que los movimientos bruscos de la mano (sacudidas) afecten el control.", C: "Para saltar.", D: "Para disparar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es más estable que el acelerómetro crudo.",
        unidad: 5, orden: 222, subtema: "5.3.5. Sensor de Gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuánto mide el vector de gravedad en reposo?",
        opciones: { A: "0.", B: "Aprox 9.8 m/s².", C: "Varía mucho.", D: "100." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Siempre mide 1g.",
        unidad: 5, orden: 223, subtema: "5.3.5. Sensor de Gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cómo ayuda el sensor de gravedad a la rotación de pantalla?",
        opciones: { A: "Mide la luz.", B: "Indica qué lado del dispositivo está 'abajo', permitiendo al SO orientar la interfaz correctamente.", C: "Usa la cámara.", D: "Usa el GPS." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la base de la autorotación.",
        unidad: 5, orden: 224, subtema: "5.3.5. Sensor de Gravedad", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Se requiere un giroscopio para tener sensor de gravedad?",
        opciones: { A: "Sí, siempre.", B: "No estrictamente, se puede calcular con acelerómetro y filtro de paso bajo, pero el giroscopio lo hace más rápido y preciso.", C: "No, usa el GPS.", D: "Sí, y un barómetro." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La fusión de sensores mejora la respuesta.",
        unidad: 5, orden: 225, subtema: "5.3.5. Sensor de Gravedad", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.6. Sensor de Aceleración Linear y Sensor de Vector de Rotación
    {
        pregunta: "¿Qué es la 'Aceleración Lineal'?",
        opciones: { A: "La aceleración total.", B: "Aceleración del dispositivo - Gravedad. (Representa solo el movimiento generado por el usuario).", C: "La gravedad.", D: "La velocidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Útil para detectar gestos de sacudida o desplazamiento.",
        unidad: 5, orden: 226, subtema: "5.3.6. Sensor de Aceleración Linear y Sensor de Vector de Rotación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el 'Vector de Rotación'?",
        opciones: { A: "Una brújula.", B: "El sensor más avanzado para determinar la orientación del dispositivo en el espacio, fusionando acelerómetro, giroscopio y magnetómetro.", C: "Un giroscopio simple.", D: "Un mapa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Entrega la orientación como un Cuaternión.",
        unidad: 5, orden: 227, subtema: "5.3.6. Sensor de Aceleración Linear y Sensor de Vector de Rotación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Por qué se prefieren los Cuaterniones (usados en Vector de Rotación) sobre los Ángulos de Euler?",
        opciones: { A: "Son más fáciles de entender.", B: "Evitan el problema del 'Gimbal Lock' (bloqueo de cardán) y son más eficientes para calcular rotaciones 3D.", C: "Usan menos memoria.", D: "No se prefieren." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Matemáticamente superiores para rotación 3D.",
        unidad: 5, orden: 228, subtema: "5.3.6. Sensor de Aceleración Linear y Sensor de Vector de Rotación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué sensor usarías para detectar que un coche frenó bruscamente?",
        opciones: { A: "Giroscopio.", B: "Aceleración Lineal (detecta el cambio brusco de velocidad en el eje Y/Z del auto).", C: "Gravedad.", D: "Luz." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Quieres medir la fuerza de frenado, excluyendo la gravedad.",
        unidad: 5, orden: 229, subtema: "5.3.6. Sensor de Aceleración Linear y Sensor de Vector de Rotación", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "El Vector de Rotación Geomagnético es una variante que...",
        opciones: { A: "Usa GPS.", B: "No usa el giroscopio (ahorra batería), pero es más lento y menos preciso.", C: "Es el más preciso.", D: "No usa magnetómetro." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Útil para navegación simple a pie.",
        unidad: 5, orden: 230, subtema: "5.3.6. Sensor de Aceleración Linear y Sensor de Vector de Rotación", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.7. Sensor de Campo Cercano de Comunicaciones (NFC)
    {
        pregunta: "¿Qué significa NFC?",
        opciones: { A: "No Field Communication.", B: "Near Field Communication (Comunicación de Campo Cercano).", C: "New Field Connection.", D: "Next Frequency Chip." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Tecnología inalámbrica de muy corto alcance.",
        unidad: 5, orden: 231, subtema: "5.3.7. Sensor de Campo Cercano de Comunicaciones (NFC)", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuál es el rango típico de operación de NFC?",
        opciones: { A: "100 metros.", B: "10 metros.", C: "Menos de 4 cm (toque).", D: "1 kilometro." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Requiere intención explícita (acercar el dispositivo) por seguridad.",
        unidad: 5, orden: 232, subtema: "5.3.7. Sensor de Campo Cercano de Comunicaciones (NFC)", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cuál es un modo de operación de NFC?",
        opciones: { A: "Modo avión.", B: "Modo lector/grabador (leer etiquetas pasivas), P2P (transferir datos) y Emulación de tarjeta (pagos).", C: "Modo solo lectura.", D: "Modo WiFi." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Son los tres modos estándar.",
        unidad: 5, orden: 233, subtema: "5.3.7. Sensor de Campo Cercano de Comunicaciones (NFC)", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "A diferencia del Bluetooth, el NFC...",
        opciones: { A: "Es más rápido.", B: "No requiere emparejamiento manual complejo y se conecta casi instantáneamente.", C: "Tiene más alcance.", D: "Usa más batería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Ideal para interacciones rápidas ('tap and go').",
        unidad: 5, orden: 234, subtema: "5.3.7. Sensor de Campo Cercano de Comunicaciones (NFC)", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es una etiqueta (tag) NFC pasiva?",
        opciones: { A: "Una etiqueta que no funciona.", B: "Un chip sin batería propia que se energiza con el campo magnético del lector (teléfono) para transmitir su pequeña información.", C: "Una etiqueta con batería.", D: "Un código QR." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Son baratas y duraderas.",
        unidad: 5, orden: 235, subtema: "5.3.7. Sensor de Campo Cercano de Comunicaciones (NFC)", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.8. Detección de sensores en el dispositivo
    {
        pregunta: "¿Cómo sabe una aplicación qué sensores tiene el teléfono?",
        opciones: { A: "Adivinando.", B: "Consultando al 'Sensor Manager' del sistema operativo.", C: "Preguntando al usuario.", D: "Buscando en Google." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La API del sistema (ej. Android SensorManager) lista el hardware disponible.",
        unidad: 5, orden: 236, subtema: "5.3.8. Detección de sensores en el dispositivo", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué debe hacer una app si un sensor requerido no existe?",
        opciones: { A: "Crashear.", B: "Degradar la funcionalidad elegantemente (Graceful degradation) o informar al usuario que la función no está disponible.", C: "Inventar datos.", D: "Cerrarse." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Buena práctica de usabilidad.",
        unidad: 5, orden: 237, subtema: "5.3.8. Detección de sensores en el dispositivo", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es el 'Sensor Discovery'?",
        opciones: { A: "Encontrar sensores perdidos.", B: "El proceso programático de enumerar y obtener las capacidades (rango, resolución, energía) de los sensores disponibles.", C: "Un canal de TV.", D: "Un juego." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Permite a la app adaptarse al hardware.",
        unidad: 5, orden: 238, subtema: "5.3.8. Detección de sensores en el dispositivo", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Todos los teléfonos tienen los mismos sensores?",
        opciones: { A: "Sí, es estándar.", B: "No, varía según la gama y el fabricante (ej. el barómetro o giroscopio suelen faltar en gama baja).", C: "Solo los iPhone.", D: "Solo los Android." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La fragmentación de hardware es un reto.",
        unidad: 5, orden: 239, subtema: "5.3.8. Detección de sensores en el dispositivo", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es un 'Wake-up Sensor'?",
        opciones: { A: "Una alarma.", B: "Un sensor capaz de despertar al procesador principal del modo de suspensión cuando detecta un evento.", C: "Un sensor que siempre está prendido.", D: "Un sensor roto." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Importante para funciones como 'Ok Google' o podómetros de bajo consumo.",
        unidad: 5, orden: 240, subtema: "5.3.8. Detección de sensores en el dispositivo", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.9. Interpretación de datos de los sensores
    {
        pregunta: "¿Qué es el 'Ruido' en los datos de un sensor?",
        opciones: { A: "Sonido.", B: "Variaciones aleatorias y errores menores en la lectura del sensor que no corresponden al fenómeno real.", C: "Música.", D: "Datos correctos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Requiere filtrado.",
        unidad: 5, orden: 241, subtema: "5.3.9. Interpretación de datos de los sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué filtro simple se usa para suavizar el ruido de un acelerómetro?",
        opciones: { A: "Filtro de aire.", B: "Media Móvil (Moving Average) o Filtro de paso bajo.", C: "Filtro de Instagram.", D: "No se filtra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Promedia los últimos valores para eliminar picos repentinos.",
        unidad: 5, orden: 242, subtema: "5.3.9. Interpretación de datos de los sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'Fusión de Sensores' (Sensor Fusion)?",
        opciones: { A: "Derretir hardware.", B: "Algoritmos (ej. Filtro de Kalman) que combinan datos de múltiples sensores (acelerómetro + giroscopio + magnetómetro) para obtener un resultado más preciso que cualquier sensor individual.", C: "Usar dos baterías.", D: "Conectar sensores con cables." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Clave para realidad virtual y navegación precisa.",
        unidad: 5, orden: 243, subtema: "5.3.9. Interpretación de datos de los sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Por qué los datos crudos de los sensores necesitan interpretación?",
        opciones: { A: "Porque vienen en otro idioma.", B: "Porque son solo números (voltajes/valores) que no tienen significado semántico hasta que se procesan (ej. convertir aceleración en 'pasos' o 'caída').", C: "Porque están encriptados.", D: "No la necesitan." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El hardware da números; el software da significado.",
        unidad: 5, orden: 244, subtema: "5.3.9. Interpretación de datos de los sensores", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "El 'Reconocimiento de Actividad' (Activity Recognition) es un ejemplo de...",
        opciones: { A: "Magia.", B: "Interpretación avanzada de datos de sensores usando Machine Learning para deducir si el usuario camina, corre o va en auto.", C: "GPS.", D: "Cámara." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Clasifica patrones complejos de acelerómetros.",
        unidad: 5, orden: 245, subtema: "5.3.9. Interpretación de datos de los sensores", tituloUnidad: "Tecnologías y herramientas"
    },

    // 5.3.10. Relaciones de los sensores con la realidad aumentada (AR)
    {
        pregunta: "¿Qué es SLAM en Realidad Aumentada?",
        opciones: { A: "Un golpe.", B: "Simultaneous Localization and Mapping (Localización y Mapeo Simultáneos).", C: "Sensor Light and Motion.", D: "Super Large Augmented Map." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Permite al dispositivo entender su posición en un entorno 3D desconocido.",
        unidad: 5, orden: 246, subtema: "5.3.10. Relaciones de los sensores con la realidad aumentada", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'Odometría Visual Inercial' (VIO)?",
        opciones: { A: "Ver videos.", B: "Combinar datos de la cámara (Visual) con datos del acelerómetro y giroscopio (Inercial) para rastrear el movimiento del dispositivo con alta precisión.", C: "Usar GPS.", D: "Usar brújula." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Base de ARCore y ARKit. La cámara corrige la deriva de los sensores; los sensores cubren movimientos rápidos que la cámara pierde.",
        unidad: 5, orden: 247, subtema: "5.3.10. Relaciones de los sensores con la realidad aumentada", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es la 'Detección de Planos' en AR?",
        opciones: { A: "Ver aviones.", B: "La capacidad del software de identificar superficies horizontales o verticales (mesas, paredes) usando la cámara y sensores para colocar objetos virtuales.", C: "Hacer planos de casas.", D: "Un mapa 2D." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es fundamental para que el objeto virtual 'se apoye' en la mesa.",
        unidad: 5, orden: 248, subtema: "5.3.10. Relaciones de los sensores con la realidad aumentada", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Qué es un 'Ancla' (Anchor) en AR?",
        opciones: { A: "Un barco.", B: "Un punto fijo virtual en el espacio 3D que permite que un objeto digital se quede en su lugar aunque muevas el teléfono.", C: "Un botón de guardado.", D: "Un peso." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Mantiene la ilusión de que el objeto es parte del mundo real.",
        unidad: 5, orden: 249, subtema: "5.3.10. Relaciones de los sensores con la realidad aumentada", tituloUnidad: "Tecnologías y herramientas"
    },
    {
        pregunta: "¿Cómo afecta la iluminación a la AR basada en sensores?",
        opciones: { A: "No afecta.", B: "La poca luz dificulta la parte visual (cámara) del seguimiento, haciendo que los objetos virtuales 'floten' o se pierdan.", C: "Mejora el rastreo.", D: "Gasta menos batería." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los sensores inerciales ayudan, pero la visión por computadora necesita luz para ver el mundo.",
        unidad: 5, orden: 250, subtema: "5.3.10. Relaciones de los sensores con la realidad aumentada", tituloUnidad: "Tecnologías y herramientas"
    }
];