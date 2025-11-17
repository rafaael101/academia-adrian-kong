// ID del curso
export const ID_TECNOLOGIA_SOCIEDAD = "tecnologia-y-sociedad";

// Array de preguntas
export const preguntasTecnologiaSociedad = [
    // --- UNIDAD 1: Tecnología y responsabilidad social ---
    // 1.1.1. Tecnología
    {
        pregunta: "¿Qué es 'tecnología' en su sentido más amplio?",
        opciones: { A: "Solamente computadoras y dispositivos electrónicos.", B: "El conjunto de conocimientos y técnicas que se aplican de manera ordenada para crear bienes o servicios.", C: "Un sinónimo de 'ciencia'.", D: "El estudio de la historia humana." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La tecnología abarca cualquier conjunto de habilidades y conocimientos para resolver un problema o satisfacer una necesidad, desde una lanza de piedra hasta la IA.",
        unidad: 1, orden: 1, subtema: "1.1.1. Tecnología", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Cuál es la relación principal entre 'ciencia' y 'tecnología'?",
        opciones: { A: "Son lo mismo.", B: "La ciencia busca entender el porqué (conocimiento), la tecnología busca el cómo (aplicación).", C: "La tecnología siempre viene antes que la ciencia.", D: "La ciencia es solo teórica y la tecnología solo práctica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La ciencia genera conocimiento sobre el universo, mientras que la tecnología aplica ese conocimiento (u otro) para crear soluciones prácticas.",
        unidad: 1, orden: 2, subtema: "1.1.1. Tecnología", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿A qué se refiere el término 'tecnología dura'?",
        opciones: { A: "A software difícil de programar.", B: "A tecnología que es muy cara.", C: "A la tecnología que produce bienes tangibles (hardware, maquinaria, productos físicos).", D: "A tecnología que no se puede modificar." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La 'tecnología dura' se enfoca en la transformación de materiales para producir objetos tangibles, como una computadora o un coche.",
        unidad: 1, orden: 3, subtema: "1.1.1. Tecnología", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿A qué se refiere el término 'tecnología blanda'?",
        opciones: { A: "A hardware que es flexible.", B: "A conocimientos de gestión, organización, software y metodologías que mejoran el funcionamiento de instituciones.", C: "A tecnología fácil de usar.", D: "A cualquier dispositivo con pantalla táctil." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La 'tecnología blanda' es intangible. Incluye cosas como el software, las metodologías ágiles (Scrum), la logística o el marketing.",
        unidad: 1, orden: 4, subtema: "1.1.1. Tecnología", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Qué es la 'evolución tecnológica'?",
        opciones: { A: "Un proceso donde las computadoras se vuelven más rápidas cada año.", B: "El estudio de cómo la tecnología cambia la biología humana.", C: "El proceso histórico de descubrimiento y perfeccionamiento de herramientas y técnicas a lo largo del tiempo.", D: "Una ley que dice que la tecnología siempre es buena." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el desarrollo histórico de las tecnologías, desde las herramientas de la edad de piedra, pasando por la imprenta, la máquina de vapor y hasta la era digital.",
        unidad: 1, orden: 5, subtema: "1.1.1. Tecnología", tituloUnidad: "Tecnología y responsabilidad social"
    },
    // 1.1.2. Cultura
    {
        pregunta: "¿Qué es 'cultura'?",
        opciones: { A: "Solamente las artes, como la pintura y la música.", B: "El conjunto de conocimientos, creencias, arte, moral, leyes, costumbres y otras capacidades adquiridas por el ser humano como miembro de una sociedad.", C: "Tener un título universitario.", D: "La forma en que se visten las personas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La cultura es el 'tejido social' completo que incluye todo lo que aprendemos y compartimos como parte de un grupo.",
        unidad: 1, orden: 6, subtema: "1.1.2. Cultura", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Cómo impacta la tecnología en la cultura?",
        opciones: { A: "No la impacta, la cultura es independiente.", B: "La tecnología es un producto de la cultura, pero también la modifica (ej. la imprenta cambió cómo se comparte el conocimiento).", C: "La tecnología siempre destruye la cultura.", D: "La cultura solo impacta a la tecnología, no al revés." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una relación bidireccional. La cultura (necesidades, valores) impulsa la creación de tecnología, y esa tecnología (Internet, smartphones) transforma la cultura.",
        unidad: 1, orden: 7, subtema: "1.1.2. Cultura", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Qué es la 'cultura digital'?",
        opciones: { A: "Ver películas en streaming.", B: "La forma en que nos comportamos, interactuamos y pensamos en un entorno mediado por tecnologías digitales e Internet.", C: "Ser bueno en los videojuegos.", D: "Tener muchos seguidores en redes sociales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un subconjunto de la cultura general que abarca las nuevas normas sociales, jergas (memes) y prácticas que han surgido gracias a la era digital.",
        unidad: 1, orden: 8, subtema: "1.1.2. Cultura", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "Un ejemplo de cómo la tecnología cambia la cultura es:",
        opciones: { A: "El desarrollo de un nuevo tipo de tornillo.", B: "Las redes sociales cambiando la forma en que las personas inician relaciones de amistad o pareja.", C: "El color de un nuevo modelo de coche.", D: "Una mejora en la velocidad de un procesador." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Las redes sociales han alterado fundamentalmente las normas y prácticas culturales relacionadas con la interacción social y las relaciones interpersonales.",
        unidad: 1, orden: 9, subtema: "1.1.2. Cultura", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿A qué se refiere la 'homogeneización cultural' causada por la tecnología?",
        opciones: { A: "A que todos usan la misma marca de teléfono.", B: "A que la tecnología se vuelve más simple.", C: "Al proceso por el cual la cultura global (a menudo occidental) se difunde por medios tecnológicos, pudiendo debilitar las culturas locales.", D: "A que todas las culturas se vuelven más fuertes." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una preocupación de que el fácil acceso a contenido global (películas, música) a través de Internet pueda hacer que las tradiciones locales se pierdan o se parezcan más entre sí.",
        unidad: 1, orden: 10, subtema: "1.1.2. Cultura", tituloUnidad: "Tecnología y responsabilidad social"
    },
    // 1.1.3. Sociedad
    {
        pregunta: "¿Qué es 'sociedad'?",
        opciones: { A: "Un grupo de personas que viven en el mismo país.", B: "Un conjunto de individuos que conviven en un mismo territorio bajo un conjunto de normas y comparten una cultura.", C: "Una empresa grande.", D: "Cualquier grupo de personas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La sociedad implica no solo un grupo de personas, sino también la estructura (normas, territorio) y la cultura que comparten.",
        unidad: 1, orden: 11, subtema: "1.1.3. Sociedad", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Qué es la 'Sociedad de la Información'?",
        opciones: { A: "Una sociedad donde la economía se basa en la agricultura.", B: "Una sociedad donde la creación, distribución y manipulación de la información es la actividad económica y cultural más importante.", C: "Una sociedad sin tecnología.", D: "Una biblioteca grande." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la era actual, donde el recurso más valioso ya no es la industria, sino la información y el conocimiento, gracias a las TIC (Tecnologías de Información y Comunicación).",
        unidad: 1, orden: 12, subtema: "1.1.3. Sociedad", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Qué es la 'brecha digital'?",
        opciones: { A: "El espacio físico entre dos computadoras.", B: "La diferencia de edad entre usuarios de tecnología.", C: "La desigualdad en el acceso, uso o impacto de las tecnologías de la información entre diferentes grupos sociales.", D: "Un error de software." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. La brecha digital separa a quienes tienen acceso y habilidades para usar las TIC de quienes no, creando desigualdades sociales y económicas.",
        unidad: 1, orden: 13, subtema: "1.1.3. Sociedad", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Cómo ha impactado la tecnología (ej. automatización) en la estructura laboral de la sociedad?",
        opciones: { A: "Ha creado únicamente trabajos de bajo nivel.", B: "No ha tenido ningún impacto.", C: "Ha eliminado ciertos trabajos manuales o repetitivos, mientras crea nueva demanda de trabajos especializados en tecnología.", D: "Ha eliminado todos los trabajos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es un impacto dual: la automatización desplaza ciertos empleos, pero la misma tecnología genera nuevas profesiones (programadores, analistas de datos, etc.).",
        unidad: 1, orden: 14, subtema: "1.1.3. Sociedad", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "La invención de la imprenta (tecnología) causó un cambio social masivo porque:",
        opciones: { A: "Era bonita.", B: "Usaba metal.", C: "Permitió la alfabetización y la difusión masiva de ideas, rompiendo el monopolio del conocimiento.", D: "Creó trabajos de impresión." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Al hacer los libros accesibles, la imprenta fue un motor de cambios sociales como la Reforma Protestante, el Renacimiento y la Ilustración.",
        unidad: 1, orden: 15, subtema: "1.1.3. Sociedad", tituloUnidad: "Tecnología y responsabilidad social"
    },
    // 1.2. Estudio de perspectiva social
    {
        pregunta: "¿Qué busca un 'estudio de perspectiva social' sobre la tecnología?",
        opciones: { A: "Determinar qué tecnología es la más rápida.", B: "Analizar cómo un grupo social específico adopta, usa, modifica y es afectado por una tecnología.", C: "Solo medir cuántas personas compran un producto.", D: "Ignorar a las personas y centrarse en el hardware." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Se enfoca en el aspecto humano: cómo la tecnología encaja (o no) en las prácticas sociales, valores y estructuras de un grupo.",
        unidad: 1, orden: 16, subtema: "1.2. Estudio de perspectiva social", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Qué es el 'determinismo tecnológico'?",
        opciones: { A: "La idea de que la tecnología es el principal motor de cambio en la sociedad y que la sociedad simplemente se adapta a ella.", B: "La idea de que la sociedad determina qué tecnología se inventa.", C: "Un método para programar.", D: "Que la tecnología está predeterminada y no se puede cambiar." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una perspectiva que ve a la tecnología como una fuerza autónoma que 'causa' cambios sociales (ej. 'Internet cambió el mundo').",
        unidad: 1, orden: 17, subtema: "1.2. Estudio de perspectiva social", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Qué es el 'constructivismo social' de la tecnología (SCOT)?",
        opciones: { A: "La idea de que la tecnología es el único motor de cambio.", B: "Una técnica de construcción de hardware.", C: "La idea de que la sociedad (grupos sociales, intereses, cultura) 'construye' o moldea activamente cómo se desarrolla y usa una tecnología.", D: "Que la tecnología no tiene impacto social." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Es la visión opuesta al determinismo. Sostiene que son los grupos humanos y sus necesidades/conflictos los que deciden qué tecnología triunfa y qué forma toma.",
        unidad: 1, orden: 18, subtema: "1.2. Estudio de perspectiva social", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "Un estudio de perspectiva social sobre los 'smartphones' en adultos mayores se centraría en:",
        opciones: { A: "La velocidad del procesador del teléfono.", B: "Las barreras de usabilidad (iconos pequeños), la percepción de utilidad y el impacto en su conexión con la familia.", C: "Las ventas totales del dispositivo.", D: "La química de la batería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Esta perspectiva analiza las barreras, cómo lo adaptan a sus vidas y el impacto real que tiene en ese grupo social específico.",
        unidad: 1, orden: 19, subtema: "1.2. Estudio de perspectiva social", tituloUnidad: "Tecnología y responsabilidad social"
    },
    {
        pregunta: "¿Qué es la 'responsabilidad social' en el contexto de la tecnología?",
        opciones: { A: "La idea de que los ingenieros y empresas deben considerar las consecuencias éticas, sociales y ambientales de la tecnología que crean.", B: "Pagar impuestos.", C: "Usar redes sociales de forma responsable.", D: "Que la tecnología es responsable de todos los problemas." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Implica una postura ética proactiva por parte de los creadores de tecnología para anticipar y mitigar los impactos negativos de sus invenciones en la sociedad.",
        unidad: 1, orden: 20, subtema: "1.2. Estudio de perspectiva social", tituloUnidad: "Tecnología y responsabilidad social"
    },
    // --- UNIDAD 2: Tendencias de desarrollo tecnológico en la sociedad ---
    // 2.1. Tendencias de la sociedad en el ámbito económico
    {
        pregunta: "¿Qué es la 'Economía Digital'?",
        opciones: { A: "Comprar computadoras.", B: "Un modelo económico basado en el uso de tecnologías digitales e Internet para producir y comercializar bienes y servicios.", C: "El estudio de cómo ahorrar dinero.", D: "Vender productos caros." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Economía Digital se refiere a la actividad económica que resulta del uso de tecnologías de la información, como el comercio electrónico, la publicidad en línea y los servicios en la nube.",
        unidad: 2, orden: 21, subtema: "2.1. Tendencias de la sociedad en el ámbito económico", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es la 'Gig Economy' (Economía de Colaboradores)?",
        opciones: { A: "Una economía basada en grandes conciertos.", B: "Un modelo laboral donde predominan los trabajos esporádicos y temporales (gigs) gestionados a través de plataformas digitales (ej. Uber, Rappi).", C: "Una economía donde todos tienen trabajos fijos.", D: "Un término para describir a las grandes empresas tecnológicas (GAFAM)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una tendencia económica donde las empresas contratan a trabajadores independientes para tareas a corto plazo, facilitado por plataformas tecnológicas.",
        unidad: 2, orden: 22, subtema: "2.1. Tendencias de la sociedad en el ámbito económico", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es 'Fintech'?",
        opciones: { A: "Una nueva tecnología de pesca.", B: "La abreviatura de 'Final Technology'.", C: "La industria que usa tecnología para innovar y mejorar los servicios financieros (ej. pagos móviles, criptomonedas, préstamos en línea).", D: "Un tipo de software antivirus." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. 'Fintech' (Financial Technology) describe a las empresas que usan software y tecnología digital para competir con los métodos financieros tradicionales.",
        unidad: 2, orden: 23, subtema: "2.1. Tendencias de la sociedad en el ámbito económico", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Cuál es un impacto económico negativo de la automatización?",
        opciones: { A: "Aumento de la productividad.", B: "Creación de nuevos empleos en tecnología.", C: "Desplazamiento de trabajadores en sectores manuales o repetitivos.", D: "Reducción de costos de producción." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Si bien la automatización tiene beneficios económicos (A, B, D), su principal impacto social negativo es el desplazamiento laboral de personas cuyos trabajos son automatizados.",
        unidad: 2, orden: 24, subtema: "2.1. Tendencias de la sociedad en el ámbito económico", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es el 'E-commerce' (Comercio Electrónico)?",
        opciones: { A: "Enviar correos electrónicos.", B: "Tener una página web.", C: "La compra y venta de bienes o servicios utilizando Internet, y la transferencia de dinero y datos para ejecutar esas transacciones.", D: "Un tipo de base de datos." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El E-commerce es una tendencia económica fundamental que ha transformado el 'retail' y la logística a nivel global.",
        unidad: 2, orden: 25, subtema: "2.1. Tendencias de la sociedad en el ámbito económico", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    // 2.2. Tendencias de la sociedad en el ámbito político
    {
        pregunta: "¿Qué es el 'Gobierno Digital' (e-Government)?",
        opciones: { A: "Cuando los políticos usan redes sociales.", B: "Votar por un robot.", C: "El uso de tecnologías de la información por parte de las instituciones de gobierno para mejorar los servicios públicos y la participación ciudadana.", D: "Una ley sobre tecnología." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El Gobierno Digital busca hacer la burocracia más eficiente (ej. trámites en línea) y transparente usando la tecnología.",
        unidad: 2, orden: 26, subtema: "2.2. Tendencias de la sociedad en el ámbito político", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Cómo han impactado las redes sociales en el ámbito político?",
        opciones: { A: "No han tenido impacto.", B: "Solo sirven para publicar fotos.", C: "Se han convertido en una herramienta principal para la comunicación política, la movilización social y la difusión de información (y desinformación).", D: "Han eliminado la corrupción." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las redes sociales son ahora un campo de batalla político clave para campañas, activismo y, desafortunadamente, para la propagación de 'fake news'.",
        unidad: 2, orden: 27, subtema: "2.2. Tendencias de la sociedad en el ámbito político", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es la 'ciberseguridad' en el contexto político?",
        opciones: { A: "Un antivirus para la computadora del presidente.", B: "La protección de la infraestructura crítica, los datos del gobierno y la defensa contra la guerra cibernética y el espionaje entre naciones.", C: "Un tipo de policía.", D: "Una red social segura." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. A nivel político, la ciberseguridad es un asunto de seguridad nacional, protegiendo al país de ataques digitales a sus sistemas.",
        unidad: 2, orden: 28, subtema: "2.2. Tendencias de la sociedad en el ámbito político", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿A qué se refiere el 'activismo digital' o 'ciberactivismo'?",
        opciones: { A: "Hackear computadoras por diversión.", B: "Usar herramientas digitales (redes sociales, peticiones en línea, foros) para promover una causa política o social.", C: "Un videojuego de política.", D: "Solo quejarse en línea sin hacer nada." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es el uso de la tecnología para organizar protestas, difundir información y presionar a los gobiernos o corporaciones, como se vio en la Primavera Árabe.",
        unidad: 2, orden: 29, subtema: "2.2. Tendencias de la sociedad en el ámbito político", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "Una preocupación política sobre la tecnología es la 'vigilancia masiva'. ¿A qué se refiere?",
        opciones: { A: "A que tu vecino te observa.", B: "Al uso de la tecnología por parte de los gobiernos para monitorear a grandes sectores de la población, afectando la privacidad.", C: "A las cámaras de seguridad en las tiendas.", D: "A un programa de televisión." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es el debate político y ético sobre cuánta información (comunicaciones, ubicación, etc.) pueden recolectar las agencias de inteligencia sobre sus ciudadanos.",
        unidad: 2, orden: 30, subtema: "2.2. Tendencias de la sociedad en el ámbito político", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    // 2.3. Tendencias de la sociedad en el ámbito social
    {
        pregunta: "¿Cuál es un impacto social clave de los 'smartphones'?",
        opciones: { A: "Nos han hecho más altos.", B: "Han cambiado la forma en que nos comunicamos, navegamos y experimentamos el aburrimiento (conectividad constante).", C: "Solo sirven para jugar.", D: "Han mejorado nuestra capacidad de atención." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La conectividad permanente ha redefinido las interacciones sociales, el acceso a la información y la gestión del tiempo personal.",
        unidad: 2, orden: 31, subtema: "2.3. Tendencias de la sociedad en el ámbito social", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué son las 'redes sociales' desde un punto de vista social?",
        opciones: { A: "Plataformas digitales que permiten a los individuos construir un perfil, conectarse con otros y compartir contenido, redefiniendo la amistad y la comunidad.", B: "Un álbum de fotos digital.", C: "Un lugar para vender cosas.", D: "Un tipo de periódico." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Son una tendencia social clave que ha cambiado la forma en que mantenemos relaciones, consumimos noticias y formamos nuestra identidad pública.",
        unidad: 2, orden: 32, subtema: "2.3. Tendencias de la sociedad en el ámbito social", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es el 'teletrabajo' (trabajo remoto) como tendencia social?",
        opciones: { A: "Ver televisión en el trabajo.", B: "Un modelo laboral donde los empleados realizan sus tareas desde fuera de la oficina (ej. casa) usando tecnología.", C: "Trabajar menos horas.", D: "Hablar por teléfono en la oficina." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una tendencia social y laboral acelerada por la tecnología, que impacta la vida familiar, la movilidad urbana y la cultura organizacional.",
        unidad: 2, orden: 33, subtema: "2.3. Tendencias de la sociedad en el ámbito social", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "Un impacto social negativo de las redes sociales es:",
        opciones: { A: "Conectar con familiares lejanos.", B: "Encontrar grupos con tus mismos intereses.", C: "El fomento de la comparación social, la ansiedad y la adicción digital.", D: "La facilidad para compartir noticias." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Estudios sociales han señalado la correlación entre el uso intensivo de redes sociales y problemas de salud mental, como la ansiedad y la depresión.",
        unidad: 2, orden: 34, subtema: "2.3. Tendencias de la sociedad en el ámbito social", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es la 'brecha generacional' en la tecnología?",
        opciones: { A: "Que los jóvenes inventan toda la tecnología.", B: "Que la tecnología de hace 10 años es obsoleta.", C: "La diferencia en habilidades y adopción de tecnología entre las generaciones más jóvenes (nativos digitales) y las más viejas.", D: "Que los jóvenes prefieren `C++` y los viejos `COBOL`." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es una tendencia social donde la velocidad del cambio tecnológico crea una brecha de habilidades y entendimiento entre diferentes grupos de edad.",
        unidad: 2, orden: 35, subtema: "2.3. Tendencias de la sociedad en el ámbito social", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    // 2.4. Tendencias de la sociedad en el ámbito cultural
    {
        pregunta: "¿Qué es el 'streaming' como tendencia cultural?",
        opciones: { A: "Un río rápido.", B: "El consumo de contenido multimedia (música, video) bajo demanda a través de Internet, sin necesidad de descarga.", C: "Descargar música ilegalmente.", D: "Ir al cine." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Plataformas como Netflix, Spotify o YouTube han cambiado culturalmente cómo consumimos entretenimiento, pasando de la 'propiedad' (comprar un CD) al 'acceso'.",
        unidad: 2, orden: 36, subtema: "2.4. Tendencias de la sociedad en el ámbito cultural", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Cómo ha impactado la tecnología en la creación de contenido cultural?",
        opciones: { A: "La ha hecho más difícil y cara.", B: "No ha tenido impacto.", C: "Ha 'democratizado' la creación; cualquiera con un smartphone o PC puede ser creador (YouTuber, podcaster, músico).", D: "Solo los estudios grandes pueden crear contenido." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Las barreras de entrada para la creación cultural (música, video, escritura) han bajado drásticamente gracias a la tecnología accesible.",
        unidad: 2, orden: 37, subtema: "2.4. Tendencias de la sociedad en el ámbito cultural", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué son los 'memes' de internet en el ámbito cultural?",
        opciones: { A: "Virus informáticos.", B: "Unidades de información cultural (una idea, un chiste, una imagen) que se propagan y replican rápidamente a través de Internet.", C: "Fotos de gatos.", D: "Publicidad." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los memes son una forma de folclore digital y una tendencia cultural clave sobre cómo se comunican y comparten ideas en la era de Internet.",
        unidad: 2, orden: 38, subtema: "2.4. Tendencias de la sociedad en el ámbito cultural", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es la 'Realidad Virtual' (VR) en el ámbito cultural?",
        opciones: { A: "Una tecnología para mejorar la realidad.", B: "Una tecnología de inmersión total que se usa para crear nuevas formas de arte, entretenimiento (videojuegos) y experiencias culturales.", C: "Un tipo de televisión 3D.", D: "Un simple filtro de cámara." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La VR es una tendencia cultural emergente que permite la inmersión en mundos digitales, cambiando cómo experimentamos el arte, los museos o los juegos.",
        unidad: 2, orden: 39, subtema: "2.4. Tendencias de la sociedad en el ámbito cultural", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es la 'piratería digital' y cómo se relaciona con la cultura?",
        opciones: { A: "Una forma legal de compartir archivos.", B: "Barcos en Internet.", C: "La copia y distribución no autorizada de contenido cultural digital (música, películas, software).", D: "Un tipo de 'streaming'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una tendencia que surge con la tecnología digital y plantea un gran debate cultural y económico sobre la propiedad intelectual y el acceso a la cultura.",
        unidad: 2, orden: 40, subtema: "2.4. Tendencias de la sociedad en el ámbito cultural", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    // 2.5. Tendencias de la sociedad en el ámbito organizacional
    {
        pregunta: "¿Qué es la 'Transformación Digital' en una organización?",
        opciones: { A: "Comprar computadoras nuevas.", B: "Solo tener una página web.", C: "La integración profunda de la tecnología digital en todas las áreas de una empresa, cambiando fundamentalmente cómo opera y entrega valor.", D: "Despedir a todos los empleados." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es una tendencia organizacional que va más allá de la tecnología; implica un cambio cultural y estratégico para adaptarse a la era digital.",
        unidad: 2, orden: 41, subtema: "2.5. Tendencias de la sociedad en el ámbito organizacional", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es el 'Cloud Computing' (Computación en la Nube) para una organización?",
        opciones: { A: "Almacenar datos en el cielo.", B: "Una tendencia que permite a las empresas alquilar infraestructura de TI (servidores, almacenamiento, software) a través de Internet, en lugar de comprarla.", C: "Un software para predecir el clima.", D: "Una forma de trabajo remoto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La nube (ej. AWS, Azure) es una tendencia organizacional clave que permite escalabilidad, flexibilidad y reducción de costos de capital.",
        unidad: 2, orden: 42, subtema: "2.5. Tendencias de la sociedad en el ámbito organizacional", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué son las 'Metodologías Ágiles' (Agile) en el ámbito organizacional?",
        opciones: { A: "Una forma de hacer ejercicio en la oficina.", B: "Un enfoque de gestión de proyectos (común en software) que se basa en la entrega incremental, la colaboración y la adaptación al cambio.", C: "Un tipo de software de contabilidad.", D: "Una regla para trabajar más rápido." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Metodologías como Scrum o Kanban son una tendencia organizacional para responder rápidamente al cambio, en lugar de seguir un plan rígido a largo plazo.",
        unidad: 2, orden: 43, subtema: "2.5. Tendencias de la sociedad en el ámbito organizacional", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es el 'Big Data' en el contexto de una organización?",
        opciones: { A: "Tener muchos archivos de Excel.", B: "La tendencia de recolectar, procesar y analizar enormes volúmenes de datos para tomar mejores decisiones de negocio.", C: "Un disco duro muy grande.", D: "Un problema de almacenamiento." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Las organizaciones usan Big Data para entender patrones de clientes, optimizar operaciones y predecir tendencias del mercado.",
        unidad: 2, orden: 44, subtema: "2.5. Tendencias de la sociedad en el ámbito organizacional", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es 'BYOD' (Bring Your Own Device) como tendencia organizacional?",
        opciones: { A: "Una marca de computadoras.", B: "Una política de seguridad estricta.", C: "La tendencia de permitir (o requerir) que los empleados usen sus dispositivos personales (laptops, smartphones) para el trabajo.", D: "Una fiesta en la oficina." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una tendencia organizacional que aumenta la flexibilidad pero también crea grandes desafíos de seguridad para la red de la empresa.",
        unidad: 2, orden: 45, subtema: "2.5. Tendencias de la sociedad en el ámbito organizacional", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    // 2.6. Tendencias de la sociedad en el ámbito salud y bienestar
    {
        pregunta: "¿Qué es la 'Telemedicina'?",
        opciones: { A: "Ver series de doctores.", B: "La prestación de servicios de salud (consultas, diagnósticos) a distancia mediante el uso de tecnología.", C: "Comprar medicina en línea.", D: "Un robot cirujano." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una tendencia clave en salud que utiliza videollamadas y monitoreo remoto para dar atención médica sin que el paciente esté físicamente presente.",
        unidad: 2, orden: 46, subtema: "2.6. Tendencias de la sociedad en el ámbito salud y bienestar", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué son los 'wearables' en el contexto de la salud?",
        opciones: { A: "Ropa de hospital.", B: "Dispositivos electrónicos que se visten (ej. smartwatches, pulseras de actividad) y que monitorean signos vitales y actividad física.", C: "Aplicaciones de dietas.", D: "Prótesis robóticas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los 'wearables' son una tendencia de bienestar que permite a los usuarios rastrear su salud (ritmo cardíaco, sueño, pasos) continuamente.",
        unidad: 2, orden: 47, subtema: "2.6. Tendencias de la sociedad en el ámbito salud y bienestar", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Cómo se usa la 'Inteligencia Artificial' en el ámbito de la salud?",
        opciones: { A: "Para reemplazar a todos los doctores.", B: "Para analizar imágenes médicas (rayos X, tomografías) en busca de tumores o anomalías con alta precisión.", C: "Solo para agendar citas.", D: "No se usa en la salud." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La IA (especialmente el 'deep learning') es una tendencia muy fuerte en el diagnóstico por imagen, ayudando a los radiólogos a detectar enfermedades antes.",
        unidad: 2, orden: 48, subtema: "2.6. Tendencias de la sociedad en el ámbito salud y bienestar", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué son los 'Registros Médicos Electrónicos' (EHR)?",
        opciones: { A: "Un correo electrónico del doctor.", B: "La digitalización del historial médico de un paciente, permitiendo un acceso más rápido y seguro a su información.", C: "Una app para contar calorías.", D: "Un blog sobre salud." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los EHR son una tendencia fundamental en la infraestructura de salud, reemplazando los archivos de papel para mejorar la eficiencia y reducir errores.",
        unidad: 2, orden: 49, subtema: "2.6. Tendencias de la sociedad en el ámbito salud y bienestar", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "Una preocupación ética de la tecnología en salud es:",
        opciones: { A: "Que los dispositivos sean muy rápidos.", B: "La privacidad y seguridad de los datos genéticos y registros médicos de los pacientes.", C: "Que los dispositivos sean fáciles de usar.", D: "Que los doctores ganen mucho dinero." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. A medida que más datos de salud sensibles se digitalizan y comparten, asegurar su privacidad y protegerlos de hackeos es una preocupación social y ética primordial.",
        unidad: 2, orden: 50, subtema: "2.6. Tendencias de la sociedad en el ámbito salud y bienestar", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    // 2.7. Tendencias de la sociedad en el ámbito ambiental
    {
        pregunta: "¿Qué es la 'Tecnología Verde' (Green Tech)?",
        opciones: { A: "Pintar las computadoras de color verde.", B: "La tecnología cuyo objetivo es monitorear, modelar y conservar el medio ambiente y reducir el impacto humano.", C: "Tecnología usada para la agricultura.", D: "Software que usa poca batería." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Green Tech' o 'Clean Tech' es una tendencia que busca crear soluciones tecnológicas sostenibles, como la energía solar o los autos eléctricos.",
        unidad: 2, orden: 51, subtema: "2.7. Tendencias de la sociedad en el ámbito ambiental", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es el 'Internet de las Cosas' (IoT) en el ámbito ambiental?",
        opciones: { A: "Ponerle internet a las plantas.", B: "El uso de sensores conectados a Internet para monitorear en tiempo real la calidad del aire, el uso del agua o la salud de los bosques.", C: "Comprar cosas por internet.", D: "Una red social para ambientalistas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El IoT es una tendencia clave para recolectar datos ambientales a gran escala, permitiendo una mejor gestión de los recursos.",
        unidad: 2, orden: 52, subtema: "2.7. Tendencias de la sociedad en el ámbito ambiental", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué es la 'Basura Electrónica' (e-waste)?",
        opciones: { A: "Spam (correo no deseado).", B: "El desecho de dispositivos electrónicos obsoletos, que contienen materiales tóxicos que contaminan el medio ambiente.", C: "Un virus informático.", D: "Archivos digitales que ya no usas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El rápido ciclo de reemplazo de la tecnología ha creado un grave problema ambiental de 'e-waste', una tendencia social y ambiental negativa.",
        unidad: 2, orden: 53, subtema: "2.7. Tendencias de la sociedad en el ámbito ambiental", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "¿Qué son las 'Smart Grids' (Redes Eléctricas Inteligentes)?",
        opciones: { A: "Un enchufe con WiFi.", B: "Una tendencia ambiental para modernizar la red eléctrica usando tecnología digital para hacerla más eficiente y gestionar mejor las energías renovables.", C: "Una forma de programar.", D: "Un panel solar." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Las 'Smart Grids' usan comunicación bidireccional para optimizar la entrega de electricidad, reducir desperdicios e integrar fuentes como la solar o eólica.",
        unidad: 2, orden: 54, subtema: "2.7. Tendencias de la sociedad en el ámbito ambiental", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    {
        pregunta: "La 'Huella de Carbono' de la tecnología se refiere a:",
        opciones: { A: "La marca que deja un teclado.", B: "La cantidad total de gases de efecto invernadero (CO2) emitidos directa o indirectamente por la fabricación y uso de la tecnología.", C: "Un impuesto.", D: "El color negro de las computadoras." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una tendencia ambiental clave analizar la energía consumida por los centros de datos (streaming, IA) y la fabricación de dispositivos.",
        unidad: 2, orden: 55, subtema: "2.7. Tendencias de la sociedad en el ámbito ambiental", tituloUnidad: "Tendencias de desarrollo tecnológico en la sociedad"
    },
    // --- UNIDAD 3: Prospectiva e innovación tecnológica ---
    // 3.1 Técnicas para la identificación de necesidades sociales
    {
        pregunta: "¿Qué es una 'necesidad social' en el contexto de la innovación?",
        opciones: { A: "El deseo de tener el último smartphone.", B: "Un problema o carencia que afecta a un grupo de la población (ej. falta de acceso al agua, analfabetismo).", C: "Una nueva ley del gobierno.", D: "Una tendencia de moda." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Una necesidad social es un problema colectivo que requiere una solución para mejorar la calidad de vida de una comunidad.",
        unidad: 3, orden: 56, subtema: "3.1 Técnicas para la identificación de necesidades sociales", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Cuál de las siguientes NO es una técnica común para identificar necesidades sociales?",
        opciones: { A: "Encuestas y entrevistas a la comunidad.", B: "Observación participante (vivir con la comunidad).", C: "Lanzar un producto al mercado y ver si se vende.", D: "Análisis de datos estadísticos (censos, reportes de salud)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Lanzar un producto es una técnica de mercado, no una técnica de identificación *previa* de necesidades sociales. Las otras opciones son métodos de investigación social.",
        unidad: 3, orden: 57, subtema: "3.1 Técnicas para la identificación de necesidades sociales", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Qué es la 'innovación social'?",
        opciones: { A: "Inventar una nueva red social.", B: "Crear nuevas soluciones (productos, servicios, modelos) que satisfacen una necesidad social de manera más efectiva que las existentes.", C: "Cualquier proyecto de caridad.", D: "Una actualización de software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La innovación social se enfoca en crear valor para la sociedad en su conjunto, buscando soluciones novedosas a problemas sociales.",
        unidad: 3, orden: 58, subtema: "3.1 Técnicas para la identificación de necesidades sociales", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Por qué es importante identificar necesidades en sectores desfavorecidos y marginados?",
        opciones: { A: "Porque son los únicos que tienen necesidades.", B: "Porque el objetivo de la innovación tecnológica también debe ser la equidad y la inclusión, no solo la ganancia.", C: "Porque es más fácil venderles productos.", D: "No es importante, el mercado se regula solo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La competencia de la unidad habla de 'atención a sectores desfavorecidos', reconociendo que la tecnología debe ser un motor de cambio e igualdad social.",
        unidad: 3, orden: 59, subtema: "3.1 Técnicas para la identificación de necesidades sociales", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Qué es un 'agente de cambio'?",
        opciones: { A: "Una persona que cambia dinero.", B: "Un individuo u organización que toma la iniciativa para generar una transformación social o tecnológica.", C: "Un programa que cambia archivos.", D: "Un político." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un agente de cambio (como un ingeniero con responsabilidad social) identifica un problema y trabaja activamente para implementar una solución.",
        unidad: 3, orden: 60, subtema: "3.1 Técnicas para la identificación de necesidades sociales", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    // 3.2 Apropiación tecnológica
    {
        pregunta: "¿Qué es la 'apropiación tecnológica'?",
        opciones: { A: "Comprar mucha tecnología.", B: "Cuando un grupo social no solo *usa* una tecnología, sino que la *entiende*, la adapta a sus propias necesidades y la integra en su cultura.", C: "El robo de tecnología.", D: "Saber usar un teléfono." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un proceso más profundo que el simple 'acceso'. Implica que la comunidad toma control de la tecnología y le da un significado propio.",
        unidad: 3, orden: 61, subtema: "3.2 Apropiación tecnológica", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'acceso' y 'apropiación' tecnológica?",
        opciones: { A: "Ninguna, son lo mismo.", B: "Acceso es tener la tecnología disponible; apropiación es saber usarla e integrarla significativamente.", C: "Acceso es gratis, apropiación cuesta dinero.", D: "Acceso es legal, apropiación es ilegal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Puedes tener *acceso* a una computadora (ej. en una biblioteca), pero solo te la *apropias* cuando la usas para tus propios fines (estudiar, trabajar, crear).",
        unidad: 3, orden: 62, subtema: "3.2 Apropiación tecnológica", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "Un ejemplo de 'apropiación tecnológica' es:",
        opciones: { A: "Una comunidad indígena que usa drones (tecnología) para monitorear la deforestación en su territorio.", B: "Tener un smartphone caro en la caja sin usar.", C: "Un gobierno que prohíbe una tecnología.", D: "Una fábrica que usa robots." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Este ejemplo muestra a una comunidad adaptando una herramienta tecnológica externa para resolver un problema local y específico de su cultura.",
        unidad: 3, orden: 63, subtema: "3.2 Apropiación tecnológica", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Qué factor es CRUCIAL para que ocurra la apropiación tecnológica?",
        opciones: { A: "Que la tecnología sea la más nueva y cara.", B: "La capacitación, la alfabetización digital y que la tecnología sea relevante para la cultura local.", C: "Que la tecnología venga de un país extranjero.", D: "Que la tecnología sea impuesta por el gobierno." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La apropiación no ocurre por sí sola; requiere que los usuarios desarrollen habilidades y, lo más importante, que vean un valor real de la tecnología en sus vidas.",
        unidad: 3, orden: 64, subtema: "3.2 Apropiación tecnológica", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Qué es la 'valoración tecnológica' (un paso previo a la apropiación)?",
        opciones: { A: "Ponerle precio a una tecnología.", B: "El proceso por el cual un grupo social evalúa si una nueva tecnología es útil, compatible con sus valores y deseable.", C: "Vender tecnología.", D: "Comprar acciones de empresas de tecnología." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Antes de adoptar algo, la sociedad (o el individuo) hace un juicio de valor sobre los beneficios y perjuicios de esa nueva herramienta.",
        unidad: 3, orden: 65, subtema: "3.2 Apropiación tecnológica", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    // 3.3 Evaluación longitudinal de la tecnología
    {
        pregunta: "¿Qué significa 'evaluación longitudinal'?",
        opciones: { A: "Medir el largo de un dispositivo.", B: "Evaluar una tecnología en un solo momento en el tiempo.", C: "Una evaluación que se realiza a lo largo de un período de tiempo extendido para medir los impactos a mediano y largo plazo.", D: "Una evaluación rápida." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. 'Longitudinal' se opone a 'transversal'. Implica seguir el objeto de estudio (la tecnología y su impacto) a través del tiempo.",
        unidad: 3, orden: 66, subtema: "3.3 Evaluación longitudinal de la tecnología", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Por qué es importante una evaluación longitudinal de la tecnología?",
        opciones: { A: "No es importante, los efectos siempre son inmediatos.", B: "Porque muchos impactos (sociales, ambientales, económicos) no son visibles de inmediato, sino que emergen con el tiempo.", C: "Solo para proyectos que duran muchos años.", D: "Para medir la velocidad de la tecnología." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El impacto real de una tecnología (ej. las redes sociales en la salud mental) solo puede entenderse estudiando sus efectos durante años.",
        unidad: 3, orden: 67, subtema: "3.3 Evaluación longitudinal de la tecnología", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "Un estudio que mide el impacto de los teléfonos móviles en una aldea rural en 2010, 2015 y 2020 es un ejemplo de:",
        opciones: { A: "Evaluación transversal.", B: "Evaluación de apropiación.", C: "Determinismo tecnológico.", D: "Evaluación longitudinal." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto. Al tomar mediciones en múltiples puntos en el tiempo (2010, 2015, 2020), el estudio puede ver la *evolución* del impacto.",
        unidad: 3, orden: 68, subtema: "3.3 Evaluación longitudinal de la tecnología", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Qué tipo de impactos inesperados podría revelar una evaluación longitudinal?",
        opciones: { A: "Impactos de 'segundo orden' o consecuencias no deseadas, como cambios en la estructura familiar o en la economía local.", B: "Solo si el dispositivo funciona o no.", C: "El precio inicial del dispositivo.", D: "El color del dispositivo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. La evaluación inicial puede centrarse en la tarea (ej. '¿mejora la comunicación?'), pero la longitudinal revela cambios sociales profundos e imprevistos.",
        unidad: 3, orden: 69, subtema: "3.3 Evaluación longitudinal de la tecnología", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    {
        pregunta: "¿Qué es la 'prospectiva' tecnológica?",
        opciones: { A: "El estudio del pasado de la tecnología.", B: "La disciplina que intenta explorar, anticipar y evaluar los posibles futuros de la tecnología a largo plazo.", C: "Vender tecnología.", D: "Reparar tecnología." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. La prospectiva (relacionada con la evaluación longitudinal) no busca 'predecir' el futuro, sino analizar tendencias para construir escenarios futuros posibles.",
        unidad: 3, orden: 70, subtema: "3.3 Evaluación longitudinal de la tecnología", tituloUnidad: "Prospectiva e innovación tecnológica"
    },
    // --- UNIDAD 4: Tecnología y medio ambiente ---
    // 4.1 Tecnología verde
    {
        pregunta: "¿Cuál es el objetivo principal de la 'Tecnología Verde' (Green Tech)?",
        opciones: { A: "Crear dispositivos con carcasas de color verde.", B: "Desarrollar y aplicar tecnología para monitorear, conservar y reducir el impacto humano en el medio ambiente.", C: "Tecnología usada exclusivamente para la agricultura.", D: "Hacer que el software se ejecute más rápido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. La Tecnología Verde (o 'Clean Tech') se enfoca en crear soluciones sostenibles, como energías renovables, eficiencia energética y manejo de residuos.",
        unidad: 4, orden: 71, subtema: "4.1 Tecnología verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Cuál de los siguientes es un ejemplo de Tecnología Verde?",
        opciones: { A: "Un motor de combustión más grande.", B: "Paneles solares fotovoltaicos.", C: "Filtros de spam en correos.", D: "Una nueva red social." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Los paneles solares son un ejemplo clave de 'Green Tech', ya que generan electricidad a partir de una fuente renovable (el sol) sin emitir gases de efecto invernadero.",
        unidad: 4, orden: 72, subtema: "4.1 Tecnología verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es la 'Eficiencia Energética' en el contexto de la tecnología verde?",
        opciones: { A: "Usar menos la computadora.", B: "El diseño de tecnología que consume menos energía para realizar la misma tarea (ej. focos LED, procesadores de bajo consumo).", C: "Que la batería del teléfono dure más.", D: "Apagar las luces." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La eficiencia energética es un pilar de la tecnología verde; busca minimizar el desperdicio de energía en dispositivos y procesos.",
        unidad: 4, orden: 73, subtema: "4.1 Tecnología verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿A qué se refiere el término 'e-waste' o basura electrónica?",
        opciones: { A: "Archivos digitales que ya no se usan.", B: "Correo spam.", C: "Dispositivos electrónicos desechados que contienen materiales tóxicos peligrosos para el medio ambiente.", D: "Un virus informático." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. El manejo del 'e-waste' es un problema ambiental clave que la tecnología verde intenta mitigar con el reciclaje y diseño de productos más duraderos.",
        unidad: 4, orden: 74, subtema: "4.1 Tecnología verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es el 'Internet de las Cosas' (IoT) Verde?",
        opciones: { A: "Usar sensores para monitorear en tiempo real la calidad del aire, el uso del agua y optimizar el consumo de energía en 'ciudades inteligentes'.", B: "Un refrigerador con internet de color verde.", C: "Ponerle WiFi a las plantas.", D: "Una red social para ambientalistas." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Es la aplicación de IoT para recolectar datos ambientales y tomar decisiones informadas para la sostenibilidad, como en la agricultura de precisión.",
        unidad: 4, orden: 75, subtema: "4.1 Tecnología verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    // 4.1.1. Huella de carbono
    {
        pregunta: "¿Qué mide la 'huella de carbono'?",
        opciones: { A: "El tamaño de un zapato hecho de carbón.", B: "La cantidad total de gases de efecto invernadero (principalmente CO2) emitidos directa o indirectamente por un individuo, organización o producto.", C: "El peso del carbón usado en un año.", D: "Un impuesto sobre el carbono." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es una métrica para cuantificar el impacto de una actividad en el calentamiento global.",
        unidad: 4, orden: 76, subtema: "4.1.1. Huella de carbono", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Cuál es la 'huella de carbono' de la tecnología digital (ej. streaming, IA, centros de datos)?",
        opciones: { A: "Es cero, porque es digital.", B: "Es insignificante y no se mide.", C: "Es considerable, debido al alto consumo de electricidad de los centros de datos y la fabricación de dispositivos.", D: "Solo la produce el hardware, no el software." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los centros de datos (data centers) que alimentan la 'nube' consumen una cantidad masiva de electricidad, que a menudo proviene de combustibles fósiles.",
        unidad: 4, orden: 77, subtema: "4.1.1. Huella de carbono", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es la 'neutralidad de carbono' (carbon neutral)?",
        opciones: { A: "No usar carbón.", B: "Un estado en el que una empresa o producto no emite nada de CO2.", C: "Lograr un balance de cero emisiones netas, usualmente compensando las emisiones emitidas con acciones que las reduzcan (ej. reforestación).", D: "Un tipo de filtro de aire." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es un objetivo clave de la tecnología verde, donde las emisiones inevitables se 'cancelan' invirtiendo en proyectos que absorban una cantidad equivalente de CO2.",
        unidad: 4, orden: 78, subtema: "4.1.1. Huella de carbono", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Un ejemplo de cómo un individuo reduce su 'huella de carbono digital' es:",
        opciones: { A: "Comprar un monitor más grande.", B: "Ver videos en la máxima resolución (4K) todo el tiempo.", C: "Descargar música en lugar de hacer streaming miles de veces.", D: "Cambiar de teléfono cada 6 meses." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. El streaming consume energía del centro de datos cada vez. Descargar el archivo una vez consume energía solo una vez (para la descarga).",
        unidad: 4, orden: 79, subtema: "4.1.1. Huella de carbono", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es la 'energía gris' o 'energía incorporada' de un dispositivo?",
        opciones: { A: "La energía que consume mientras está en 'modo de espera'.", B: "El color del cable de alimentación.", C: "La energía total consumida durante su fabricación y transporte, antes de que el usuario lo encienda por primera vez.", D: "La energía solar." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto. Es una parte importante de la huella de carbono de la tecnología. La fabricación de chips y dispositivos es un proceso que consume muchísima energía.",
        unidad: 4, orden: 80, subtema: "4.1.1. Huella de carbono", tituloUnidad: "Tecnología y medio ambiente"
    },
    // 4.1.2. Programación verde (Green Programming)
    {
        pregunta: "¿Qué es la 'Programación Verde' (Green Programming)?",
        opciones: { A: "Programar con un editor de código de tema verde.", B: "El diseño y la implementación de software que es energéticamente eficiente.", C: "Programar aplicaciones sobre jardinería.", D: "Un lenguaje de programación llamado 'Green'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es la práctica de escribir código (algoritmos, estructuras de datos) que minimice el uso de recursos de hardware (CPU, memoria, red) y, por lo tanto, el consumo de energía.",
        unidad: 4, orden: 81, subtema: "4.1.2. Programación verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Por qué un código 'eficiente' (rápido) suele ser también 'verde'?",
        opciones: { A: "No lo es, el código rápido usa más energía.", B: "Porque si un algoritmo termina más rápido, el CPU pasa más tiempo en estado de reposo (idle), consumiendo menos energía.", C: "Porque usa menos variables.", D: "Porque los colores verdes son más rápidos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La optimización algorítmica (ej. reducir ciclos de CPU innecesarios) tiene un impacto directo en el consumo de energía del procesador.",
        unidad: 4, orden: 82, subtema: "4.1.2. Programación verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Un ejemplo de 'programación verde' en desarrollo móvil sería:",
        opciones: { A: "Hacer que la app use la ubicación GPS constantemente.", B: "Descargar datos de la red en cada pantalla.", C: "Usar un fondo de pantalla brillante.", D: "Optimizar las consultas a la base de datos y reducir las peticiones de red para ahorrar batería." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto. En móvil, 'verde' se traduce directamente a 'ahorro de batería'. Reducir el uso de la antena (red) y el procesador (consultas) es una práctica clave.",
        unidad: 4, orden: 83, subtema: "4.1.2. Programación verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué impacto tiene la 'programación verde' en los centros de datos (data centers)?",
        opciones: { A: "Ninguno, los centros de datos siempre gastan lo mismo.", B: "Un software de servidor optimizado (ej. código backend) reduce la carga en los servidores, permitiendo que el centro de datos maneje más usuarios con la misma energía.", C: "Hace que los servidores se calienten más.", D: "Solo cambia el color de la interfaz de administración." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. A gran escala, un software de servidor eficiente puede ahorrar millones en costos de electricidad y refrigeración para empresas como Google o Amazon.",
        unidad: 4, orden: 84, subtema: "4.1.2. Programación verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es el 'software bloat' (software inflado) y cómo se opone a la programación verde?",
        opciones: { A: "Es software muy eficiente.", B: "Software que usa más recursos (memoria, CPU) de los estrictamente necesarios para funcionar, siendo energéticamente ineficiente.", C: "Software que se infla en la pantalla.", D: "Un virus." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El 'bloatware' es lo opuesto a la programación verde. Es software perezoso o mal diseñado que desperdicia recursos y, por ende, energía.",
        unidad: 4, orden: 85, subtema: "4.1.2. Programación verde", tituloUnidad: "Tecnología y medio ambiente"
    },
    // 4.2 Tecnologías sostenibles
    {
        pregunta: "¿Qué es el 'desarrollo sostenible'?",
        opciones: { A: "Desarrollar software que nunca falle.", B: "Un desarrollo que satisface las necesidades del presente sin comprometer la capacidad de las futuras generaciones para satisfacer las suyas.", C: "Construir edificios muy altos.", D: "Ganar dinero de forma continua." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Es el principio clave que busca equilibrar el crecimiento económico, el bienestar social y la protección del medio ambiente.",
        unidad: 4, orden: 86, subtema: "4.2 Tecnologías sostenibles", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Cuál es la diferencia entre 'verde' y 'sostenible'?",
        opciones: { A: "Son exactamente lo mismo.", B: "'Verde' se enfoca en el impacto ambiental; 'Sostenible' es más amplio e incluye lo ambiental, lo social y lo económico.", C: "'Verde' es sobre plantas, 'Sostenible' sobre edificios.", D: "'Verde' es barato, 'Sostenible' es caro." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. La sostenibilidad es un concepto más holístico que busca un equilibrio a largo plazo entre 'Planeta' (verde), 'Personas' (social) y 'Prosperidad' (económico).",
        unidad: 4, orden: 87, subtema: "4.2 Tecnologías sostenibles", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Un ejemplo de 'tecnología sostenible' sería:",
        opciones: { A: "Un sistema de irrigación inteligente (IoT) que reduce el uso de agua (ambiental) y aumenta las cosechas (económico) en una comunidad (social).", B: "Un videojuego que usa mucha energía pero es muy popular.", C: "Un teléfono diseñado para fallar en un año (obsolescencia programada).", D: "Una fábrica que contamina un río pero da muchos empleos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Este ejemplo equilibra los tres pilares de la sostenibilidad: ayuda al planeta (menos agua), a la economía (más cosechas) y a la sociedad (comunidad).",
        unidad: 4, orden: 88, subtema: "4.2 Tecnologías sostenibles", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es la 'Obsolescencia Programada'?",
        opciones: { A: "Un programa de software obsoleto.", B: "El diseño intencional de un producto con una vida útil artificialmente limitada, para forzar al consumidor a comprar uno nuevo.", C: "Tecnología que se vuelve obsoleta naturalmente.", D: "Un plan de actualizaciones de software." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es una práctica anti-sostenible, ya que genera una enorme cantidad de 'e-waste' (basura electrónica) y desperdicia recursos.",
        unidad: 4, orden: 89, subtema: "4.2 Tecnologías sostenibles", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es la 'Economía Circular'?",
        opciones: { A: "Una economía que da vueltas.", B: "Un modelo económico que se opone al de 'usar y tirar', promoviendo la reutilización, reparación, remanufactura y reciclaje de productos.", C: "Vender productos en círculos.", D: "Una economía basada en criptomonedas." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un concepto clave de sostenibilidad. Busca que los materiales de un producto (ej. un teléfono) se reincorporen al ciclo productivo al final de su vida, en lugar de ir a la basura.",
        unidad: 4, orden: 90, subtema: "4.2 Tecnologías sostenibles", tituloUnidad: "Tecnología y medio ambiente"
    },
    // 4.3 Análisis de casos de estudio
    {
        pregunta: "¿Cuál es el propósito de analizar un 'caso de estudio' en este contexto?",
        opciones: { A: "Aprender historia.", B: "Memorizar fechas y nombres.", C: "Examinar un ejemplo real (un proyecto o tecnología) para entender en profundidad sus causas, implementación e impactos (positivos y negativos).", D: "Criticar el trabajo de otros." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Un caso de estudio permite aplicar la teoría (sostenibilidad, impacto social) a un problema concreto del mundo real.",
        unidad: 4, orden: 91, subtema: "4.3 Análisis de casos de estudio", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "En un caso de estudio sobre un proyecto tecnológico, ¿qué se analizaría?",
        opciones: { A: "Solo el código fuente.", B: "Solo las ganancias económicas.", C: "El contexto social, el problema que resolvía, la tecnología usada, los resultados y las consecuencias (ambientales, sociales).", D: "Solo el manual de usuario." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Un buen análisis es holístico y debe considerar todos los factores: técnicos, sociales, económicos y ambientales.",
        unidad: 4, orden: 92, subtema: "4.3 Análisis de casos de estudio", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Un caso de estudio sobre 'coches eléctricos' analizaría su impacto ambiental. ¿Cuál es un impacto negativo?",
        opciones: { A: "No producen emisiones de CO2 al circular.", B: "La extracción de litio y cobalto para sus baterías, que tiene un alto costo ambiental y social.", C: "Son silenciosos.", D: "Son más baratos de mantener." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Un análisis crítico (caso de estudio) debe ver el ciclo de vida completo, incluyendo el impacto ambiental de la fabricación de las baterías.",
        unidad: 4, orden: 93, subtema: "4.3 Análisis de casos de estudio", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Un caso de estudio sobre 'redes sociales y política' analizaría:",
        opciones: { A: "El color del logo de la red social.", B: "El impacto en la participación ciudadana (positivo) y la difusión de 'fake news' (negativo).", C: "Cuántos servidores usa.", D: "Solo los beneficios económicos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los casos de estudio deben ser balanceados, mostrando las múltiples facetas (positivas y negativas) del impacto de una tecnología.",
        unidad: 4, orden: 94, subtema: "4.3 Análisis de casos de estudio", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "El análisis de un caso de estudio te permite, como ingeniero, desarrollar:",
        opciones: { A: "Solo habilidades de programación.", B: "Pensamiento crítico, al evaluar las consecuencias no deseadas y las implicaciones éticas de la tecnología.", C: "Habilidades de diseño gráfico.", D: "Velocidad al escribir." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Te entrena para pensar más allá del problema técnico y considerar la responsabilidad social y el impacto a largo plazo de tus soluciones.",
        unidad: 4, orden: 95, subtema: "4.3 Análisis de casos de estudio", tituloUnidad: "Tecnología y medio ambiente"
    },
    // 4.3.1. Proyectos internacionales
    {
        pregunta: "Un ejemplo de 'proyecto internacional' de tecnología verde es:",
        opciones: { A: "La Estación Espacial Internacional.", B: "El Gran Colisionador de Hadrones (LHC).", C: "Proyectos de energía solar a gran escala en el desierto del Sahara para alimentar a múltiples países.", D: "Una nueva app de mensajería." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Los proyectos de energía renovable a gran escala (como Desertec) son ejemplos de colaboración tecnológica internacional con un fin ambiental.",
        unidad: 4, orden: 96, subtema: "4.3.1. Proyectos internacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "El 'Acuerdo de París' es un tratado internacional sobre el cambio climático. ¿Cómo se relaciona con la tecnología?",
        opciones: { A: "Prohíbe la tecnología.", B: "Impulsa la inversión y el desarrollo de tecnologías verdes y sostenibles a nivel global para reducir emisiones.", C: "Solo aplica a París.", D: "No se relaciona, es solo política." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Estos acuerdos internacionales crean el marco político y económico que incentiva la innovación en tecnologías limpias.",
        unidad: 4, orden: 97, subtema: "4.3.1. Proyectos internacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "'One Laptop Per Child' (OLPC) fue un proyecto internacional que buscaba:",
        opciones: { A: "Vender laptops caras.", B: "Proveer laptops de bajo costo y bajo consumo a niños en países en desarrollo (impacto social y tecnológico).", C: "Demostrar que las laptops eran lentas.", D: "Crear un nuevo sistema operativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. OLPC es un famoso caso de estudio de un proyecto tecnológico internacional con un fuerte enfoque social (educación) y ambiental (bajo consumo).",
        unidad: 4, orden: 98, subtema: "4.3.1. Proyectos internacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "¿Qué es el 'Fairphone' como proyecto internacional?",
        opciones: { A: "Un teléfono que solo hace llamadas justas.", B: "Un proyecto que busca crear un smartphone de forma más ética y sostenible, con materiales 'libres de conflicto' y diseño modular reparable.", C: "Una marca de teléfonos baratos.", D: "Un teléfono que no se puede romper." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto. Fairphone es un caso de estudio de una empresa que prioriza la sostenibilidad y la ética (social y ambiental) en la cadena de suministro de la electrónica.",
        unidad: 4, orden: 99, subtema: "4.3.1. Proyectos internacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Los proyectos internacionales de 'Ciencia Ciudadana' (Citizen Science) usando apps móviles:",
        opciones: { A: "Permiten a miles de personas en todo el mundo recolectar datos ambientales (ej. conteo de aves, calidad del aire).", B: "Son para que los ciudadanos aprendan a programar.", C: "Son ilegales.", D: "No sirven para nada." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto. Proyectos como eBird o iNaturalist usan la tecnología para coordinar a voluntarios a nivel global en la recolección de datos científicos.",
        unidad: 4, orden: 100, subtema: "4.3.1. Proyectos internacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    // 4.3.2. Proyectos nacionales
    {
        pregunta: "Un ejemplo de 'proyecto nacional' de tecnología y medio ambiente en México podría ser:",
        opciones: { A: "La construcción de un nuevo centro comercial.", B: "El desarrollo de sistemas de alerta temprana de sismos y huracanes basados en tecnología.", C: "La importación de teléfonos.", D: "Una nueva telenovela." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. El uso de sensores y sistemas de cómputo para la protección civil ante desastres naturales es una aplicación tecnológica clave a nivel nacional.",
        unidad: 4, orden: 101, subtema: "4.3.2. Proyectos nacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "La implementación de la 'Facturación Electrónica' (CFDI) en México es un caso de estudio de:",
        opciones: { A: "Tecnología ambiental.", B: "Impacto social únicamente.", C: "Transformación digital a nivel nacional que reduce el uso de papel (ambiental) y formaliza la economía (económico).", D: "Un proyecto fallido." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es un proyecto nacional que, si bien su fin es fiscal, tiene un impacto ambiental (reducción de papel) y organizacional masivo.",
        unidad: 4, orden: 102, subtema: "4.3.2. Proyectos nacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "El desarrollo de 'Parques Eólicos' (energía eólica) en Oaxaca es un caso de estudio nacional que genera un debate sobre:",
        opciones: { A: "La generación de energía limpia (ambiental) vs. el impacto en las comunidades locales y sus tierras (social).", B: "Si los ventiladores se ven bonitos o no.", C: "Si el viento es lo suficientemente rápido.", D: "Si la electricidad es de color verde." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto. Es un caso de estudio perfecto sobre el conflicto entre los pilares de la sostenibilidad: lo 'verde' (ambiental) puede chocar con lo 'justo' (social).",
        unidad: 4, orden: 103, subtema: "4.3.2. Proyectos nacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "La 'Red Compartida' en México es un proyecto nacional para:",
        opciones: { A: "Compartir memes.", B: "Crear una red 4G-5G única para llevar conectividad a zonas marginadas, buscando reducir la brecha digital (social).", C: "Una nueva compañía de cable.", D: "Una red eléctrica." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un caso de estudio de un proyecto tecnológico nacional enfocado en la inclusión social y la reducción de la desigualdad de acceso.",
        unidad: 4, orden: 104, subtema: "4.3.2. Proyectos nacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Un proyecto nacional de 'digitalización' del patrimonio cultural (ej. códices, sitios arqueológicos) es un ejemplo de:",
        opciones: { A: "Impacto ambiental.", B: "Impacto económico.", C: "Uso de la tecnología para la preservación de la cultura y la identidad nacional.", D: "Un proyecto innecesario." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un caso de estudio sobre cómo la tecnología (escaneo 3D, bases de datos) se aplica para proteger y difundir el patrimonio cultural de una nación.",
        unidad: 4, orden: 105, subtema: "4.3.2. Proyectos nacionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    // 4.3.3. Proyectos regionales
    {
        pregunta: "Un ejemplo de 'proyecto regional' de tecnología y ambiente podría ser:",
        opciones: { A: "El lanzamiento de un cohete espacial.", B: "Una app desarrollada por estudiantes locales para optimizar las rutas de transporte público en su ciudad.", C: "La creación de Facebook.", D: "Una ley federal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto. Un proyecto regional se enfoca en problemas específicos de una comunidad, ciudad o estado, como el transporte, el agua o el turismo local.",
        unidad: 4, orden: 106, subtema: "4.3.3. Proyectos regionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "El uso de tecnología (IoT) por vinícolas en Valle de Guadalupe (Baja California) para monitorear el agua y los cultivos es un caso de:",
        opciones: { A: "Proyecto internacional.", B: "Proyecto nacional.", C: "Proyecto regional que aplica 'agricultura de precisión' para un problema local.", D: "Proyecto social." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto. Es un claro ejemplo de cómo una industria regional adopta tecnología verde (IoT) para optimizar recursos (agua) y mejorar su economía.",
        unidad: 4, orden: 107, subtema: "4.3.3. Proyectos regionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "La creación de un 'clúster de software' en una ciudad (como Tijuana o Guadalajara) es un proyecto regional que busca:",
        opciones: { A: "Prohibir el software.", B: "Fomentar el crecimiento económico y la innovación concentrando empresas de tecnología, universidades y gobierno en un área.", C: "Resolver problemas de tráfico.", D: "Plantar árboles." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Es un caso de estudio de política tecnológica regional para crear un 'ecosistema' de innovación que genere empleos y desarrollo.",
        unidad: 4, orden: 108, subtema: "4.3.3. Proyectos regionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "El desarrollo de una app regional para reportar fugas de agua o baches al gobierno municipal es un ejemplo de:",
        opciones: { A: "Gobierno Digital (e-Government) a nivel local.", B: "Tecnología innecesaria.", C: "Red social.", D: "Proyecto internacional." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto. Es un caso de estudio de cómo la tecnología móvil puede mejorar los servicios públicos y la participación ciudadana a escala regional o local.",
        unidad: 4, orden: 109, subtema: "4.3.3. Proyectos regionales", tituloUnidad: "Tecnología y medio ambiente"
    },
    {
        pregunta: "Un proyecto regional de 'tecnología sostenible' en una zona costera (como Ensenada) podría enfocarse en:",
        opciones: { A: "Construir más hoteles sin control.", B: "Desarrollar tecnología para monitorear la salud del océano y promover el turismo ecológico.", C: "Ignorar el océano.", D: "Un proyecto de minería." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto. Los proyectos regionales exitosos aplican la tecnología (sensores, drones, apps) a los recursos y problemas específicos de su entorno.",
        unidad: 4, orden: 110, subtema: "4.3.3. Proyectos regionales", tituloUnidad: "Tecnología y medio ambiente"
    },
];