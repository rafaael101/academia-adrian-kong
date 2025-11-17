// ID del curso
export const ID_COMPUTO_NUBE = "computo-en-la-nube";

// Array de preguntas
export const preguntasComputoNube = [
    // --- UNIDAD 1: El cómputo en la nube: características y modelos ---

    // 1.1. Límites del cómputo tradicional
    {
        pregunta: "¿Qué es el 'Cómputo Tradicional' (On-Premise)?",
        opciones: { A: "Es el modelo donde la 'empresa' 'compra', 'posee' y 'administra' su 'propio hardware' (servidores) en su 'propio datacenter'.", B: "Es el modelo donde se 'renta' (alquila) 'hardware' a un 'proveedor' (Cloud).", C: "Es el 'modelo' 'Software como Servicio' (SaaS).", D: "Es el 'modelo' 'Plataforma como Servicio' (PaaS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Cloud' (IaaS). (C) es 'SaaS'. (D) es 'PaaS'.",
        unidad: 1, orden: 1, subtema: "1.1 Límites del cómputo tradicional", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es el *límite financiero* (costo) *principal* del 'Cómputo Tradicional'?",
        opciones: { A: "El 'OpEx' (Gasto Operativo) (pago mensual).", B: "El 'CapEx' (Gasto de Capital) (alta inversión 'inicial' en hardware).", C: "La 'Elasticidad' (escalar rápido).", D: "La 'Seguridad' (es inseguro)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Cloud'. (C) es un 'límite técnico'. (D) es falso (es 'más seguro' en control, pero 'menos' en mantenimiento).",
        unidad: 1, orden: 2, subtema: "1.1 Límites del cómputo tradicional", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es el *límite* (desventaja) de la 'Escalabilidad' en el 'Cómputo Tradicional'?",
        opciones: { A: "Es 'instantánea' (elástica).", B: "Es 'lenta', 'manual' y 'costosa' (requiere 'comprar' y 'configurar' *nuevo* hardware).", C: "Es 'automática'.", D: "No tiene límites." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) y (C) son 'Cloud'. (D) es falso.",
        unidad: 1, orden: 3, subtema: "1.1 Límites del cómputo tradicional", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En el 'Cómputo Tradicional' (On-Premise), ¿quién es 'responsable' del 'mantenimiento' (ej. parches, electricidad, hardware)?",
        opciones: { A: "El 'Proveedor' (ej. AWS, Azure).", B: "El 'Cliente' (la 'empresa' misma).", C: "El 'Usuario Final'.", D: "Nadie (no requiere mantenimiento)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Cloud'. (C) es 'Usuario'. (D) es falso.",
        unidad: 1, orden: 4, subtema: "1.1 Límites del cómputo tradicional", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "El 'Cómputo Tradicional' (On-Premise) requiere 'sobreaprovisionar' (over-provisioning) (comprar 'de más') para 'soportar picos' (peak load).",
        opciones: { A: "Verdadero (es un 'límite' / 'desperdicio' de costo).", B: "Falso (se 'escala' elásticamente).", C: "Falso (se 'paga por uso').", D: "Falso (no requiere 'picos')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'Cloud'. (D) es falso.",
        unidad: 1, orden: 5, subtema: "1.1 Límites del cómputo tradicional", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.2. Conceptualizaciones del cómputo en la nube
    {
        pregunta: "¿Cuál es la 'definición' (conceptualización) *formal* de 'Cómputo en la Nube' (según NIST)?",
        opciones: { A: "Es 'rentar' (alquilar) 'servicios de cómputo' (ej. servidores, BBDD) 'bajo demanda' (on-demand) a través de 'Internet'.", B: "Es 'comprar' 'hardware' (On-Premise).", C: "Es 'programar' en 'Java'.", D: "Es 'usar' 'Windows'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Tradicional'. (C) y (D) son 'tecnologías', no 'modelos'.",
        unidad: 1, orden: 6, subtema: "1.2 Conceptualizaciones", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'Auto-servicio Bajo Demanda' (On-demand self-service)?",
        opciones: { A: "Es 'llamar' al 'proveedor' (teléfono) para 'pedir' un servidor (Tradicional).", B: "Es la 'habilidad' del 'usuario' de 'aprovisionar' (crear) 'recursos' (ej. un servidor) 'automáticamente' (ej. con un 'clic').", C: "Es 'comprar' el servidor.", D: "Es 'pagar' el servidor." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tradicional'. (C) es 'CapEx'. (D) es 'Medido'.",
        unidad: 1, orden: 7, subtema: "1.2 Conceptualizaciones", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'Agrupación de Recursos' (Resource Pooling)?",
        opciones: { A: "Es 'asignar' un 'servidor físico' 'dedicado' a *un solo* cliente.", B: "Es 'agrupar' (pool) los 'recursos' del 'proveedor' (CPU, RAM, Disco) y 'servirlos' a *múltiples* clientes (Multi-tenancy).", C: "Es 'dividir' el 'costo'.", D: "Es 'medir' el 'servicio'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Servidor Dedicado' (Privado). (C) y (D) son otras características.",
        unidad: 1, orden: 8, subtema: "1.2 Conceptualizaciones", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'Rápida Elasticidad' (Rapid Elasticity)?",
        opciones: { A: "Es la 'habilidad' de 'escalar' (crecer) y 'des-escalar' (decrecer) 'recursos' (ej. servidores) 'rápida' y 'automáticamente'.", B: "Es la 'habilidad' de 'comprar' hardware (Tradicional).", C: "Es la 'habilidad' de 'pagar' (Medido).", D: "Es la 'habilidad' de 'agrupar' (Pooling)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Tradicional'. (C) y (D) son otras características.",
        unidad: 1, orden: 9, subtema: "1.2 Conceptualizaciones", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'Servicio Medido' (Measured Service)?",
        opciones: { A: "Es 'pagar' una 'tarifa fija' (Tradicional).", B: "Es 'pagar solo por lo que usas' (Pay-as-you-go / Pay-per-use) (OpEx).", C: "Es 'no pagar' (Gratis).", D: "Es 'comprar' el hardware (CapEx)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tradicional'. (C) es 'Free Tier'. (D) es 'Tradicional'.",
        unidad: 1, orden: 10, subtema: "1.2 Conceptualizaciones", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.3. Historia del cómputo en la nube
    {
        pregunta: "¿Qué 'empresa' es considerada la 'pionera' (2006) y 'líder' del 'Cómputo en la Nube' (IaaS) moderno?",
        opciones: { A: "Amazon (con AWS - Amazon Web Services).", B: "Microsoft (con Azure).", C: "Google (con GCP - Google Cloud Platform).", D: "IBM (con Mainframes)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son 'seguidores' (fast followers). (D) es 'Tradicional'.",
        unidad: 1, orden: 11, subtema: "1.3 Historia del cómputo en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál fue el 'primer' servicio 'SaaS' (Software as a Service) 'exitoso' (1999) (antes de AWS)?",
        opciones: { A: "Salesforce (CRM).", B: "AWS EC2 (IaaS).", C: "Google App Engine (PaaS).", D: "Gmail." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'IaaS' (2006). (C) es 'PaaS'. (D) es 'SaaS' (pero ' posterior).",
        unidad: 1, orden: 12, subtema: "1.3 Historia del cómputo en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué 'tecnología' (de los 90s/2000s) fue la 'base' (habilitadora) *técnica* para el 'Cómputo en la Nube' (IaaS)?",
        opciones: { A: "La 'Virtualización' (Hypervisors, ej. VMware, Xen).", B: "El 'Lenguaje Ensamblador'.", C: "El 'Cable Coaxial'.", D: "El 'Modelo en Cascada'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'bajo nivel'. (C) es 'hardware de red'. (D) es 'proceso'.",
        unidad: 1, orden: 13, subtema: "1.3 Historia del cómputo en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál fue el 'primer' servicio de 'AWS' (Amazon Web Services) (Marzo 2006)?",
        opciones: { A: "EC2 (Cómputo).", B: "S3 (Simple Storage Service - Almacenamiento).", C: "RDS (Base de Datos).", D: "Lambda (Serverless)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) fue 'Agosto 2006'. (C) y (D) son posteriores.",
        unidad: 1, orden: 14, subtema: "1.3 Historia del cómputo en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "El 'concepto' de 'Cómputo como Utilidad' (Utility Computing) (pagar como 'electricidad') es 'anterior' al 'Cómputo en la Nube'.",
        opciones: { A: "Verdadero (John McCarthy, 1960s).", B: "Falso (es posterior).", C: "Falso (es lo mismo).", D: "Falso (es de 'Redes')." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 15, subtema: "1.3 Historia del cómputo en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.4. Ventajas y desventajas del paradigma
    {
        pregunta: "¿Cuál es la *principal ventaja financiera* del 'Cómputo en la Nube'?",
        opciones: { A: "Cambiar 'CapEx' (Gasto de Capital) por 'OpEx' (Gasto Operativo).", B: "Cambiar 'OpEx' por 'CapEx'.", C: "Es 'más caro' que 'On-Premise'.", D: "Es 'gratis'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'On-Premise'. (C) es 'falso' (a escala). (D) es 'falso' (solo 'Free Tier').",
        unidad: 1, orden: 16, subtema: "1.4 Ventajas y desventajas", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja técnica* (velocidad) del 'Cómputo en la Nube'?",
        opciones: { A: "La 'Agilidad' (Agility) y 'Elasticidad' (Elasticity) (escalar/des-escalar en 'minutos').", B: "La 'Lentitud' (semanas para comprar un servidor) (On-Premise).", C: "La 'Seguridad' (es 'más' seguro).", D: "La 'Propiedad' (se es 'dueño' del hardware)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'On-Premise'. (C) es 'debatible'. (D) es 'On-Premise'.",
        unidad: 1, orden: 17, subtema: "1.4 Ventajas y desventajas", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja operativa* del 'Cómputo en la Nube'?",
        opciones: { A: "El 'Cliente' (empresa) 'administra' *todo* (Hardware, Red, Electricidad) (On-Premise).", B: "El 'Proveedor' (AWS, Azure) 'administra' *todo* (Hardware, Red, Electricidad).", C: "Es 'más complejo' de 'administrar'.", D: "Es 'menos fiable' (se cae más)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'On-Premise'. (C) es 'falso'. (D) es 'falso'.",
        unidad: 1, orden: 18, subtema: "1.4 Ventajas y desventajas", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* (riesgo) del 'Cómputo en la Nube'?",
        opciones: { A: "La 'Dependencia del Proveedor' (Vendor Lock-in) y la 'Seguridad/Privacidad' (Confiar datos a un tercero).", B: "El 'Costo' (es 'más caro').", C: "La 'Lentitud' (es 'más lento').", D: "La 'Inflexibilidad' (es 'rígido')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'falso' (es más barato). (C) es 'falso'. (D) es 'falso'.",
        unidad: 1, orden: 19, subtema: "1.4 Ventajas y desventajas", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es el 'Vendor Lock-in' (Atrapado con el Proveedor)?",
        opciones: { A: "Es 'fácil' (barato) 'migrar' (mover) tus 'datos' y 'apps' de 'AWS' a 'Azure'.", B: "Es 'difícil' (costoso) 'migrar' (mover) tus 'datos' y 'apps' de 'AWS' a 'Azure'.", C: "Es 'imposible' 'migrar'.", D: "Es 'gratis' 'migrar'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Interoperabilidad' (el 'ideal'). (C) es 'falso'. (D) es 'falso'.",
        unidad: 1, orden: 20, subtema: "1.4 Ventajas y desventajas", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.5. Modelos de entrega en la nube
    {
        pregunta: "¿Qué 'definen' los 'Modelos de Entrega' (Delivery Models)?",
        opciones: { A: "Definen 'quién' 'posee' la nube (Pública, Privada, Híbrida).", B: "Definen 'qué nivel' de 'servicio' (abstracción) se 'entrega' (IaaS, PaaS, SaaS).", C: "Definen 'cuánto' 'cuesta'.", D: "Definen 'dónde' (Región) está." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son 'Modelos de Despliegue'. (C) es 'Costo'. (D) es 'Región'.",
        unidad: 1, orden: 21, subtema: "1.5 Modelos de entrega", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuáles son los '3 Modelos de Entrega' (Servicio) *principales*?",
        opciones: { A: "Pública, Privada, Híbrida.", B: "IaaS, PaaS, SaaS.", C: "Región, Zona, Edge.", D: "CapEx, OpEx, ROI." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son 'Modelos de Despliegue'. (C) son 'Infraestructura'. (D) son 'Financieros'.",
        unidad: 1, orden: 22, subtema: "1.5 Modelos de entrega", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué modelo de entrega (IaaS, PaaS, SaaS) le da 'más control' (y 'más responsabilidad') al 'Cliente'?",
        opciones: { A: "IaaS (Infraestructura).", B: "PaaS (Plataforma).", C: "SaaS (Software).", D: "Son iguales." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'medio'. (C) es 'menos control'. (D) es falso.",
        unidad: 1, orden: 23, subtema: "1.5 Modelos de entrega", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué modelo de entrega (IaaS, PaaS, SaaS) le da 'menos control' (y 'menos responsabilidad') al 'Cliente'?",
        opciones: { A: "IaaS (Infraestructura).", B: "PaaS (Plataforma).", C: "SaaS (Software).", D: "Son iguales." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'más control'. (B) es 'medio'. (D) es falso.",
        unidad: 1, orden: 24, subtema: "1.5 Modelos de entrega", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "La 'analogía de la Pizza': 'IaaS' es 'horno rentado', 'PaaS' es 'pizza entregada', 'SaaS' es 'pizza en restaurante'.",
        opciones: { A: "Verdadero.", B: "Falso, IaaS (restaurante), PaaS (entregada), SaaS (horno).", C: "Falso, IaaS (entregada), PaaS (horno), SaaS (restaurante).", D: "Falso, IaaS (horno), PaaS (restaurante), SaaS (entregada)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 25, subtema: "1.5 Modelos de entrega", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.5.1. Software como Servicio (SaaS)
    {
        pregunta: "¿Qué es 'SaaS' (Software as a Service)?",
        opciones: { A: "Es 'hardware' virtual (IaaS).", B: "Es una 'plataforma' (PaaS).", C: "Es 'software' (aplicación) 'listo para usar' (ej. Gmail, Netflix, Salesforce).", D: "Es 'Infraestructura' (IaaS)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'IaaS'. (B) es 'PaaS'. (D) es 'IaaS'.",
        unidad: 1, orden: 26, subtema: "1.5.1 SaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En 'SaaS', ¿quién 'administra' *todo* (Aplicación, Datos, Runtime, OS, Hardware)?",
        opciones: { A: "El 'Cliente' (Usuario).", B: "El 'Proveedor' (ej. Google, Microsoft).", C: "Ambos (Híbrido).", D: "Nadie." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'On-Premise'. (C) es 'PaaS'/'IaaS'. (D) es falso.",
        unidad: 1, orden: 27, subtema: "1.5.1 SaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "Un 'ejemplo' de 'SaaS' (Software como Servicio) es:",
        opciones: { A: "Microsoft Office 365 / Google Workspace.", B: "Amazon EC2 (Máquina Virtual).", C: "Heroku (Plataforma).", D: "Windows Server (Sistema Operativo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'IaaS'. (C) es 'PaaS'. (D) es 'Software' (pero no 'Servicio').",
        unidad: 1, orden: 28, subtema: "1.5.1 SaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la 'ventaja' de 'SaaS' para un 'cliente' (empresa)?",
        opciones: { A: "Tiene 'control total' (IaaS).", B: "Tiene 'control' sobre el 'OS' (PaaS).", C: "Tiene 'cero mantenimiento' (no instala, no actualiza) y 'bajo costo' (suscripción).", D: "Es 'muy personalizable'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'IaaS'. (B) es 'PaaS'. (D) es falso (es la *desventaja*).",
        unidad: 1, orden: 29, subtema: "1.5.1 SaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la 'desventaja' de 'SaaS' para un 'cliente'?",
        opciones: { A: "Debe 'mantener' el 'hardware' (On-Premise).", B: "Debe 'mantener' el 'OS' (IaaS).", C: "Tiene 'poca personalización' (está 'atrapado' (lock-in) con las 'features' del proveedor).", D: "Debe 'mantener' la 'aplicación' (PaaS)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'On-Premise'. (B) es 'IaaS'. (D) es 'PaaS'.",
        unidad: 1, orden: 30, subtema: "1.5.1 SaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.5.2 Plataforma como Servicio (PaaS)
    {
        pregunta: "¿Qué es 'PaaS' (Platform as a Service)?",
        opciones: { A: "Es 'hardware' virtual (IaaS).", B: "Es una 'plataforma' (ej. Runtime, BBDD, OS) 'lista' para que el 'desarrollador' 'despliegue' (deploy) su 'código'.", C: "Es 'software' (aplicación) 'listo para usar' (SaaS).", D: "Es 'On-Premise'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'IaaS'. (C) es 'SaaS'. (D) es 'On-Premise'.",
        unidad: 1, orden: 31, subtema: "1.5.2 PaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En 'PaaS', ¿quién 'administra' el 'Sistema Operativo' (OS) y el 'Runtime' (ej. Java, Python)?",
        opciones: { A: "El 'Cliente' (Desarrollador).", B: "El 'Proveedor' (ej. Heroku, Google).", C: "Ambos.", D: "Nadie." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'IaaS'. (C) y (D) son falsos.",
        unidad: 1, orden: 32, subtema: "1.5.2 PaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En 'PaaS', ¿quién 'administra' la 'Aplicación' (el 'código') y los 'Datos'?",
        opciones: { A: "El 'Cliente' (Desarrollador).", B: "El 'Proveedor' (ej. Heroku, Google).", C: "Ambos.", D: "Nadie." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'SaaS'. (C) y (D) son falsos.",
        unidad: 1, orden: 33, subtema: "1.5.2 PaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "Un 'ejemplo' de 'PaaS' es:",
        opciones: { A: "Heroku / Google App Engine.", B: "Amazon EC2 (Máquina Virtual).", C: "Gmail (Correo).", D: "Windows Server (Sistema Operativo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'IaaS'. (C) es 'SaaS'. (D) es 'Software'.",
        unidad: 1, orden: 34, subtema: "1.5.2 PaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la 'ventaja' de 'PaaS' para un 'desarrollador'?",
        opciones: { A: "Tiene 'control total' (IaaS).", B: "No 'necesita' 'administrar' el 'OS', 'servidores' o 'escalado' (se enfoca en el 'código').", C: "No 'necesita' 'programar' (SaaS).", D: "Es 'más barato' que 'SaaS'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'IaaS'. (C) es 'SaaS'. (D) es falso.",
        unidad: 1, orden: 35, subtema: "1.5.2 PaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.5.3 Infraestructura como Servicio (IaaS)
    {
        pregunta: "¿Qué es 'IaaS' (Infrastructure as a Service)?",
        opciones: { A: "Es 'hardware' (servidores, red, almacenamiento) 'virtualizado' (rentado).", B: "Es una 'plataforma' (PaaS).", C: "Es 'software' (aplicación) 'listo para usar' (SaaS).", D: "Es 'On-Premise'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'PaaS'. (C) es 'SaaS'. (D) es 'On-Premise'.",
        unidad: 1, orden: 36, subtema: "1.5.3 IaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En 'IaaS', ¿quién 'administra' la 'Virtualización' (Hypervisor)?",
        opciones: { A: "El 'Cliente' (Desarrollador).", B: "El 'Proveedor' (ej. AWS, Azure).", C: "Ambos.", D: "Nadie." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'On-Premise'. (C) y (D) son falsos.",
        unidad: 1, orden: 37, subtema: "1.5.3 IaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En 'IaaS', ¿quién 'administra' el 'Sistema Operativo' (OS), el 'Runtime' y la 'Aplicación'?",
        opciones: { A: "El 'Cliente' (Desarrollador / SysAdmin).", B: "El 'Proveedor' (ej. AWS, Azure).", C: "Ambos.", D: "Nadie." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'PaaS'/'SaaS'. (C) y (D) son falsos.",
        unidad: 1, orden: 38, subtema: "1.5.3 IaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "Un 'ejemplo' de 'IaaS' es:",
        opciones: { A: "Amazon EC2 / Azure Virtual Machines.", B: "Heroku / Google App Engine.", C: "Gmail / Salesforce.", D: "Windows Server (Software)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'PaaS'. (C) es 'SaaS'. (D) es 'Software'.",
        unidad: 1, orden: 39, subtema: "1.5.3 IaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la 'ventaja' de 'IaaS' (sobre 'On-Premise')?",
        opciones: { A: "El 'Cliente' *no* 'administra' el 'hardware físico' (Datacenter, Racks, Electricidad).", B: "El 'Cliente' *no* 'administra' el 'OS'.", C: "El 'Cliente' *no* 'administra' la 'aplicación'.", D: "Es 'más caro' (CapEx)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'PaaS'. (C) es 'SaaS'. (D) es 'On-Premise'.",
        unidad: 1, orden: 40, subtema: "1.5.3 IaaS", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.5.4 Otros
    {
        pregunta: "¿Qué es 'FaaS' (Function as a Service) o 'Serverless'?",
        opciones: { A: "Es 'IaaS' (Máquinas Virtuales).", B: "Es 'PaaS' (Plataformas).", C: "Es 'SaaS' (Software).", D: "Es un 'modelo' donde 'despliegas' (deploy) 'solo' la 'función' (código) y 'pagas' *solo* por 'ejecución' (milisegundos).", },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son los 'modelos tradicionales'.",
        unidad: 1, orden: 41, subtema: "1.5.4 Otros", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "Un 'ejemplo' de 'FaaS' (Serverless) es:",
        opciones: { A: "AWS Lambda / Google Cloud Functions.", B: "AWS EC2 (IaaS).", C: "AWS S3 (Storage).", D: "Gmail (SaaS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'IaaS'. (C) es 'Storage'. (D) es 'SaaS'.",
        unidad: 1, orden: 42, subtema: "1.5.4 Otros", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "'FaaS' (Serverless) *no* significa 'sin servidores', significa...",
        opciones: { A: "Que 'no hay' servidores (es 'magia').", B: "Que el 'cliente' (desarrollador) *no* 'administra' los 'servidores' (el 'proveedor' lo hace 100%).", C: "Que el 'cliente' (desarrollador) *sí* 'administra' los 'servidores' (IaaS).", D: "Que el 'cliente' (desarrollador) 'paga' por 'servidores' (IaaS)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son 'IaaS'.",
        unidad: 1, orden: 43, subtema: "1.5.4 Otros", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'CaaS' (Container as a Service)?",
        opciones: { A: "Es 'IaaS' (VMs).", B: "Es 'PaaS' (Runtime).", C: "Es un 'híbrido' (entre IaaS y PaaS) que 'orquesta' 'contenedores' (ej. Docker, Kubernetes).", D: "Es 'FaaS' (Serverless)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (Ej. GKE, EKS, AKS). (A) es 'IaaS'. (B) es 'PaaS'. (D) es 'FaaS'.",
        unidad: 1, orden: 44, subtema: "1.5.4 Otros", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'DBaaS' (Database as a Service)?",
        opciones: { A: "Es 'IaaS' (VMs).", B: "Es 'instalar' 'MySQL' en 'tu propia VM' (IaaS).", C: "Es un 'servicio' (manejado por el proveedor) de 'Base de Datos' (ej. AWS RDS, Azure SQL Database).", D: "Es 'FaaS' (Serverless)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'IaaS'. (B) es 'IaaS'. (D) es 'FaaS'.",
        unidad: 1, orden: 45, subtema: "1.5.4 Otros", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.6 Modelos de despliegue en la nube
    {
        pregunta: "¿Qué 'definen' los 'Modelos de Despliegue' (Deployment Models)?",
        opciones: { A: "Definen 'quién' 'posee' y 'accede' a la 'infraestructura'.", B: "Definen 'qué nivel' de 'servicio' (IaaS, PaaS, SaaS).", C: "Definen 'cuánto' 'cuesta'.", D: "Definen 'dónde' (Región) está." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) son 'Modelos de Entrega'. (C) es 'Costo'. (D) es 'Región'.",
        unidad: 1, orden: 46, subtema: "1.6 Modelos de despliegue", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuáles son los '3 Modelos de Despliegue' *principales*?",
        opciones: { A: "Pública (Public), Privada (Private), Híbrida (Hybrid).", B: "IaaS, PaaS, SaaS.", C: "Región, Zona, Edge.", D: "CapEx, OpEx, ROI." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) son 'Modelos de Entrega'. (C) son 'Infraestructura'. (D) son 'Financieros'.",
        unidad: 1, orden: 47, subtema: "1.6 Modelos de despliegue", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es una 'Nube Comunitaria' (Community Cloud)?",
        opciones: { A: "Es una 'Nube Pública' (para todos).", B: "Es una 'Nube Privada' (para uno).", C: "Es una 'Nube Híbrida' (Pública + Privada).", D: "Es una 'Nube' (infra) 'compartida' por 'múltiples' organizaciones con un 'interés común' (ej. 'Gobierno', 'Salud')." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es 'Pública'. (B) es 'Privada'. (C) es 'Híbrida'.",
        unidad: 1, orden: 48, subtema: "1.6 Modelos de despliegue", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'Multicloud' (Multinube)?",
        opciones: { A: "Es 'usar' 'múltiples' 'Nubes Públicas' (ej. AWS + Azure) (sin integración).", B: "Es 'usar' 'Nube Pública' + 'Nube Privada' (Híbrida).", C: "Es 'usar' 'una sola' 'Nube Pública' (Pública).", D: "Es 'usar' 'una sola' 'Nube Privada' (Privada)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Híbrida'. (C) es 'Pública'. (D) es 'Privada'.",
        unidad: 1, orden: 49, subtema: "1.6 Modelos de despliegue", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "La 'elección' del 'Modelo de Despliegue' (Público/Privado/Híbrido) depende *principalmente* de:",
        opciones: { A: "El 'lenguaje' (Python/Java).", B: "El 'costo', 'seguridad', 'control' y 'elasticidad' 'requeridos'.", C: "El 'nombre' de la app.", D: "El 'número' de 'programadores'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son irrelevantes.",
        unidad: 1, orden: 50, subtema: "1.6 Modelos de despliegue", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.6.1 Nube pública
    {
        pregunta: "¿Qué es una 'Nube Pública' (Public Cloud)?",
        opciones: { A: "Infraestructura 'propiedad' (owned) de un 'Tercero' (ej. AWS) y 'compartida' (multi-tenant) por 'múltiples' clientes.", B: "Infraestructura 'propiedad' (owned) y 'usada' por 'una sola' organización (Privada).", C: "Infraestructura 'combinada' (Híbrida).", D: "Infraestructura 'comunitaria' (Community)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Privada'. (C) es 'Híbrida'. (D) es 'Comunitaria'.",
        unidad: 1, orden: 51, subtema: "1.6.1 Nube pública", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "Un 'ejemplo' de 'Nube Pública' es:",
        opciones: { A: "Amazon Web Services (AWS).", B: "Microsoft Azure.", C: "Google Cloud Platform (GCP).", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son los '3 Grandes'.",
        unidad: 1, orden: 52, subtema: "1.6.1 Nube pública", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de la 'Nube Pública'?",
        opciones: { A: "El 'Bajo Costo' (OpEx, Pay-per-use) y la 'Alta Elasticidad' (Escalabilidad).", B: "El 'Alto Control' (Total) y 'Alta Seguridad' (Privacidad).", C: "El 'Costo Fijo' (CapEx).", D: "La 'Lentitud' (Baja Escalabilidad)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Nube Privada'. (C) es 'On-Premise'. (D) es 'On-Premise'.",
        unidad: 1, orden: 53, subtema: "1.6.1 Nube pública", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* (percibida) de la 'Nube Pública'?",
        opciones: { A: "El 'Alto Costo' (CapEx).", B: "La 'Baja Escalabilidad'.", C: "La 'Seguridad' (confiar datos a un tercero) y el 'Vendor Lock-in'.", D: "La 'Lentitud' (en aprovisionar)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'On-Premise'. (B) es 'On-Premise'. (D) es 'On-Premise'.",
        unidad: 1, orden: 54, subtema: "1.6.1 Nube pública", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "El modelo 'Multi-Tenant' (Multiusuario) de la Nube Pública significa que...",
        opciones: { A: "Se 'comparte' (pool) la 'misma' infraestructura 'física' (hardware) con 'otros' clientes.", B: "Se 'obtiene' un 'servidor físico' 'dedicado' (Nube Privada).", C: "Se 'conecta' a 'múltiples' nubes (Multicloud).", D: "Se 'conecta' a 'Privada' y 'Pública' (Híbrida)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Privada'. (C) es 'Multicloud'. (D) es 'Híbrida'.",
        unidad: 1, orden: 55, subtema: "1.6.1 Nube pública", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.6.2 Nube privada
    {
        pregunta: "¿Qué es una 'Nube Privada' (Private Cloud)?",
        opciones: { A: "Infraestructura 'compartida' (multi-tenant) (Pública).", B: "Infraestructura 'dedicada' (single-tenant) a *una sola* organización.", C: "Infraestructura 'combinada' (Híbrida).", D: "Infraestructura 'comunitaria' (Community)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Pública'. (C) es 'Híbrida'. (D) es 'Comunitaria'.",
        unidad: 1, orden: 56, subtema: "1.6.2 Nube privada", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "Una 'Nube Privada' (Private Cloud) puede estar 'alojada' (hosted)...",
        opciones: { A: "Solo 'On-Premise' (en el datacenter del cliente).", B: "Solo 'Off-Premise' (en el datacenter de un tercero, pero 'dedicada').", C: "Tanto 'On-Premise' como 'Off-Premise' (Managed Private Cloud).", D: "Solo en 'AWS' (Pública)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'On-Premise'. (B) es 'Managed'. (D) es 'Pública'.",
        unidad: 1, orden: 57, subtema: "1.6.2 Nube privada", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de la 'Nube Privada'?",
        opciones: { A: "El 'Bajo Costo' (OpEx) y la 'Alta Elasticidad' (Pública).", B: "El 'Alto Control' (Total) y la 'Alta Seguridad/Privacidad'.", C: "Es 'más barata' que la 'Nube Pública'.", D: "Es 'más elástica' que la 'Nube Pública'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Pública'. (C) es falso. (D) es falso.",
        unidad: 1, orden: 58, subtema: "1.6.2 Nube privada", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* de la 'Nube Privada'?",
        opciones: { A: "El 'Alto Costo' (CapEx) y la 'Baja Elasticidad' (es 'lenta' de escalar).", B: "La 'Baja Seguridad' y 'Bajo Control' (Pública).", C: "Es 'más barata' que la 'Nube Pública'.", D: "Es 'más elástica' que la 'Nube Pública'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Pública'. (C) es falso. (D) es falso.",
        unidad: 1, orden: 59, subtema: "1.6.2 Nube privada", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué 'tipo' de 'organización' (industria) 'prefiere' la 'Nube Privada'?",
        opciones: { A: "Una 'Start-up' (que necesita 'velocidad' y 'bajo costo').", B: "Un 'Banco' o 'Hospital' (que necesita 'alta seguridad' y 'cumplimiento regulatorio').", C: "Un 'Blogger' (Pública).", D: "Un 'Estudiante' (Pública)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) prefieren 'Pública'.",
        unidad: 1, orden: 60, subtema: "1.6.2 Nube privada", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.6.3 Nube híbrida
    {
        pregunta: "¿Qué es una 'Nube Híbrida' (Hybrid Cloud)?",
        opciones: { A: "Es 'solo' 'Pública'.", B: "Es 'solo' 'Privada'.", C: "Es la 'combinación' (integración) de 'Nube Pública' y 'Nube Privada'.", D: "Es la 'combinación' de 'dos Nubes Públicas' (Multicloud)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Pública'. (B) es 'Privada'. (D) es 'Multicloud'.",
        unidad: 1, orden: 61, subtema: "1.6.3 Nube híbrida", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de la 'Nube Híbrida'?",
        opciones: { A: "Es 'simple' de 'administrar'.", B: "Es 'barata' (más que la Pública).", C: "Permite 'lo mejor de ambos mundos' (ej. 'Seguridad' (Privada) + 'Elasticidad' (Pública)).", D: "Es 'lenta' de 'escalar'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es falso (es 'compleja'). (B) es falso (es 'más cara'). (D) es falso (es 'elástica').",
        unidad: 1, orden: 62, subtema: "1.6.3 Nube híbrida", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* de la 'Nube Híbrida'?",
        opciones: { A: "La 'Complejidad' (de 'administrar' e 'integrar' dos entornos diferentes).", B: "La 'Inflexibilidad'.", C: "El 'Bajo Costo'.", D: "La 'Baja Seguridad'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (es 'flexible'). (C) es falso (es 'costosa'). (D) es falso (es 'segura').",
        unidad: 1, orden: 63, subtema: "1.6.3 Nube híbrida", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'Cloud Bursting' (Explosión a la Nube)?",
        opciones: { A: "Es un 'caso de uso' de 'Nube Híbrida' (correr 'normal' en 'Privada', 'desbordar' (burst) el 'exceso de carga' a la 'Pública').", B: "Es un 'ataque' (DDoS) a la 'Nube'.", C: "Es un 'error' (bug) en la 'Nube'.", D: "Es 'apagar' la 'Nube'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'errores'. (D) es 'apagar'.",
        unidad: 1, orden: 64, subtema: "1.6.3 Nube híbrida", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "Un 'ejemplo' de 'Nube Híbrida' es: 'Guardar' la 'BBDD' (datos sensibles) 'On-Premise' (Privada) y 'correr' la 'App Web' (cómputo) en 'AWS' (Pública).",
        opciones: { A: "Verdadero.", B: "Falso, eso es 'Pública'.", C: "Falso, eso es 'Privada'.", D: "Falso, eso es 'Multicloud'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 1, orden: 65, subtema: "1.6.3 Nube híbrida", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.7 Seguridad en la nube
    {
        pregunta: "¿Qué es el 'Modelo de Responsabilidad Compartida' (Shared Responsibility Model)?",
        opciones: { A: "Es 'definir' 'qué' (seguridad) es 'responsabilidad' del 'Proveedor' (ej. AWS) y 'qué' es 'responsabilidad' del 'Cliente'.", B: "Es 'definir' que el 'Proveedor' es 'responsable' de 'todo'.", C: "Es 'definir' que el 'Cliente' es 'responsable' de 'todo'.", D: "Es 'definir' que 'nadie' es 'responsable'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SaaS' (parcialmente). (C) es 'On-Premise'. (D) es falso.",
        unidad: 1, orden: 66, subtema: "1.7 Seguridad en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En el 'Modelo de Responsabilidad Compartida' (General), el 'Proveedor' (AWS) es 'responsable' de la 'Seguridad *DE* la Nube' (Security *OF* the Cloud).",
        opciones: { A: "Verdadero (Hardware, Datacenter, Virtualización).", B: "Falso (El Cliente es responsable).", C: "Falso (Nadie es responsable).", D: "Verdadero (OS, Aplicación)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es 'Seguridad *EN* la Nube' (Cliente).",
        unidad: 1, orden: 67, subtema: "1.7 Seguridad en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En el 'Modelo de Responsabilidad Compartida' (General), el 'Cliente' (Usuario) es 'responsable' de la 'Seguridad *EN* la Nube' (Security *IN* the Cloud).",
        opciones: { A: "Verdadero (Datos, Acceso (IAM), Configuración de Red, Encriptación).", B: "Falso (El Proveedor es responsable).", C: "Falso (Nadie es responsable).", D: "Verdadero (Hardware, Datacenter)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es 'Seguridad *DE* la Nube' (Proveedor).",
        unidad: 1, orden: 68, subtema: "1.7 Seguridad en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En 'IaaS' (VMs), ¿quién es 'responsable' de 'parchar' (patching) el 'Sistema Operativo' (OS) (ej. Windows, Linux)?",
        opciones: { A: "El 'Proveedor' (AWS, Azure).", B: "El 'Cliente' (Usuario).", C: "Ambos.", D: "Nadie." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'PaaS'/'SaaS'. (C) y (D) son falsos.",
        unidad: 1, orden: 69, subtema: "1.7 Seguridad en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'IAM' (Identity and Access Management)?",
        opciones: { A: "Es 'quién' (Identidad) puede 'hacer qué' (Acceso) (ej. 'Roles', 'Políticas').", B: "Es 'encriptar' (Encryption) los 'datos'.", C: "Es 'proteger' la 'red' (Firewall).", D: "Es 'auditar' (Audit Log)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Encryption'. (C) es 'Firewall/VPC'. (D) es 'CloudTrail'.",
        unidad: 1, orden: 70, subtema: "1.7 Seguridad en la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.8 Proveedores comunes
    {
        pregunta: "¿Cuáles son los '3 Grandes' (Big Three) 'proveedores' de 'Nube Pública'?",
        opciones: { A: "IBM, Oracle, Alibaba.", B: "Amazon (AWS), Microsoft (Azure), Google (GCP).", C: "Salesforce, Heroku, Netflix.", D: "Linux, Apache, MySQL." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) son 'Tier 2'. (C) son 'SaaS'/'PaaS'. (D) es 'LAMP' (software).",
        unidad: 1, orden: 71, subtema: "1.8 Proveedores comunes", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Cuál es el 'proveedor' de Nube Pública con la 'mayor cuota de mercado' (market share)?",
        opciones: { A: "Amazon Web Services (AWS).", B: "Microsoft Azure.", C: "Google Cloud Platform (GCP).", D: "IBM Cloud." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es el 'segundo'. (C) es el 'tercero'. (D) es 'otro'.",
        unidad: 1, orden: 72, subtema: "1.8 Proveedores comunes", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué 'proveedor' es 'preferido' por 'empresas' (Enterprise) que 'ya usan' 'Windows Server' y 'SQL Server'?",
        opciones: { A: "Amazon Web Services (AWS).", B: "Microsoft Azure.", C: "Google Cloud Platform (GCP).", D: "Oracle Cloud." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es el 'líder' (general). (C) es 'Kubernetes/AI'. (D) es 'Bases de Datos'.",
        unidad: 1, orden: 73, subtema: "1.8 Proveedores comunes", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué 'proveedor' es 'conocido' por su 'liderazgo' en 'Kubernetes' (GKE), 'Big Data' (BigQuery) e 'Inteligencia Artificial' (AI)?",
        opciones: { A: "Amazon Web Services (AWS).", B: "Microsoft Azure.", C: "Google Cloud Platform (GCP).", D: "IBM Cloud." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'líder' (general). (B) es 'Enterprise'. (D) es 'Mainframe/Híbrido'.",
        unidad: 1, orden: 74, subtema: "1.8 Proveedores comunes", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "'Heroku' es un 'proveedor' de...",
        opciones: { A: "IaaS.", B: "PaaS.", C: "SaaS.", D: "FaaS." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'EC2'. (C) es 'Gmail'. (D) es 'Lambda'.",
        unidad: 1, orden: 75, subtema: "1.8 Proveedores comunes", tituloUnidad: "El cómputo en la nube: características y modelos"
    },

    // 1.9 Infraestructura de la nube
    {
        pregunta: "¿Qué es la 'Infraestructura de la Nube'?",
        opciones: { A: "Es el 'hardware' (físico) (Datacenters, Servidores, Redes) y 'software' (abstracto) (Virtualización) que 'hace funcionar' la nube.", B: "Es la 'aplicación' (SaaS).", C: "Es el 'modelo de despliegue' (Público/Privado).", D: "Es el 'modelo de servicio' (IaaS/PaaS/SaaS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SaaS'. (C) es 'Despliegue'. (D) es 'Servicio'.",
        unidad: 1, orden: 76, subtema: "1.9 Infraestructura de la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué 'tecnología' (software) es 'esencial' para 'crear' 'IaaS' (virtualizar hardware)?",
        opciones: { A: "El 'Hipervisor' (Hypervisor) (ej. Xen, VMware, KVM).", B: "El 'Contenedor' (Container) (ej. Docker).", C: "El 'Protocolo' (TCP/IP).", D: "El 'Navegador' (Browser)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'CaaS' (virtualiza el 'OS', no el 'hardware'). (C) es 'Red'. (D) es 'Cliente'.",
        unidad: 1, orden: 77, subtema: "1.9 Infraestructura de la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En la infraestructura de AWS/Azure/GCP, ¿qué es una 'Región' (Region)?",
        opciones: { A: "Es 'un solo' 'Datacenter'.", B: "Es una 'colección' de 'Datacenters' (Zonas) en 'un área geográfica' (ej. 'us-east-1').", C: "Es 'todo' el 'país'.", D: "Es 'todo' el 'continente'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Zona de Disponibilidad'. (C) y (D) son 'geografía', no 'infraestructura'.",
        unidad: 1, orden: 78, subtema: "1.9 Infraestructura de la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "En la infraestructura de AWS/Azure/GCP, ¿qué es una 'Zona de Disponibilidad' (Availability Zone - AZ)?",
        opciones: { A: "Es 'un' (o más) 'Datacenters' 'físicamente separados' (con 'energía' y 'red' 'independientes') *dentro* de 'una Región'.", B: "Es 'toda' la 'Región'.", C: "Es 'todo' el 'país'.", D: "Es 'todo' el 'continente'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Región'. (C) y (D) son 'geografía'.",
        unidad: 1, orden: 79, subtema: "1.9 Infraestructura de la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    {
        pregunta: "¿Qué es 'SDN' (Software-Defined Networking)?",
        opciones: { A: "Es 'hardware' (routers, switches) 'físico'.", B: "Es 'virtualizar' la 'capa de control' de la 'red' (separarla del hardware) (ej. 'VPC', 'Security Groups').", C: "Es 'virtualizar' el 'almacenamiento' (SDS).", D: "Es 'virtualizar' el 'cómputo' (Hipervisor)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'hardware'. (C) es 'SDS'. (D) es 'Hipervisor'.",
        unidad: 1, orden: 80, subtema: "1.9 Infraestructura de la nube", tituloUnidad: "El cómputo en la nube: características y modelos"
    },
    // --- UNIDAD 2: Virtualización de recursos ---

    // 2.1. Introducción a máquinas virtuales
    {
        pregunta: "¿Qué es una 'Máquina Virtual' (VM)?",
        opciones: { A: "Es un 'servidor físico' (hardware) (On-Premise).", B: "Es una 'emulación' (software) de un 'sistema de cómputo' (hardware) que se 'ejecuta' sobre *otro* sistema (Hypervisor).", C: "Es un 'Contenedor' (Docker).", D: "Es un 'Sistema Operativo' (Windows, Linux)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'On-Premise'. (C) es 'Contenedor'. (D) es 'software' (que *corre* en la VM).",
        unidad: 2, orden: 81, subtema: "2.1 Introducción a máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué 'software' (capa) 'crea' y 'administra' las 'Máquinas Virtuales'?",
        opciones: { A: "El 'Sistema Operativo Invitado' (Guest OS).", B: "El 'Hipervisor' (Hypervisor) (ej. VMware, Hyper-V, KVM).", C: "El 'SDK' (Kit de Desarrollo).", D: "El 'API' (Interfaz)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es el 'SO' *dentro* de la VM. (C) y (D) son incorrectos.",
        unidad: 2, orden: 82, subtema: "2.1 Introducción a máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es la *diferencia* clave entre 'Máquinas Virtuales' (VMs) y 'Contenedores' (Containers)?",
        opciones: { A: "No hay diferencia, son lo mismo.", B: "Las 'VMs' 'virtualizan' el 'Hardware' (incluyen un SO 'completo'); los 'Contenedores' 'virtualizan' el 'SO' (comparten el 'kernel' del Host).", C: "Las 'VMs' 'virtualizan' el 'SO'; los 'Contenedores' 'virtualizan' el 'Hardware'.", D: "Las 'VMs' son 'rápidas' (segundos); los 'Contenedores' son 'lentos' (minutos)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es al revés (Contenedores son 'ligeros' y 'rápidos').",
        unidad: 2, orden: 83, subtema: "2.1 Introducción a máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de usar 'VMs' (sobre 'hardware físico')?",
        opciones: { A: "El 'Aislamiento' (Isolation) y la 'Portabilidad' (Portability).", B: "El 'Rendimiento' (son 'más rápidas' que el hardware físico).", C: "El 'Costo' (son 'más caras' que el hardware físico).", D: "La 'Simplicidad' (son 'más fáciles' de administrar)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (tienen 'overhead'). (C) es falso (son 'más baratas' en 'Cloud'). (D) es falso (añaden 'complejidad').",
        unidad: 2, orden: 84, subtema: "2.1 Introducción a máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "Una 'VM' (IaaS) es la 'base' del 'Cómputo en la Nube'.",
        opciones: { A: "Verdadero.", B: "Falso, es 'SaaS'.", C: "Falso, es 'PaaS'.", D: "Falso, es 'FaaS'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'abstracciones' *sobre* (A).",
        unidad: 2, orden: 85, subtema: "2.1 Introducción a máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },

    // 2.2. Creación de máquinas virtuales (MV Windows y MV Linux)
    {
        pregunta: "¿Qué 'servicio' (IaaS) de 'AWS' se usa para 'crear' 'Máquinas Virtuales'?",
        opciones: { A: "S3 (Storage).", B: "RDS (Database).", C: "EC2 (Elastic Compute Cloud).", D: "Lambda (Serverless)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Almacenamiento'. (B) es 'Base de Datos'. (D) es 'Funciones'.",
        unidad: 2, orden: 86, subtema: "2.2 Creación de MV (Windows y Linux)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué 'servicio' (IaaS) de 'Azure' se usa para 'crear' 'Máquinas Virtuales'?",
        opciones: { A: "Blob Storage (Storage).", B: "SQL Database (Database).", C: "Azure Virtual Machines.", D: "Azure Functions (Serverless)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Almacenamiento'. (B) es 'Base de Datos'. (D) es 'Funciones'.",
        unidad: 2, orden: 87, subtema: "2.2 Creación de MV (Windows y Linux)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es una 'AMI' (Amazon Machine Image) o 'Imagen' (Azure)?",
        opciones: { A: "Es la 'plantilla' (template) del 'Sistema Operativo' (ej. 'Windows Server 2022', 'Ubuntu 20.04') que se usa para 'crear' la VM.", B: "Es el 'tamaño' (Size) de la VM (ej. 't2.micro').", C: "Es la 'red' (VPC) de la VM.", D: "Es el 'disco duro' (EBS) de la VM." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Tamaño'. (C) es 'Red'. (D) es 'Almacenamiento'.",
        unidad: 2, orden: 88, subtema: "2.2 Creación de MV (Windows y Linux)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es la 'diferencia' *clave* de 'costo' entre 'crear' una 'MV Windows' vs 'MV Linux'?",
        opciones: { A: "Ninguna, cuestan lo mismo.", B: "'Windows' (generalmente) 'incluye' un 'costo de licencia' (License); 'Linux' (generalmente) 'no' (Open Source).", C: "'Linux' es 'más caro' que 'Windows'.", D: "'Windows' es 'gratis'; 'Linux' es 'caro'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso.",
        unidad: 2, orden: 89, subtema: "2.2 Creación de MV (Windows y Linux)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cómo se 'accede' (administra) (generalmente) a una 'MV Windows' vs 'MV Linux'?",
        opciones: { A: "Windows (RDP), Linux (SSH).", B: "Windows (SSH), Linux (RDP).", C: "Ambas (RDP).", D: "Ambas (SSH)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 90, subtema: "2.2 Creación de MV (Windows y Linux)", tituloUnidad: "Virtualización de recursos"
    },

    // 2.3. Implementación a partir de una imagen personalizada
    {
        pregunta: "¿Qué es una 'Imagen Personalizada' (Custom Image)?",
        opciones: { A: "Es una 'imagen base' (limpia) del 'proveedor' (ej. 'Ubuntu 20.04').", B: "Es una 'imagen' (snapshot) que 'tú creas' *después* de 'instalar' tu 'software' (ej. 'Apache', 'App') y 'configuraciones'.", C: "Es una 'VM' (instancia).", D: "Es un 'Contenedor' (Docker)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Imagen Base'. (C) es la 'instancia'. (D) es 'Contenedor'.",
        unidad: 2, orden: 91, subtema: "2.3 Implementación (imagen personalizada)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de 'implementar' (desplegar) desde una 'Imagen Personalizada'?",
        opciones: { A: "La 'Velocidad' (rapidez) y 'Consistencia' (uniformidad) (ej. para 'Auto-scaling').", B: "El 'Bajo Costo' (son 'más baratas').", C: "La 'Seguridad' (son 'menos seguras').", D: "La 'Complejidad' (son 'más fáciles')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (cuestan 'almacenamiento'). (C) es falso (son 'más seguras'). (D) es falso (son 'más complejas' de 'mantener').",
        unidad: 2, orden: 92, subtema: "2.3 Implementación (imagen personalizada)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'proceso' para 'crear' una 'Imagen Personalizada' (ej. AMI en AWS) es:",
        opciones: { A: "Crear Imagen -> Lanzar VM -> Configurar VM.", B: "Lanzar VM (base) -> Configurar VM (instalar software) -> Crear Imagen (snapshot).", C: "Configurar VM -> Crear Imagen -> Lanzar VM.", D: "Lanzar VM -> Crear Imagen -> Configurar VM." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son el 'orden' incorrecto.",
        unidad: 2, orden: 93, subtema: "2.3 Implementación (imagen personalizada)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué 'herramienta' (Windows) o 'script' (Linux) se usa para 'generalizar' una VM *antes* de 'crear' la 'imagen'?",
        opciones: { A: "`Sysprep` (Windows) o `waagent -deprovision` (Linux).", B: "`format C:` (Windows) o `rm -rf /` (Linux).", C: "`ipconfig` (Windows) o `ifconfig` (Linux).", D: "`Notepad` (Windows) o `Vim` (Linux)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) 'destruye' la VM. (C) 'configura la red'. (D) es 'editor de texto'.",
        unidad: 2, orden: 94, subtema: "2.3 Implementación (imagen personalizada)", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "Las 'Imágenes Personalizadas' (Custom Images) son *fundamentales* para el 'Escalado Horizontal' (Auto-scaling).",
        opciones: { A: "Verdadero.", B: "Falso, el 'Auto-scaling' 'instala' todo (software) 'desde cero' (lento).", C: "Falso, el 'Auto-scaling' es 'Vertical'.", D: "Falso, las 'Imágenes Personalizadas' son 'IaaS'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (es 'lento'). (C) es falso. (D) es 'IaaS' (pero (A) es la 'razón').",
        unidad: 2, orden: 95, subtema: "2.3 Implementación (imagen personalizada)", tituloUnidad: "Virtualización de recursos"
    },

    // 2.4. Escalado de máquinas virtuales
    {
        pregunta: "¿Qué es el 'Escalado' (Scaling) de VMs?",
        opciones: { A: "Es 'añadir' (o 'quitar') 'recursos' (CPU, RAM, VMs) para 'manejar' la 'carga' (load).", B: "Es 'asegurar' (proteger) la VM.", C: "Es 'almacenar' (guardar) la VM.", D: "Es 'conectar' (red) la VM." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Seguridad'. (C) es 'Almacenamiento'. (D) es 'Red'.",
        unidad: 2, orden: 96, subtema: "2.4 Escalado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'Escalado' (Scaling) en la 'Nube' es un 'sinónimo' de:",
        opciones: { A: "Elasticidad (Elasticity).", B: "Seguridad (Security).", C: "Costo (Cost).", D: "Riesgo (Risk)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son otros conceptos.",
        unidad: 2, orden: 97, subtema: "2.4 Escalado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuáles son los 'dos tipos' de 'Escalado'?",
        opciones: { A: "Rápido y Lento.", B: "Barato y Caro.", C: "Horizontal (Scale Out/In) y Vertical (Scale Up/Down).", D: "Windows y Linux." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son incorrectos.",
        unidad: 2, orden: 98, subtema: "2.4 Escalado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es el 'Auto-escalado' (Auto-scaling)?",
        opciones: { A: "Es 'escalar' (Horizontal o Vertical) 'manualmente' (con un clic).", B: "Es 'escalar' (Horizontal o Vertical) 'automáticamente' basado en 'métricas' (ej. 'CPU > 80%').", C: "Es 'escalar' 'On-Premise'.", D: "Es 'escalar' 'solo' el 'almacenamiento'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Manual'. (C) es 'On-Premise'. (D) es 'Storage Scaling'.",
        unidad: 2, orden: 99, subtema: "2.4 Escalado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es la *ventaja* (financiera) del 'Auto-escalado'?",
        opciones: { A: "El 'Ahorro de Costos' (se 'paga' (OpEx) solo por los 'picos', no por la 'capacidad máxima' 24/7).", B: "El 'Gasto de Capital' (CapEx).", C: "La 'Lentitud'.", D: "La 'Complejidad'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'On-Premise'. (C) y (D) son 'desventajas' (percibidas).",
        unidad: 2, orden: 100, subtema: "2.4 Escalado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },

    // 2.4.1. Escalado Horizontal
    {
        pregunta: "¿Qué es el 'Escalado Horizontal' (Scaling Out)?",
        opciones: { A: "Es 'añadir más recursos' (ej. CPU, RAM) a *una* VM (más 'fuerte').", B: "Es 'añadir más VMs' (instancias) (más 'cantidad').", C: "Es 'quitar VMs' (Scaling In).", D: "Es 'quitar recursos' (Scaling Down)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Vertical'. (C) es 'Scale In'. (D) es 'Scale Down'.",
        unidad: 2, orden: 101, subtema: "2.4.1 Escalado Horizontal", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'Escalado Horizontal' (Scaling Out) es la 'base' del 'Auto-scaling'.",
        opciones: { A: "Verdadero.", B: "Falso, el 'Escalado Vertical' (Scaling Up) es la 'base'.", C: "Falso, el 'Auto-scaling' es 'manual'.", D: "Falso, el 'Auto-scaling' es 'costoso'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'falso' (Vertical es 'difícil' de automatizar). (C) es 'falso'. (D) es 'falso' (ahorra).",
        unidad: 2, orden: 102, subtema: "2.4.1 Escalado Horizontal", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué 'componente' de 'red' es *obligatorio* para el 'Escalado Horizontal' (para 'distribuir' la carga)?",
        opciones: { A: "Un 'Balanceador de Carga' (Load Balancer).", B: "Un 'Firewall'.", C: "Una 'VPN'.", D: "Un 'Router'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Seguridad'. (C) es 'Red'. (D) es 'Red'.",
        unidad: 2, orden: 103, subtema: "2.4.1 Escalado Horizontal", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es 'Scaling In' (Escalado Hacia Adentro)?",
        opciones: { A: "Es 'añadir' VMs (Scaling Out).", B: "Es 'eliminar' (terminar) VMs (cuando la 'carga' baja).", C: "Es 'añadir' CPU (Scaling Up).", D: "Es 'quitar' CPU (Scaling Down)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Out'. (C) es 'Up'. (D) es 'Down'.",
        unidad: 2, orden: 104, subtema: "2.4.1 Escalado Horizontal", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'Escalado Horizontal' es 'ideal' para 'Aplicaciones sin Estado' (Stateless Applications).",
        opciones: { A: "Verdadero.", B: "Falso, es 'ideal' para 'Bases de Datos' (Stateful).", C: "Falso, es 'ideal' para 'Hardware Físico'.", D: "Falso, 'no' es 'ideal'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso' (es 'difícil' escalar BBDD horizontalmente). (C) y (D) son falsos.",
        unidad: 2, orden: 105, subtema: "2.4.1 Escalado Horizontal", tituloUnidad: "Virtualización de recursos"
    },

    // 2.4.2. Escalado vertical
    {
        pregunta: "¿Qué es el 'Escalado Vertical' (Scaling Up)?",
        opciones: { A: "Es 'añadir más recursos' (ej. CPU, RAM) a *una* VM (más 'fuerte').", B: "Es 'añadir más VMs' (instancias) (más 'cantidad').", C: "Es 'quitar VMs' (Scaling In).", D: "Es 'quitar recursos' (Scaling Down)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Horizontal'. (C) es 'Scale In'. (D) es 'Scale Down'.",
        unidad: 2, orden: 106, subtema: "2.4.2 Escalado vertical", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es 'Scaling Down' (Escalado Hacia Abajo)?",
        opciones: { A: "Es 'añadir' VMs (Scaling Out).", B: "Es 'eliminar' VMs (Scaling In).", C: "Es 'añadir' CPU (Scaling Up).", D: "Es 'quitar' recursos (ej. CPU, RAM) de *una* VM (menos 'fuerte')." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es 'Out'. (B) es 'In'. (C) es 'Up'.",
        unidad: 2, orden: 107, subtema: "2.4.2 Escalado vertical", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es la *principal desventaja* del 'Escalado Vertical'?",
        opciones: { A: "Es 'barato' y 'fácil'.", B: "Requiere 'tiempo de inactividad' (Downtime) (generalmente) y tiene un 'límite físico' (no se puede añadir CPU 'infinitamente').", C: "Requiere un 'Balanceador de Carga'.", D: "Es 'más rápido' que el 'Horizontal'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'Horizontal'. (D) es falso.",
        unidad: 2, orden: 108, subtema: "2.4.2 Escalado vertical", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'Escalado Vertical' es 'ideal' para 'Aplicaciones con Estado' (Stateful Applications) (ej. Bases de Datos).",
        opciones: { A: "Verdadero.", B: "Falso, es 'ideal' para 'Aplicaciones sin Estado' (Stateless).", C: "Falso, es 'ideal' para 'Contenedores'.", D: "Falso, 'no' es 'ideal'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Horizontal'. (C) es 'Horizontal'. (D) es falso.",
        unidad: 2, orden: 109, subtema: "2.4.2 Escalado vertical", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "'Horizontal' (Scale Out) vs 'Vertical' (Scale Up):",
        opciones: { A: "Horizontal (más VMs); Vertical (VMs más grandes).", B: "Horizontal (VMs más grandes); Vertical (más VMs).", C: "Son lo mismo.", D: "Horizontal (CPU); Vertical (RAM)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es falso.",
        unidad: 2, orden: 110, subtema: "2.4.2 Escalado vertical", tituloUnidad: "Virtualización de recursos"
    },

    // 2.5. Diseño e implementación de almacenamiento
    {
        pregunta: "¿Cuáles son los 'tres tipos' *principales* de 'Almacenamiento en la Nube' (Cloud Storage)?",
        opciones: { A: "Rápido, Lento, Medio.", B: "Barato, Caro, Gratis.", C: "De Objetos (Object), De Archivos (File), De Bloques (Block).", D: "Windows, Linux, Mac." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son incorrectos.",
        unidad: 2, orden: 111, subtema: "2.5 Diseño/implementación almacenamiento", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es el 'Almacenamiento de Bloques' (Block Storage)?",
        opciones: { A: "Es 'almacenamiento' (ej. 'Disco Duro Virtual') 'para' una 'VM' (ej. AWS EBS, Azure Disk).", B: "Es 'almacenamiento' (ej. 'Dropbox') 'para' 'archivos' (API HTTP) (Object).", C: "Es 'almacenamiento' (ej. 'NAS') 'para' 'carpetas compartidas' (File).", D: "Es 'almacenamiento' 'temporal' (RAM)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Objeto'. (C) es 'Archivo'. (D) es 'RAM'.",
        unidad: 2, orden: 112, subtema: "2.5 Diseño/implementación almacenamiento", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es el 'Almacenamiento de Objetos' (Object Storage)?",
        opciones: { A: "Es 'almacenamiento' (ej. 'Disco Duro Virtual') 'para' una 'VM' (Block).", B: "Es 'almacenamiento' (ej. 'AWS S3', 'Azure Blob') 'escalable' para 'archivos' (objetos) accedidos por 'API HTTP'.", C: "Es 'almacenamiento' (ej. 'NAS') 'para' 'carpetas compartidas' (File).", D: "Es 'almacenamiento' 'temporal' (RAM)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Bloque'. (C) es 'Archivo'. (D) es 'RAM'.",
        unidad: 2, orden: 113, subtema: "2.5 Diseño/implementación almacenamiento", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es el 'Almacenamiento de Archivos' (File Storage)?",
        opciones: { A: "Es 'almacenamiento' (ej. 'Disco Duro Virtual') 'para' una 'VM' (Block).", B: "Es 'almacenamiento' (ej. 'AWS S3') 'para' 'archivos' (API HTTP) (Object).", C: "Es 'almacenamiento' (ej. 'AWS EFS', 'Azure Files') que 'simula' un 'Servidor de Archivos Compartido' (NAS).", D: "Es 'almacenamiento' 'temporal' (RAM)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Bloque'. (B) es 'Objeto'. (D) es 'RAM'.",
        unidad: 2, orden: 114, subtema: "2.5 Diseño/implementación almacenamiento", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "Para 'guardar' el 'Disco Duro' (VHD/VMDK) de una 'VM', se usa 'Almacenamiento de...'",
        opciones: { A: "Bloques (Block).", B: "Objetos (Object).", C: "Archivos (File).", D: "RAM." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'S3'. (C) es 'EFS'. (D) es 'RAM'.",
        unidad: 2, orden: 115, subtema: "2.5 Diseño/implementación almacenamiento", tituloUnidad: "Virtualización de recursos"
    },

    // 2.6. Planificar capacidad de almacenamiento
    {
        pregunta: "¿Qué es la 'Planificación de Capacidad' (Capacity Planning) de 'almacenamiento'?",
        opciones: { A: "Es 'adivinar' (Guessing) el 'tamaño' del disco.", B: "Es 'estimar' (pronosticar) el 'crecimiento' (Growth) y 'uso' (IOPS) 'futuro' del 'almacenamiento'.", C: "Es 'elegir' (Select) el 'tipo' (SSD vs HDD).", D: "Es 'borrar' (Delete) datos." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'mala práctica'. (C) es 'Diseño'. (D) es 'Mantenimiento'.",
        unidad: 2, orden: 116, subtema: "2.6 Planificar capacidad", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Por qué la 'Planificación de Capacidad' es 'más fácil' (y 'diferente') en la 'Nube' (vs 'On-Premise')?",
        opciones: { A: "Porque en la 'Nube' la 'capacidad' es 'infinita' y 'no cuesta'.", B: "Porque en la 'Nube' (ej. S3, EBS) la 'capacidad' es 'elástica' (se puede 'añadir' más 'bajo demanda').", C: "Porque en 'On-Premise' la 'capacidad' es 'elástica'.", D: "Porque en la 'Nube' 'no' se 'planifica'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso (no es 'infinita' y sí 'cuesta'). (C) es falso. (D) es falso.",
        unidad: 2, orden: 117, subtema: "2.6 Planificar capacidad", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es 'IOPS' (Input/Output Operations Per Second)?",
        opciones: { A: "Es la 'métrica' de 'capacidad' (GB, TB).", B: "Es la 'métrica' de 'rendimiento' (velocidad) del 'disco' (E/S).", C: "Es la 'métrica' de 'costo' ($).", D: "Es la 'métrica' de 'red' (Mbps)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Capacidad'. (C) es 'Costo'. (D) es 'Red'.",
        unidad: 2, orden: 118, subtema: "2.6 Planificar capacidad", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "En la 'Nube', se debe 'planificar' (y pagar) tanto la 'Capacidad' (GBs) como el 'Rendimiento' (IOPS).",
        opciones: { A: "Verdadero.", B: "Falso, solo se paga 'Capacidad'.", C: "Falso, solo se paga 'Rendimiento'.", D: "Falso, no se paga 'nada'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 119, subtema: "2.6 Planificar capacidad", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es 'Thin Provisioning' (Aprovisionamiento Fino)?",
        opciones: { A: "Es 'reservar' (pagar) 'todo' el 'espacio' (ej. 1TB) 'al inicio'.", B: "Es 'asignar' (virtualmente) '1TB', pero 'pagar' (físicamente) 'solo' por 'lo que se usa' (ej. 50GB).", C: "Es 'usar' 'HDD'.", D: "Es 'usar' 'SSD'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Thick Provisioning'. (C) y (D) son 'medios'.",
        unidad: 2, orden: 120, subtema: "2.6 Planificar capacidad", tituloUnidad: "Virtualización de recursos"
    },

    // 2.7. Configurar almacenamiento compartido
    {
        pregunta: "¿Qué es el 'Almacenamiento Compartido' (Shared Storage)?",
        opciones: { A: "Es un 'almacenamiento' (ej. disco) 'accesible' *solo* por 'una' VM.", B: "Es un 'almacenamiento' (ej. EFS, S3) 'accesible' por 'múltiples' VMs (o servicios) 'al mismo tiempo'.", C: "Es 'almacenamiento' 'privado'.", D: "Es 'almacenamiento' 'volátil' (RAM)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'dedicado'. (C) es 'privado'. (D) es 'RAM'.",
        unidad: 2, orden: 121, subtema: "2.7 Configurar almacenamiento compartido", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué 'servicio' de 'AWS' (Almacenamiento de 'Archivos') permite 'montar' (compartir) un 'volumen' en 'múltiples' VMs 'Linux' (NFS)?",
        opciones: { A: "EBS (Block Storage).", B: "EFS (Elastic File System).", C: "S3 (Object Storage).", D: "EC2 (Compute)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Block' (generalmente 1-a-1). (C) es 'Objeto' (API). (D) es 'VM'.",
        unidad: 2, orden: 122, subtema: "2.7 Configurar almacenamiento compartido", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué 'servicio' de 'Azure' (Almacenamiento de 'Archivos') permite 'montar' (compartir) un 'volumen' en 'múltiples' VMs 'Windows/Linux' (SMB)?",
        opciones: { A: "Azure Disk (Block Storage).", B: "Azure Files (File Storage).", C: "Azure Blob (Object Storage).", D: "Azure VM (Compute)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Block'. (C) es 'Objeto'. (D) es 'VM'.",
        unidad: 2, orden: 123, subtema: "2.7 Configurar almacenamiento compartido", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'Almacenamiento de Objetos' (S3, Blob) es 'implícitamente' (por naturaleza) 'compartido'.",
        opciones: { A: "Verdadero (es 'accesible' por 'API' (URL) desde 'múltiples' VMs/servicios).", B: "Falso (es 'privado' para *una* VM).", C: "Falso (es 'Bloque').", D: "Falso (es 'Archivo')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Bloque'. (C) es 'Bloque'. (D) es 'Archivo'.",
        unidad: 2, orden: 124, subtema: "2.7 Configurar almacenamiento compartido", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'Almacenamiento de Bloques' (EBS, Azure Disk) es (tradicionalmente) 'difícil' de 'compartir' (es 1-a-1).",
        opciones: { A: "Verdadero (aunque existen 'EBS Multi-Attach' / 'Azure Shared Disks' para casos 'especiales').", B: "Falso (es 'fácil' de 'compartir').", C: "Falso (es 'Objeto').", D: "Falso (es 'Archivo')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'Objeto'. (D) es 'Archivo'.",
        unidad: 2, orden: 125, subtema: "2.7 Configurar almacenamiento compartido", tituloUnidad: "Virtualización de recursos"
    },

    // 2.8. Configurar el Geo Replicación
    {
        pregunta: "¿Qué es la 'Replicación' (Replication) de 'almacenamiento'?",
        opciones: { A: "Es 'copiar' los 'datos' (ej. de 'Disco A' a 'Disco B').", B: "Es 'borrar' los 'datos'.", C: "Es 'encriptar' los 'datos'.", D: "Es 'comprimir' los 'datos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'borrar'. (C) es 'encriptar'. (D) es 'comprimir'.",
        unidad: 2, orden: 126, subtema: "2.8 Configurar Geo Replicación", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es la 'Geo-Replicación' (Geo-Replication)?",
        opciones: { A: "Es 'replicar' (copiar) los 'datos' *dentro* del 'mismo Datacenter' (LRS).", B: "Es 'replicar' (copiar) los 'datos' *entre* 'diferentes Zonas' (AZs) *dentro* de la 'misma Región' (ZRS).", C: "Es 'replicar' (copiar) los 'datos' *entre* 'Regiones Geográficas' (ej. 'EEUU' a 'Europa').", D: "Es 'replicar' (copiar) los 'datos' a 'la misma VM'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'LRS'. (B) es 'ZRS'. (D) es 'incorrecto'.",
        unidad: 2, orden: 127, subtema: "2.8 Configurar Geo Replicación", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es el 'propósito' *principal* de la 'Geo-Replicación'?",
        opciones: { A: "La 'Baja Latencia' (velocidad).", B: "La 'Recuperación ante Desastres' (Disaster Recovery - DR).", C: "El 'Bajo Costo' (es más barato).", D: "La 'Simplicidad'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'CDN' / 'Edge'. (C) es falso (es 'más caro'). (D) es falso (es 'más complejo').",
        unidad: 2, orden: 128, subtema: "2.8 Configurar Geo Replicación", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "En 'Geo-Replicación', ¿qué es 'RPO' (Recovery Point Objective)?",
        opciones: { A: "Es 'cuánto tiempo' (Time) 'tarda' en 'recuperarse' (RTO).", B: "Es 'cuántos datos' (Data) 'aceptamos perder' (ej. '15 minutos').", C: "Es 'cuánto' 'cuesta'.", D: "Es 'cuánta' 'velocidad' (IOPS) tiene." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'RTO'. (C) es 'Costo'. (D) es 'Rendimiento'.",
        unidad: 2, orden: 129, subtema: "2.8 Configurar Geo Replicación", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "En 'Geo-Replicación', ¿qué es 'RTO' (Recovery Time Objective)?",
        opciones: { A: "Es 'cuánto tiempo' (Time) 'tarda' en 'recuperarse' (levantar el servicio).", B: "Es 'cuántos datos' (Data) 'aceptamos perder' (RPO).", C: "Es 'cuánto' 'cuesta'.", D: "Es 'cuánta' 'velocidad' (IOPS) tiene." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'RPO'. (C) es 'Costo'. (D) es 'Rendimiento'.",
        unidad: 2, orden: 130, subtema: "2.8 Configurar Geo Replicación", tituloUnidad: "Virtualización de recursos"
    },

    // 2.9. Cifrado de máquinas virtuales
    {
        pregunta: "¿Qué es el 'Cifrado' (Encryption) de 'Máquinas Virtuales'?",
        opciones: { A: "Es 'encriptar' (codificar) los 'discos virtuales' (VHDs) de la 'VM'.", B: "Es 'encriptar' el 'tráfico de red' (SSL/TLS).", C: "Es 'comprimir' (zipping) la 'VM'.", D: "Es 'borrar' (deleting) la 'VM'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Cifrado en Tránsito'. (C) es 'Compresión'. (D) es 'Borrado'.",
        unidad: 2, orden: 131, subtema: "2.9 Cifrado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "El 'Cifrado de VMs' (ej. Azure Disk Encryption, AWS EBS Encryption) es un ejemplo de:",
        opciones: { A: "Cifrado 'en Tránsito' (In Transit).", B: "Cifrado 'en Reposo' (At Rest).", C: "Cifrado 'en Uso' (In Use).", D: "Cifrado 'Manual' (Manual)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'SSL/TLS'. (C) es 'Confidential Computing'. (D) es 'Manual'.",
        unidad: 2, orden: 132, subtema: "2.9 Cifrado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Cuál es el 'propósito' *principal* del 'Cifrado en Reposo' (At Rest)?",
        opciones: { A: "Proteger' contra 'atacantes' que 'roben' (físicamente) el 'disco duro' del 'Datacenter'.", B: "Proteger' contra 'atacantes' que 'escuchen' la 'red' (Man-in-the-Middle).", C: "Hacer la 'VM' 'más rápida'.", D: "Hacer la 'VM' 'más barata'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Cifrado en Tránsito'. (C) es falso (es 'más lento'). (D) es falso.",
        unidad: 2, orden: 133, subtema: "2.9 Cifrado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "¿Qué es un 'KMS' (Key Management Service) (ej. AWS KMS, Azure Key Vault)?",
        opciones: { A: "Es el 'servicio' (manejado por la nube) que 'almacena' y 'administra' (rota, protege) las 'claves de cifrado'.", B: "Es el 'disco' (EBS).", C: "Es la 'VM' (EC2).", D: "Es la 'red' (VPC)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Bloque'. (C) es 'VM'. (D) es 'Red'.",
        unidad: 2, orden: 134, subtema: "2.9 Cifrado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    {
        pregunta: "En el 'Cifrado de VMs', ¿quién es 'responsable' (Shared Responsibility) de 'administrar' las 'claves' (Keys)?",
        opciones: { A: "El 'Proveedor' (AWS/Azure) (si se usa 'Clave del Proveedor').", B: "El 'Cliente' (Usuario) (si se usa 'Clave del Cliente' - CMK).", C: "Ambos (A y B son opciones).", D: "Nadie (no hay claves)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es 'PMK'. (B) es 'CMK'. (D) es falso.",
        unidad: 2, orden: 135, subtema: "2.9 Cifrado de máquinas virtuales", tituloUnidad: "Virtualización de recursos"
    },
    // --- UNIDAD 3: Almacenamiento de datos ---

    // 3.1. Selección de un plan tarifario apropiado
    {
        pregunta: "¿Qué es 'CapEx' (Gasto de Capital)?",
        opciones: { A: "Es 'Gasto Operativo' (ej. pago mensual).", B: "Es 'Gasto de Capital' (ej. 'inversión inicial' en hardware) (Modelo Tradicional).", C: "Es 'Pagar solo por lo que usas'.", D: "Es 'Gratis' (Free Tier)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'OpEx'. (C) es 'OpEx'. (D) es 'Gratis'.",
        unidad: 3, orden: 136, subtema: "3.1 Selección de un plan tarifario", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'OpEx' (Gasto Operativo)?",
        opciones: { A: "Es 'Gasto Operativo' (ej. 'pago mensual' o 'pago por uso') (Modelo de Nube).", B: "Es 'Gasto de Capital' (ej. 'inversión inicial') (Modelo Tradicional).", C: "Es 'Reservar' (Reservation).", D: "Es 'Gratis' (Free Tier)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'CapEx'. (C) es 'Reservación'. (D) es 'Gratis'.",
        unidad: 3, orden: 137, subtema: "3.1 Selección de un plan tarifario", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Cuál es el 'modelo de plan tarifario' (pricing) *principal* de la Nube?",
        opciones: { A: "Pagar 'todo' por 'adelantado' (CapEx).", B: "Pagar 'solo por lo que usas' (Pay-as-you-go / OpEx).", C: "Pagar 'solo' por el 'hardware'.", D: "Pagar 'solo' por la 'red'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'On-Premise'. (C) y (D) son 'incompletos'.",
        unidad: 3, orden: 138, subtema: "3.1 Selección de un plan tarifario", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es una 'Instancia Reservada' (Reserved Instance - RI)?",
        opciones: { A: "Es 'pagar' 'más' (tarifa normal).", B: "Es 'comprometerse' (pagar) por '1 o 3 años' a 'cambio' de un 'gran descuento' (ahorro).", C: "Es 'pagar' por 'segundo' (On-Demand).", D: "Es 'gratis' (Free Tier)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'On-Demand'. (C) es 'On-Demand'. (D) es 'Gratis'.",
        unidad: 3, orden: 139, subtema: "3.1 Selección de un plan tarifario", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es el 'Nivel Gratuito' (Free Tier)?",
        opciones: { A: "Es 'pagar' por '1 año'.", B: "Es 'pagar' por '3 años'.", C: "Es 'pagar' 'por uso'.", D: "Es una 'cantidad limitada' de 'servicios' (ej. 750h de VM) 'gratis' por '12 meses' (o 'siempre')." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es 'RI'. (B) es 'RI'. (C) es 'Pay-as-you-go'.",
        unidad: 3, orden: 140, subtema: "3.1 Selección de un plan tarifario", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.2. Creando base de datos
    {
        pregunta: "¿Qué es 'DBaaS' (Database as a Service)?",
        opciones: { A: "Es 'instalar' MySQL 'manualmente' en una 'VM' (IaaS).", B: "Es un 'servicio gestionado' (PaaS/DBaaS) donde el 'proveedor' (AWS, Azure) 'administra' la 'base de datos'.", C: "Es un 'software' (SaaS).", D: "Es un 'servidor' (IaaS)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'IaaS'. (C) es 'SaaS'. (D) es 'IaaS'.",
        unidad: 3, orden: 141, subtema: "3.2 Creando base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué 'servicio' de 'AWS' es un 'DBaaS' para 'BBDD Relacionales' (SQL)?",
        opciones: { A: "Amazon RDS (Relational Database Service).", B: "Amazon DynamoDB (NoSQL).", C: "Amazon EC2 (IaaS).", D: "Amazon S3 (Storage)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'NoSQL'. (C) es 'VM'. (D) es 'Objetos'.",
        unidad: 3, orden: 142, subtema: "3.2 Creando base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué 'servicio' de 'Azure' es un 'DBaaS' para 'BBDD Relacionales' (SQL)?",
        opciones: { A: "Azure SQL Database (PaaS).", B: "Azure Cosmos DB (NoSQL).", C: "Azure Virtual Machines (IaaS).", D: "Azure Blob Storage (Storage)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'NoSQL'. (C) es 'VM'. (D) es 'Objetos'.",
        unidad: 3, orden: 143, subtema: "3.2 Creando base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Cuál es la 'ventaja' de 'crear' una BBDD 'DBaaS' (PaaS) vs. 'IaaS' (manual)?",
        opciones: { A: "Se tiene 'más control' (Root) (IaaS).", B: "Es 'más barato' (IaaS).", C: "El 'proveedor' (AWS, Azure) 'maneja' (automáticamente) 'parches', 'backups' y 'escalado'.", D: "Es 'más complejo' de 'crear'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'IaaS'. (B) es 'falso' (IaaS es más barato). (D) es 'falso' (PaaS es más 'fácil').",
        unidad: 3, orden: 144, subtema: "3.2 Creando base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "Al 'crear' una BBDD (DBaaS), ¿qué se 'selecciona'?",
        opciones: { A: "El 'motor' (Engine) (ej. MySQL, PostgreSQL).", B: "El 'tamaño' (Instance Size) (ej. db.t3.micro).", C: "Las 'credenciales' (Master User/Password).", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A), (B) y (C) son 'parámetros' de 'creación'.",
        unidad: 3, orden: 145, subtema: "3.2 Creando base de datos", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.3. Gestionando base de datos (SQL y No SQL)
    {
        pregunta: "¿Qué es 'SQL' (Structured Query Language)?",
        opciones: { A: "Es el 'lenguaje' (declarativo) para 'gestionar' 'Bases de Datos Relacionales' (Tablas).", B: "Es el 'lenguaje' (documental) para 'gestionar' 'Bases de Datos NoSQL' (Documentos).", C: "Es un 'lenguaje' (OOP) (Java).", D: "Es un 'lenguaje' (Scripting) (Python)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'NoSQL' (ej. MongoDB Query Language). (C) es 'Java'. (D) es 'Python'.",
        unidad: 3, orden: 146, subtema: "3.3 Gestionando BD (SQL y No SQL)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'NoSQL' (Not Only SQL)?",
        opciones: { A: "Es un 'término' (categoría) para 'Bases de Datos' *no* 'Relacionales' (ej. Documental, Clave-Valor, Grafos).", B: "Es un 'sinónimo' de 'SQL'.", C: "Es 'peor' que 'SQL'.", D: "Es 'mejor' que 'SQL'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'falso'. (D) es 'falso' (son 'diferentes').",
        unidad: 3, orden: 147, subtema: "3.3 Gestionando BD (SQL y No SQL)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Cuándo 'gestionar' (usar) 'SQL'?",
        opciones: { A: "Cuando se necesita 'flexibilidad' (esquema dinámico) y 'escalabilidad horizontal' (Sharding).", B: "Cuando se necesita 'integridad' (ACID), 'consistencia' y 'consultas complejas' (JOINs).", C: "Cuando se guardan 'archivos' (S3).", D: "Cuando se guardan 'logs'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'NoSQL'. (C) es 'Object Storage'. (D) es 'NoSQL' (generalmente).",
        unidad: 3, orden: 148, subtema: "3.3 Gestionando BD (SQL y No SQL)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Cuándo 'gestionar' (usar) 'NoSQL' (Documental, ej. MongoDB)?",
        opciones: { A: "Cuando se necesita 'flexibilidad' (esquema dinámico) y 'escalabilidad horizontal'.", B: "Cuando se necesita 'integridad' (ACID) y 'JOINs' (SQL).", C: "Cuando se guardan 'archivos' (S3).", D: "Cuando se guardan 'bloques' (EBS)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'SQL'. (C) es 'Object Storage'. (D) es 'Block Storage'.",
        unidad: 3, orden: 149, subtema: "3.3 Gestionando BD (SQL y No SQL)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "'MongoDB' y 'DynamoDB' son ejemplos de BBDD 'NoSQL' (Documento/Clave-Valor).",
        opciones: { A: "Verdadero.", B: "Falso, son 'SQL' (Relacional).", C: "Falso, son 'Grafos'.", D: "Falso, son 'Caché'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'MySQL/PostgreSQL'. (C) es 'Neo4j'. (D) es 'Redis'.",
        unidad: 3, orden: 150, subtema: "3.3 Gestionando BD (SQL y No SQL)", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.4. Configuración y ejecución
    {
        pregunta: "En una 'BBDD gestionada' (DBaaS), ¿qué 'configuración' *sí* 'administra' el 'cliente'?",
        opciones: { A: "El 'parcheo' (Patching) del 'OS'.", B: "La 'configuración' de 'Red' (Firewall, Security Groups) y 'Parámetros' (DB Parameters).", C: "El 'hardware' (Servidor Físico).", D: "La 'electricidad' (Datacenter)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son 'responsabilidad' del 'Proveedor'.",
        unidad: 3, orden: 151, subtema: "3.4 Configuración y ejecución", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "La 'ejecución' de 'consultas' (Queries) (ej. `SELECT * ...`) se realiza contra:",
        opciones: { A: "Un 'Endpoint' (DNS/IP) de la 'BBDD'.", B: "Un 'Archivo XML'.", C: "Un 'Balanceador de Carga' (Load Balancer).", D: "Un 'Servidor Web' (Apache)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son incorrectos.",
        unidad: 3, orden: 152, subtema: "3.4 Configuración y ejecución", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es un 'Security Group' (AWS) o 'Network Security Group' (Azure)?",
        opciones: { A: "Es un 'Firewall virtual' (a nivel de 'VM'/'Subred') que 'configura' (permite/deniega) el 'tráfico' (ej. 'Permitir puerto 3306').", B: "Es un 'Antivirus'.", C: "Es un 'KMS' (Claves).", D: "Es 'IAM' (Usuarios)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Software'. (C) es 'Cifrado'. (D) es 'Acceso'.",
        unidad: 3, orden: 153, subtema: "3.4 Configuración y ejecución", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "(Configuración) ¿Qué es 'Alta Disponibilidad' (High Availability - HA) o 'Multi-AZ'?",
        opciones: { A: "Es 'apagar' la BBDD (Baja Disponibilidad).", B: "Es 'configurar' una 'réplica' (Standby) 'sincrónica' en *otra* 'Zona de Disponibilidad' (AZ).", C: "Es 'configurar' una 'réplica' (Read Replica) 'asincrónica'.", D: "Es 'configurar' un 'Firewall'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) es 'Read Replica' (Escalado). (D) es 'Seguridad'.",
        unidad: 3, orden: 154, subtema: "3.4 Configuración y ejecución", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "(Configuración) 'Auto-scaling' (Escalado Automático) de una BBDD (ej. DynamoDB, CosmosDB) es:",
        opciones: { A: "Una 'configuración' donde la 'capacidad' (IOPS/Throughput) se 'ajusta' (escala) 'automáticamente' según la 'demanda'.", B: "Una 'configuración' 'manual' (se 'adivina' la capacidad).", C: "Una 'configuración' 'fija' (Fixed).", D: "Una 'configuración' 'insegura'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'Provisionado'. (D) es 'Seguridad'.",
        unidad: 3, orden: 155, subtema: "3.4 Configuración y ejecución", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.5. Restauración de una base de datos
    {
        pregunta: "¿Qué es la 'Restauración' (Restore) de una Base de Datos?",
        opciones: { A: "Es 'crear' una 'copia' (Backup).", B: "Es 'usar' una 'copia' (Backup) para 'reemplazar' una 'BBDD dañada' (corrupta) o 'perdida'.", C: "Es 'borrar' la BBDD.", D: "Es 'escalar' (scale) la BBDD." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Backup'. (C) es 'Drop'. (D) es 'Scale'.",
        unidad: 3, orden: 156, subtema: "3.5 Restauración de una base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es un 'Backup Completo' (Full Backup)?",
        opciones: { A: "Es 'copiar' *solo* los 'cambios' (Incremental).", B: "Es 'copiar' *toda* la 'base de datos'.", C: "Es 'copiar' *solo* los 'logs' (Log).", D: "Es 'copiar' *solo* una 'tabla'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Incremental'. (C) es 'Log'. (D) es 'Exportar'.",
        unidad: 3, orden: 157, subtema: "3.5 Restauración de una base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es un 'Backup Incremental' (Incremental Backup)?",
        opciones: { A: "Es 'copiar' *toda* la 'base de datos'.", B: "Es 'copiar' *solo* los 'cambios' *desde* el 'último backup' (Full o Incremental).", C: "Es 'copiar' *solo* los 'cambios' *desde* el 'último backup *Full*' (Diferencial).", D: "Es 'copiar' los 'logs'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Full'. (C) es 'Diferencial'. (D) es 'Log'.",
        unidad: 3, orden: 158, subtema: "3.5 Restauración de una base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'Point-in-Time Recovery' (PITR)?",
        opciones: { A: "Es 'restaurar' la BBDD al 'estado exacto' (ej. 10:05 AM) *antes* del 'error' (ej. 10:06 AM).", B: "Es 'restaurar' la BBDD al 'último backup' (ej. 12:00 AM).", C: "Es 'borrar' la BBDD.", D: "Es 'crear' la BBDD." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Restore' simple. (C) y (D) son falsos.",
        unidad: 3, orden: 159, subtema: "3.5 Restauración de una base de datos", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué 'requiere' (además del Backup Full) la 'Restauración a un Punto en el Tiempo' (PITR)?",
        opciones: { A: "Nada, solo el 'Backup Full'.", B: "Requiere los 'Backups de Logs de Transacciones' (Transaction Log Backups).", C: "Requiere 'IPv6'.", D: "Requiere 'HTTP'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es falso. (C) y (D) son irrelevantes.",
        unidad: 3, orden: 160, subtema: "3.5 Restauración de una base de datos", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.6. Geo replicación
    {
        pregunta: "¿Qué es la 'Geo-Replicación' de 'Bases de Datos'?",
        opciones: { A: "Es 'replicar' (copiar) la BBDD *dentro* del 'mismo Datacenter'.", B: "Es 'replicar' (copiar) la BBDD *entre* 'Regiones Geográficas' (ej. 'EEUU' a 'Europa').", C: "Es 'replicar' (copiar) la BBDD *entre* 'Zonas' (AZs) (Multi-AZ).", D: "Es 'borrar' la BBDD." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'LRS'. (C) es 'ZRS'/'Multi-AZ'. (D) es 'Drop'.",
        unidad: 3, orden: 161, subtema: "3.6 Geo replicación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Cuál es el 'propósito' *principal* de la 'Geo-Replicación'?",
        opciones: { A: "La 'Baja Latencia' (velocidad).", B: "La 'Recuperación ante Desastres' (Disaster Recovery - DR).", C: "El 'Bajo Costo' (es más barato).", D: "La 'Simplicidad'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (Si la 'Región 1' (EEUU) 'desaparece', se 'levanta' (failover) la 'Región 2' (Europa)). (A) es 'Read Replicas'. (C) es falso. (D) es falso.",
        unidad: 3, orden: 162, subtema: "3.6 Geo replicación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'RPO' (Recovery Point Objective)?",
        opciones: { A: "Es 'cuánto tiempo' (Time) 'tarda' en 'recuperarse' (RTO).", B: "Es 'cuántos datos' (Data) 'aceptamos perder' (ej. '15 minutos').", C: "Es 'cuánto' 'cuesta'.", D: "Es 'cuánta' 'velocidad' (IOPS) tiene." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'RTO'. (C) es 'Costo'. (D) es 'Rendimiento'.",
        unidad: 3, orden: 163, subtema: "3.6 Geo replicación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'RTO' (Recovery Time Objective)?",
        opciones: { A: "Es 'cuánto tiempo' (Time) 'tarda' en 'recuperarse' (levantar el servicio).", B: "Es 'cuántos datos' (Data) 'aceptamos perder' (RPO).", C: "Es 'cuánto' 'cuesta'.", D: "Es 'cuánta' 'velocidad' (IOPS) tiene." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'RPO'. (C) es 'Costo'. (D) es 'Rendimiento'.",
        unidad: 3, orden: 164, subtema: "3.6 Geo replicación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "La 'Geo-Replicación' (DR) es 'Sincrónica' (RPO=0) o 'Asincrónica' (RPO>0).",
        opciones: { A: "Es 'siempre' 'Sincrónica'.", B: "Es 'siempre' 'Asincrónica' (debido a la 'latencia' de la 'distancia').", C: "Es 'irrelevante'.", D: "Es 'imposible'." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Multi-AZ' (distancia corta). (C) y (D) son falsos.",
        unidad: 3, orden: 165, subtema: "3.6 Geo replicación", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.7. Escalar instancias de base de datos
    {
        pregunta: "¿Qué es 'Escalar' (Scaling) una 'Instancia de Base de Datos'?",
        opciones: { A: "Es 'añadir' o 'quitar' 'recursos' (CPU, RAM) para 'manejar' la 'carga'.", B: "Es 'asegurar' (proteger) la BBDD.", C: "Es 'restaurar' (restore) la BBDD.", D: "Es 'replicar' (replicate) la BBDD." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Seguridad'. (C) es 'Restore'. (D) es 'Replicación'.",
        unidad: 3, orden: 166, subtema: "3.7 Escalar instancias de BD", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'Escalado Vertical' (Scale Up) de una BBDD?",
        opciones: { A: "Es 'añadir más BBDD' (Sharding).", B: "Es 'aumentar' la 'potencia' (CPU, RAM) de la 'BBDD actual'.", C: "Es 'añadir' 'Réplicas de Lectura' (Read Replicas).", D: "Es 'añadir' 'Réplicas Multi-AZ'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Horizontal'. (C) es 'Horizontal' (Lectura). (D) es 'HA'.",
        unidad: 3, orden: 167, subtema: "3.7 Escalar instancias de BD", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'Escalado Horizontal' (Scale Out) de una BBDD?",
        opciones: { A: "Es 'aumentar' la 'potencia' (CPU, RAM) de la 'BBDD actual'.", B: "Es 'añadir más BBDD' (Sharding) o 'Réplicas de Lectura' (Read Replicas).", C: "Es 'aumentar' la 'seguridad'.", D: "Es 'aumentar' la 'persistencia'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Vertical'. (C) es 'Seguridad'. (D) es 'Persistencia'.",
        unidad: 3, orden: 168, subtema: "3.7 Escalar instancias de BD", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es una 'Réplica de Lectura' (Read Replica)?",
        opciones: { A: "Es una 'copia' (réplica 'asincrónica') de la BBDD 'maestra' (Master) usada *solo* para 'consultas de lectura' (SELECT).", B: "Es una 'copia' (réplica 'sincrónica') usada *solo* para 'Alta Disponibilidad' (Multi-AZ).", C: "Es un 'Backup'.", D: "Es un 'Firewall'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Multi-AZ'. (C) es 'Backup'. (D) es 'Seguridad'.",
        unidad: 3, orden: 169, subtema: "3.7 Escalar instancias de BD", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'Sharding' (Fragmentación)?",
        opciones: { A: "Es 'Escalado Vertical' (más CPU).", B: "Es 'Escalado Horizontal' (más 'lectura') (Read Replica).", C: "Es 'Escalado Horizontal' (más 'escritura') (dividir 'filas' en 'múltiples BBDD').", D: "Es 'Escalado Vertical' (más RAM)." },
        respuesta_correcta: "C",
        dificultad: "Difícil",
        explicacion: "Correcto (C). (A) es 'Vertical'. (B) es 'Read Replica'. (D) es 'Vertical'.",
        unidad: 3, orden: 170, subtema: "3.7 Escalar instancias de BD", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.8. Seguridad de datos y encriptación
    {
        pregunta: "¿Qué es la 'Encriptación en Reposo' (Encryption at Rest) para BBDD?",
        opciones: { A: "Es 'encriptar' la 'conexión' (SSL/TLS).", B: "Es 'encriptar' los 'archivos' (datos) de la BBDD en el 'disco'.", C: "Es 'encriptar' los 'datos' en la 'RAM'.", D: "Es 'encriptar' el 'código' (App)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'En Tránsito'. (C) es 'En Uso'. (D) es 'Código'.",
        unidad: 3, orden: 171, subtema: "3.8 Seguridad de datos y encriptación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es la 'Encriptación en Tránsito' (Encryption in Transit) para BBDD?",
        opciones: { A: "Es 'encriptar' los 'archivos' (datos) en el 'disco'.", B: "Es 'encriptar' la 'conexión' (usando SSL/TLS) entre la 'App' y la 'BBDD'.", C: "Es 'encriptar' los 'datos' en la 'RAM'.", D: "Es 'encriptar' el 'código' (App)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (A) es 'En Reposo'. (C) es 'En Uso'. (D) es 'Código'.",
        unidad: 3, orden: 172, subtema: "3.8 Seguridad de datos y encriptación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "En la 'Nube', el 'Cifrado en Reposo' (ej. en RDS, Azure SQL) está 'habilitado por defecto' (default).",
        opciones: { A: "Verdadero.", B: "Falso, está 'deshabilitado' por defecto.", C: "Falso, 'no existe'.", D: "Falso, es 'en Tránsito'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 173, subtema: "3.8 Seguridad de datos y encriptación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es 'IAM Database Authentication' (AWS) o 'Azure AD Authentication'?",
        opciones: { A: "Es 'usar' (reutilizar) 'usuarios y roles' de 'IAM/AD' (Nube) para 'autenticarse' en la 'BBDD' (en lugar de 'Master/Pass').", B: "Es 'usar' 'Master/Pass' (nativo).", C: "Es 'encriptar' (Cifrado).", D: "Es 'bloquear' (Firewall)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Nativo'. (C) es 'Cifrado'. (D) es 'Red'.",
        unidad: 3, orden: 174, subtema: "3.8 Seguridad de datos y encriptación", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "Un 'Firewall' (Security Group) de BBDD debe 'configurarse' para 'permitir' tráfico (ej. Puerto 3306) solo desde...",
        opciones: { A: "'Cualquier IP' (0.0.0.0/0) (Mala Práctica).", B: "La 'IP' (o 'Security Group') de la 'Aplicación' (Servidor Web) (Buena Práctica).", C: "'Ninguna IP' (Bloqueado).", D: "Solo 'IPs Públicas'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'inseguro'. (C) es 'bloqueado'. (D) es 'inseguro'.",
        unidad: 3, orden: 175, subtema: "3.8 Seguridad de datos y encriptación", tituloUnidad: "Almacenamiento de datos"
    },

    // 3.9. Almacenamiento de archivos (Tipo Blobs Azure)
    {
        pregunta: "¿Qué es el 'Almacenamiento de Objetos' (Object Storage)?",
        opciones: { A: "Es 'Almacenamiento de Bloques' (Disco de VM) (EBS).", B: "Es 'Almacenamiento de Archivos' (NAS) (EFS).", C: "Es 'Almacenamiento' (escalable) de 'archivos' (objetos/blobs) (ej. 'AWS S3', 'Azure Blob Storage').", D: "Es 'Base de Datos' (RDS)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Bloque'. (B) es 'Archivo'. (D) es 'BBDD'.",
        unidad: 3, orden: 176, subtema: "3.9 Almacenamiento de archivos (Blobs)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Qué es un 'Blob' (Binary Large Object) en 'Azure Storage'?",
        opciones: { A: "Es un 'sinónimo' de 'Archivo' u 'Objeto' (en AWS S3).", B: "Es un 'sinónimo' de 'Base de Datos' (SQL).", C: "Es un 'sinónimo' de 'Máquina Virtual' (VM).", D: "Es un 'sinónimo' de 'Función' (FaaS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SQL'. (C) es 'VM'. (D) es 'FaaS'.",
        unidad: 3, orden: 177, subtema: "3.9 Almacenamiento de archivos (Blobs)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Cuál es el 'caso de uso' *ideal* para 'Almacenamiento de Blobs/Objetos'?",
        opciones: { A: "Instalar un 'Sistema Operativo' (OS).", B: "Ejecutar una 'Base de Datos' (transaccional).", C: "Almacenar 'archivos estáticos' (imágenes, videos, backups, logs).", D: "Ejecutar 'código' (Serverless)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Bloque'. (B) es 'Bloque' (o DBaaS). (D) es 'FaaS'.",
        unidad: 3, orden: 178, subtema: "3.9 Almacenamiento de archivos (Blobs)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "¿Cómo se 'accede' (consume) un 'Blob' (Objeto) 'almacenado'?",
        opciones: { A: "A través de una 'API REST' (URL/HTTP).", B: "A través de 'SQL' (Query).", C: "A través de 'RDP' (Escritorio Remoto).", D: "A través de 'SSH' (Terminal)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'BBDD'. (C) es 'VM Windows'. (D) es 'VM Linux'.",
        unidad: 3, orden: 179, subtema: "3.9 Almacenamiento de archivos (Blobs)", tituloUnidad: "Almacenamiento de datos"
    },
    {
        pregunta: "En 'Azure Blob Storage', ¿qué es un 'Contenedor' (Container)?",
        opciones: { A: "Es un 'sinónimo' de 'Docker' (CaaS).", B: "Es el 'Blob' (el 'archivo').", C: "Es la 'primera carpeta' (el 'bucket' de S3) donde se 'organizan' los 'Blobs'.", D: "Es la 'Cuenta de Almacenamiento' (Storage Account)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'CaaS'. (B) es el 'archivo'. (D) es la 'cuenta' (nivel superior).",
        unidad: 3, orden: 180, subtema: "3.9 Almacenamiento de archivos (Blobs)", tituloUnidad: "Almacenamiento de datos"
    },
    // --- UNIDAD 4: Apps Services ---

    // 4.1. Concepto de Apps Services
    {
        pregunta: "¿Qué es un 'App Service' (Servicio de Aplicación) (ej. Azure App Service, AWS Elastic Beanstalk)?",
        opciones: { A: "Es 'IaaS' (una VM vacía donde *tú* instalas el OS y el servidor web).", B: "Es 'PaaS' (una 'plataforma gestionada' donde *tú* solo 'subes' (despliegas) tu 'código' (app)).", C: "Es 'SaaS' (una 'aplicación' (software) 'lista para usar' (ej. Gmail)).", D: "Es 'FaaS' (una 'función' (Serverless) que se ejecuta por milisegundos)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'IaaS'. (C) es 'SaaS'. (D) es 'FaaS'.",
        unidad: 4, orden: 181, subtema: "4.1 Concepto de Apps Services", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Cuál es la *principal ventaja* de un 'App Service' (PaaS)?",
        opciones: { A: "El 'desarrollador' *no* se 'preocupa' por 'administrar' el 'Sistema Operativo' (OS), 'parches', o 'servidor web' (IIS, Apache).", B: "El 'desarrollador' *sí* se 'preocupa' por 'administrar' el 'OS' (IaaS).", C: "El 'desarrollador' *no* 'escribe' 'código' (SaaS).", D: "Es 'más caro' que 'IaaS'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'IaaS'. (C) es 'SaaS'. (D) es 'falso' (generalmente).",
        unidad: 4, orden: 182, subtema: "4.1 Concepto de Apps Services", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "En 'PaaS' (App Service), el 'proveedor' (AWS, Azure) 'administra'...",
        opciones: { A: "El 'Hardware', 'Red', 'Almacenamiento', 'OS' y 'Runtime' (ej. Java, Node.js).", B: "Solo el 'Hardware'.", C: "Solo la 'Aplicación' (tu código).", D: "Solo los 'Datos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'IaaS' (incompleto). (C) y (D) son 'responsabilidad' del 'Cliente'.",
        unidad: 4, orden: 183, subtema: "4.1 Concepto de Apps Services", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "En 'PaaS' (App Service), el 'cliente' (desarrollador) 'administra'...",
        opciones: { A: "El 'Hardware' y el 'OS'.", B: "La 'Aplicación' (su 'código') y los 'Datos' (la 'configuración' de la BBDD).", C: "La 'Virtualización' (Hypervisor).", D: "El 'Datacenter' (Electricidad, Rack)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son 'responsabilidad' del 'Proveedor'.",
        unidad: 4, orden: 184, subtema: "4.1 Concepto de Apps Services", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué 'tipo' de 'aplicaciones' se 'despliegan' (deploy) en un 'App Service'?",
        opciones: { A: "Aplicaciones 'Web', 'APIs REST' (Backends) y 'Backends Móviles'.", B: "Sistemas Operativos (OS).", C: "Drivers' (Controladores) de 'Hardware'.", D: "Bases de Datos' (solo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incorrectos'.",
        unidad: 4, orden: 185, subtema: "4.1 Concepto de Apps Services", tituloUnidad: "Apps Services"
    },

    // 4.2. Planes de Apps Services de plataforma como Servicio (PaaS)
    {
        pregunta: "¿Qué es un 'Plan de App Service' (App Service Plan) (ej. en Azure)?",
        opciones: { A: "Es la 'aplicación' (código) en sí.", B: "Es el 'contenedor' (VM) que 'define' la 'región' (Region), 'tamaño' (SKU: CPU/RAM) y 'escalado' (Scale) de las 'apps'.", C: "Es la 'base de datos' (BBDD).", D: "Es el 'dominio' (DNS) (ej. '.com')." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es la 'App'. (C) es 'DBaaS'. (D) es 'DNS'.",
        unidad: 4, orden: 186, subtema: "4.2 Planes de Apps Services (PaaS)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Cuál es la 'relación' entre 'Plan' (Plan) y 'App' (Aplicación)?",
        opciones: { A: "1 Plan -> 1 App (Solamente).", B: "1 Plan -> Múltiples Apps (M-1).", C: "1 App -> Múltiples Planes (1-M).", D: "Múltiples Apps -> Múltiples Planes (M-M)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'falso'. (C) es 'falso'. (D) es 'falso' (en el contexto de *un* Plan).",
        unidad: 4, orden: 187, subtema: "4.2 Planes de Apps Services (PaaS)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Si 'múltiples apps' (App1, App2) 'comparten' *un solo* 'Plan' (Plan1), ¿qué 'comparten'?",
        opciones: { A: "Comparten los 'mismos recursos' (CPU/RAM) y 'costos' del 'Plan1'.", B: "No 'comparten' nada (están aisladas).", C: "Comparten 'solo' el 'nombre'.", D: "Comparten 'solo' la 'región'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) y (D) son 'incompletos'.",
        unidad: 4, orden: 188, subtema: "4.2 Planes de Apps Services (PaaS)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué 'define' el 'Plan Tarifario' (Pricing Tier / SKU) (ej. 'Free', 'Basic', 'Standard', 'Premium')?",
        opciones: { A: "Define el 'lenguaje' (Python/Java).", B: "Define el 'nombre' de la app.", C: "Define la 'cantidad' de 'recursos' (CPU/RAM), 'costo' ($) y 'features' (ej. 'Slots', 'Scaling').", D: "Define la 'base de datos'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es el 'Runtime'. (B) es 'App'. (D) es 'BBDD'.",
        unidad: 4, orden: 189, subtema: "4.2 Planes de Apps Services (PaaS)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Para 'escalar' (Scale Up) un 'App Service', ¿qué se 'escala'?",
        opciones: { A: "Se 'escala' (cambia) el 'Plan' (App Service Plan) (ej. de 'Basic' a 'Standard').", B: "Se 'escala' la 'App' (el 'código').", C: "Se 'escala' el 'Git'.", D: "Se 'escala' el 'SaaS'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 190, subtema: "4.2 Planes de Apps Services (PaaS)", tituloUnidad: "Apps Services"
    },

    // 4.3. Crear un App Services en Windows y Linux
    {
        pregunta: "Al 'crear' un 'App Service', ¿cuál es la 'diferencia' *clave* entre 'Windows' y 'Linux'?",
        opciones: { A: "La 'Pila de Runtime' (Runtime Stack) 'disponible'.", B: "El 'Costo' ('Windows' *puede* incluir 'licencia').", C: "El 'Rendimiento'.", D: "A y B son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) 'Windows' (para .NET Framework/IIS) vs 'Linux' (para Node, Python, Java, .NET Core). (B) 'Costo'. (C) es 'irrelevante' (depende del 'SKU').",
        unidad: 4, orden: 191, subtema: "4.3 Crear App Services (Win/Lin)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Si tu 'aplicación' es '.NET Framework' (antiguo), ¿qué 'Plan' (OS) *debes* elegir?",
        opciones: { A: "Windows.", B: "Linux.", C: "Cualquiera (ambos lo soportan).", D: "Ninguno (no se soporta)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso' (Linux *no* soporta .NET Framework, solo '.NET Core/5+'). (C) y (D) son falsos.",
        unidad: 4, orden: 192, subtema: "4.3 Crear App Services (Win/Lin)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Si tu 'aplicación' es 'Node.js', 'Python', 'Java' o '.NET 6+', ¿qué 'Plan' (OS) es *preferido* (más común/barato)?",
        opciones: { A: "Windows.", B: "Linux.", C: "Cualquiera (ambos lo soportan).", D: "Ninguno (no se soporta)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'posible' (Windows *puede* correr Node/Python), pero (B) es 'nativo' y 'preferido'. (C) es 'técnicamente' cierto, pero (B) es 'mejor'. (D) es falso.",
        unidad: 4, orden: 193, subtema: "4.3 Crear App Services (Win/Lin)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué es la 'Pila de Runtime' (Runtime Stack)?",
        opciones: { A: "Es la 'versión' del 'lenguaje' (ej. 'Node 18', 'Python 3.10', '.NET 7') que 'ejecutará' tu 'código'.", B: "Es el 'Sistema Operativo' (Windows/Linux).", C: "Es el 'Plan Tarifario' (SKU).", D: "Es la 'Región' (ubicación)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es el 'OS'. (C) es el 'Plan'. (D) es la 'Región'.",
        unidad: 4, orden: 194, subtema: "4.3 Crear App Services (Win/Lin)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Al 'crear' un 'App Service', *antes* debes 'crear' (o 'seleccionar') un 'App Service Plan'.",
        opciones: { A: "Verdadero.", B: "Falso, el 'Plan' se 'crea' *después*.", C: "Falso, el 'Plan' es 'opcional'.", D: "Falso, la 'App' se 'crea' *sin* 'Plan'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 4, orden: 195, subtema: "4.3 Crear App Services (Win/Lin)", tituloUnidad: "Apps Services"
    },

    // 4.4. Crear una aplicación web o móvil
    {
        pregunta: "Un 'App Service' (PaaS) ¿para qué tipo de 'aplicación móvil' (Mobile App) se 'usa'?",
        opciones: { A: "Para 'ejecutar' el 'código nativo' (APK/IPA) (Frontend).", B: "Para 'alojar' el 'Backend' (la 'API REST' y 'Base de Datos') que 'consume' la 'app nativa' (Frontend).", C: "Para 'diseñar' la 'UI' (Interfaz).", D: "Para 'vender' la 'app' (App Store)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'falso' (el 'APK'/'IPA' corre en el 'teléfono'). (C) es 'Figma'. (D) es 'App Store'.",
        unidad: 4, orden: 196, subtema: "4.4 Crear app web o móvil", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Una 'Aplicación Web' (Web App) (ej. 'ASP.NET', 'Node.js', 'Django') es el 'caso de uso' *principal* de 'App Service'.",
        opciones: { A: "Verdadero.", B: "Falso (es 'IaaS').", C: "Falso (es 'SaaS').", D: "Falso (es 'FaaS')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'VMs'. (C) es 'Gmail'. (D) es 'Lambda'.",
        unidad: 4, orden: 197, subtema: "4.4 Crear app web o móvil", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Una 'API App' (Aplicación API) (en Azure) es:",
        opciones: { A: "Un 'tipo' de 'App Service' 'especializado' para 'alojar' 'APIs REST' (con 'features' de 'Swagger/OpenAPI').", B: "Una 'VM' (IaaS).", C: "Una 'Función' (FaaS).", D: "Un 'Contenedor' (CaaS)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'IaaS'. (C) es 'FaaS'. (D) es 'CaaS'.",
        unidad: 4, orden: 198, subtema: "4.4 Crear app web o móvil", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "El 'App Service' (PaaS) *abstrae* (oculta) el 'Servidor Web' (ej. IIS, Apache, Nginx).",
        opciones: { A: "Verdadero.", B: "Falso, el 'cliente' debe 'instalarlo' y 'parcharlo' (IaaS).", C: "Falso, el 'cliente' *no* lo 'necesita'.", D: "Falso, el 'cliente' 'paga' por él." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'IaaS'. (C) es 'falso' (sí lo 'necesita'). (D) es 'parcialmente' cierto (paga por el 'Plan', no por el 'Servidor Web').",
        unidad: 4, orden: 199, subtema: "4.4 Crear app web o móvil", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "En 'Azure', 'Web Apps', 'Mobile Apps' y 'API Apps' son 'tipos' de 'App Services' que 'comparten' el 'mismo' 'Plan'.",
        opciones: { A: "Verdadero.", B: "Falso, 'requieren' 'planes separados'.", C: "Falso, 'Mobile Apps' es 'IaaS'.", D: "Falso, 'Web Apps' es 'SaaS'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 4, orden: 200, subtema: "4.4 Crear app web o móvil", tituloUnidad: "Apps Services"
    },

    // 4.5. Control de versiones
    {
        pregunta: "¿Qué es el 'Control de Versiones' (Version Control) (ej. Git)?",
        opciones: { A: "Es 'gestionar' (rastrear) los 'cambios' en el 'código fuente'.", B: "Es 'gestionar' (escalar) las 'VMs'.", C: "Es 'gestionar' (almacenar) los 'datos' (BBDD).", D: "Es 'gestionar' (facturar) los 'costos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Escalado'. (C) es 'Persistencia'. (D) es 'Costos'.",
        unidad: 4, orden: 201, subtema: "4.5 Control de versiones", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Cómo se 'integra' (conecta) un 'App Service' con el 'Control de Versiones' (ej. Git, GitHub)?",
        opciones: { A: "A través del 'Deployment Center' (Centro de Despliegue) (Azure) o 'Pipeline' (AWS).", B: "A través de 'FTP' (manual).", C: "A través de 'RDP' (remoto).", D: "A través de 'SSH' (terminal)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Manual'. (C) y (D) son 'acceso' a 'VM' (IaaS).",
        unidad: 4, orden: 202, subtema: "4.5 Control de versiones", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué es 'CI/CD' (Continuous Integration / Continuous Deployment)?",
        opciones: { A: "Es 'subir' el 'código' 'manualmente' (FTP).", B: "Es la 'práctica' (automatizada) de 'compilar', 'probar' y 'desplegar' (deploy) el 'código' *automáticamente* 'después' de un 'git push'.", C: "Es 'escribir' el 'código'.", D: "Es 'diseñar' la 'UI'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Manual'. (C) es 'Implementación'. (D) es 'Diseño'.",
        unidad: 4, orden: 203, subtema: "4.5 Control de versiones", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué es un 'Deployment Slot' (Ranura de Implementación) (ej. en Azure)?",
        opciones: { A: "Es la 'versión' 'final' (Producción).", B: "Es un 'entorno' (copia) 'vivo' (ej. 'Staging') para 'probar' el 'nuevo código' *antes* de 'pasarlo' (Swap) a 'Producción'.", C: "Es el 'repositorio' (Git).", D: "Es el 'Plan de App Service'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Producción'. (C) es 'Git'. (D) es el 'Plan'.",
        unidad: 4, orden: 204, subtema: "4.5 Control de versiones", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "El 'Control de Versiones' (Git) *NO* es 'nativo' de 'App Services', sino un 'servicio externo' (ej. GitHub, Azure Repos) que se 'integra'.",
        opciones: { A: "Verdadero.", B: "Falso, 'App Service' *es* un 'Control de Versiones'.", C: "Falso, 'Git' *es* un 'App Service'.", D: "Falso, 'Git' *es* 'CI/CD'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es falso.",
        unidad: 4, orden: 205, subtema: "4.5 Control de versiones", tituloUnidad: "Apps Services"
    },

    // 4.6. Comprar dominio y Agregar dominio personalizado
    {
        pregunta: "Por 'defecto', un 'App Service' (Azure) tiene un 'dominio' (URL) como:",
        opciones: { A: "miapp.com (Dominio Personalizado).", B: "miapp.azurewebsites.net (Dominio por Defecto).", C: "miapp.googleapis.com (Dominio de Google).", D: "miapp.aws.com (Dominio de AWS)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Personalizado'. (C) y (D) son 'otros proveedores'.",
        unidad: 4, orden: 206, subtema: "4.6 Comprar/Agregar dominio", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué es un 'Dominio Personalizado' (Custom Domain)?",
        opciones: { A: "Es 'miapp.azurewebsites.net'.", B: "Es 'miapp.com' (un 'dominio' 'propio' (comprado) que 'apunta' al 'App Service').", C: "Es la 'dirección IP' (IP Address).", D: "Es el 'Plan de App Service'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Defecto'. (C) es 'IP'. (D) es 'Plan'.",
        unidad: 4, orden: 207, subtema: "4.6 Comprar/Agregar dominio", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Se puede 'comprar' un 'dominio' (ej. miapp.com) 'directamente' desde 'Azure' (u otros proveedores)?",
        opciones: { A: "Sí (ej. 'Azure App Service Domain').", B: "No, 'solo' se puede 'comprar' en 'externos' (ej. GoDaddy, Akky).", C: "No, 'solo' se 'asignan' '.azurewebsites.net'.", D: "No, 'solo' se 'compra' el 'SSL'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es falso. (D) es 'SSL'.",
        unidad: 4, orden: 208, subtema: "4.6 Comprar/Agregar dominio", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Para 'agregar' un 'dominio personalizado' (ej. 'www.miapp.com') (comprado en GoDaddy) a un 'App Service', ¿qué 'registro DNS' se 'crea'?",
        opciones: { A: "Un 'Registro CNAME' (que 'apunta' 'www.miapp.com' a 'miapp.azurewebsites.net').", B: "Un 'Registro MX' (para 'email').", C: "Un 'Registro TXT' (para 'verificación').", D: "Un 'Registro NS' (Servidor de Nombres)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Email'. (C) es 'Verificación'. (D) es 'Delegación'.",
        unidad: 4, orden: 209, subtema: "4.6 Comprar/Agregar dominio", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Para 'agregar' un 'dominio raíz' (Apex Domain) (ej. 'miapp.com' *sin* 'www') a un 'App Service', ¿qué 'registro DNS' se 'crea'?",
        opciones: { A: "Un 'Registro A' (que 'apunta' a la 'IP' del App Service) (y un 'TXT' para 'verificar').", B: "Un 'Registro CNAME' (los 'Apex' *no* pueden ser 'CNAME').", C: "Un 'Registro MX' (Email).", D: "Un 'Registro NS' (Servidor de Nombres)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es falso. (C) es 'Email'. (D) es 'Delegación'.",
        unidad: 4, orden: 210, subtema: "4.6 Comprar/Agregar dominio", tituloUnidad: "Apps Services"
    },

    // 4.7. Publicar un App Services por medio de FTP
    {
        pregunta: "¿Qué es 'FTP' (File Transfer Protocol)?",
        opciones: { A: "Es un 'protocolo' (método) para 'transferir' (subir/descargar) 'archivos'.", B: "Es un 'protocolo' (Git) para 'Control de Versiones'.", C: "Es un 'protocolo' (CI/CD) para 'Automatización'.", D: "Es un 'protocolo' (HTTP) para 'Web'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Git'. (C) es 'CI/CD'. (D) es 'HTTP'.",
        unidad: 4, orden: 211, subtema: "4.7 Publicar por FTP", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Es 'FTP' el 'método recomendado' (moderno) para 'publicar' (deploy) en un 'App Service'?",
        opciones: { A: "Sí, es el 'más' recomendado (rápido y seguro).", B: "No, es 'considerado obsoleto' (lento, inseguro, manual) comparado con 'Git' o 'CI/CD'.", C: "No, 'no es posible' (está bloqueado).", D: "Sí, es el 'único' método." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso. (C) es falso (sí 'es posible'). (D) es falso.",
        unidad: 4, orden: 212, subtema: "4.7 Publicar por FTP", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué se 'necesita' para 'publicar' por 'FTP'?",
        opciones: { A: "Un 'Cliente FTP' (ej. FileZilla), el 'Endpoint' (Servidor FTP), y las 'Credenciales' (Usuario/Pass).", B: "Solo 'Git'.", C: "Solo 'Jenkins'.", D: "Solo 'VS Code'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'alternativas' (o 'herramientas' no-FTP).",
        unidad: 4, orden: 213, subtema: "4.7 Publicar por FTP", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Dónde se 'obtienen' las 'Credenciales de Despliegue' (Deployment Credentials) (para FTP/Git) en 'Azure App Service'?",
        opciones: { A: "En el 'Azure Portal', en la 'hoja' (blade) del 'App Service', en 'Centro de Despliegue' (Deployment Center).", B: "En 'GitHub'.", C: "En 'FileZilla'.", D: "En 'Visual Studio Code'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'SCM'. (C) es el 'Cliente'. (D) es el 'IDE'.",
        unidad: 4, orden: 214, subtema: "4.7 Publicar por FTP", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Publicar por 'FTP' es 'manual' (arrastrar y soltar) y *sobrescribe* los archivos, lo que es 'riesgoso' (no es 'atómico').",
        opciones: { A: "Verdadero.", B: "Falso, es 'automático' (CI/CD).", C: "Falso, es 'atómico' (transaccional).", D: "Falso, es 'seguro' (usa 'Git')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'CI/CD'. (C) es falso. (D) es 'Git'.",
        unidad: 4, orden: 215, subtema: "4.7 Publicar por FTP", tituloUnidad: "Apps Services"
    },

    // 4.8. Escalado vertical y horizontalmente un App Services
    {
        pregunta: "¿Qué es 'Escalar Verticalmente' (Scale Up) un 'App Service'?",
        opciones: { A: "Es 'añadir más VMs' (instancias).", B: "Es 'cambiar' el 'Plan de App Service' (SKU) a uno 'más potente' (más CPU/RAM).", C: "Es 'añadir' un 'dominio'.", D: "Es 'añadir' 'SSL'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Horizontal'. (C) es 'Dominio'. (D) es 'SSL'.",
        unidad: 4, orden: 216, subtema: "4.8 Escalado (Vertical/Horizontal)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué es 'Escalar Horizontalmente' (Scale Out) un 'App Service'?",
        opciones: { A: "Es 'añadir más VMs' (instancias) al 'mismo Plan'.", B: "Es 'cambiar' el 'Plan de App Service' (SKU) a uno 'más potente' (CPU/RAM).", C: "Es 'añadir' un 'dominio'.", D: "Es 'añadir' 'SSL'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Vertical'. (C) es 'Dominio'. (D) es 'SSL'.",
        unidad: 4, orden: 217, subtema: "4.8 Escalado (Vertical/Horizontal)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "El 'Escalado Vertical' (Scale Up) (cambiar de 'Basic' a 'Premium')...",
        opciones: { A: "Es 'instantáneo' (sin downtime).", B: "Requiere un 'reinicio' (causa 'downtime').", C: "Es 'automático' (Auto-scale).", D: "Es 'gratis'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'Auto-scale' (Horizontal). (D) es falso.",
        unidad: 4, orden: 218, subtema: "4.8 Escalado (Vertical/Horizontal)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "El 'Escalado Horizontal' (Scale Out) (añadir instancias)...",
        opciones: { A: "Es 'lento' (requiere 'reinicio').", B: "Es 'rápido' (sin downtime).", C: "Es 'imposible' en PaaS.", D: "Es 'gratis'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Vertical'. (C) es falso. (D) es falso.",
        unidad: 4, orden: 219, subtema: "4.8 Escalado (Vertical/Horizontal)", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "El 'Auto-escalado' (Auto-scale) (basado en 'CPU > 80%') es un 'Escalado...'",
        opciones: { A: "Horizontal (Out/In).", B: "Vertical (Up/Down).", C: "Manual.", D: "De Base de Datos." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'manual'. (C) es 'manual'. (D) es 'BBDD'.",
        unidad: 4, orden: 220, subtema: "4.8 Escalado (Vertical/Horizontal)", tituloUnidad: "Apps Services"
    },

    // 4.9. Tolerancia a fallas
    {
        pregunta: "¿Qué es la 'Tolerancia a Fallas' (Fault Tolerance)?",
        opciones: { A: "Es la 'habilidad' del 'sistema' de 'continuar operando' (sin 'downtime') *incluso si* un 'componente' (ej. VM, AZ) 'falla'.", B: "Es la 'habilidad' de 'recuperarse' *después* de un 'desastre' (DR).", C: "Es la 'habilidad' de 'escalar' (Scaling).", D: "Es la 'habilidad' de 'ahorrar' (Cost)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Es 'Alta Disponibilidad' (High Availability)). (B) es 'DR'. (C) es 'Scaling'. (D) es 'Cost'.",
        unidad: 4, orden: 221, subtema: "4.9 Tolerancia a fallas", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Cómo se 'implementa' la 'Tolerancia a Fallas' (HA) en un 'App Service'?",
        opciones: { A: "Ejecutando *una sola* 'instancia' (VM) (Punto Único de Fallo).", B: "Ejecutando '*múltiples* instancias' (Scale Out) 'distribuidas' en '*múltiples Zonas de Disponibilidad*' (AZs).", C: "Ejecutando '*múltiples* instancias' *dentro* de la *misma Zona* (AZ).", D: "Haciendo 'Backups'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Punto Único de Fallo'. (C) 'falla' si la 'Zona' (Datacenter) 'falla'. (D) es 'DR' (Recuperación), no 'HA' (Tolerancia).",
        unidad: 4, orden: 222, subtema: "4.9 Tolerancia a fallas", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Una 'Zona de Disponibilidad' (Availability Zone - AZ) es:",
        opciones: { A: "Un 'Datacenter' (o grupo) 'físicamente separado' (con 'energía'/'red' 'independiente').", B: "Una 'Región' (geográfica) (ej. 'Este de EEUU').", C: "Una 'VM' (instancia).", D: "Un 'Rack' (gabinete)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Región' (contiene 'múltiples' AZs). (C) es 'VM'. (D) es 'Rack'.",
        unidad: 4, orden: 223, subtema: "4.9 Tolerancia a fallas", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "Si una 'app' (con 3 instancias) está 'distribuida' en '3 AZs' (AZ1, AZ2, AZ3), ¿qué pasa si 'AZ1' 'falla' (se apaga)?",
        opciones: { A: "La 'app' 'muere' (Downtime).", B: "La 'app' 'sigue funcionando' (Tolerancia a Fallas) (el 'Balanceador' 'redirige' el tráfico a 'AZ2' y 'AZ3').", C: "La 'app' 'muere' y 'requiere' 'restauración' (DR).", D: "La 'app' 'escala' (Scale Up)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'falso'. (C) es 'DR'. (D) es 'Scaling'.",
        unidad: 4, orden: 224, subtema: "4.9 Tolerancia a fallas", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "La 'Tolerancia a Fallas' (Alta Disponibilidad - HA) busca un 'RTO' (Tiempo de Recuperación) 'cercano a cero'.",
        opciones: { A: "Verdadero.", B: "Falso, busca un 'RPO' (Datos Perdidos) 'cercano a cero'.", C: "Falso, busca un 'RTO' 'alto' (horas).", D: "Falso, busca un 'RPO' 'alto' (horas)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Replicación Sincrónica'. (C) es 'DR'. (D) es 'DR'.",
        unidad: 4, orden: 225, subtema: "4.9 Tolerancia a fallas", tituloUnidad: "Apps Services"
    },

    // 4.10. Copia de Seguridad
    {
        pregunta: "¿Qué es una 'Copia de Seguridad' (Backup)?",
        opciones: { A: "Es 'replicar' (HA) la app en 'múltiples AZs'.", B: "Es 'crear' una 'copia' (snapshot) 'offline' de los 'datos' y/o 'configuración' para 'Recuperación ante Desastres' (DR).", C: "Es 'escalar' (Scaling) la app.", D: "Es 'encriptar' (Encrypting) la app." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'HA' (Tolerancia a Fallas). (C) es 'Scaling'. (D) es 'Seguridad'.",
        unidad: 4, orden: 226, subtema: "4.10 Copia de Seguridad", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "'Alta Disponibilidad' (HA / Tolerancia a Fallas) *NO* es lo 'mismo' que 'Backups' (Copias de Seguridad).",
        opciones: { A: "Verdadero (HA protege de 'fallo de hardware'; Backup protege de 'corrupción de datos' o 'borrado accidental').", B: "Falso (son lo mismo).", C: "Falso (HA protege de 'borrado'; Backup de 'hardware').", D: "Falso (HA es 'DR')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso. (C) es al revés. (D) es falso.",
        unidad: 4, orden: 227, subtema: "4.10 Copia de Seguridad", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "En un 'App Service', ¿qué *dos* cosas 'separadas' se deben 'respaldar' (backup)?",
        opciones: { A: "El 'código/configuración' (de la 'App') y la 'Base de Datos' (ej. SQL/MySQL).", B: "Solo el 'código'.", C: "Solo la 'Base de Datos'.", D: "Solo el 'OS' (Sistema Operativo)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'incompleto'. (C) es 'incompleto'. (D) es 'responsabilidad' del 'Proveedor' (PaaS).",
        unidad: 4, orden: 228, subtema: "4.10 Copia de Seguridad", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "En 'DBaaS' (ej. Azure SQL, RDS), las 'Copias de Seguridad' (Backups)...",
        opciones: { A: "Son 'automáticas' (gestionadas por el 'Proveedor').", B: "Son 'manuales' (el 'Cliente' debe 'hacerlas').", C: "No 'existen'.", D: "Son 'innecesarias'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'IaaS'. (C) es falso. (D) es falso.",
        unidad: 4, orden: 229, subtema: "4.10 Copia de Seguridad", tituloUnidad: "Apps Services"
    },
    {
        pregunta: "¿Qué es la 'Restauración' (Restore)?",
        opciones: { A: "Es 'crear' el 'Backup'.", B: "Es 'usar' el 'Backup' para 'sobrescribir' la 'base de datos' (o 'crear' una 'nueva') a un 'estado anterior'.", C: "Es 'borrar' el 'Backup'.", D: "Es 'vender' el 'Backup'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Backup'. (C) es 'Borrar'. (D) es falso.",
        unidad: 4, orden: 230, subtema: "4.10 Copia de Seguridad", tituloUnidad: "Apps Services"
    },
    // --- UNIDAD 5: App con Active Directory y otros servicios ---

    // 5.1 Concepto de Active Directory
    {
        pregunta: "¿Qué es 'Active Directory' (AD) (tradicional)?",
        opciones: { A: "Es una 'Base de Datos' (SQL).", B: "Es un 'Servicio de Directorio' (para 'Windows Server' On-Premise) que 'gestiona' 'identidades' (usuarios, equipos) y 'autenticación' (permisos) *dentro* de una 'red corporativa'.", C: "Es un 'Servicio de Nube' (Azure).", D: "Es un 'Sistema Operativo'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'SQL'. (C) es 'Azure AD'. (D) es 'Windows Server'.",
        unidad: 5, orden: 231, subtema: "5.1 Concepto de Active Directory", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es 'Azure Active Directory' (Azure AD)?",
        opciones: { A: "Es 'exactamente lo mismo' que 'Active Directory' (On-Premise).", B: "Es un 'Servicio de Directorio' (Identity as a Service - IDaaS) 'basado en la Nube' (Cloud) que 'gestiona' 'identidades' y 'acceso' a 'apps en la Nube' (SaaS).", C: "Es una 'Base de Datos' (SQL).", D: "Es una 'Máquina Virtual' (IaaS)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es falso (son 'diferentes'). (C) es 'SQL'. (D) es 'IaaS'.",
        unidad: 5, orden: 232, subtema: "5.1 Concepto de Active Directory", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Cuál es el 'propósito' *principal* de 'Azure Active Directory'?",
        opciones: { A: "Almacenar 'archivos' (Storage).", B: "Ejecutar 'código' (Compute).", C: "Proveer 'Autenticación' (AuthN - ¿Quién eres?) y 'Autorización' (AuthZ - ¿Qué puedes hacer?).", D: "Crear 'redes' (Networking)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Blob Storage'. (B) es 'App Service'. (D) es 'VNet'.",
        unidad: 5, orden: 233, subtema: "5.1 Concepto de Active Directory", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es la 'Autenticación' (Authentication - AuthN)?",
        opciones: { A: "Es 'probar' 'quién eres' (ej. 'usuario/contraseña', 'MFA').", B: "Es 'definir' 'qué puedes hacer' (ej. 'Admin', 'Lector').", C: "Es 'registrar' (log) 'qué hiciste'.", D: "Es 'encriptar' (encrypt) 'datos'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Autorización'. (C) es 'Auditoría'. (D) es 'Cifrado'.",
        unidad: 5, orden: 234, subtema: "5.1 Concepto de Active Directory", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es la 'Autorización' (Authorization - AuthZ)?",
        opciones: { A: "Es 'probar' 'quién eres' (Autenticación).", B: "Es 'definir' 'qué puedes hacer' (permisos) *después* de 'autenticarte'.", C: "Es 'registrar' (log) 'qué hiciste'.", D: "Es 'encriptar' (encrypt) 'datos'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Autenticación'. (C) es 'Auditoría'. (D) es 'Cifrado'.",
        unidad: 5, orden: 235, subtema: "5.1 Concepto de Active Directory", tituloUnidad: "App con Active Directory y otros servicios"
    },

    // 5.2 Planes y precios
    {
        pregunta: "¿Cómo se 'cobra' (precio) 'Azure Active Directory'?",
        opciones: { A: "Por 'cantidad' de 'datos' (GB) (Storage).", B: "Por 'tiempo' de 'cómputo' (CPU/RAM) (Compute).", C: "Por 'usuario' al 'mes' (Per-user / Per-month).", D: "Es 'gratis' (siempre)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Storage'. (B) es 'Compute'. (D) es 'falso' (solo el 'Free Tier').",
        unidad: 5, orden: 236, subtema: "5.2 Planes y precios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué 'plan' (tier) de 'Azure AD' está 'incluido' (gratis) con una 'suscripción de Azure'?",
        opciones: { A: "El plan 'Gratuito' (Free).", B: "El plan 'Premium P1'.", C: "El plan 'Premium P2'.", D: "El plan 'B2C'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) tienen 'costo'. (D) es 'otro producto'.",
        unidad: 5, orden: 237, subtema: "5.2 Planes y precios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué 'característica' (feature) 'requiere' (generalmente) un 'Plan Premium' (P1 o P2)?",
        opciones: { A: "'Crear' 'usuarios' (Gratis).", B: "'Autenticación' (AuthN) (Gratis).", C: "'Acceso Condicional' (Conditional Access) y 'MFA Avanzado' (Premium).", D: "'SSO' (Single Sign-On) (Gratis)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A), (B) y (D) (para apps SaaS limitadas) están en 'Gratis'.",
        unidad: 5, orden: 238, subtema: "5.2 Planes y precios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es 'Azure AD B2C' (Business-to-Consumer)?",
        opciones: { A: "Es para 'empleados' (Internos).", B: "Es para 'clientes' (Externos) (ej. 'login' en una 'tienda online').", C: "Es 'gratis' (Free).", D: "Es 'Premium P2'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Azure AD B2E' (Business-to-Employee). (C) es 'falso' (se paga por 'MAU'). (D) es 'incorrecto'.",
        unidad: 5, orden: 239, subtema: "5.2 Planes y precios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Cómo se 'cobra' (precio) 'Azure AD B2C'?",
        opciones: { A: "Por 'Usuario' (Empleado) al 'Mes'.", B: "Por 'MAU' (Monthly Active Users - Usuarios Activos Mensuales) (Clientes).", C: "Por 'CPU' (Cómputo).", D: "Por 'GB' (Datos)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'Azure AD B2E'. (C) es 'Cómputo'. (D) es 'Datos'.",
        unidad: 5, orden: 240, subtema: "5.2 Planes y precios", tituloUnidad: "App con Active Directory y otros servicios"
    },

    // 5.3 Integrar una app con Active Directory
    {
        pregunta: "¿Cuál es la 'ventaja' de 'integrar' una 'App' con 'Azure AD'?",
        opciones: { A: "El 'desarrollador' *no* 'administra' 'contraseñas' (delega la 'autenticación' y 'SSO').", B: "El 'desarrollador' *sí* 'administra' 'contraseñas' (más 'control').", C: "Es 'más rápido' (performance).", D: "Es 'más barato' (costo)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'falso' (es 'menos' control, pero 'más seguro'). (C) es 'falso' (es 'más lento'). (D) es 'falso' (requiere 'Premium' para 'SSO').",
        unidad: 5, orden: 241, subtema: "5.3 Integrar una app con AD", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Cuál es el *primer paso* 'técnico' para 'integrar' una 'App' con 'Azure AD'?",
        opciones: { A: "Es 'comprar' un 'Plan Premium P2'.", B: "Es 'Registrar la Aplicación' (App Registration) en el 'tenant' de 'Azure AD'.", C: "Es 'escribir' el 'código' (App).", D: "Es 'comprar' un 'Servidor' (IaaS)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'licencia'. (C) es 'implementación'. (D) es 'IaaS'.",
        unidad: 5, orden: 242, subtema: "5.3 Integrar una app con AD", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué 'protocolos' (estándares) 'modernos' se usan para 'integrar' (autenticar/autorizar) 'Apps' con 'Azure AD'?",
        opciones: { A: "Kerberos y NTLM (Tradicional/On-Premise).", B: "SAML, OAuth 2.0 y OpenID Connect (OIDC).", C: "HTTP y FTP.", D: "TCP y UDP." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'On-Premise'. (C) es 'L7'. (D) es 'L4'.",
        unidad: 5, orden: 243, subtema: "5.3 Integrar una app con AD", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es 'OAuth 2.0'?",
        opciones: { A: "Es un 'protocolo' de 'Autenticación' (AuthN - ¿Quién eres?).", B: "Es un 'protocolo' de 'Autorización' (AuthZ - ¿Qué puedes hacer?).", C: "Es un 'protocolo' de 'Red' (IP).", D: "Es un 'protocolo' de 'Transporte' (TCP)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'OpenID Connect' (OIDC). (C) es 'IP'. (D) es 'TCP'.",
        unidad: 5, orden: 244, subtema: "5.3 Integrar una app con AD", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es 'MSAL' (Microsoft Authentication Library)?",
        opciones: { A: "Es una 'librería' (SDK) que 'facilita' (simplifica) la 'integración' (OAuth/OIDC) con 'Azure AD'.", B: "Es el 'protocolo' (OAuth 2.0).", C: "Es el 'servicio' (Azure AD).", D: "Es la 'base de datos' (SQL)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'OAuth'. (C) es 'Azure AD'. (D) es 'SQL'.",
        unidad: 5, orden: 245, subtema: "5.3 Integrar una app con AD", tituloUnidad: "App con Active Directory y otros servicios"
    },

    // 5.4 Otros Servicios de Cómputo en la nube
    {
        pregunta: "¿Qué es un 'CDN' (Content Delivery Network)?",
        opciones: { A: "Es un 'servicio' que 'cachea' (almacena) 'contenido estático' (ej. imágenes, videos) en 'servidores Edge' (cerca del usuario) para 'baja latencia'.", B: "Es un 'servicio' de 'Base de Datos' (DBaaS).", C: "Es un 'servicio' de 'Identidad' (Azure AD).", D: "Es un 'servicio' de 'Cómputo' (IaaS)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'DBaaS'. (C) es 'IDaaS'. (D) es 'IaaS'.",
        unidad: 5, orden: 246, subtema: "5.4 Otros Servicios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es un 'Servicio de Contenedores' (ej. 'Azure Kubernetes Service' - AKS)?",
        opciones: { A: "Es 'IaaS' (VMs).", B: "Es 'PaaS' (App Service).", C: "Es 'CaaS' (un 'orquestador' (Kubernetes) 'gestionado' para 'Contenedores' Docker).", D: "Es 'FaaS' (Serverless)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'IaaS'. (B) es 'PaaS'. (D) es 'FaaS'.",
        unidad: 5, orden: 247, subtema: "5.4 Otros Servicios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es un 'Servicio de IoT' (ej. 'Azure IoT Hub')?",
        opciones: { A: "Es un 'servicio' (PaaS) para 'conectar', 'monitorear' y 'gestionar' 'dispositivos' (sensores) 'IoT' (Internet of Things).", B: "Es un 'servicio' de 'Base de Datos' (DBaaS).", C: "Es un 'servicio' de 'Identidad' (Azure AD).", D: "Es un 'servicio' de 'Cómputo' (IaaS)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'DBaaS'. (C) es 'IDaaS'. (D) es 'IaaS'.",
        unidad: 5, orden: 248, subtema: "5.4 Otros Servicios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es un 'Servicio de IA/ML' (Inteligencia Artificial / Machine Learning)?",
        opciones: { A: "Es 'IaaS' (VMs).", B: "Es 'PaaS' (App Service).", C: "Es 'SaaS' (Gmail).", D: "Es 'PaaS/SaaS' (ej. 'Azure OpenAI Service') que 'provee' 'APIs' de 'IA' (ej. 'ChatGPT')." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es 'IaaS'. (B) es 'PaaS'. (C) es 'SaaS'.",
        unidad: 5, orden: 249, subtema: "5.4 Otros Servicios", tituloUnidad: "App con Active Directory y otros servicios"
    },
    {
        pregunta: "¿Qué es un 'Almacén de Datos' (Data Warehouse) (ej. 'Azure Synapse')?",
        opciones: { A: "Es una 'BBDD' (OLTP) para 'transacciones' (rápida).", B: "Es una 'BBDD' (OLAP) 'masiva' (Big Data) para 'análisis' (queries complejas).", C: "Es 'Almacenamiento de Blobs' (S3).", D: "Es 'Cómputo' (VMs)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'OLTP' (ej. 'RDS'). (C) es 'Blobs'. (D) es 'VMs'.",
        unidad: 5, orden: 250, subtema: "5.4 Otros Servicios", tituloUnidad: "App con Active Directory y otros servicios"
    }
];