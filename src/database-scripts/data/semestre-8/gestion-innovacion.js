// ID del curso
export const ID_GESTION_INNOVACION = "gestion-innovacion";

// Array de preguntas
export const preguntasGestionInnovacion = [
    // --- UNIDAD 1: Propiedad intelectual ---

    // 1.1. Definición de la propiedad intelectual
    {
        pregunta: "¿Qué es la Propiedad Intelectual (PI)?",
        opciones: { A: "Son los derechos (exclusivos) otorgados al creador sobre sus creaciones (mentales).", B: "Es la propiedad sobre bienes físicos (ej. edificios).", C: "Son solo los derechos de patente (Invenciones).", D: "Es la propiedad de las ideas *sin* expresarlas." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La PI protege las creaciones (obras, invenciones, marcas), que son bienes intangibles. (B) es Propiedad Material. (C) es incompleto. (D) es falso (la PI protege la expresión, no la idea).",
        unidad: 1, orden: 1, subtema: "1.1. Definición de la propiedad intelectual", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "La Propiedad Intelectual se divide en dos grandes ramas:",
        opciones: { A: "Propiedad Industrial y Derechos de Autor (Copyright).", B: "Propiedad Pública y Propiedad Privada.", C: "Propiedad Tangible y Propiedad Intangible.", D: "Patentes y Marcas (solamente)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La Propiedad Industrial protege invenciones (patentes, modelos, diseños) y signos distintivos (marcas); el Derecho de Autor protege obras literarias/artísticas/software.",
        unidad: 1, orden: 2, subtema: "1.1. Definición de la propiedad intelectual", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "El software (código fuente) se protege principalmente a través de:",
        opciones: { A: "Registro de Marca (Signo Distintivo).", B: "Patente de Invención (Propiedad Industrial).", C: "Registro de Derechos de Autor (Copyright).", D: "Modelo de Utilidad (Invención menor)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El código se considera una obra literaria (en México, INDAUTOR). Las funcionalidades (el cómo funciona) se podrían patentar, pero el código en sí es Derecho de Autor.",
        unidad: 1, orden: 3, subtema: "1.1. Definición de la propiedad intelectual", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Cuál es la finalidad de la Propiedad Intelectual?",
        opciones: { A: "Limitar la innovación y la creatividad.", B: "Fomentar la innovación al otorgar monopolios temporales que recompensan al creador.", C: "Mantener el conocimiento en secreto (Know-How).", D: "Facilitar la copia (piratería)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El derecho exclusivo anima a los creadores a invertir tiempo y recursos, sabiendo que serán recompensados.",
        unidad: 1, orden: 4, subtema: "1.1. Definición de la propiedad intelectual", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "Los derechos morales (inalienables y perpetuos) en el Derecho de Autor se refieren a:",
        opciones: { A: "El derecho a obtener ganancias (Patrimonial).", B: "El derecho a ser reconocido como autor y a preservar la integridad de la obra.", C: "El derecho a vender la obra a un tercero.", D: "El derecho a no publicar la obra." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los derechos morales son la conexión espiritual del autor con su obra. Los derechos patrimoniales (económicos) se pueden ceder o licenciar.",
        unidad: 1, orden: 5, subtema: "1.1. Definición de la propiedad intelectual", tituloUnidad: "Propiedad intelectual"
    },

    // 1.2. Registro de derechos de autor
    {
        pregunta: "En México, la autoridad (gubernamental) encargada del Registro de Derechos de Autor es:",
        opciones: { A: "IMPI (Instituto Mexicano de la Propiedad Industrial).", B: "INDAUTOR (Instituto Nacional del Derecho de Autor).", C: "SENER (Secretaría de Energía).", D: "SAT (Servicio de Administración Tributaria)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). INDAUTOR gestiona el Derecho de Autor (obras artísticas, literarias, software). IMPI gestiona la Propiedad Industrial (patentes, marcas).",
        unidad: 1, orden: 6, subtema: "1.2. Registro de derechos de autor", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "El registro de una obra (ej. un libro, una canción, un software) en INDAUTOR es constitutivo de derechos.",
        opciones: { A: "Verdadero (si no se registra, el autor no tiene derechos).", B: "Falso (la protección se obtiene por el simple hecho de la creación, el registro es declarativo (prueba).", C: "Verdadero (solo si es software).", D: "Falso (solo protege el título de la obra)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Derecho de Autor nace con la creación. El registro solo sirve como prueba (fecha cierta) de la autoría, lo que facilita la defensa legal.",
        unidad: 1, orden: 7, subtema: "1.2. Registro de derechos de autor", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Qué duración tienen los derechos patrimoniales (económicos) en México?",
        opciones: { A: "5 años fijos.", B: "20 años no renovables.", C: "Vida del autor + 100 años después de su muerte.", D: "Es ilimitado (perpetuo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Esta es una de las protecciones más largas a nivel mundial, buscando beneficiar a los herederos (sucesores).",
        unidad: 1, orden: 8, subtema: "1.2. Registro de derechos de autor", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "Cuando un empleado (programador) crea software como parte de su trabajo (por encargo/relación laboral), ¿a quién pertenecen los derechos patrimoniales?",
        opciones: { A: "Al empleado (autor) solamente.", B: "Al patrón (empresa) solamente (si se pacta por escrito).", C: "Al Gobierno solamente.", D: "Se dividen 50/50 entre empleado y patrón (siempre)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se conoce como Obra por encargo. Aunque el empleado es el autor moral (siempre), la empresa (patrón) adquiere el derecho patrimonial si existe un contrato que lo estipule, que es la práctica común en la industria de TI.",
        unidad: 1, orden: 9, subtema: "1.2. Registro de derechos de autor", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "El aviso de reserva de derechos (ej. Copyright © 2025 [Nombre]) tiene como objetivo:",
        opciones: { A: "Aumentar los derechos del autor.", B: "Informar al público que la obra está protegida y advertir de posibles infracciones.", C: "Sustituir el registro en INDAUTOR.", D: "Eliminar los derechos morales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Es un símbolo de advertencia, pero no otorga el derecho, solo lo declara.",
        unidad: 1, orden: 10, subtema: "1.2. Registro de derechos de autor", tituloUnidad: "Propiedad intelectual"
    },

    // 1.3. Transferencia del conocimiento entre ciencia e industria
    {
        pregunta: "¿Qué es la Transferencia de Conocimiento (TC)?",
        opciones: { A: "Es el proceso de trasladar conocimiento, tecnología e innovaciones de un generador (ej. universidad) a un receptor (ej. empresa).", B: "Es solo la venta de productos finales.", C: "Es solo la publicación de artículos científicos.", D: "Es la transferencia de dinero (Finanzas) solamente." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La TC incluye licenciamiento de PI, joint ventures, spin-offs y proyectos conjuntos de I+D.",
        unidad: 1, orden: 11, subtema: "1.3. Transferencia del conocimiento entre ciencia e industria", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Qué mecanismo de Transferencia de Conocimiento implica otorgar el permiso para usar una Invención Protegida (ej. una Patente) a un tercero a cambio de regalías?",
        opciones: { A: "Donación (Donation).", B: "Licenciamiento de Propiedad Intelectual (IP Licensing).", C: "Adquisición (Acquisition).", D: "Publicación Abierta (Open Access)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Licenciamiento permite al dueño de la PI mantener la propiedad mientras maximiza el impacto y la ganancia por su uso en la industria.",
        unidad: 1, orden: 12, subtema: "1.3. Transferencia del conocimiento entre ciencia e industria", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "Una Spin-off (o Empresa Derivada) es un mecanismo de TC donde...",
        opciones: { A: "Una empresa compra una universidad.", B: "Se crea una nueva empresa a partir de los resultados (tecnología) de investigación de una institución (ej. universidad).", C: "Una universidad dona dinero a una empresa.", D: "Dos empresas rivales firman un acuerdo temporal." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las Spin-offs son comunes para llevar al mercado tecnologías muy novedosas que la institución no puede comercializar directamente.",
        unidad: 1, orden: 13, subtema: "1.3. Transferencia del conocimiento entre ciencia e industria", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "En el ecosistema de innovación, las universidades y centros de investigación actúan como generadores de conocimiento (ciencia) y las empresas como aplicadores (industria).",
        opciones: { A: "Verdadero (hay un gap (valle de la muerte) que la TC busca cerrar).", B: "Falso (las empresas solo generan conocimiento).", C: "Falso (las universidades solo aplican conocimiento).", D: "Falso (no hay relación entre ciencia e industria)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La TC es vital para que las ideas académicas lleguen a productos y servicios con impacto real.",
        unidad: 1, orden: 14, subtema: "1.3. Transferencia del conocimiento entre ciencia e industria", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "Un Acuerdo de Confidencialidad (NDA) es esencial en la Transferencia de Conocimiento para:",
        opciones: { A: "Garantizar que la tecnología sea publicada inmediatamente.", B: "Proteger la información secreta (Know-How) o no patentada durante las negociaciones.", C: "Establecer la tasa de regalías (Royalties).", D: "Declarar que la información es de dominio público." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Un NDA es crucial para prevenir la divulgación (que podría invalidar una patente futura) y mantener la ventaja competitiva.",
        unidad: 1, orden: 15, subtema: "1.3. Transferencia del conocimiento entre ciencia e industria", tituloUnidad: "Propiedad intelectual"
    },

    // 1.4. Invenciones (patentes, modelos de utilidad, diseños industriales)
    {
        pregunta: "¿Qué requisitos debe cumplir una Invención para ser Patentable?",
        opciones: { A: "Novedad, Actividad Inventiva y Aplicación Industrial.", B: "Ser Publicada, Ser Simple y Ser Barata.", C: "Ser Bonita, Ser Popular y Ser Cara.", D: "Ser Registrada en INDAUTOR (Derecho de Autor)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). Novedad (no existe antes), Actividad Inventiva (no es obvia para un experto), y Aplicación Industrial (puede ser fabricada o usada).",
        unidad: 1, orden: 16, subtema: "1.4. Invenciones", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Cuál es la duración máxima de una Patente de Invención en México?",
        opciones: { A: "5 años renovable.", B: "20 años no renovable.", C: "20 años no renovable.", D: "Es ilimitado (perpetuo)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). Una Patente otorga un monopolio de 20 años a cambio de que la Invención se divulgue públicamente.",
        unidad: 1, orden: 17, subtema: "1.4. Invenciones", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "Un Modelo de Utilidad (Utility Model) protege:",
        opciones: { A: "Una Invención radical (Patente).", B: "Una mejora técnica menor a un objeto (ej. herramienta, dispositivo) que ya existe.", C: "El aspecto estético (Diseño Industrial).", D: "El nombre comercial (Marca)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Es un derecho similar a la patente, pero para innovaciones más pequeñas o de menor altura inventiva, y dura 10 años (no renovables).",
        unidad: 1, orden: 18, subtema: "1.4. Invenciones", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "Un Diseño Industrial (Industrial Design) protege:",
        opciones: { A: "La función o el proceso de un producto (Patente).", B: "La forma tridimensional (modelo industrial) o el aspecto bidimensional (dibujo industrial) ornamental (estético) de un producto.", C: "La marca (Signo Distintivo).", D: "El código fuente (Derechos de Autor)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Se centra en la apariencia, no en la función técnica. Dura 5 años y es renovable (hasta 25 años).",
        unidad: 1, orden: 19, subtema: "1.4. Invenciones", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Qué Invención *NO* es patentable (según la ley mexicana)?",
        opciones: { A: "Un nuevo motor (Máquina).", B: "Un proceso industrial mejorado (Proceso).", C: "Una teoría científica, un método matemático o métodos terapéuticos/quirúrgicos.", D: "Un producto farmacéutico." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). Las teorías y los métodos puros no son invenciones en el sentido legal; no tienen aplicación industrial directa, y son esenciales para el conocimiento público.",
        unidad: 1, orden: 20, subtema: "1.4. Invenciones", tituloUnidad: "Propiedad intelectual"
    },

    // 1.5. Signos distintivos (registro de marca, avisos comerciales)
    {
        pregunta: "¿Qué es un Signo Distintivo (ej. Marca)?",
        opciones: { A: "Es una Invención Técnica (Patente).", B: "Es un signo (ej. palabra, logotipo, forma, sonido) que distingue (identifica) los productos o servicios de una empresa de los de otra.", C: "Es una obra artística (Derecho de Autor).", D: "Es un secreto industrial (Know-How)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Su objetivo es identificar el origen empresarial (Goodwill) para evitar confusión en el consumidor.",
        unidad: 1, orden: 21, subtema: "1.5. Signos distintivos", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Cuál es la duración de la protección de una Marca Registrada en México?",
        opciones: { A: "20 años no renovables.", B: "Vida del autor + 100 años.", C: "10 años, renovable por períodos iguales.", D: "5 años fijos." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). La marca puede ser perpetua, siempre y cuando se renueve cada 10 años y se demuestre su uso.",
        unidad: 1, orden: 22, subtema: "1.5. Signos distintivos", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "El registro de una Marca se otorga principalmente por...",
        opciones: { A: "Clases (Clasificación de Niza) (ej. Clase 9: Software).", B: "Tipo de letra (Fuente).", C: "País de origen (siempre).", D: "Número de dueños (Socios)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Una Marca se protege solo para los productos o servicios listados en la clase correspondiente (ej. la marca Apple se protege para Clase 9: Hardware/Software y Clase 35: Tiendas).",
        unidad: 1, orden: 23, subtema: "1.5. Signos distintivos", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Qué es un Aviso Comercial?",
        opciones: { A: "Es el nombre de la empresa (Marca).", B: "Es el slogan o frase original que anuncia productos o servicios (ej. Recuérdame).", C: "Es una Invención Técnica (Patente).", D: "Es un logotipo (Diseño)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Aviso Comercial (o lema comercial) también es un signo distintivo, se registra por 10 años, y su objetivo es publicitar y posicionar la marca.",
        unidad: 1, orden: 24, subtema: "1.5. Signos distintivos", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Qué Signo *NO* puede ser registrado como Marca?",
        opciones: { A: "Un logotipo original.", B: "Una palabra genérica o descriptiva (ej. Agua para vender agua).", C: "Un sonido distintivo.", D: "Un holograma." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Las marcas genéricas (ej. Silla para una silla) o descriptivas (ej. Frío para un aire acondicionado) no pueden registrarse, porque no distinguen el origen y deben quedar libres para que todos las usen.",
        unidad: 1, orden: 25, subtema: "1.5. Signos distintivos", tituloUnidad: "Propiedad intelectual"
    },

    // 1.6. Organismos gubernamentales y estatales para el seguimiento de registro
    {
        pregunta: "¿Cuál es el organismo gubernamental (federal en México) responsable de otorgar Patentes y Registros de Marca?",
        opciones: { A: "INDAUTOR (Instituto Nacional del Derecho de Autor).", B: "IMPI (Instituto Mexicano de la Propiedad Industrial).", C: "CONACYT (Consejo Nacional de Humanidades, Ciencias y Tecnologías).", D: "Secretaría de Economía (SE)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). IMPI es el organismo que gestiona la Propiedad Industrial (patentes, modelos de utilidad, marcas y avisos comerciales).",
        unidad: 1, orden: 26, subtema: "1.6. Organismos gubernamentales y estatales para el seguimiento de registro", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Qué organismo internacional (mundial) regula los tratados de Propiedad Intelectual (ej. Convenio de París)?",
        opciones: { A: "OMC (Organización Mundial del Comercio).", B: "ONU (Organización de las Naciones Unidas).", C: "OMPI (Organización Mundial de la Propiedad Intelectual - WIPO).", D: "UNESCO (Organización de las Naciones Unidas para la Educación, la Ciencia y la Cultura)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). OMPI (WIPO) es una agencia especializada de la ONU que promueve la protección de la Propiedad Intelectual a nivel mundial.",
        unidad: 1, orden: 27, subtema: "1.6. Organismos gubernamentales y estatales para el seguimiento de registro", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "El Tratado de Cooperación en materia de Patentes (PCT) de la OMPI permite a los inventores...",
        opciones: { A: "Obtener una Patente Única válida en todos los países simultáneamente.", B: "Solicitar la protección de Patente en muchos países con una sola solicitud inicial.", C: "Registrar una Marca mundial (Registro de Marca).", D: "Registrar un Derecho de Autor mundial." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). El PCT simplifica y abarata el proceso inicial de búsqueda y examen, pero la Patente final debe otorgarse en cada país individualmente.",
        unidad: 1, orden: 28, subtema: "1.6. Organismos gubernamentales y estatales para el seguimiento de registro", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "IMPI e INDAUTOR son autoridades de Propiedad Intelectual que trabajan de forma...",
        opciones: { A: "Conjunta (se fusionan en la misma oficina).", B: "Independiente (cada uno gestiona su rama de la PI).", C: "Antagónica (son rivales legales).", D: "Descentralizada (solo existen a nivel estatal)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Ambos son organismos descentralizados de la Secretaría de Economía, pero operan de forma autónoma en sus respectivas áreas de Propiedad Industrial y Derechos de Autor.",
        unidad: 1, orden: 29, subtema: "1.6. Organismos gubernamentales y estatales para el seguimiento de registro", tituloUnidad: "Propiedad intelectual"
    },
    {
        pregunta: "¿Cuál es el papel de un Abogado o Agente de Propiedad Intelectual?",
        opciones: { A: "Otorgar las Patentes (Función del IMPI).", B: "Asesorar y gestionar (tramitar) las solicitudes (registros de patente, marca o autor) ante las oficinas gubernamentales.", C: "Decidir el costo de la Patente.", D: "Crear la Invención (Función del Inventor)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Agente de PI es un profesional especializado en leyes y procedimientos de PI.",
        unidad: 1, orden: 30, subtema: "1.6. Organismos gubernamentales y estatales para el seguimiento de registro", tituloUnidad: "Propiedad intelectual"
    },
    // 2.1. Innovaciones antes de la revolución industrial
    {
        pregunta: "¿Qué periodo antecedió inmediatamente a la Primera Revolución Industrial y sentó bases para la innovación?",
        opciones: { A: "La Edad Media (Medieval).", B: "La Ilustración (Siglo de las Luces).", C: "El Periodo Neolítico.", D: "La Guerra Fría." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Ilustración (Siglo XVIII) promovió la razón, la ciencia y la observación, fundamentales para el desarrollo de invenciones.",
        unidad: 2, orden: 31, subtema: "2.1. Innovaciones antes de la revolución industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Cuál fue una innovación clave en la Agricultura que ayudó a liberar mano de obra para las fábricas?",
        opciones: { A: "La Máquina de Vapor (Industrial).", B: "La Rotación de Cultivos (Sistema Norfolk).", C: "La Electricidad (Segunda RI).", D: "El Telégrafo (Comunicación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Revolución Agrícola (con el Sistema Norfolk y la mecanización) aumentó la producción y disminuyó la necesidad de trabajadores en el campo.",
        unidad: 2, orden: 32, subtema: "2.1. Innovaciones antes de la revolución industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Qué innovación de transporte antes de la RI facilitó el comercio y la distribución de bienes?",
        opciones: { A: "El Motor de Combustión Interna.", B: "El Vagón de Ferrocarril eléctrico.", C: "La Mejora de Canales y Carreteras (Infraestructura).", D: "El Avión de hélice." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La mejora de la infraestructura (canales, carreteras) redujo el costo y el tiempo de transporte antes del ferrocarril.",
        unidad: 2, orden: 33, subtema: "2.1. Innovaciones antes de la revolución industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La Creación de Instituciones Financieras (ej. bancos, bolsas) antes de la RI impulsó la innovación al:",
        opciones: { A: "Proveer mano de obra barata.", B: "Facilitar la inversión de capital en nuevas fábricas y tecnologías.", C: "Prohibir la invención de patentes.", D: "Regular los derechos de autor." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La disponibilidad de crédito y capital de riesgo fue esencial para financiar los costosos desarrollos de la Revolución Industrial.",
        unidad: 2, orden: 34, subtema: "2.1. Innovaciones antes de la revolución industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Qué Innovación Organizacional antes de la RI estableció la protección legal de invenciones?",
        opciones: { A: "El Feudalismo (Medieval).", B: "La Creación de la Ley de Patentes (Propiedad Intelectual).", C: "El Mercantilismo (Nacionalista).", D: "La Abolición de Monarquías." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La Ley de Patentes (ej. Estatuto de Monopolios) motivó a los inventores al garantizar la propiedad de su innovación.",
        unidad: 2, orden: 35, subtema: "2.1. Innovaciones antes de la revolución industrial", tituloUnidad: "Revolución industrial"
    },

    // 2.2. Primera Revolución Industrial (Tema independiente)
    {
        pregunta: "¿Cuál es el eje central y definición de la Primera Revolución Industrial?",
        opciones: { A: "La digitalización y el Internet.", B: "El uso del vapor y la mecanización de la producción (textil y siderúrgica).", C: "La electricidad y la producción en masa.", D: "La IA y los Sistemas Ciberfísicos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La 1RI se define por la transición de mano de obra a máquinas impulsadas por el vapor (carbón).",
        unidad: 2, orden: 36, subtema: "2.2. Primera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La Primera Revolución Industrial se caracterizó por el desarrollo del nuevo material de construcción...",
        opciones: { A: "Plástico (Segunda RI).", B: "Acero (Segunda RI).", C: "Hierro (Forjado y Fundido).", D: "Silicio (Tercera RI)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El hierro fue crucial para construir las máquinas de vapor, fábricas y ferrocarriles. El acero es más propio de la 2RI.",
        unidad: 2, orden: 37, subtema: "2.2. Primera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La innovación en transporte más impactante de la 1RI fue:",
        opciones: { A: "El Automóvil (2RI).", B: "El Ferrocarril (Locomotora de Vapor).", C: "El Avión (2RI).", D: "La Internet (3RI)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El ferrocarril (impulsado por vapor) revolucionó el transporte terrestre de bienes y personas.",
        unidad: 2, orden: 38, subtema: "2.2. Primera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "El cambio en la organización de la producción en la 1RI se trasladó a:",
        opciones: { A: "El trabajo a domicilio (disperso).", B: "La centralización en la Fábrica (Sistema Fabril).", C: "La descentralización global (Outsourcing).", D: "Los laboratorios de I+D (2RI)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La fuerza del vapor obligó a concentrar máquinas y trabajadores en grandes edificios (fábricas).",
        unidad: 2, orden: 39, subtema: "2.2. Primera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "Un factor limitante de la 1RI fue la dependencia del motor de vapor de una...",
        opciones: { A: "Fuente de energía limpia (eólica).", B: "Fuente de agua y carbón local.", C: "Red de cables eléctricos (2RI).", D: "Tecnología de software (3RI)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Los motores de vapor eran grandes e inmóviles (o difíciles de mover), limitando su uso fuera de grandes centros industriales.",
        unidad: 2, orden: 40, subtema: "2.2. Primera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },

    // 2.2.1. Antecedentes (1RI)
    {
        pregunta: "¿Cuál fue el país cuna de la 1RI, gracias a su estabilidad y recursos (carbón/hierro)?",
        opciones: { A: "Alemania.", B: "Estados Unidos.", C: "Reino Unido (Inglaterra).", D: "Francia." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). El Reino Unido (Gran Bretaña) tenía recursos naturales, capital, mano de obra y leyes favorables.",
        unidad: 2, orden: 41, subtema: "2.2.1. Antecedentes (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La Revolución Agrícola (mejora de técnicas y herramientas) fue un antecedente *necesario* porque:",
        opciones: { A: "Creó nuevos lenguajes de programación.", B: "Garantizó el suministro de alimentos y liberó trabajadores al excedente agrícola.", C: "Prohibió el uso de máquinas.", D: "Inventó la electricidad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Sin suficientes alimentos y trabajadores disponibles, la industria no podría haber crecido.",
        unidad: 2, orden: 42, subtema: "2.2.1. Antecedentes (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La disponibilidad de grandes yacimientos de carbón fue un antecedente clave de la 1RI porque:",
        opciones: { A: "Se usó solo para calentar casas.", B: "Fue el combustible principal e imprescindible para la Máquina de Vapor.", C: "Se usó solo para generar electricidad.", D: "Se usó para crear plástico." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El carbón permitió la producción de energía de forma constante y ubicua (en lugar de hidráulica).",
        unidad: 2, orden: 43, subtema: "2.2.1. Antecedentes (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "El crecimiento de la población en el siglo XVIII (mejora de higiene y alimentación) fue un antecedente que generó...",
        opciones: { A: "Una escasez de capital.", B: "Una mayor demanda de productos y mano de obra disponible.", C: "Una dependencia total de máquinas.", D: "El auge de la Inteligencia Artificial." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Más gente significó más consumidores y más trabajadores (ambos necesarios para la RI).",
        unidad: 2, orden: 44, subtema: "2.2.1. Antecedentes (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "Los sistemas de Canales y Puertos de Gran Bretaña fueron antecedentes logísticos clave para:",
        opciones: { A: "Distribuir el carbón y los productos de forma rápida (antes del ferrocarril).", B: "Aislar las fábricas de las ciudades.", C: "Crear la televisión.", D: "Automatizar los procesos de cómputo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). Esta infraestructura previa facilitó el movimiento de materia prima y productos a bajo costo.",
        unidad: 2, orden: 45, subtema: "2.2.1. Antecedentes (1RI)", tituloUnidad: "Revolución industrial"
    },

    // 2.2.2. Implicaciones (1RI)
    {
        pregunta: "Una implicación *social* negativa de la 1RI fue:",
        opciones: { A: "La mejora generalizada de las condiciones laborales.", B: "El surgimiento de sindicatos y movimientos de protesta (por largas jornadas, bajos salarios, trabajo infantil).", C: "La democratización del poder político.", D: "La disminución de la pobreza urbana." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las pésimas condiciones laborales en las fábricas generaron grandes tensiones y movimientos obreros.",
        unidad: 2, orden: 46, subtema: "2.2.2. Implicaciones (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La 1RI implicó un cambio en la estructura de la familia de productora (rural) a...",
        opciones: { A: "Consumidora (urbana).", B: "Empresarial (dueña de fábricas).", C: "Aislada (sin contacto social).", D: "Académica (científica)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La familia dejó de producir lo que consumía y pasó a comprar bienes manufacturados en la ciudad.",
        unidad: 2, orden: 47, subtema: "2.2.2. Implicaciones (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "Una implicación *económica* de la 1RI fue la creación de economías de escala (reducir costos al producir más).",
        opciones: { A: "Verdadero (las máquinas permitieron producir más barato que manualmente).", B: "Falso (las máquinas aumentaron el costo).", C: "Falso (las economías de escala surgieron en la 3RI).", D: "Falso (las economías de escala no existen)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La mecanización y la centralización permitieron el desarrollo de grandes volúmenes de producción eficiente.",
        unidad: 2, orden: 48, subtema: "2.2.2. Implicaciones (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La 1RI implicó el auge de las ciudades (urbanización) y la necesidad de desarrollar...",
        opciones: { A: "Cables de fibra óptica.", B: "Servicios públicos (agua, drenaje, policía) y viviendas urbanas.", C: "Robots autónomos.", D: "Sistemas de computación cuántica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La rápida migración urbana colapsó la infraestructura existente, obligando a la innovación en servicios sociales.",
        unidad: 2, orden: 49, subtema: "2.2.2. Implicaciones (1RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Qué consecuencia *geopolítica* tuvo la necesidad de materia prima para las fábricas de la 1RI?",
        opciones: { A: "La disminución del comercio internacional.", B: "La aceleración del colonialismo y la expansión de imperios europeos.", C: "El fin de todos los conflictos bélicos.", D: "El uso de energía solar mundial." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Los imperios buscaron controlar fuentes baratas de materia prima (ej. algodón de la India) para abastecer la industria.",
        unidad: 2, orden: 50, subtema: "2.2.2. Implicaciones (1RI)", tituloUnidad: "Revolución industrial"
    },

    // 2.3. Segunda Revolución Industrial (Tema independiente)
    {
        pregunta: "¿Cuál es el eje central y definición de la Segunda Revolución Industrial?",
        opciones: { A: "El uso del vapor y la mecanización (1RI).", B: "La electricidad, el petróleo y la producción en masa (Cadena de Montaje).", C: "La digitalización y el Internet (3RI).", D: "La IA y los Sistemas Ciberfísicos (4RI)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La 2RI se definió por las nuevas fuentes de energía (electricidad y petróleo) y la organización científica de la producción (Fordismo).",
        unidad: 2, orden: 51, subtema: "2.3. Segunda Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La 2RI reemplazó las máquinas de vapor por motores eléctricos porque:",
        opciones: { A: "Eran más grandes (Menos eficientes).", B: "Eran más limpios, pequeños y flexibles (descentralizando la potencia a cada máquina).", C: "Usaban carbón (Igual que el vapor).", D: "Eran menos potentes." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La electricidad permitió una mayor flexibilidad en la disposición y funcionamiento de las fábricas.",
        unidad: 2, orden: 52, subtema: "2.3. Segunda Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "El uso masivo del acero (proceso Bessemer) en la 2RI permitió construir...",
        opciones: { A: "Solo pequeños puentes.", B: "Rascacielos, grandes buques y máquinas industriales resistentes.", C: "El Internet.", D: "Los primeros transistores." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El acero es más fuerte y barato que el hierro para estructuras grandes y seguras.",
        unidad: 2, orden: 53, subtema: "2.3. Segunda Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La organización científica del trabajo (Taylorismo) en la 2RI se enfocó en la...",
        opciones: { A: "Inteligencia emocional de los trabajadores.", B: "Máxima eficiencia y control del tiempo de cada tarea.", C: "Creación de equipos autogestionados.", D: "Producción artesanal (manual)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El Taylorismo buscaba eliminar los tiempos muertos y estandarizar las tareas para aumentar la productividad.",
        unidad: 2, orden: 54, subtema: "2.3. Segunda Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Qué sector surgió y creció exponencialmente en la 2RI gracias al motor de combustión interna?",
        opciones: { A: "La Industria Textil (1RI).", B: "La Industria Automotriz.", C: "La Industria Informática (3RI).", D: "La Industria Científica (pura)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El motor de combustión (usando petróleo) permitió el desarrollo de automóviles (ej. Modelo T).",
        unidad: 2, orden: 55, subtema: "2.3. Segunda Revolución Industrial", tituloUnidad: "Revolución industrial"
    },

    // 2.3.1. Antecedentes (2RI)
    {
        pregunta: "Un antecedente *geográfico* de la 2RI fue que el liderazgo industrial se expandió de Gran Bretaña a...",
        opciones: { A: "Asia y África.", B: "Estados Unidos y Alemania.", C: "Sudamérica y Australia.", D: "Solo permaneció en Gran Bretaña." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). EEUU y Alemania lideraron la innovación en química, electricidad y aceros durante la 2RI.",
        unidad: 2, orden: 56, subtema: "2.3.1. Antecedentes (2RI)", tituloUnidad: "Segunda Revolución Industrial"
    },
    {
        pregunta: "La invención de la Bombilla y la Generación de Corriente Alterna (AC) por Tesla/Westinghouse fueron antecedentes clave para la distribución de...",
        opciones: { A: "Carbón a las fábricas.", B: "Agua potable a las ciudades.", C: "Electricidad a larga distancia.", D: "Petróleo a los motores." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La Corriente Alterna (AC) permitió distribuir la electricidad de forma masiva y eficiente.",
        unidad: 2, orden: 57, subtema: "2.3.1. Antecedentes (2RI)", tituloUnidad: "Segunda Revolución Industrial"
    },
    {
        pregunta: "El descubrimiento y uso de nuevos materiales (ej. caucho, plásticos, aleaciones) fue un antecedente del auge de la industria...",
        opciones: { A: "Textil (1RI).", B: "Química (Farmacéutica, Explosivos, Colorantes).", C: "Informática (3RI).", D: "Construcción de madera." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La industria química se profesionalizó durante la 2RI, creando miles de productos nuevos.",
        unidad: 2, orden: 58, subtema: "2.3.1. Antecedentes (2RI)", tituloUnidad: "Segunda Revolución Industrial"
    },
    {
        pregunta: "¿Qué innovación de comunicación de la 2RI acortó las distancias globales y mejoró la gestión transnacional?",
        opciones: { A: "La Imprenta.", B: "El Teléfono y la Radio.", C: "El Correo físico.", D: "El Internet." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Estos medios permitieron la comunicación instantánea o rápida, favoreciendo la creación de grandes corporaciones.",
        unidad: 2, orden: 59, subtema: "2.3.1. Antecedentes (2RI)", tituloUnidad: "Segunda Revolución Industrial"
    },
    {
        pregunta: "El desarrollo de máquinas herramienta más precisas (ej. tornos automatizados) fue un antecedente para la producción de...",
        opciones: { A: "Vapor desperdiciado.", B: "Piezas intercambiables y estandarizadas (base de la producción en masa).", C: "Código de software.", D: "Libros impresos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Las piezas intercambiables redujeron los costos de ensamblaje y reparación, esenciales para la línea de montaje.",
        unidad: 2, orden: 60, subtema: "2.3.1. Antecedentes (2RI)", tituloUnidad: "Segunda Revolución Industrial"
    },

    // 2.3.2. Implicaciones (2RI)
    {
        pregunta: "Una implicación *social* de la 2RI fue la creación de nuevas clases medias (empleados, ingenieros, gerentes) debido a la...",
        opciones: { A: "Simplificación del trabajo (Menos especialización).", B: "Mayor complejidad de gestión de grandes corporaciones.", C: "Desaparición de la industria automotriz.", D: "Dependencia total de máquinas simples." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La administración de vastas operaciones demandó una nueva capa de profesionales educados.",
        unidad: 2, orden: 61, subtema: "2.3.2. Implicaciones (2RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "Una implicación *económica* de la 2RI fue el auge del Capitalismo...",
        opciones: { A: "Comercial (Previo a 1RI).", B: "Monopolista u Oligopolista (Concentración de riqueza en grandes trusts).", C: "Digital (3RI).", D: "Comunal (Socialista)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las gigantescas economías de escala favorecieron la concentración de mercado en pocas manos.",
        unidad: 2, orden: 62, subtema: "2.3.2. Implicaciones (2RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La innovación en la 2RI se volvió sistemática y dependiente de...",
        opciones: { A: "La suerte y el azar.", B: "Grandes inversiones en I+D (Investigación y Desarrollo) internos.", C: "Solo el conocimiento tácito (experiencia).", D: "La producción artesanal manual." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). El desarrollo de químicos, farmacéuticos y eléctricos requería laboratorios costosos y equipos de científicos contratados.",
        unidad: 2, orden: 63, subtema: "2.3.2. Implicaciones (2RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "El crecimiento de la industria petrolera en la 2RI implicó una mayor dependencia...",
        opciones: { A: "Del carbón (Misma dependencia).", B: "De recursos fósiles y la expansión de la geopolítica energética.", C: "De energía solar (Menos dependencia).", D: "Del vapor y el agua." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El petróleo sustituyó al carbón como principal fuente, creando nuevos centros de poder geopolítico.",
        unidad: 2, orden: 64, subtema: "2.3.2. Implicaciones (2RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "El Modelo T de Ford (2RI) implicó una democratización del lujo porque:",
        opciones: { A: "Era solo para ricos.", B: "La producción en masa redujo su precio, haciéndolo accesible a la clase media.", C: "Se produjo manualmente (Lento).", D: "Se patentó para uso exclusivo." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La producción eficiente (Cadena de Montaje) permitió a Ford vender a precios bajos, cambiando la sociedad.",
        unidad: 2, orden: 65, subtema: "2.3.2. Implicaciones (2RI)", tituloUnidad: "Revolución industrial"
    },

    // 2.4. Tercera Revolución Industrial (Tema independiente)
    {
        pregunta: "¿Cuál es el eje central y definición de la Tercera Revolución Industrial (o Revolución Digital)?",
        opciones: { A: "El uso del vapor y la mecanización (1RI).", B: "La electricidad y la producción en masa (2RI).", C: "La digitalización, el Transistor y el Internet.", D: "La IA y los Sistemas Ciberfísicos (4RI)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La 3RI se basa en la electrónica y la informática para procesar y transmitir información.",
        unidad: 2, orden: 66, subtema: "2.4. Tercera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La 3RI se caracteriza por la descentralización de la...",
        opciones: { A: "Fuerza de vapor.", B: "Computación (de Mainframes a Computadoras Personales y Móviles).", C: "Producción manual (rural).", D: "Línea de ensamblaje." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El poder de cómputo pasó a manos del individuo (PC), impulsando la innovación individual.",
        unidad: 2, orden: 67, subtema: "2.4. Tercera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La información se convirtió en el activo estratégico principal en la 3RI gracias a la...",
        opciones: { A: "Esclavitud laboral.", B: "Digitalización y gestión de datos mediante software.", C: "Quema de carbón.", D: "Invención de la rueda." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La capacidad de procesar y analizar datos cambió la toma de decisiones organizacionales.",
        unidad: 2, orden: 68, subtema: "2.4. Tercera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Qué modelo empresarial (japonés) reemplazó (o complementó) al Fordismo en la 3RI?",
        opciones: { A: "Taylorismo (2RI).", B: "Capitalismo Industrial (2RI).", C: "Manufactura Esbelta (Lean Manufacturing / Toyota Production System).", D: "Producción monopolista." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). El Lean buscaba la eficiencia a través de la eliminación de desperdicios y la gestión justo a tiempo, habilitado por la computación.",
        unidad: 2, orden: 69, subtema: "2.4. Tercera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La innovación en la 3RI se centró en la creación de...",
        opciones: { A: "Textiles baratos.", B: "Hardware y Software (TICs) y la integración de sistemas.", C: "Máquinas de vapor gigantescas.", D: "Líneas de montaje rígidas." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La electrónica (hardware) y los programas (software) fueron los motores de crecimiento y transformación.",
        unidad: 2, orden: 70, subtema: "2.4. Tercera Revolución Industrial", tituloUnidad: "Revolución industrial"
    },

    // 2.4.1. Antecedentes (3RI)
    {
        pregunta: "¿Qué innovación de componente electrónico desencadenó la 3RI?",
        opciones: { A: "El Tubo de vacío (Previo).", B: "El Transistor y Circuitos Integrados (Microprocesador).", C: "La Batería de ácido.", D: "El Cable de cobre simple." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Transistor redujo el tamaño, costo y calor de las computadoras (Ley de Moore).",
        unidad: 2, orden: 71, subtema: "2.4.1. Antecedentes (3RI)", tituloUnidad: "Tercera Revolución Industrial"
    },
    {
        pregunta: "El lanzamiento del Sputnik y la carrera espacial fue un antecedente de la 3RI que impulsó la...",
        opciones: { A: "Industria Textil.", B: "Inversión gubernamental en ciencia y tecnología (EEUU/URSS).", C: "Producción de carbón.", D: "Demanda de líneas de ensamblaje." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La competición militar y espacial generó grandes fondos para investigación en electrónica y cómputo.",
        unidad: 2, orden: 72, subtema: "2.4.1. Antecedentes (3RI)", tituloUnidad: "Tercera Revolución Industrial"
    },
    {
        pregunta: "La Creación de ARPANET (precursora del Internet) fue un antecedente de la 3RI que buscaba...",
        opciones: { A: "Centralizar la información en un solo punto.", B: "Establecer una red de comunicación robusta y descentralizada (resiliente) para fines militares/académicos.", C: "Vender software al público.", D: "Automatizar fábricas manuales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). ARPANET permitió la transferencia de datos entre universidades y centros de defensa, sentando la base del protocolo TCP/IP.",
        unidad: 2, orden: 73, subtema: "2.4.1. Antecedentes (3RI)", tituloUnidad: "Tercera Revolución Industrial"
    },
    {
        pregunta: "El desarrollo de lenguajes de programación de alto nivel (ej. FORTRAN, COBOL) fue un antecedente de la 3RI que permitió a...",
        opciones: { A: "Máquinas escribir libros.", B: "Humanos comunicarse con la máquina de forma más sencilla (menos código binario).", C: "Vender computadoras grandes.", D: "Generar vapor más rápido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La facilidad de programación expandió el uso y desarrollo de software en todos los sectores.",
        unidad: 2, orden: 74, subtema: "2.4.1. Antecedentes (3RI)", tituloUnidad: "Tercera Revolución Industrial"
    },
    {
        pregunta: "La innovación en energía de la 3RI (aunque limitada) se centró en investigar las fuentes...",
        opciones: { A: "De carbón y petróleo (Fósiles).", B: "Nucleares y Renovables (Solar, Eólica).", C: "Del vapor y el agua.", D: "De combustión interna." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La 3RI buscó alternativas a los fósiles (dominantes en 1RI/2RI) por razones geopolíticas y ambientales.",
        unidad: 2, orden: 75, subtema: "2.4.1. Antecedentes (3RI)", tituloUnidad: "Tercera Revolución Industrial"
    },

    // 2.4.2. Implicaciones (3RI)
    {
        pregunta: "Una implicación *social* clave de la 3RI fue la demanda de...",
        opciones: { A: "Trabajadores agrícolas (rurales).", B: "Trabajadores del Conocimiento (Knowledge Workers) capaces de gestionar información.", C: "Trabajadores manuales (fuerza bruta).", D: "Operarios de máquinas de vapor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La automatización de tareas repetitivas desplazó el foco al trabajo mental y especializado.",
        unidad: 2, orden: 76, subtema: "2.4.2. Implicaciones (3RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La globalización *económica* se aceleró en la 3RI por la...",
        opciones: { A: "Centralización de fábricas.", B: "Capacidad de gestionar operaciones y cadenas de suministro globales a distancia (TICs).", C: "Disminución del comercio.", D: "Invención del barco de carbón." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las TICs permitieron el Outsourcing y la gestión de equipos multinacionales de forma viable.",
        unidad: 2, orden: 77, subtema: "2.4.2. Implicaciones (3RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La convergencia de medios (ej. texto, imagen, audio) en formato digital fue una implicación de la 3RI que impactó la industria de...",
        opciones: { A: "Acero y carbón.", B: "Entretenimiento, medios y telecomunicaciones.", C: "Vapor y textil.", D: "Máquinas de escribir manuales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La digitalización fusionó (o creó competencia) entre sectores tradicionalmente separados.",
        unidad: 2, orden: 78, subtema: "2.4.2. Implicaciones (3RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Cuál fue una implicación *organizacional* de la 3RI en la innovación?",
        opciones: { A: "Una mayor rigidez y lentitud.", B: "El auge de la innovación abierta (Open Innovation) y la colaboración inter-organizacional.", C: "El regreso a la gestión vertical (centralizada).", D: "La desaparición de los proyectos." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La conectividad global (Internet) facilitó la búsqueda de talento e ideas fuera de la empresa (co-creación).",
        unidad: 2, orden: 79, subtema: "2.4.2. Implicaciones (3RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La aparición de software (ej. ERP, CRM) como herramienta de gestión fue una implicación que buscó la...",
        opciones: { A: "Desconexión de sistemas.", B: "Integración y eficiencia de procesos internos (Finanzas, RRHH, Producción).", C: "Creación de vapor.", D: "Producción manual." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los sistemas empresariales ayudaron a administrar la complejidad de las grandes corporaciones.",
        unidad: 2, orden: 80, subtema: "2.4.2. Implicaciones (3RI)", tituloUnidad: "Revolución industrial"
    },

    // 2.5. Cuarta Revolución Industrial (Tema independiente)
    {
        pregunta: "¿Cuál es el eje central y definición de la Cuarta Revolución Industrial (Industria 4.0)?",
        opciones: { A: "La electricidad y la producción en masa (2RI).", B: "La digitalización y el Internet (3RI).", C: "La fusión de mundos digitales, físicos y biológicos (Sistemas Ciberfísicos).", D: "El uso del vapor y la mecanización (1RI)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La 4RI trasciende lo puramente digital (3RI) para conectar máquinas, datos y humanos en sistemas inteligentes.",
        unidad: 2, orden: 81, subtema: "2.5. Cuarta Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La 4RI se basa en la creación de productos y servicios con...",
        opciones: { A: "Baja complejidad.", B: "Inteligencia (IA/ML) y conectividad omnipresente (IoT).", C: "Alta rigidez manual.", D: "Mínima dependencia energética." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La inteligencia y la conectividad son los habilitadores de nuevas experiencias (ej. personalización masiva).",
        unidad: 2, orden: 82, subtema: "2.5. Cuarta Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "Desde la perspectiva de Gestión de la Innovación, la 4RI implica un enfoque radical en...",
        opciones: { A: "Innovar solo en hardware.", B: "Innovar en modelos de negocio y experiencia del cliente (servicio personalizado).", C: "Innovar solo en costos laborales.", D: "Eliminar la tecnología." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las tecnologías de la 4RI permiten cambiar la forma en que se crea y captura el valor (ej. suscripción de servicios digitales).",
        unidad: 2, orden: 83, subtema: "2.5. Cuarta Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La tecnología de Blockchain se relaciona con la 4RI por facilitar la...",
        opciones: { A: "Centralización del poder.", B: "Transparencia, descentralización y confianza en la transferencia de datos y valor.", C: "Producción de carbón.", D: "Automatización de tareas manuales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Blockchain provee la capa de confianza y seguridad necesaria para las transacciones digitales autónomas.",
        unidad: 2, orden: 84, subtema: "2.5. Cuarta Revolución Industrial", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La 4RI se diferencia de la 3RI en su velocidad y alcance porque...",
        opciones: { A: "Es más lenta y local.", B: "Afecta todos los sectores simultáneamente y evoluciona a velocidad exponencial.", C: "Solo afecta software.", D: "Solo afecta países pobres." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La combinación de IA, IoT y Cloud crea cambios más rápidos e integrales que la computación aislada (3RI).",
        unidad: 2, orden: 85, subtema: "2.5. Cuarta Revolución Industrial", tituloUnidad: "Revolución industrial"
    },

    // 2.5.1. Antecedentes (4RI)
    {
        pregunta: "¿Qué tecnología permite la comunicación y recolección de datos en tiempo real entre máquinas y objetos físicos (base del CPS)?",
        opciones: { A: "La Máquina de Vapor.", B: "El Internet de las Cosas (IoT).", C: "El Telégrafo.", D: "La Línea de ensamblaje." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El IoT proporciona la capa de sensado y conectividad para alimentar el Big Data de la 4RI.",
        unidad: 2, orden: 86, subtema: "2.5.1. Antecedentes (4RI)", tituloUnidad: "Cuarta Revolución Industrial"
    },
    {
        pregunta: "El Big Data (datos a gran escala) es un antecedente de la 4RI que sirve como combustible para...",
        opciones: { A: "Máquinas de escribir.", B: "La Inteligencia Artificial (IA) y Aprendizaje Automático (ML).", C: "Motores de combustión.", D: "La producción artesanal." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los algoritmos de IA necesitan grandes volúmenes de datos para entrenar y aprender.",
        unidad: 2, orden: 87, subtema: "2.5.1. Antecedentes (4RI)", tituloUnidad: "Cuarta Revolución Industrial"
    },
    {
        pregunta: "El desarrollo de Interfaces Hombre-Máquina (HMI) avanzadas (ej. Realidad Aumentada o Virtual) fue un antecedente de la 4RI para...",
        opciones: { A: "Complicar la interacción.", B: "Mejorar la gestión, mantenimiento y capacitación en entornos físicos inteligentes.", C: "Reemplazar totalmente a los humanos.", D: "Diseñar estructuras de carbón." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La RA/RV permite visualizar datos digitales superpuestos en el mundo físico (CPS).",
        unidad: 2, orden: 88, subtema: "2.5.1. Antecedentes (4RI)", tituloUnidad: "Cuarta Revolución Industrial"
    },
    {
        pregunta: "El acceso a infraestructura de Cloud Computing (Nube) a bajo costo fue un antecedente de la 4RI que permitió a...",
        opciones: { A: "Grandes empresas monopolizar la computación.", B: "Startups y PYMES acceder a poder de cómputo masivo para IA y Big Data.", C: "Solo fabricar hardware.", D: "Solo usar máquinas de vapor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La Nube democratizó la computación escalable, impulsando la innovación de pequeñas empresas.",
        unidad: 2, orden: 89, subtema: "2.5.1. Antecedentes (4RI)", tituloUnidad: "Cuarta Revolución Industrial"
    },
    {
        pregunta: "El desarrollo de tecnologías de Edición Genética (ej. CRISPR) sentó un antecedente de la 4RI en el ámbito...",
        opciones: { A: "Físico (Máquinas).", B: "Biológico (Fusión de tecnologías con ciencia de la vida).", C: "Digital (Software).", D: "Químico (Petróleo)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La 4RI incluye la innovación en Biología (BioTech) y salud a niveles microscópicos, trascendiendo lo industrial.",
        unidad: 2, orden: 90, subtema: "2.5.1. Antecedentes (4RI)", tituloUnidad: "Cuarta Revolución Industrial"
    },

    // 2.5.2. Implicaciones (4RI)
    {
        pregunta: "Una implicación *económica* de la 4RI es la...",
        opciones: { A: "Producción en masa rígida.", B: "Personalización Masiva (Producción flexible y bajo demanda del cliente).", C: "Centralización de fábricas.", D: "Disminución de la productividad." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las fábricas inteligentes pueden adaptar la producción a requisitos únicos de cada cliente (ej. diseño personalizado).",
        unidad: 2, orden: 91, subtema: "2.5.2. Implicaciones (4RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La 4RI implica una mayor vulnerabilidad a riesgos de...",
        opciones: { A: "Inundaciones naturales.", B: "Ciberseguridad (Debido a la hiper-conectividad de todos los sistemas).", C: "Accidentes de máquinas de vapor.", D: "Escasez de carbón." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La interconexión digital aumenta el área de ataque para hackers y ciberdelincuentes.",
        unidad: 2, orden: 92, subtema: "2.5.2. Implicaciones (4RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "¿Cuál es un desafío *social* de la 4RI en el ámbito laboral?",
        opciones: { A: "El crecimiento del trabajo manual simple.", B: "La creación de brechas de habilidades (skills gap) y desigualdad socioeconómica.", C: "La disminución de horarios de trabajo.", D: "La centralización laboral." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La rapidez del cambio tecnológico supera la capacidad de adaptación del sistema educativo y laboral.",
        unidad: 2, orden: 93, subtema: "2.5.2. Implicaciones (4RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La implicación *organizacional* de la 4RI requiere que las empresas adopten estructuras...",
        opciones: { A: "Jerárquicas y rígidas (Burocráticas).", B: "Ágiles, horizontales y flexibles (adaptarse rápidamente al cambio).", C: "Basadas en el vapor.", D: "Basadas en el Taylorismo estricto." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La velocidad y complejidad del entorno exige estructuras organizacionales ágiles y líderes adaptativos.",
        unidad: 2, orden: 94, subtema: "2.5.2. Implicaciones (4RI)", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "El uso de inteligencia (IA) para predecir fallos de máquinas (Mantenimiento Predictivo) es una implicación de la 4RI que mejora la...",
        opciones: { A: "Comunicación manual.", B: "Eficiencia operativa (reduciendo tiempos de inactividad).", C: "Dependencia de carbón.", D: "Rigidez laboral." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La IA permite a las empresas actuar antes de que ocurran los problemas (ahorro de costos).",
        unidad: 2, orden: 95, subtema: "2.5.2. Implicaciones (4RI)", tituloUnidad: "Revolución industrial"
    },

    // 2.6. Estado actual (Tema independiente)
    {
        pregunta: "El Estado Actual de la Revolución Industrial se caracteriza por ser un periodo de...",
        opciones: { A: "Desaceleración y vuelta al pasado.", B: "Transición e integración (convergencia) de TICs, IA y sistemas físicos (4RI).", C: "Estancamiento tecnológico.", D: "Dominio total del vapor y el carbón." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El presente está marcado por la adopción generalizada de las tecnologías centrales de la 4RI.",
        unidad: 2, orden: 96, subtema: "2.6. Estado actual", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "Una tendencia actual es la hiper-conectividad garantizada por redes de...",
        opciones: { A: "Cobre antiguo.", B: "Baja velocidad (2G).", C: "Alta velocidad (5G, Fibra Óptica, Satélites).", D: "Solo uso local." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). La conectividad rápida y robusta es esencial para el funcionamiento del IoT y Big Data en tiempo real.",
        unidad: 2, orden: 97, subtema: "2.6. Estado actual", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "En el Estado Actual, la Ética y la Regulación (ej. Ley de IA, Privacidad de Datos) han ganado importancia porque...",
        opciones: { A: "La IA es fácil de controlar.", B: "El poder y alcance de la IA y Big Data generan preocupaciones sociales y morales.", C: "La tecnología se detuvo.", D: "El impacto es solo económico." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La innovación actual obliga a los gobiernos y empresas a establecer límites y marcos éticos (ej. sesgos de algoritmos).",
        unidad: 2, orden: 98, subtema: "2.6. Estado actual", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "La innovación en Biología (BioTech) y la Medicina Personalizada (ej. diagnósticos basados en IA/Genómica) es una característica importante del Estado Actual.",
        opciones: { A: "Verdadero.", B: "Falso (es solo cómputo clásico).", C: "Falso (es solo agricultura).", D: "Falso (es solo producción industrial)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La convergencia con Genética y Medicina diferencia a la 4RI del énfasis en fábricas solamente.",
        unidad: 2, orden: 99, subtema: "2.6. Estado actual", tituloUnidad: "Revolución industrial"
    },
    {
        pregunta: "El principal desafío en el Estado Actual para México y Latinoamérica es la...",
        opciones: { A: "Adopción masiva de máquinas de vapor.", B: "Brecha digital y la inversión suficiente en Capital Humano y Científico (I+D).", C: "Exceso de trabajadores altamente capacitados.", D: "Escasez de petróleo y carbón." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La capacidad de adoptar e innovar en tecnologías de alto valor depende de inversión y talento especializado.",
        unidad: 2, orden: 100, subtema: "2.6. Estado actual", tituloUnidad: "Revolución industrial"
    },
    // --- UNIDAD 3: Ecosistemas de innovación ---

    // 3.1. Perspectiva de los ecosistemas de innovación (Tema independiente)
    {
        pregunta: "¿Qué es la Perspectiva de Ecosistemas de Innovación?",
        opciones: { A: "Es estudiar la innovación de una sola empresa (Aislada).", B: "Es el enfoque que concibe la innovación como resultado de la interacción de múltiples actores (empresas, universidades, gobierno).", C: "Es estudiar el impacto solo del hardware.", D: "Es reemplazar la tecnología por procesos manuales." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La perspectiva ecosistémica enfatiza la dependencia y la colaboración entre actores para que surja la innovación.",
        unidad: 3, orden: 101, subtema: "3.1. Perspectiva de los ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "En la perspectiva del ecosistema, la innovación es un fenómeno *principalmente*:",
        opciones: { A: "Individual (Generado por un solo genio).", B: "Sistémico y Colectivo (Generado por redes y flujos de conocimiento).", C: "Aislado (Sin conexión externa).", D: "Lineal (Secuencial y predecible)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El ecosistema fomenta la innovación a través de la sinergia y la interacción (ej. Triple Hélice).",
        unidad: 3, orden: 102, subtema: "3.1. Perspectiva de los ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Qué actor *NO* se considera un componente esencial de un ecosistema de innovación?",
        opciones: { A: "Gobierno (Regulación, Financiamiento).", B: "Universidades y Centros de Investigación (Generación de Conocimiento).", C: "Empresas (Aplicación e Inversión).", D: "Gremios Artesanales (Organización pre-industrial)." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). Los gremios pertenecen al sistema artesanal (Pre-RI), mientras que (A), (B) y (C) forman la Triple Hélice de la innovación moderna.",
        unidad: 3, orden: 103, subtema: "3.1. Perspectiva de los ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La interdependencia entre los actores (empresas, academia, gobierno) es una característica clave de la perspectiva de ecosistemas.",
        opciones: { A: "Verdadero (el éxito de uno depende del éxito de otros).", B: "Falso (trabajan siempre aislados).", C: "Falso (trabajan solo en conflicto).", D: "Falso (solo importa la empresa)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). La interdependencia fomenta la cooperación y la especialización entre los distintos actores.",
        unidad: 3, orden: 104, subtema: "3.1. Perspectiva de los ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La perspectiva de ecosistemas ayuda a identificar fallos de mercado (ej. falta de capital de riesgo) y fallos de sistema (ej. poca transferencia universidad-empresa).",
        opciones: { A: "Verdadero.", B: "Falso (solo analiza el Gobierno).", C: "Falso (solo analiza la empresa).", D: "Falso (solo analiza la tecnología)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Al analizar la red completa, se pueden detectar los cuellos de botella estructurales que limitan la innovación.",
        unidad: 3, orden: 105, subtema: "3.1. Perspectiva de los ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },

    // 3.2. Ecosistemas de innovación (Tema independiente)
    {
        pregunta: "¿Qué es un Ecosistema de Innovación (Definición General)?",
        opciones: { A: "Es un lugar físico donde solo existen fábricas.", B: "Es un conjunto de actores, instituciones y relaciones (formales e informales) que promueven la generación, difusión y uso del conocimiento y la tecnología.", C: "Es un modelo teórico sin aplicación práctica.", D: "Es solo un programa de Gobierno." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Un ecosistema describe el entorno dinámico donde interactúan los agentes innovadores.",
        unidad: 3, orden: 106, subtema: "3.2. Ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Cuál es el objetivo principal de un Ecosistema de Innovación?",
        opciones: { A: "Aislar a los investigadores de la industria.", B: "Maximizar la tasa de innovación y crecimiento económico sostenido en la región.", C: "Garantizar que nadie use tecnología.", D: "Promover solo el trabajo manual." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El ecosistema busca crear una Ventaja Competitiva regional basada en el conocimiento.",
        unidad: 3, orden: 107, subtema: "3.2. Ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "Los Actores clave en un ecosistema incluyen:",
        opciones: { A: "Solo clientes y proveedores.", B: "Grandes empresas, PYMES, Startups, Venture Capital (Capital de Riesgo) y Aceleradoras.", C: "Solo gobierno y universidades.", D: "Solo trabajadores manuales." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Estos actores proveen el capital, talento y mercado necesarios para escalar la innovación.",
        unidad: 3, orden: 108, subtema: "3.2. Ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "Los Ecosistemas de Innovación pueden ser geográficamente...",
        opciones: { A: "Rígidos (Solo Silicon Valley).", B: "Concentrados (Clusters/Valles) o Distribuidos (Redes Virtuales/Globales).", C: "Solo Virtuales (No físicos).", D: "Solo Locales (No globales)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La proximidad física (Cluster) facilita la transferencia de conocimiento tácito, pero las TICs permiten redes distribuidas.",
        unidad: 3, orden: 109, subtema: "3.2. Ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La cultura (ej. tolerancia al fracaso, mentalidad emprendedora) es un componente informal *esencial* de un ecosistema de innovación.",
        opciones: { A: "Verdadero.", B: "Falso (solo importa la ley).", C: "Falso (solo importa el dinero).", D: "Falso (solo importa el hardware)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). La cultura facilita o inhibe la disposición de los actores a tomar riesgos y colaborar.",
        unidad: 3, orden: 110, subtema: "3.2. Ecosistemas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },

    // 3.2.1. Sistemas complejos para la innovación
    {
        pregunta: "¿Por qué los Ecosistemas de Innovación se consideran Sistemas Complejos?",
        opciones: { A: "Porque son muy pequeños (simples).", B: "Porque tienen muchos elementos interactuando de forma no lineal e impredecible (auto-organización).", C: "Porque solo tienen una salida (lineal).", D: "Porque se mantienen estables (no cambian)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Su comportamiento emergente (la innovación que surge) no se puede predecir analizando solo las partes.",
        unidad: 3, orden: 111, subtema: "3.2.1. Sistemas complejos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "El concepto de Adaptación y Co-Evolución en sistemas complejos significa que:",
        opciones: { A: "Los actores nunca cambian.", B: "Los actores deben ajustarse y evolucionar mutuamente (ej. la universidad adapta su currículum a las necesidades de la industria).", C: "Solo el Gobierno evoluciona.", D: "Solo la tecnología cambia." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Para que el ecosistema sobreviva y crezca, sus componentes deben aprender y cambiar juntos.",
        unidad: 3, orden: 112, subtema: "3.2.1. Sistemas complejos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La Sensibilidad a las Condiciones Iniciales (Efecto Mariposa) en sistemas complejos implica que:",
        opciones: { A: "Pequeños cambios iniciales tienen grandes efectos impredecibles a largo plazo en la innovación.", B: "El resultado es siempre el mismo.", C: "La innovación solo depende del Gobierno.", D: "La innovación se detiene fácilmente." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). Esto subraya la importancia de las políticas iniciales y las inversiones semilla, aunque su impacto final no sea lineal.",
        unidad: 3, orden: 113, subtema: "3.2.1. Sistemas complejos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "El concepto de Path Dependence (Dependencia de la Trayectoria) en sistemas complejos significa que:",
        opciones: { A: "Las decisiones futuras son independientes de las pasadas.", B: "Las decisiones históricas (ej. inversión temprana en software) limitan o favorecen las opciones de innovación futuras.", C: "El Gobierno controla todo.", D: "La innovación siempre es exitosa." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Las inversiones estructurales (ej. fábricas, redes) definen el camino por el que puede evolucionar el ecosistema.",
        unidad: 3, orden: 114, subtema: "3.2.1. Sistemas complejos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La emergencia (aparición de propiedades nuevas no planeadas) en un sistema complejo se relaciona con la innovación...",
        opciones: { A: "Lineal (Predecible).", B: "Radical o Disruptiva (Que surge de interacciones inesperadas).", C: "Manual (Artesanal).", D: "Estática (Sin cambio)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La complejidad permite que innovaciones radicales surjan de manera espontánea de la red de actores.",
        unidad: 3, orden: 115, subtema: "3.2.1. Sistemas complejos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },

    // 3.2.2. Incentivos para la innovación
    {
        pregunta: "¿Qué es un Incentivo para la Innovación?",
        opciones: { A: "Es una multa por no innovar.", B: "Es cualquier mecanismo (económico, legal, social) que motiva o recompensa a los actores a invertir en I+D y generar nuevas ideas.", C: "Es solo la ley (Regulación).", D: "Es solo la cultura (Social)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Los incentivos buscan alinear los intereses privados con los objetivos de innovación públicos.",
        unidad: 3, orden: 116, subtema: "3.2.2. Incentivos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "El Incentivo *Legal* más directo para la innovación tecnológica es:",
        opciones: { A: "La Regulación Ambiental (Impuesto).", B: "El Sistema de Propiedad Intelectual (Patentes, Marcas, Derechos de Autor).", C: "Los Subsidios Estatales (Económico).", D: "La Tolerancia al Fracaso (Social)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La PI otorga un monopolio temporal que garantiza al inventor una recompensa económica por su esfuerzo (Incentivo de Mercado).",
        unidad: 3, orden: 117, subtema: "3.2.2. Incentivos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "Un Incentivo *Económico* frecuente que el Gobierno otorga a las empresas de I+D es:",
        opciones: { A: "La Prohibición de competir.", B: "Los Créditos Fiscales (Tax Credits), Subsidios Directos y Capital de Riesgo Público.", C: "La obligación de publicar todos los secretos.", D: "La regulación extrema (Burocracia)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). Estos mecanismos reducen el costo y el riesgo financiero de invertir en innovación temprana.",
        unidad: 3, orden: 118, subtema: "3.2.2. Incentivos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La Incentivación por parte de universidades a investigadores para que licencien sus patentes es un mecanismo de...",
        opciones: { A: "Aislamiento científico.", B: "Transferencia de Conocimiento (TC) y Comercialización Tecnológica.", C: "Destrucción de ideas.", D: "Burocracia académica." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Al premiar la comercialización, la universidad impulsa que la ciencia llegue a la industria.",
        unidad: 3, orden: 119, subtema: "3.2.2. Incentivos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Cuál es el papel del riesgo (Venture Capital) como incentivo en un ecosistema?",
        opciones: { A: "Bloquear la innovación.", B: "Financiar startups con alto potencial de crecimiento y alto riesgo que los bancos tradicionales no aceptarían.", C: "Solo financiar proyectos seguros.", D: "Financiar solo al Gobierno." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Venture Capital (VC) cubre la brecha de capital para innovaciones disruptivas y escalables.",
        unidad: 3, orden: 120, subtema: "3.2.2. Incentivos para la innovación", tituloUnidad: "Ecosistemas de innovación"
    },

    // 3.2.3. Competitividad y escalamiento industrial
    {
        pregunta: "¿Qué es la Competitividad en el contexto de Ecosistemas de Innovación?",
        opciones: { A: "Es solo la producción barata (Bajos costos).", B: "Es la capacidad de una región o empresa para producir bienes y servicios con valor agregado (Innovación) que superen a la competencia.", C: "Es solo el tamaño de la empresa.", D: "Es solo la cantidad de empleados." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La competitividad moderna se basa en la innovación (crear más valor), no solo en el precio bajo.",
        unidad: 3, orden: 121, subtema: "3.2.3. Competitividad y escalamiento industrial", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Qué es el Escalamiento Industrial (Scaling)?",
        opciones: { A: "Es mantener el tamaño original de la empresa.", B: "Es aumentar la producción y operaciones de forma rápida y eficiente (ej. crecer sin aumentar proporcionalmente los costos).", C: "Es solo despedir personal.", D: "Es reducir la inversión inicial." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El Escalamiento es la meta de las startups (ej. software es altamente escalable, manufactura es menos).",
        unidad: 3, orden: 122, subtema: "3.2.3. Competitividad y escalamiento industrial", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La innovación disruptiva (ej. cambio de CDs a Streaming) impacta la competitividad al...",
        opciones: { A: "Fortalecer a los líderes actuales.", B: "Crear nuevos mercados y desplazar a los líderes tradicionales establecidos.", C: "Estabilizar la tecnología existente.", D: "Aumentar los costos de producción." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La disrupción cambia las reglas de la competencia, favoreciendo a nuevos actores.",
        unidad: 3, orden: 123, subtema: "3.2.3. Competitividad y escalamiento industrial", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Qué rol juega el talento (Capital Humano especializado) en la competitividad de un ecosistema?",
        opciones: { A: "Es irrelevante (la tecnología lo hace todo).", B: "Es el factor más crítico (el talento crea, usa y adapta la tecnología).", C: "Solo importa la mano de obra barata.", D: "Solo importa el capital financiero." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La innovación es proceso humano; el talento especializado (ej. ingenieros de IA) genera ventaja sostenible.",
        unidad: 3, orden: 124, subtema: "3.2.3. Competitividad y escalamiento industrial", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La especialización regional (ej. Cluster de Software o BioTech) fomenta la competitividad al...",
        opciones: { A: "Diluir el conocimiento (hacerlo general).", B: "Concentrar recursos, talento y conocimiento tácito en una industria (economías de aglomeración).", C: "Aumentar la competencia negativa.", D: "Hacer el ecosistema rígido." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). La concentración geográfica facilita la interacción, el aprendizaje y la movilidad del talento.",
        unidad: 3, orden: 125, subtema: "3.2.3. Competitividad y escalamiento industrial", tituloUnidad: "Ecosistemas de innovación"
    },

    // 3.2.4. Políticas de innovación
    {
        pregunta: "¿Qué es una Política de Innovación?",
        opciones: { A: "Es la estrategia privada de una empresa para ganar mercado.", B: "Es el conjunto de decisiones, leyes y programas gubernamentales diseñados para estimular la innovación y el desarrollo tecnológico nacional/regional.", C: "Es solo regulación financiera.", D: "Es solo comprar hardware." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las políticas buscan corregir los fallos de mercado que inhiben la innovación.",
        unidad: 3, orden: 126, subtema: "3.2.4. Políticas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "Una Política de Innovación *orientada a la Oferta* se enfoca en:",
        opciones: { A: "Estimular la demanda (Clientes).", B: "Aumentar la capacidad de generar conocimiento (ej. financiar I+D, universidades, científicos).", C: "Reducir impuestos a consumidores.", D: "Fomentar el trabajo manual." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Oferta se enfoca en aumentar la fuente de nuevas tecnologías y talento (el qué se produce).",
        unidad: 3, orden: 127, subtema: "3.2.4. Políticas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "Una Política de Innovación *orientada a la Demanda* se enfoca en:",
        opciones: { A: "Financiar universidades (Oferta).", B: "Usar el poder de compra del Gobierno para incentivar la innovación (ej. compras públicas de tecnología innovadora).", C: "Aumentar la producción industrial.", D: "Regalar computadoras antiguas." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La Demanda se enfoca en crear mercados y señales para que las empresas innoven (el qué se necesita).",
        unidad: 3, orden: 128, subtema: "3.2.4. Políticas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Qué institución del Gobierno mexicano (federal) diseña o implementa Políticas de Innovación y Ciencia?",
        opciones: { A: "El SAT (Impuestos).", B: "CONAHCYT (Consejo Nacional de Humanidades, Ciencias y Tecnologías).", C: "IMPI (Propiedad Industrial).", D: "INDAUTOR (Derechos de Autor)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). CONAHCYT es la principal agencia científica y tecnológica del Gobierno Federal.",
        unidad: 3, orden: 129, subtema: "3.2.4. Políticas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La regulación (ej. estándares ambientales estrictos) puede ser una Política de Innovación porque...",
        opciones: { A: "Detiene el crecimiento.", B: "Obliga a las empresas a innovar (Eco-Innovación) para cumplir con los nuevos requisitos.", C: "Elimina la competencia.", D: "Solo genera costos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). Se conoce como Hipótesis de Porter: las regulaciones inteligentes fuerzan la búsqueda de soluciones más eficientes y limpias.",
        unidad: 3, orden: 130, subtema: "3.2.4. Políticas de innovación", tituloUnidad: "Ecosistemas de innovación"
    },

    // 3.2.5. Sistemas para la gestión del conocimiento
    {
        pregunta: "¿Qué papel juega la Gestión del Conocimiento (GC) en los Ecosistemas de Innovación?",
        opciones: { A: "Limita la transferencia de ideas.", B: "Estructura la creación, almacenamiento, transferencia y uso de conocimiento (Tácito/Explícito) entre actores.", C: "Se enfoca solo en hardware.", D: "Es irrelevante para la innovación." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). La innovación se basa en el conocimiento; la GC asegura que este fluya y se aproveche sistemáticamente.",
        unidad: 3, orden: 131, subtema: "3.2.5. Sistemas para la gestión del conocimiento", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "Un Sistema para la Gestión del Conocimiento (SGC) en un ecosistema debe facilitar la conversión del conocimiento...",
        opciones: { A: "Material en inmaterial.", B: "Explícito (manuales, datos) en Tácito (experiencia) y viceversa (Modelo SECI).", C: "Biológico en digital.", D: "Financiero en social." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). La transferencia efectiva requiere que el conocimiento se mueva entre formas (Tácito/Explícito) y niveles (Individual/Organizacional).",
        unidad: 3, orden: 132, subtema: "3.2.5. Sistemas para la gestión del conocimiento", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Qué tecnología *digital* soporta principalmente la Gestión del Conocimiento Explícito en los ecosistemas?",
        opciones: { A: "La Máquina de Vapor.", B: "Bases de Datos Centralizadas, Wikis, Documentación y Sistemas de Inteligencia de Negocios (BI).", C: "La Línea de Ensamblaje.", D: "El Telégrafo manual." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). El conocimiento explícito es fácil de codificar y almacenar en TICs.",
        unidad: 3, orden: 133, subtema: "3.2.5. Sistemas para la gestión del conocimiento", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "¿Qué mecanismo *social* o de proceso soporta la Gestión del Conocimiento Tácito en los ecosistemas?",
        opciones: { A: "Solo documentación escrita.", B: "Redes personales, Comunidades de Práctica (CoP) y Mentoría (Coaching) entre actores.", C: "Solo grandes servidores.", D: "La prohibición de conversar." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). El conocimiento tácito (experiencia, intuición) requiere interacción cara a cara (o virtual) para transferirse (Socialización).",
        unidad: 3, orden: 134, subtema: "3.2.5. Sistemas para la gestión del conocimiento", tituloUnidad: "Ecosistemas de innovación"
    },
    {
        pregunta: "La Creación de Oficinas de Transferencia de Tecnología (OTT) en universidades es un sistema de GC que busca vincular...",
        opciones: { A: "El gobierno con sindicatos.", B: "La Academia (I+D) con la Industria (Comercialización).", C: "El carbón con el vapor.", D: "La producción con el despido." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). Las OTTs gestionan el proceso de patentar y licenciar invenciones universitarias a empresas.",
        unidad: 3, orden: 135, subtema: "3.2.5. Sistemas para la gestión del conocimiento", tituloUnidad: "Ecosistemas de innovación"
    }
];