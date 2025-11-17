// ID del curso
export const ID_EMPRENDIMIENTO_SOFTWARE = "emprendimiento-negocios-software";

// Array de preguntas
export const preguntasEmprendimientoSoftware = [
    // --- UNIDAD 1: Introducción a la planeación de negocios TI ---

    // 1.1. Emprendedurismo.
    {
        pregunta: "¿Qué es 'Emprendedurismo' (Entrepreneurship)?",
        opciones: { A: "Es 'administrar' una empresa ya 'existente' (Gerencia).", B: "Es el 'proceso' de 'diseñar', 'lanzar' y 'administrar' un 'nuevo negocio', asumiendo 'riesgos' con el fin de 'obtener ganancias'.", C: "Es 'trabajar' como 'empleado' en una 'startup'.", D: "Es 'invertir' (Capital de Riesgo) en 'ideas' de otros." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Gerencia'. (C) es 'Empleado'. (D) es 'Inversionista'.",
        unidad: 1, orden: 1, subtema: "1.1. Emprendedurismo", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es un 'Emprendedor' (Entrepreneur)?",
        opciones: { A: "Es una 'persona' que 'identifica' una 'oportunidad' y 'organiza' los 'recursos' (dinero, personas) para 'crear valor' (un negocio) asumiendo el 'riesgo'.", B: "Es un 'gerente' (Manager) que 'optimiza' un 'proceso existente'.", C: "Es un 'inversionista' (VC) que 'da dinero'.", D: "Es un 'programador' (Developer) que 'escribe código'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Gerente'. (C) es 'Inversionista'. (D) es un 'rol técnico'.",
        unidad: 1, orden: 2, subtema: "1.1. Emprendedurismo", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Cuál es la *diferencia* clave entre un 'Emprendedor' y un 'Administrador' (Gerente)?",
        opciones: { A: "No hay diferencia, son lo mismo.", B: "El 'Emprendedor' 'crea' (innovación, riesgo); el 'Administrador' 'mantiene' (optimización, control).", C: "El 'Emprendedor' 'mantiene'; el 'Administrador' 'crea'.", D: "El 'Emprendedor' 'invierte'; el 'Administrador' 'programa'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es al revés. (D) es incorrecto.",
        unidad: 1, orden: 3, subtema: "1.1. Emprendedurismo", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es una 'Startup'?",
        opciones: { A: "Es una 'empresa grande' (Corporación) (ej. Microsoft, Google).", B: "Es una 'empresa' (organización temporal) 'recién creada', diseñada para 'buscar' un 'modelo de negocio repetible' y 'escalable'.", C: "Es una 'consultora' (Consulting Firm) (que vende 'horas').", D: "Es una 'ONG' (Organización No Gubernamental)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es lo opuesto (una 'Startup' *quiere ser* (A)). (C) es un 'modelo de negocio' (no 'escalable'). (D) es 'sin fines de lucro'.",
        unidad: 1, orden: 4, subtema: "1.1. Emprendedurismo", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es 'Pivotar' (Pivot) en el emprendedurismo?",
        opciones: { A: "Es 'rendirse' (cerrar el negocio).", B: "Es 'seguir' (perseverar) con la 'misma idea' (sin cambiar).", C: "Es un 'cambio estructurado' de 'dirección' (estrategia) (ej. cambiar el 'cliente' o el 'producto') 'sin' cambiar la 'visión'.", D: "Es 'vender' el negocio." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Fracasar'. (B) es 'Perseverar'. (D) es 'Exit'.",
        unidad: 1, orden: 5, subtema: "1.1. Emprendedurismo", tituloUnidad: "Introducción a la planeación de negocios TI"
    },

    // 1.2. Proyectos con base tecnológica.
    {
        pregunta: "¿Qué es un 'Proyecto con Base Tecnológica' (PBT)?",
        opciones: { A: "Cualquier 'proyecto' (ej. 'construir una casa').", B: "Un 'proyecto' (emprendimiento) donde la 'tecnología' (ej. Software, IA, Hardware) es el 'núcleo' (core) del 'modelo de negocio'.", C: "Un 'proyecto' que 'usa' 'tecnología' (ej. 'una panadería que usa Excel').", D: "Un 'proyecto' 'sin' 'tecnología'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'genérico'. (C) es 'uso', no 'base'. (D) es falso.",
        unidad: 1, orden: 6, subtema: "1.2. Proyectos con base tecnológica", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "Un 'ejemplo' de 'Proyecto con Base Tecnológica' (PBT) es:",
        opciones: { A: "Una 'cafetería' (modelo tradicional).", B: "Una 'plataforma SaaS' (Software como Servicio) (ej. 'Netflix', 'Dropbox').", C: "Una 'consultora' (servicios).", D: "Una 'tienda de abarrotes' (retail)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A), (C) y (D) son 'tradicionales' (la 'tecnología' es 'soporte', no el 'producto').",
        unidad: 1, orden: 7, subtema: "1.2. Proyectos con base tecnológica", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué característica 'clave' (ventaja) tienen los 'PBT' (Software) sobre los 'negocios tradicionales'?",
        opciones: { A: "La 'Baja Escalabilidad' (son 'lentos' de crecer).", B: "La 'Alta Escalabilidad' (Scalability) (costo 'marginal' 'cercano a cero').", C: "El 'Alto Costo' de 'distribución' (físico).", D: "La 'Baja Innovación'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'falso' (es 'Alta'). (C) es 'falso' (la 'distribución' es 'digital' (casi 'gratis')). (D) es 'falso' (son 'alta innovación').",
        unidad: 1, orden: 8, subtema: "1.2. Proyectos con base tecnológica", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué significa 'Costo Marginal Cercano a Cero'?",
        opciones: { A: "Que 'cuesta' 'mucho' (ej. $10) 'producir' *una copia más* (ej. 'un zapato más').", B: "Que 'cuesta' 'casi nada' (ej. $0.01) 'producir' (copiar) *una copia más* (ej. 'un usuario más' de 'software').", C: "Que el 'costo total' es 'cero'.", D: "Que el 'costo inicial' (I+D) es 'cero'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Tradicional'. (C) es falso. (D) es falso (el 'costo inicial' (I+D) es 'altísimo').",
        unidad: 1, orden: 9, subtema: "1.2. Proyectos con base tecnológica", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Cuál es el 'mayor riesgo' (desventaja) de un 'PBT'?",
        opciones: { A: "El 'Riesgo de Mercado' (¿Alguien 'pagará' por esto?).", B: "El 'Riesgo Técnico' (¿Se 'puede' construir?).", C: "La 'Propiedad Intelectual' (IP) (es 'fácil' de 'copiar').", D: "Todas las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son los 'riesgos' clave.",
        unidad: 1, orden: 10, subtema: "1.2. Proyectos con base tecnológica", tituloUnidad: "Introducción a la planeación de negocios TI"
    },

    // 1.3. Análisis e investigación de mercado
    {
        pregunta: "¿Qué es un 'Análisis de Mercado' (Market Research)?",
        opciones: { A: "Es 'programar' el 'producto'.", B: "Es 'ignorar' a la 'competencia'.", C: "Es el 'proceso' de 'recopilar' y 'analizar' 'información' sobre el 'mercado', 'clientes' y 'competidores'.", D: "Es 'fijar' el 'precio' (Pricing)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Implementación'. (B) es 'mala práctica'. (D) es *resultado* de (C).",
        unidad: 1, orden: 11, subtema: "1.3. Análisis e investigación de mercado", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Cuál es el 'propósito' *principal* del 'Análisis de Mercado'?",
        opciones: { A: "'Validar' si 'existe' un 'problema real' y si 'hay suficientes clientes' (mercado) 'dispuestos a pagar' por la 'solución'.", B: "'Demostrar' que 'no hay' 'competencia'.", C: "'Demostrar' que 'no hay' 'riesgos'.", D: "'Demostrar' que 'ya sabemos' todo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es falso (siempre hay). (C) es falso. (D) es falso.",
        unidad: 1, orden: 12, subtema: "1.3. Análisis e investigación de mercado", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es 'Investigación Primaria' (Primary Research)?",
        opciones: { A: "Es 'leer' 'reportes' (ej. 'Gartner', 'INEGI') (Investigación Secundaria).", B: "Es 'obtener' 'datos' 'nuevos' (de primera mano) (ej. 'Entrevistas', 'Encuestas', 'Experimentos').", C: "Es 'más barata' que la 'Secundaria'.", D: "Es 'menos' 'relevante' que la 'Secundaria'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Secundaria'. (C) es falso (es 'más cara'). (D) es falso (es 'más relevante').",
        unidad: 1, orden: 13, subtema: "1.3. Análisis e investigación de mercado", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es 'Investigación Secundaria' (Secondary Research)?",
        opciones: { A: "Es 'hablar' con 'clientes' (Primaria).", B: "Es 'hacer' 'encuestas' (Primaria).", C: "Es 'usar' 'datos ya existentes' (ej. 'reportes' de industria, 'censos', 'artículos').", D: "Es 'más cara' que la 'Primaria'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Primaria'. (B) es 'Primaria'. (D) es falso (es 'más barata').",
        unidad: 1, orden: 14, subtema: "1.3. Análisis e investigación de mercado", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es el 'Mercado Meta' (Target Market)?",
        opciones: { A: "Es 'todo' el 'mundo'.", B: "Es el 'segmento' (grupo) 'específico' de 'clientes' al que 'apunta' el 'producto'.", C: "Es la 'competencia'.", D: "Es el 'precio'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Mercado Total'. (C) es 'Competencia'. (D) es 'Precio'.",
        unidad: 1, orden: 15, subtema: "1.3. Análisis e investigación de mercado", tituloUnidad: "Introducción a la planeación de negocios TI"
    },

    // 1.4. Análisis de viabilidad
    {
        pregunta: "¿Qué es el 'Análisis de Viabilidad' (Viability Analysis)?",
        opciones: { A: "Es 'programar' el 'producto'.", B: "Es 'probar' el 'producto'.", C: "Es 'evaluar' si el 'negocio' (idea) 'tiene sentido' (es 'factible' y 'rentable').", D: "Es 'ignorar' los 'riesgos'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Implementación'. (B) es 'Testing'. (D) es mala práctica.",
        unidad: 1, orden: 16, subtema: "1.4. Análisis de viabilidad", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es la 'Viabilidad Técnica' (o Factibilidad)?",
        opciones: { A: "Es 'si el proyecto *vale la pena* (ROI)' (Económica).", B: "Es 'si el proyecto *se puede construir* (factible) con la 'tecnología' y 'habilidad' actual'.", C: "Es 'si el proyecto *será usado*' (Operacional).", D: "Es 'si el proyecto es 'legal'' (Legal)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es Económica. (C) es Operacional. (D) es Legal.",
        unidad: 1, orden: 17, subtema: "1.4. Análisis de viabilidad", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es la 'Viabilidad Económica'?",
        opciones: { A: "Es 'si el proyecto *vale la pena*' (Análisis Costo-Beneficio, ROI).", B: "Es 'si el proyecto *se puede construir*' (Técnica).", C: "Es 'si el proyecto *será usado*' (Operacional).", D: "Es 'si el proyecto es 'legal'' (Legal)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es Técnica. (C) es Operacional. (D) es Legal.",
        unidad: 1, orden: 18, subtema: "1.4. Análisis de viabilidad", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "¿Qué es la 'Viabilidad de Mercado' (Market Viability)?",
        opciones: { A: "Es 'si *se puede* construir' (Técnica).", B: "Es 'si *vale la pena* (ROI)' (Económica).", C: "Es 'si *existe* un 'mercado' (clientes) 'dispuesto a pagar' (Anal. de Mercado).", D: "Es 'si *es legal*' (Legal)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es Técnica. (B) es Económica. (D) es Legal.",
        unidad: 1, orden: 19, subtema: "1.4. Análisis de viabilidad", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    {
        pregunta: "El 'Análisis de Viabilidad' es un 'documento' *clave* en la 'Fase de...'",
        opciones: { A: "Inicio' (Initiation) (para 'decidir' si 'continuar' (Go/No-Go)).", B: "Ejecución' (Execution).", C: "Cierre' (Closing).", D: "Mantenimiento' (Maintenance)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'muy tarde'.",
        unidad: 1, orden: 20, subtema: "1.4. Análisis de viabilidad", tituloUnidad: "Introducción a la planeación de negocios TI"
    },
    // --- UNIDAD 2: Estimación de costos ---

    // 2.1. Análisis de costos.
    {
        pregunta: "¿Qué es el 'Análisis de Costos'?",
        opciones: { A: "Es 'ignorar' los 'costos' para 'innovar' más rápido.", B: "Es el 'proceso' de 'identificar', 'clasificar' y 'evaluar' *todos* los 'costos' (gastos) 'asociados' a un 'proyecto' o 'negocio'.", C: "Es 'solo' 'sumar' los 'salarios' del 'equipo'.", D: "Es 'solo' 'calcular' el 'precio de venta'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'mala gestión'. (C) es 'incompleto' (falta hardware, software, indirectos). (D) es 'Precio' (que *depende* de (B)).",
        unidad: 2, orden: 21, subtema: "2.1. Análisis de costos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Cuál es la 'diferencia' entre 'Costo' y 'Gasto'?",
        opciones: { A: "No hay diferencia, son sinónimos.", B: "'Costo' es la 'inversión' (ej. comprar un servidor); 'Gasto' es el 'desembolso' (ej. pagar la luz).", C: "'Costo' es 'dinero'; 'Gasto' es 'tiempo'.", D: "'Costo' es 'variable'; 'Gasto' es 'fijo'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es falso. (D) es falso (ambos pueden ser fijos o variables).",
        unidad: 2, orden: 22, subtema: "2.1. Análisis de costos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es un 'Costo Fijo' (Fixed Cost)?",
        opciones: { A: "Un costo que 'cambia' (varía) con la 'producción' (ej. 'hosting' por uso).", B: "Un costo que 'permanece constante' (no cambia) 'independientemente' de la 'producción' (ej. 'renta' de la oficina).", C: "Un costo que 'solo' se paga 'una vez' (CapEx).", D: "Un costo que 'solo' se paga 'mensual' (OpEx)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Costo Variable'. (C) es 'CapEx'. (D) es 'OpEx'.",
        unidad: 2, orden: 23, subtema: "2.1. Análisis de costos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es un 'Costo Variable' (Variable Cost)?",
        opciones: { A: "Un costo que 'cambia' (varía) 'directamente' con la 'producción' (ej. 'costo de servidor cloud' por 'usuario activo').", B: "Un costo que 'permanece constante' (no cambia) (ej. 'renta').", C: "Un costo 'directo'.", D: "Un costo 'indirecto'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Costo Fijo'. (C) y (D) son 'otra clasificación'.",
        unidad: 2, orden: 24, subtema: "2.1. Análisis de costos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es un 'Costo Hundido' (Sunk Cost)?",
        opciones: { A: "Un 'costo futuro' (que se 'espera' pagar).", B: "Un 'costo' que 'ya se pagó' (pasado) y 'no se puede recuperar'.", C: "Un 'costo variable' (que 'flota').", D: "Un 'costo de oportunidad'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (La 'regla' es: los 'Costos Hundidos' *no* deben 'influir' en 'decisiones futuras'). (A) es 'Costo Futuro'. (C) es 'Variable'. (D) es 'Oportunidad'.",
        unidad: 2, orden: 25, subtema: "2.1. Análisis de costos", tituloUnidad: "Estimación de costos"
    },

    // 2.2. Proyectos de inversión
    {
        pregunta: "¿Qué es un 'Proyecto de Inversión'?",
        opciones: { A: "Es 'gastar' dinero 'hoy' (Inversión) con la 'expectativa' de 'recibir' 'beneficios' (ganancias) en el 'futuro'.", B: "Es 'gastar' dinero 'hoy' (Gasto Operativo) 'sin' 'expectativa' de 'retorno'.", C: "Es 'ahorrar' dinero.", D: "Es 'pedir' dinero (Deuda)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Gasto'. (C) es 'Ahorro'. (D) es 'Financiamiento'.",
        unidad: 2, orden: 26, subtema: "2.2. Proyectos de inversión", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "En un 'Proyecto de Inversión' (ej. crear un 'nuevo software'), ¿qué es el 'Flujo de Caja' (Cash Flow)?",
        opciones: { A: "Es 'solo' el 'dinero que entra' (Ingresos).", B: "Es 'solo' el 'dinero que sale' (Egresos/Inversión).", C: "Es la 'diferencia' ('Ingresos' - 'Egresos') en 'cada periodo' (ej. Año 1, Año 2...).", D: "Es el 'costo hundido' (Sunk Cost)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Ingresos'. (B) es 'Egresos'. (D) es 'Hundido'.",
        unidad: 2, orden: 27, subtema: "2.2. Proyectos de inversión", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es la 'Tasa Interna de Retorno' (TIR o IRR)?",
        opciones: { A: "Es la 'tasa de interés' (porcentaje) a la cual el 'Valor Actual Neto' (VAN) es 'igual a cero'.", B: "Es la 'tasa de interés' (porcentaje) que 'paga' el 'banco'.", C: "Es la 'tasa de inflación'.", D: "Es el 'Valor Actual Neto' (VAN) (en '$')." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'Tasa Pasiva'. (C) es 'Inflación'. (D) es 'VAN'.",
        unidad: 2, orden: 28, subtema: "2.2. Proyectos de inversión", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "Un 'proyecto de inversión' se 'acepta' (es viable) si su 'TIR' (Tasa Interna de Retorno) es:",
        opciones: { A: "Mayor' que la 'Tasa de Oportunidad' (TMAR/WACC).", B: "Menor' que la 'Tasa de Oportunidad'.", C: "Igual' a 'cero'.", D: "Negativa'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Rechazar'. (C) es 'Indiferente' (vs VAN=0). (D) es 'Rechazar'.",
        unidad: 2, orden: 29, subtema: "2.2. Proyectos de inversión", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es el 'Valor Actual Neto' (VAN o VPN)?",
        opciones: { A: "Es 'sumar' todos los 'flujos futuros' (sin descontar).", B: "Es 'traer' (descontar) todos los 'flujos futuros' al 'presente' (Valor Presente) y 'restar' la 'inversión inicial'.", C: "Es la 'TIR' (porcentaje).", D: "Es el 'Periodo de Recuperación' (tiempo)." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (A) es 'falso' (ignora el 'valor del dinero en el tiempo'). (C) es 'TIR'. (D) es 'Payback'.",
        unidad: 2, orden: 30, subtema: "2.2. Proyectos de inversión", tituloUnidad: "Estimación de costos"
    },

    // 2.3. Análisis de causas – efectos
    {
        pregunta: "¿Qué es un 'Análisis de Causa-Efecto'?",
        opciones: { A: "Es una 'herramienta' (ej. Ishikawa) para 'explorar' las 'causas' (inputs) que 'generan' un 'efecto' (output/problema).", B: "Es una 'herramienta' (Gantt) para 'calendarizar'.", C: "Es una 'herramienta' (WBS) para 'definir alcance'.", D: "Es una 'herramienta' (TIR) para 'finanzas'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Gantt'. (C) es 'WBS'. (D) es 'TIR'.",
        unidad: 2, orden: 31, subtema: "2.3. Análisis de causas – efectos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué 'otro nombre' recibe el 'Diagrama de Causa-Efecto'?",
        opciones: { A: "Diagrama de 'Ishikawa' o 'Espina de Pescado' (Fishbone).", B: "Diagrama de 'Pareto' (80/20).", C: "Diagrama de 'Gantt' (Tiempo).", D: "Diagrama de 'Flujo' (Proceso)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Priorización'. (C) es 'Cronograma'. (D) es 'Flujo'.",
        unidad: 2, orden: 32, subtema: "2.3. Análisis de causas – efectos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "En el 'Diagrama de Ishikawa', el 'Efecto' (problema) se coloca en...",
        opciones: { A: "La 'cabeza' del 'pescado'.", B: "Las 'espinas' (causas).", C: "La 'cola' del 'pescado'.", D: "Fuera' del 'pescado'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) son las 'Causas'. (C) y (D) son 'incorrectos'.",
        unidad: 2, orden: 33, subtema: "2.3. Análisis de causas – efectos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "En el 'Diagrama de Ishikawa', las 'espinas' (causas) se 'agrupan' (tradicionalmente) en las '6 M' (Manufactura). ¿Cuáles son?",
        opciones: { A: "Método, Mano de Obra, Material, Maquinaria, Medición, Medio Ambiente.", B: "Costo, Tiempo, Alcance, Calidad, Riesgo, Recursos.", C: "Inicio, Plan, Ejecución, Control, Cierre.", D: "IaaS, PaaS, SaaS, FaaS, CaaS, DBaaS." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) son 'Áreas PM'. (C) son 'Fases PM'. (D) son 'Cloud'.",
        unidad: 2, orden: 34, subtema: "2.3. Análisis de causas – efectos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué 'técnica' se usa 'conjuntamente' con 'Ishikawa' para 'profundizar' en la 'causa raíz'?",
        opciones: { A: "Los '5 Porqués' (5 Whys).", B: "Los '3 Puntos' (PERT).", C: "Los '2 Factores' (Herzberg).", D: "El 'Balanceador' (Load Balancer)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Estimación'. (C) es 'Motivación'. (D) es 'Redes'.",
        unidad: 2, orden: 35, subtema: "2.3. Análisis de causas – efectos", tituloUnidad: "Estimación de costos"
    },

    // 2.4. Cálculo de intereses simples y compuestos, tasa, periodo, monto y capital.
    {
        pregunta: "¿Qué es el 'Interés Simple'?",
        opciones: { A: "El 'interés' se 'calcula' *solo* sobre el 'Capital Inicial'.", B: "El 'interés' se 'calcula' sobre el 'Capital' *más* el 'Interés Acumulado' (se 'reinvierte').", C: "El 'interés' es 'cero'.", D: "El 'interés' es 'variable'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Interés Compuesto'. (C) y (D) son falsos.",
        unidad: 2, orden: 36, subtema: "2.4 Intereses (Simples/Compuestos)", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es el 'Interés Compuesto'?",
        opciones: { A: "El 'interés' se 'calcula' *solo* sobre el 'Capital Inicial'.", B: "El 'interés' se 'calcula' sobre el 'Capital' *más* el 'Interés Acumulado' (se 'capitaliza'/'reinvierte').", C: "El 'interés' es 'cero'.", D: "El 'interés' es 'simple'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Interés Simple'. (C) y (D) son falsos.",
        unidad: 2, orden: 37, subtema: "2.4 Intereses (Simples/Compuestos)", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "En la fórmula de 'Monto' (Futuro) `M = C * (1 + i * n)`, ¿qué tipo de 'interés' es?",
        opciones: { A: "Interés Simple.", B: "Interés Compuesto.", C: "Interés Cero.", D: "Interés Negativo." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es `M = C * (1 + i) ^ n`. (C) y (D) son incorrectos.",
        unidad: 2, orden: 38, subtema: "2.4 Intereses (Simples/Compuestos)", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "En la fórmula de 'Monto' (Futuro) `M = C * (1 + i) ^ n`, ¿qué tipo de 'interés' es?",
        opciones: { A: "Interés Simple.", B: "Interés Compuesto.", C: "Interés Cero.", D: "Interés Negativo." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es `M = C * (1 + i * n)`. (C) y (D) son incorrectos.",
        unidad: 2, orden: 39, subtema: "2.4 Intereses (Simples/Compuestos)", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "La 'Tasa' (i) y el 'Periodo' (n) deben estar en la *misma* 'unidad de tiempo' (ej. Tasa 'anual', Periodo 'años').",
        opciones: { A: "Verdadero.", B: "Falso, la Tasa es 'anual' y el Periodo 'mensual'.", C: "Falso, la Tasa es 'mensual' y el Periodo 'anual'.", D: "Falso, no importa." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) requieren 'conversión'. (D) es falso.",
        unidad: 2, orden: 40, subtema: "2.4 Intereses (Simples/Compuestos)", tituloUnidad: "Estimación de costos"
    },

    // 2.5. Anualidades.
    {
        pregunta: "¿Qué es una 'Anualidad' (Annuity)?",
        opciones: { A: "Es un 'pago único' (ej. $1000 hoy).", B: "Es una 'serie' de 'pagos iguales' (Renta) realizados a 'intervalos de tiempo iguales'.", C: "Es un 'interés' (Tasa).", D: "Es un 'capital' (Monto)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Pago Único'. (C) es 'Tasa'. (D) es 'Monto'.",
        unidad: 2, orden: 41, subtema: "2.5. Anualidades", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es una 'Anualidad Ordinaria' (o Vencida)?",
        opciones: { A: "El 'pago' (Renta) se 'realiza' al 'final' de 'cada periodo'.", B: "El 'pago' (Renta) se 'realiza' al 'inicio' de 'cada periodo'.", C: "El 'pago' (Renta) se 'realiza' 'solo una vez'.", D: "El 'pago' (Renta) se 'realiza' 'nunca'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Anualidad Anticipada'. (C) es 'Pago Único'. (D) es falso.",
        unidad: 2, orden: 42, subtema: "2.5. Anualidades", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es una 'Anualidad Anticipada' (Annuity Due)?",
        opciones: { A: "El 'pago' (Renta) se 'realiza' al 'final' de 'cada periodo'.", B: "El 'pago' (Renta) se 'realiza' al 'inicio' de 'cada periodo'.", C: "El 'pago' (Renta) se 'realiza' 'solo una vez'.", D: "El 'pago' (Renta) se 'realiza' 'nunca'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Anualidad Ordinaria'. (C) es 'Pago Único'. (D) es falso.",
        unidad: 2, orden: 43, subtema: "2.5. Anualidades", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'Valor Futuro' (Monto) de una 'Anualidad' es:",
        opciones: { A: "El 'valor' (total) de los 'pagos' (Rentas) en el 'presente' (Hoy).", B: "El 'valor' (total) de los 'pagos' (Rentas) en el 'futuro' (en la 'fecha del último pago').", C: "El 'valor' de 'un solo' pago.", D: "El 'costo' de la 'inversión'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Valor Presente'. (C) es 'Renta'. (D) es 'Capital'.",
        unidad: 2, orden: 44, subtema: "2.5. Anualidades", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'Valor Presente' (Capital) de una 'Anualidad' es:",
        opciones: { A: "El 'valor' (total) de los 'pagos' (Rentas) en el 'futuro'.", B: "El 'valor' (equivalente) de *todos* los 'pagos' (Rentas) 'futuros' en el 'día de hoy' (Presente).", C: "El 'valor' de 'un solo' pago.", D: "El 'costo' de la 'inversión'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Valor Futuro'. (C) es 'Renta'. (D) es 'Capital' (pero (B) es la 'definición').",
        unidad: 2, orden: 45, subtema: "2.5. Anualidades", tituloUnidad: "Estimación de costos"
    },

    // 2.6. Punto de equilibrio.
    {
        pregunta: "¿Qué es el 'Punto de Equilibrio' (Break-Even Point)?",
        opciones: { A: "Es el 'punto' donde la 'Ganancia' (Profit) es 'máxima'.", B: "Es el 'punto' donde la 'Pérdida' (Loss) es 'máxima'.", C: "Es el 'punto' (unidades o pesos) donde los 'Ingresos Totales' son 'iguales' a los 'Costos Totales' (Ganancia = 0).", D: "Es el 'punto' donde los 'Costos Fijos' son 'cero'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Optimización'. (B) es 'Cierre'. (D) es 'falso'.",
        unidad: 2, orden: 46, subtema: "2.6. Punto de equilibrio", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "Si 'vendes' *por encima* del 'Punto de Equilibrio', la empresa...",
        opciones: { A: "Tiene 'Ganancias' (Profit).", B: "Tiene 'Pérdidas' (Loss).", C: "Está 'en equilibrio' (Break-Even).", D: "Debe 'cerrar'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'por debajo'. (C) es 'en el punto'. (D) es 'falso'.",
        unidad: 2, orden: 47, subtema: "2.6. Punto de equilibrio", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "Si 'vendes' *por debajo* del 'Punto de Equilibrio', la empresa...",
        opciones: { A: "Tiene 'Ganancias' (Profit).", B: "Tiene 'Pérdidas' (Loss).", C: "Está 'en equilibrio' (Break-Even).", D: "Debe 'innovar'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'por encima'. (C) es 'en el punto'. (D) es 'falso'.",
        unidad: 2, orden: 48, subtema: "2.6. Punto de equilibrio", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es el 'Margen de Contribución' (Contribution Margin)?",
        opciones: { A: "Es 'Precio de Venta' (P) *menos* 'Costo Variable Unitario' (CVU).", B: "Es 'Precio de Venta' (P) *menos* 'Costo Fijo' (CF).", C: "Es 'Costo Fijo' (CF) *más* 'Costo Variable' (CV).", D: "Es 'Ingresos Totales' (IT)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'incorrecto'. (C) es 'Costo Total'. (D) es 'Ingresos'.",
        unidad: 2, orden: 49, subtema: "2.6. Punto de equilibrio", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Cuál es la 'fórmula' del 'Punto de Equilibrio' *en Unidades*?",
        opciones: { A: "Costos Fijos / Costos Variables.", B: "Costos Fijos / (Precio de Venta - Costo Variable Unitario).", C: "Costos Variables / (Precio de Venta - Costo Fijo).", D: "Precio de Venta / Costos Fijos." },
        respuesta_correcta: "B",
        dificultad: "Difícil",
        explicacion: "Correcto (B). (Punto Equilibrio = Costos Fijos / Margen de Contribución). (A), (C) y (D) son 'incorrectos'.",
        unidad: 2, orden: 50, subtema: "2.6. Punto de equilibrio", tituloUnidad: "Estimación de costos"
    },

    // 2.7. Depreciaciones.
    {
        pregunta: "¿Qué es la 'Depreciación' (Depreciation)?",
        opciones: { A: "Es la 'pérdida de valor' (costo/gasto) de un 'activo fijo' (ej. 'servidor', 'computadora') a lo 'largo del tiempo' (vida útil).", B: "Es la 'ganancia de valor' (apreciación) de un 'activo'.", C: "Es el 'costo' de 'comprar' el 'activo' (CapEx).", D: "Es el 'costo' de 'mantener' el 'activo' (OpEx)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Apreciación'. (C) es 'CapEx'. (D) es 'Mantenimiento'.",
        unidad: 2, orden: 51, subtema: "2.7. Depreciaciones", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿El 'Software' (desarrollado o comprado) se 'deprecia' (Amortiza)?",
        opciones: { A: "Sí (se 'amortiza', que es la 'depreciación' de 'activos intangibles').", B: "No, el software es 'eterno' (nunca pierde valor).", C: "No, el software 'no es' un 'activo'.", D: "No, el software 'aumenta' de valor (se 'aprecia')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'falso' (es 'Intangible'). (D) es 'falso'.",
        unidad: 2, orden: 52, subtema: "2.7. Depreciaciones", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es el 'Método de Depreciación en Línea Recta' (Straight-Line)?",
        opciones: { A: "Se 'deprecia' 'más' al 'inicio' (Acelerada).", B: "Se 'deprecia' 'más' al 'final'.", C: "Se 'deprecia' la 'misma cantidad' (fija) 'cada año'.", D: "No se 'deprecia'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Acelerada'. (B) es 'falso'. (D) es 'falso'.",
        unidad: 2, orden: 53, subtema: "2.7. Depreciaciones", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es el 'Valor de Rescate' (Salvage Value) o 'Valor Residual'?",
        opciones: { A: "Es el 'valor' (estimado) del 'activo' al 'final' de su 'vida útil'.", B: "Es el 'costo inicial' (compra).", C: "Es la 'depreciación' (gasto) 'anual'.", D: "Es el 'valor' 'actual' (en libros)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Costo Inicial'. (C) es 'Gasto Anual'. (D) es 'Valor en Libros'.",
        unidad: 2, orden: 54, subtema: "2.7. Depreciaciones", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "Fórmula de 'Línea Recta': (Costo Inicial - Valor de Rescate) / Vida Útil.",
        opciones: { A: "Verdadero.", B: "Falso, es (Costo + Rescate) / Vida.", C: "Falso, es (Costo * Vida) / Rescate.", D: "Falso, es (Rescate - Costo) * Vida." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'falsos'.",
        unidad: 2, orden: 55, subtema: "2.7. Depreciaciones", tituloUnidad: "Estimación de costos"
    },

    // 2.8. Análisis económico para el retiro y reposición de bienes.
    {
        pregunta: "¿Qué es el 'Análisis de Retiro y Reposición' (Retirement and Replacement)?",
        opciones: { A: "Es 'decidir' 'cuándo' 'reemplazar' un 'activo viejo' (Defensor) por un 'activo nuevo' (Retador).", B: "Es 'decidir' 'cuándo' 'contratar' (Recursos Humanos).", C: "Es 'decidir' 'cuándo' 'retirarse' (Jubilación).", D: "Es 'decidir' 'cuándo' 'pagar' (Flujo de Caja)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incorrectos'.",
        unidad: 2, orden: 56, subtema: "2.8 Retiro y reposición de bienes", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "En el 'Análisis de Reposición', ¿qué 'costo' *no* es 'relevante'?",
        opciones: { A: "El 'Costo Hundido' (Sunk Cost) (ej. 'lo que pagué' por el 'activo viejo').", B: "El 'Costo de Oportunidad' (ej. 'valor de reventa' del 'activo viejo').", C: "El 'Costo de Operación' (ej. 'mantenimiento') del 'activo viejo'.", D: "El 'Costo' (compra) del 'activo nuevo'." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B), (C) y (D) *sí* son 'relevantes' para la 'decisión futura'.",
        unidad: 2, orden: 57, subtema: "2.8 Retiro y reposición de bienes", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Cuándo se 'recomienda' 'reponer' (reemplazar) un 'activo'?",
        opciones: { A: "Cuando el 'costo de operación' (mantenimiento) del 'activo viejo' es 'muy bajo'.", B: "Cuando el 'costo total' (Anualizado) del 'activo nuevo' es 'menor' que el 'costo total' (Anualizado) de 'mantener' el 'activo viejo'.", C: "Cuando el 'activo nuevo' es 'más bonito' (Estética).", D: "Nunca." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'falso' (es 'muy alto'). (C) es 'falso'. (D) es 'falso'.",
        unidad: 2, orden: 58, subtema: "2.8 Retiro y reposición de bienes", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es la 'Obsolescencia Tecnológica'?",
        opciones: { A: "Es un 'factor' (causa) de 'reposición' (ej. 'un servidor viejo ya no corre el software nuevo').", B: "Es 'comprar' 'tecnología nueva' (Innovación).", C: "Es 'ignorar' la 'tecnología'.", D: "Es 'vender' 'tecnología'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incorrectos'.",
        unidad: 2, orden: 59, subtema: "2.8 Retiro y reposición de bienes", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'Análisis de Reposición' 'compara' los 'Costos Futuros' (Costos Relevantes) de las 'alternativas'.",
        opciones: { A: "Verdadero.", B: "Falso, compara los 'Costos Pasados' (Costos Hundidos).", C: "Falso, compara 'solo' el 'precio de compra'.", D: "Falso, compara 'solo' el 'mantenimiento'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso' (Hundidos no son relevantes). (C) es 'incompleto'. (D) es 'incompleto'.",
        unidad: 2, orden: 60, subtema: "2.8 Retiro y reposición de bienes", tituloUnidad: "Estimación de costos"
    },

    // 2.9. Evaluación de alternativas de solución.
    {
        pregunta: "¿Qué es la 'Evaluación de Alternativas de Solución'?",
        opciones: { A: "Es 'elegir' la 'primera' solución (sin comparar).", B: "Es 'comparar' (cuantitativa y cualitativamente) 'múltiples opciones' (ej. 'Comprar vs Rentar', 'Proyecto A vs B') para 'elegir' la 'mejor'.", C: "Es 'ignorar' las 'alternativas'.", D: "Es 'implementar' 'todas' las 'alternativas'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'mala práctica'. (C) es 'mala práctica'. (D) es 'imposible'.",
        unidad: 2, orden: 61, subtema: "2.9 Evaluación de alternativas", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué 'técnica' (financiera) se usa para 'evaluar' (comparar) 'alternativas'?",
        opciones: { A: "'VAN' (Valor Actual Neto) y 'TIR' (Tasa Interna de Retorno).", B: "'WBS' (Estructura de Desglose del Trabajo).", C: "'Gantt' (Cronograma).", D: "'RACI' (Matriz de Roles)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Alcance'. (C) es 'Tiempo'. (D) es 'Recursos'.",
        unidad: 2, orden: 62, subtema: "2.9 Evaluación de alternativas", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "Si 'Alternativa A' tiene 'VAN' = $10,000 y 'Alternativa B' tiene 'VAN' = $12,000, ¿cuál se 'elige'?",
        opciones: { A: "'A' (menor VAN).", B: "'B' (mayor VAN).", C: "Cualquiera (son iguales).", D: "Ninguna (ambas son positivas)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'falso'. (C) es 'falso'. (D) es 'falso'.",
        unidad: 2, orden: 63, subtema: "2.9 Evaluación de alternativas", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "Si 'Alternativa A' tiene 'TIR' = 15% y 'Alternativa B' tiene 'TIR' = 12% (y la 'TMAR' es 10%), ¿cuál se 'elige'?",
        opciones: { A: "'A' (mayor TIR).", B: "'B' (menor TIR).", C: "Cualquiera (ambas son > 10%).", D: "Ninguna (ambas son > 10%)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'falso' (se elige la 'mejor'). (D) es 'falso'.",
        unidad: 2, orden: 64, subtema: "2.9 Evaluación de alternativas", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "Un 'Modelo Ponderado' (Weighted Scoring Model) es una 'técnica' de 'evaluación' que 'considera' 'múltiples criterios' (ej. 'Costo', 'Riesgo', 'Estrategia').",
        opciones: { A: "Verdadero.", B: "Falso, solo considera 'Costo'.", C: "Falso, solo considera 'Riesgo'.", D: "Falso, solo considera 'Estrategia'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son 'falsos' (incompletos).",
        unidad: 2, orden: 65, subtema: "2.9 Evaluación de alternativas", tituloUnidad: "Estimación de costos"
    },

    // 2.10. Inversión y costo operativo.
    {
        pregunta: "¿Qué es 'Inversión' (CapEx - Gasto de Capital)?",
        opciones: { A: "Es el 'costo' (pago 'único' / 'inicial') para 'adquirir' o 'crear' un 'activo' (ej. 'comprar' un servidor, 'desarrollar' el software).", B: "Es el 'costo' (pago 'recurrente') para 'mantener' y 'operar' el 'activo' (OpEx).", C: "Es la 'ganancia' (ROI).", D: "Es el 'tiempo' (Duración)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'OpEx'. (C) es 'ROI'. (D) es 'Tiempo'.",
        unidad: 2, orden: 66, subtema: "2.10. Inversión y costo operativo", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es 'Costo Operativo' (OpEx - Gasto Operativo)?",
        opciones: { A: "Es el 'costo' (pago 'único' / 'inicial') para 'adquirir' (CapEx).", B: "Es el 'costo' (pago 'recurrente') para 'mantener' y 'operar' el 'activo' (ej. 'renta' de servidor, 'luz', 'mantenimiento').", C: "Es la 'ganancia' (ROI).", D: "Es el 'tiempo' (Duración)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'CapEx'. (C) es 'ROI'. (D) es 'Tiempo'.",
        unidad: 2, orden: 67, subtema: "2.10. Inversión y costo operativo", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'Cómputo Tradicional' (On-Premise) es 'Alto' en...",
        opciones: { A: "CapEx (Inversión) y OpEx (Mantenimiento).", B: "CapEx (Inversión) y Bajo en OpEx (Mantenimiento).", C: "Bajo en CapEx (Inversión) y Alto en OpEx (Mantenimiento).", D: "Bajo en CapEx (Inversión) y Bajo en OpEx (Mantenimiento)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso' (OpEx es 'alto'). (C) es 'Cloud'. (D) es 'falso'.",
        unidad: 2, orden: 68, subtema: "2.10. Inversión y costo operativo", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'Cómputo en la Nube' (Cloud) es 'Bajo' (Cero) en...",
        opciones: { A: "CapEx (Inversión) y Alto en OpEx (Renta).", B: "CapEx (Inversión) y Bajo en OpEx (Renta).", C: "Alto en CapEx (Inversión) y Alto en OpEx (Renta).", D: "Alto en CapEx (Inversión) y Bajo en OpEx (Renta)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'On-Premise'. (D) es 'On-Premise' (Falso).",
        unidad: 2, orden: 69, subtema: "2.10. Inversión y costo operativo", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es el 'TCO' (Total Cost of Ownership - Costo Total de Propiedad)?",
        opciones: { A: "Es 'solo' el 'costo de inversión' (CapEx).", B: "Es 'solo' el 'costo operativo' (OpEx).", C: "Es la 'suma' de 'CapEx' (Inversión) *más* 'OpEx' (Operación) a 'largo plazo'.", D: "Es la 'ganancia' (ROI)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'CapEx'. (B) es 'OpEx'. (D) es 'ROI'.",
        unidad: 2, orden: 70, subtema: "2.10. Inversión y costo operativo", tituloUnidad: "Estimación de costos"
    },

    // 2.11. Formulación de diagnósticos y pronósticos.
    {
        pregunta: "¿Qué es un 'Diagnóstico' (Diagnosis) en la gestión de proyectos?",
        opciones: { A: "Es 'predecir' el 'futuro' (Pronóstico).", B: "Es 'analizar' (evaluar) el 'estado actual' (ej. 'SPI=0.8') para 'identificar' un 'problema' (ej. 'vamos atrasados').", C: "Es 'crear' el 'plan' (Planificación).", D: "Es 'ignorar' el 'estado'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Pronóstico'. (C) es 'Planificación'. (D) es 'mala gestión'.",
        unidad: 2, orden: 71, subtema: "2.11. Diagnósticos y pronósticos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es un 'Pronóstico' (Forecast)?",
        opciones: { A: "Es 'analizar' el 'estado actual' (Diagnóstico).", B: "Es 'predecir' (estimar) el 'estado futuro' (ej. 'si seguimos así, terminaremos 2 meses tarde').", C: "Es 'crear' el 'plan' (Planificación).", D: "Es 'ignorar' el 'futuro'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Diagnóstico'. (C) es 'Planificación'. (D) es 'mala gestión'.",
        unidad: 2, orden: 72, subtema: "2.11. Diagnósticos y pronósticos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'Diagnóstico' se 'basa' en el 'Monitoreo' (datos reales).",
        opciones: { A: "Verdadero.", B: "Falso, se basa en 'adivinanzas' (guesses).", C: "Falso, se basa en 'pronósticos'.", D: "Falso, se basa en 'planes'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 73, subtema: "2.11. Diagnósticos y pronósticos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'Pronóstico' se 'basa' en el 'Diagnóstico' (datos reales) y 'proyecta' hacia el 'futuro'.",
        opciones: { A: "Verdadero.", B: "Falso, se basa en 'adivinanzas'.", C: "Falso, se basa en 'planes'.", D: "Falso, es 'lo mismo' que el 'Diagnóstico'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 2, orden: 74, subtema: "2.11. Diagnósticos y pronósticos", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "El 'EAC' (Estimate at Completion) (en EVM) es un 'Pronóstico' (Forecast) del 'Costo Total Final'.",
        opciones: { A: "Verdadero.", B: "Falso, es un 'Diagnóstico'.", C: "Falso, es un 'Plan'.", D: "Falso, es un 'Costo Hundido'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'CV'/'CPI'. (C) es 'BAC'. (D) es 'Sunk Cost'.",
        unidad: 2, orden: 75, subtema: "2.11. Diagnósticos y pronósticos", tituloUnidad: "Estimación de costos"
    },

    // 2.12. Lidiando con la incertidumbre y la ambigüedad.
    {
        pregunta: "¿Qué es la 'Incertidumbre' (Uncertainty) en la estimación?",
        opciones: { A: "Es la 'falta de información' (duda) sobre 'algo' (ej. 'Alcance', 'Tecnología').", B: "Es la 'certeza' (100% seguro).", C: "Es un 'bug' (defecto).", D: "Es un 'costo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es lo opuesto. (C) es 'defecto'. (D) es 'costo'.",
        unidad: 2, orden: 76, subtema: "2.12. Incertidumbre y ambigüedad", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué es la 'Ambigüedad' (Ambiguity) en la estimación?",
        opciones: { A: "Es 'algo' que 'se puede interpretar' de 'múltiples maneras' (ej. 'rápido').", B: "Es 'algo' 'claro' y 'preciso' (ej. '< 2 segundos').", C: "Es 'algo' 'caro'.", D: "Es 'algo' 'rápido'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'No Ambiguo'. (C) y (D) son 'costo'/'tiempo'.",
        unidad: 2, orden: 77, subtema: "2.12. Incertidumbre y ambigüedad", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Cuándo es *mayor* la 'Incertidumbre' (y 'Ambigüedad') en un proyecto?",
        opciones: { A: "Al 'inicio' (Fase de Planificación).", B: "Al 'final' (Fase de Cierre).", C: "A la 'mitad' (Ejecución).", D: "Nunca." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (Es el 'Cono de la Incertidumbre'). (B) es 'menor'. (C) es 'media'. (D) es 'falso'.",
        unidad: 2, orden: 78, subtema: "2.12. Incertidumbre y ambigüedad", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué 'técnica' de 'estimación' se usa para 'lidiar' (manejar) la 'incertidumbre'?",
        opciones: { A: "Estimación de 'Rango' (Range) o 'Tres Puntos' (PERT).", B: "Estimación de 'Punto Único' (Single Point) (ej. 'tardará 5 días').", C: "Ignorar' la incertidumbre.", D: "Adivinar' (Guessing)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falsa precisión'. (C) y (D) son 'mala práctica'.",
        unidad: 2, orden: 79, subtema: "2.12. Incertidumbre y ambigüedad", tituloUnidad: "Estimación de costos"
    },
    {
        pregunta: "¿Qué 'modelo de desarrollo' (SDLC) es 'mejor' para 'lidiar' con 'alta incertidumbre' y 'ambigüedad' (proyectos de software)?",
        opciones: { A: "'Ágil' (Agile / Scrum) (Iterativo, Adaptativo).", B: "'Cascada' (Waterfall) (Predictivo, Rígido).", C: "'Modelo en V' (V-Model).", D: "Ninguno." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) 'asumen' (falsamente) 'baja incertidumbre'. (D) es 'falso'.",
        unidad: 2, orden: 80, subtema: "2.12. Incertidumbre y ambigüedad", tituloUnidad: "Estimación de costos"
    },
    // --- UNIDAD 3: Gestión de negocios TI ---

    // 3.1. Modelos para la gestión de negocios
    {
        pregunta: "¿Qué es un 'Modelo de Negocio' (Business Model)?",
        opciones: { A: "Es el 'Plan Financiero' (Presupuesto).", B: "Es el 'Plan de Marketing' (Publicidad).", C: "Es la 'descripción' (lógica) de 'cómo' una 'empresa' 'crea', 'entrega' y 'captura' 'valor'.", D: "Es el 'Software' (Producto)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Finanzas'. (B) es 'Marketing'. (D) es el 'Producto'.",
        unidad: 3, orden: 81, subtema: "3.1 Modelos para la gestión de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Cuál es el 'propósito' de 'usar' un 'Modelo de Negocio' (ej. Canvas)?",
        opciones: { A: "Es 'reemplazar' el 'Análisis de Mercado'.", B: "Es 'reemplazar' el 'Análisis de Viabilidad'.", C: "Es 'visualizar' (en una 'página') 'todas' las 'partes' (componentes) del 'negocio' y 'entender' 'cómo' se 'conectan'.", D: "Es 'escribir' el 'código' (Software)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'falso' (es un 'input'). (B) es 'falso' (es un 'input'). (D) es 'implementación'.",
        unidad: 3, orden: 82, subtema: "3.1 Modelos para la gestión de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "Un 'Modelo de Negocio' (Business Model) *no* es 'estático' (fijo).",
        opciones: { A: "Verdadero (es 'dinámico' y 'debe' 'evolucionar' (pivotar) con el 'mercado').", B: "Falso (es 'estático' y 'nunca' debe 'cambiar').", C: "Falso (es 'solo' para 'inversionistas').", D: "Verdadero (es 'solo' para 'Marketing')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'falso'. (D) es 'falso'.",
        unidad: 3, orden: 83, subtema: "3.1 Modelos para la gestión de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "La 'Propuesta de Valor' (Value Proposition) (el 'corazón' del modelo) 'responde' a:",
        opciones: { A: "¿'Cuánto' 'cuesta'?", B: "¿'Cómo' lo 'construimos'?", C: "¿'Qué' 'problema' 'resolvemos' (valor) y 'para quién' (cliente)?", D: "¿'Cuánto' 'ganamos'?" },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Costos'. (B) es 'Recursos'. (D) es 'Ingresos'.",
        unidad: 3, orden: 84, subtema: "3.1 Modelos para la gestión de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "El 'Modelo de Negocio' es el 'puente' (conexión) entre la 'Estrategia' y la 'Implementación' (Ejecución).",
        opciones: { A: "Verdadero.", B: "Falso (es 'lo mismo' que la 'Estrategia').", C: "Falso (es 'lo mismo' que la 'Implementación').", D: "Falso (es 'lo mismo' que el 'Mercado')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 85, subtema: "3.1 Modelos para la gestión de negocios", tituloUnidad: "Gestión de negocios TI"
    },

    // 3.1.1. Modelos existentes
    {
        pregunta: "¿Cuál es el 'modelo' (herramienta) 'visual' *más popular* para 'diseñar' 'Modelos de Negocio'?",
        opciones: { A: "El 'Diagrama de Gantt' (Tiempo).", B: "El 'Business Model Canvas' (BMC) (Lienzo de Modelo de Negocio).", C: "El 'Diagrama Ishikawa' (Causa-Efecto).", D: "El 'Diagrama de Flujo' (Proceso)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tiempo'. (C) es 'Calidad'. (D) es 'Proceso'.",
        unidad: 3, orden: 86, subtema: "3.1.1 Modelos existentes", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Cuántos 'bloques' (componentes) tiene el 'Business Model Canvas' (BMC)?",
        opciones: { A: "3 (Problema, Solución, Métrica).", B: "9 (Segmentos de Clientes, Propuesta de Valor, Canales, Relaciones, Ingresos, Recursos Clave, Actividades Clave, Socios Clave, Costos).", C: "5 (Inicio, Plan, Ejecución, Control, Cierre).", D: "7 (Física, Enlace, Red, Transporte, Sesión, Presentación, Aplicación)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Lean Canvas' (parcial). (C) es 'PMBOK'. (D) es 'OSI'.",
        unidad: 3, orden: 87, subtema: "3.1.1 Modelos existentes", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Qué es el 'Modelo Lean Canvas' (Lienzo Lean)?",
        opciones: { A: "Es 'lo mismo' que el 'BMC'.", B: "Es una 'adaptación' del 'BMC' (por Ash Maurya) 'enfocada' en 'Startups' (alta incertidumbre).", C: "Es un 'modelo' para 'empresas grandes' (Corporaciones).", D: "Es un 'modelo' de 'Cascada'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es falso. (C) es 'BMC'. (D) es 'falso'.",
        unidad: 3, orden: 88, subtema: "3.1.1 Modelos existentes", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "El 'Lean Canvas' (Startups) 'reemplaza' los bloques de 'Socios Clave' y 'Actividades Clave' (BMC) por:",
        opciones: { A: "'Problema' y 'Solución'.", B: "'Métricas Clave' (Key Metrics).", C: "'Ventaja Injusta' (Unfair Advantage).", D: "Todos los anteriores (A, B y C)." },
        respuesta_correcta: "D",
        dificultad: "Difícil",
        explicacion: "Correcto (D). (Reemplaza 'Socios' por 'Problema', 'Actividades' por 'Solución', 'Recursos' por 'Métricas', y 'Relaciones' por 'Ventaja Injusta').",
        unidad: 3, orden: 89, subtema: "3.1.1 Modelos existentes", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "El 'Modelo de Suscripción' (Subscription) (ej. Netflix, Spotify) es un 'modelo de...'",
        opciones: { A: "Generación de Ingresos (Revenue Stream).", B: "Segmento de Clientes.", C: "Recursos Clave.", D: "Socios Clave." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Cliente'. (C) es 'Recurso'. (D) es 'Socio'.",
        unidad: 3, orden: 90, subtema: "3.1.1 Modelos existentes", tituloUnidad: "Gestión de negocios TI"
    },

    // 3.1.2. Adaptación o propuestas de nuevos modelos
    {
        pregunta: "¿Por qué es 'necesario' 'adaptar' un 'modelo' (ej. BMC)?",
        opciones: { A: "Porque el 'BMC' (genérico) 'no' se 'ajusta' 'perfectamente' a 'todos' los 'contextos' (ej. Startups, ONGs).", B: "Porque el 'BMC' 'nunca' 'funciona'.", C: "Porque el 'BMC' es 'demasiado simple'.", D: "Porque el 'BMC' es 'demasiado complejo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 3, orden: 91, subtema: "3.1.2 Adaptación o nuevos modelos", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "La 'propuesta' del 'Lean Canvas' es una 'adaptación' del 'BMC'.",
        opciones: { A: "Verdadero.", B: "Falso, el 'BMC' es una 'adaptación' del 'Lean Canvas'.", C: "Falso, 'no' están 'relacionados'.", D: "Falso, 'ambos' son 'iguales'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'al revés'. (C) y (D) son falsos.",
        unidad: 3, orden: 92, subtema: "3.1.2 Adaptación o nuevos modelos", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "Un 'nuevo modelo de negocio' (propuesta) es (generalmente) una 'innovación' en '...",
        opciones: { A: "El 'Producto' (Tecnología).", B: "El 'Modelo de Negocio' (ej. 'SaaS' vs 'Licencia', 'Uber' vs 'Taxi').", C: "El 'Proceso' (Interno).", D: "Cualquiera de las anteriores." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A), (B) y (C) son 'tipos' de 'innovación'.",
        unidad: 3, orden: 93, subtema: "3.1.2 Adaptación o nuevos modelos", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "El 'Modelo SaaS' (Software como Servicio) fue una 'propuesta nueva' que 'cambió' el 'Flujo de Ingresos' de...",
        opciones: { A: "'Pago Único' (Licencia Perpetua) a 'Pago Recurrente' (Suscripción).", B: "'Pago Recurrente' a 'Pago Único'.", C: "'Pago Gratis' a 'Pago Único'.", D: "'Pago Único' a 'Pago Gratis'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'al revés'. (C) y (D) son incorrectos.",
        unidad: 3, orden: 94, subtema: "3.1.2 Adaptación o nuevos modelos", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "Un 'Pivote' (Pivot) es una 'adaptación' del 'modelo de negocio' 'basada' en '...",
        opciones: { A: "Opinión' (Subjetiva) del 'fundador'.", B: "Evidencia' (Datos) del 'mercado' (Validación).", C: "Costo' (Finanzas).", D: "Tiempo' (Cronograma)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'mala práctica'. (C) y (D) son 'restricciones'.",
        unidad: 3, orden: 95, subtema: "3.1.2 Adaptación o nuevos modelos", tituloUnidad: "Gestión de negocios TI"
    },

    // 3.2. Indicadores de calidad para la evaluación de modelos de negocios
    {
        pregunta: "¿Qué es un 'Indicador de Calidad' (KPI) para un 'Modelo de Negocio'?",
        opciones: { A: "Es una 'métrica' (cuantitativa) que 'mide' la 'salud' y 'viabilidad' del 'modelo'.", B: "Es una 'opinión' (cualitativa) sobre el 'modelo'.", C: "Es el 'modelo' (Canvas) en sí.", D: "Es el 'software' (Producto)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'cualitativo'. (C) es el 'modelo'. (D) es el 'producto'.",
        unidad: 3, orden: 96, subtema: "3.2 Indicadores de calidad (KPIs)", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Qué 'indicador' (KPI) mide el 'costo' de 'conseguir' un 'nuevo cliente'?",
        opciones: { A: "LTV (Valor de Vida del Cliente).", B: "CAC (Costo de Adquisición de Cliente).", C: "Churn Rate (Tasa de Abandono).", D: "MRR (Ingreso Recurrente Mensual)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'ganancia'. (C) es 'pérdida'. (D) es 'ingreso'.",
        unidad: 3, orden: 97, subtema: "3.2 Indicadores de calidad (KPIs)", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Qué 'indicador' (KPI) mide la 'ganancia total' (esperada) de un 'cliente'?",
        opciones: { A: "LTV (Lifetime Value - Valor de Vida del Cliente).", B: "CAC (Costo de Adquisición de Cliente).", C: "Churn Rate (Tasa de Abandono).", D: "MRR (Ingreso Recurrente Mensual)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'costo'. (C) es 'pérdida'. (D) es 'ingreso'.",
        unidad: 3, orden: 98, subtema: "3.2 Indicadores de calidad (KPIs)", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Qué 'indicador' (KPI) mide el 'porcentaje' de 'clientes' que 'cancelan' (se van) por 'mes'?",
        opciones: { A: "LTV (Valor de Vida del Cliente).", B: "CAC (Costo de Adquisición de Cliente).", C: "Churn Rate (Tasa de Abandono).", D: "MRR (Ingreso Recurrente Mensual)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'ganancia'. (B) es 'costo'. (D) es 'ingreso'.",
        unidad: 3, orden: 99, subtema: "3.2 Indicadores de calidad (KPIs)", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "Un 'Modelo de Negocio' (SaaS) es 'saludable' (de calidad) si la 'relación' (indicador) LTV:CAC es:",
        opciones: { A: "LTV < CAC (cuesta 'más' adquirir que lo que 'ganas').", B: "LTV = CAC (sales ' tablas').", C: "LTV > CAC (ej. LTV:CAC > 3:1) (ganas 'más' de lo que 'cuesta').", D: "LTV = 0." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'insostenible'. (B) es 'insostenible'. (D) es 'falso'.",
        unidad: 3, orden: 100, subtema: "3.2 Indicadores de calidad (KPIs)", tituloUnidad: "Gestión de negocios TI"
    },

    // 3.3. Instrumentos de medición para la evaluación de modelos de negocios
    {
        pregunta: "¿Qué es un 'Instrumento de Medición'?",
        opciones: { A: "Es la 'métrica' (KPI) (ej. 'CAC').", B: "Es la 'herramienta' (Técnica o Software) que 'usamos' para 'obtener' la 'métrica' (ej. 'A/B Test', 'Dashboard').", C: "Es el 'modelo' (Canvas).", D: "Es el 'costo' ($)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es la 'métrica'. (C) es el 'modelo'. (D) es 'costo'.",
        unidad: 3, orden: 101, subtema: "3.3 Instrumentos de medición", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Qué es un 'MVP' (Minimum Viable Product - Producto Mínimo Viable)?",
        opciones: { A: "Es el 'producto final' (completo).", B: "Es un 'instrumento' (experimento) (la 'versión más simple' del producto) para 'medir' (evaluar) el 'interés real' del 'cliente'.", C: "Es el 'producto más caro'.", D: "Es el 'plan de negocios'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) es falso. (D) es el 'plan'.",
        unidad: 3, orden: 102, subtema: "3.3 Instrumentos de medición", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "¿Qué es 'A/B Testing' (Pruebas A/B)?",
        opciones: { A: "Es un 'instrumento' (experimento) que 'compara' 'dos versiones' (A vs B) de 'algo' (ej. un 'botón') para 'medir' cuál 'funciona mejor'.", B: "Es 'probar' 'solo' la 'versión A'.", C: "Es 'probar' 'solo' la 'versión B'.", D: "Es 'probar' 'A' y 'luego' 'B' (secuencial)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'falsos'.",
        unidad: 3, orden: 103, subtema: "3.3 Instrumentos de medición", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "Las 'Entrevistas de Validación' (Validation Interviews) (hablar con clientes) son un 'instrumento' de medición...",
        opciones: { A: "'Cualitativo'.", B: "'Cuantitativo'.", C: "'Financiero'.", D: "'Inútil'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'A/B Testing'. (C) es 'ROI'. (D) es 'falso'.",
        unidad: 3, orden: 104, subtema: "3.3 Instrumentos de medición", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "Un 'Dashboard' (Tablero) de 'Métricas' (ej. Google Analytics, Mixpanel) es un 'instrumento' para 'medir' (monitorear) 'cuantitativamente'.",
        opciones: { A: "Verdadero.", B: "Falso, es 'cualitativo'.", C: "Falso, es 'MVP'.", D: "Falso, es 'Entrevista'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Entrevista'. (C) es 'MVP'. (D) es 'Entrevista'.",
        unidad: 3, orden: 105, subtema: "3.3 Instrumentos de medición", tituloUnidad: "Gestión de negocios TI"
    },

    // 3.4. Evaluar modelo de negocios
    {
        pregunta: "¿Qué significa 'Evaluar' un 'Modelo de Negocio'?",
        opciones: { A: "Es 'juzgar' (basado en 'datos') si el 'modelo' (Canvas) es 'viable', 'factible' y 'deseable'.", B: "Es 'ignorar' el 'modelo'.", C: "Es 'aceptar' el 'modelo' (sin 'datos').", D: "Es 'programar' el 'modelo'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son 'mala práctica'. (D) es 'Implementación'.",
        unidad: 3, orden: 106, subtema: "3.4. Evaluar modelo de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "La 'evaluación' de un 'modelo de negocio' (en 'Lean Startup') es un 'ciclo' llamado:",
        opciones: { A: "Construir (Build) -> Medir (Measure) -> Aprender (Learn).", B: "Planear (Plan) -> Hacer (Do) -> Verificar (Check) -> Actuar (Act).", C: "Análisis -> Diseño -> Código -> Pruebas.", D: "Inicio -> Plan -> Ejecución -> Cierre." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'PDCA' (Calidad). (C) es 'Cascada'. (D) es 'PMBOK'.",
        unidad: 3, orden: 107, subtema: "3.4. Evaluar modelo de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "En 'Lean Startup', ¿qué se 'evalúa' (valida) *primero*?",
        opciones: { A: "La 'Solución' (¿Podemos construirlo?) (Factibilidad Técnica).", B: "El 'Problema' (¿Existe el problema?) y el 'Cliente' (¿A quién le importa?).", C: "El 'Costo' (¿Cuánto cuesta?).", D: "El 'Precio' (¿Cuánto pagarán?)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) se 'evalúan' *después*.",
        unidad: 3, orden: 108, subtema: "3.4. Evaluar modelo de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "Si la 'evaluación' (datos) 'invalida' la 'hipótesis' (idea) del 'modelo', ¿qué 'decisión' se 'toma'?",
        opciones: { A: "'Pivotar' (Pivot) (cambiar la 'estrategia').", B: "'Perseverar' (Persevere) (seguir 'igual').", C: "'Ignorar' los 'datos'.", D: "'Adivinar'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'si la 'evaluación' es 'positiva''. (C) es 'mala práctica'. (D) es 'mala práctica'.",
        unidad: 3, orden: 109, subtema: "3.4. Evaluar modelo de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    {
        pregunta: "La 'evaluación' de un 'modelo de negocio' (Startup) termina...",
        opciones: { A: "Cuando se 'alcanza' el 'Encaje Producto-Mercado' (Product-Market Fit).", B: "Cuando se 'acaba' el 'dinero'.", C: "Cuando se 'lanza' el 'MVP'.", D: "A y B son (posibles) finales." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es el 'final feliz'. (B) es el 'final triste'. (C) es el 'inicio' de la 'evaluación'.",
        unidad: 3, orden: 110, subtema: "3.4. Evaluar modelo de negocios", tituloUnidad: "Gestión de negocios TI"
    },
    // --- UNIDAD 4: Comercialización y financiamiento de negocios TI ---

    // 4.1 Fuentes de financiamiento.
    {
        pregunta: "¿Qué es una 'Fuente de Financiamiento'?",
        opciones: { A: "Es el 'plan de marketing' del negocio.", B: "Es el 'origen' (canal) de donde se 'obtiene' el 'capital' (dinero) para 'iniciar' u 'operar' el negocio.", C: "Es el 'modelo de negocio' (Canvas).", D: "Es el 'costo' (gasto) del negocio." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Marketing'. (C) es el 'Modelo'. (D) es 'Costo'.",
        unidad: 4, orden: 111, subtema: "4.1 Fuentes de financiamiento", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Cuáles son las 'dos' fuentes de financiamiento *principales* (clasificación)?",
        opciones: { A: "Financiamiento por 'Deuda' (Debt) y Financiamiento por 'Capital' (Equity).", B: "Financiamiento 'Rápido' y 'Lento'.", C: "Financiamiento 'Barato' y 'Caro'.", D: "Financiamiento 'Público' y 'Privado'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) y (C) son 'características'. (D) es 'otra' clasificación, pero (A) es la 'financiera' (Deuda = Préstamo; Capital = Vender partes).",
        unidad: 4, orden: 112, subtema: "4.1 Fuentes de financiamiento", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Qué es 'Financiamiento por Deuda' (Debt Financing)?",
        opciones: { A: "Es 'vender' 'acciones' (partes) de la 'empresa' (Capital).", B: "Es 'pedir' 'dinero prestado' (Préstamo) que 'debe ser devuelto' (con 'intereses').", C: "Es 'regalar' 'dinero' (Donación).", D: "Es 'usar' 'dinero propio' (Bootstrapping)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Capital'. (C) es 'Donación'. (D) es 'Bootstrapping'.",
        unidad: 4, orden: 113, subtema: "4.1 Fuentes de financiamiento", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Qué es 'Financiamiento por Capital' (Equity Financing)?",
        opciones: { A: "Es 'vender' 'acciones' (participación) de la 'empresa' a 'inversionistas'.", B: "Es 'pedir' 'dinero prestado' (Préstamo) (Deuda).", C: "Es 'regalar' 'dinero' (Donación).", D: "Es 'usar' 'dinero propio' (Bootstrapping)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Deuda'. (C) es 'Donación'. (D) es 'Bootstrapping'.",
        unidad: 4, orden: 114, subtema: "4.1 Fuentes de financiamiento", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Qué es 'Bootstrapping' (Financiamiento Propio)?",
        opciones: { A: "Es 'pedir' 'dinero' a 'Venture Capital'.", B: "Es 'pedir' 'dinero' al 'banco'.", C: "Es 'iniciar' y 'crecer' el 'negocio' *sin* 'financiamiento externo' (usando 'ahorros propios' o 'ganancias' del 'cliente').", D: "Es 'pedir' 'dinero' al 'gobierno'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Privado'. (B) es 'Bancario'. (D) es 'Público'.",
        unidad: 4, orden: 115, subtema: "4.1 Fuentes de financiamiento", tituloUnidad: "Comercialización y financiamiento"
    },

    // 4.2. Públicas (INADEM, SEDECO, SE, CONACYT, COCYT).
    {
        pregunta: "¿Qué es el 'Financiamiento Público'?",
        opciones: { A: "Es 'dinero' (fondos) que 'proviene' de 'entidades gubernamentales' (Gobierno).", B: "Es 'dinero' (fondos) que 'proviene' de 'inversionistas privados' (VC).", C: "Es 'dinero' (fondos) que 'proviene' de 'bancos' (Crédito).", D: "Es 'dinero' (fondos) 'propios' (Bootstrapping)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Privado'. (C) es 'Bancario'. (D) es 'Propio'.",
        unidad: 4, orden: 116, subtema: "4.2 Públicas", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "El 'Financiamiento Público' (ej. CONACYT) es (generalmente) 'Capital Semilla' (Seed Capital) o 'Subsidio' (Grant).",
        opciones: { A: "Verdadero.", B: "Falso, es 'Deuda' (Préstamo).", C: "Falso, es 'Capital de Crecimiento' (Growth Equity).", D: "Falso, es 'Compra' (Buyout)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Bancario'. (C) y (D) son 'Capital Privado' (tardío).",
        unidad: 4, orden: 117, subtema: "4.2 Públicas", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Qué es un 'Subsidio' (Grant) (Financiamiento Público)?",
        opciones: { A: "Es 'dinero' que se 'debe' 'devolver' (Deuda).", B: "Es 'dinero' (fondos) 'no reembolsable' (que 'no' se 'devuelve') 'otorgado' para un 'propósito específico' (ej. 'Innovación').", C: "Es 'dinero' a 'cambio' de 'acciones' (Capital).", D: "Es 'dinero' 'propio' (Bootstrapping)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Deuda'. (C) es 'Capital'. (D) es 'Propio'.",
        unidad: 4, orden: 118, subtema: "4.2 Públicas", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Qué 'organismo' (en México) 'fomenta' la 'Ciencia y Tecnología' (proyectos de base tecnológica)?",
        opciones: { A: "CONACYT (Consejo Nacional de Humanidades Ciencias y Tecnologías).", B: "SE (Secretaría de Economía).", C: "SEDECO (Secretaría de Desarrollo Económico).", D: "INADEM (Instituto Nacional del Emprendedor) (Obsoleto)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) y (C) son 'Economía'. (D) es 'Obsoleto'.",
        unidad: 4, orden: 119, subtema: "4.2 Públicas", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Cuál es la 'desventaja' del 'Financiamiento Público'?",
        opciones: { A: "Es 'rápido' y 'fácil' de 'conseguir'.", B: "Es 'lento', 'burocrático' (mucho papeleo) y 'altamente competitivo'.", C: "Es 'muy caro' (intereses altos).", D: "Se 'pierde' 'control' (equity) de la 'empresa'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'falso'. (C) es 'Bancario'. (D) es 'Capital Privado'.",
        unidad: 4, orden: 120, subtema: "4.2 Públicas", tituloUnidad: "Comercialización y financiamiento"
    },

    // 4.3 Privadas (Capital de riesgo, Venture Capital).
    {
        pregunta: "¿Qué es el 'Capital de Riesgo' (Venture Capital - VC)?",
        opciones: { A: "Es 'Financiamiento Público' (Gobierno).", B: "Es 'Financiamiento Bancario' (Deuda).", C: "Es 'Financiamiento Privado' (Capital) de 'Fondos' (VCs) que 'invierten' en 'Startups' de 'alto crecimiento' a 'cambio' de 'acciones' (equity).", D: "Es 'Financiamiento Propio' (Bootstrapping)." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A) es 'Público'. (B) es 'Bancario'. (D) es 'Propio'.",
        unidad: 4, orden: 121, subtema: "4.3 Privadas (Capital de riesgo, VC)", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Qué es un 'Inversor Ángel' (Angel Investor)?",
        opciones: { A: "Es un 'VC' (Fondo).", B: "Es una 'persona' (individuo) 'rica' (High-Net-Worth) que 'invierte' su 'propio dinero' en 'etapas tempranas' (Seed).", C: "Es un 'banco' (Banco).", D: "Es el 'gobierno' (Público)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'VC'. (C) es 'Bancario'. (D) es 'Público'.",
        unidad: 4, orden: 122, subtema: "4.3 Privadas (Capital de riesgo, VC)", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Qué es 'Capital Semilla' (Seed Capital)?",
        opciones: { A: "Es la 'primera' ronda (etapa 'temprana') de 'inversión' (usualmente de 'Ángeles' o 'VCs Tempranos').", B: "Es la 'última' ronda (etapa 'tardía') (Serie D, E...).", C: "Es la 'inversión' 'propia' (Bootstrapping).", D: "Es la 'deuda' (Bancario)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Growth Equity'. (C) es 'Bootstrapping'. (D) es 'Bancario'.",
        unidad: 4, orden: 123, subtema: "4.3 Privadas (Capital de riesgo, VC)", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Cuál es la 'ventaja' de 'Venture Capital' (VC)?",
        opciones: { A: "Es 'fácil' de 'conseguir' (pitch).", B: "Permite 'crecimiento acelerado' (Smart Money: dinero + contactos/experiencia).", C: "No 'diluye' (pierdes) 'propiedad' (equity).", D: "No 'presiona' (no busca 'salida')." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'falso' (es 'muy difícil'). (C) es 'falso' (es el 'costo'). (D) es 'falso' (buscan 'salida' (Exit) en 5-10 años).",
        unidad: 4, orden: 124, subtema: "4.3 Privadas (Capital de riesgo, VC)", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Cuál es la 'desventaja' de 'Venture Capital' (VC)?",
        opciones: { A: "Es 'lento' (burocrático) (Público).", B: "La 'Pérdida de Control' (Dilución de Acciones) y la 'Presión' por 'crecimiento rápido' (Exit).", C: "Es 'fácil' de 'conseguir'.", D: "Es 'barato' (no cuesta nada)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Público'. (C) es 'falso'. (D) es 'falso' (es el 'más caro').",
        unidad: 4, orden: 125, subtema: "4.3 Privadas (Capital de riesgo, VC)", tituloUnidad: "Comercialización y financiamiento"
    },

    // 4.4 Bancarias.
    {
        pregunta: "¿Qué es el 'Financiamiento Bancario'?",
        opciones: { A: "Es 'Financiamiento por Deuda' (Préstamo) 'otorgado' por 'Bancos Comerciales'.", B: "Es 'Financiamiento por Capital' (Venta de Acciones) (VC).", C: "Es 'Financiamiento Público' (Subsidio) (Gobierno).", D: "Es 'Financiamiento Propio' (Bootstrapping)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'VC'. (C) es 'Público'. (D) es 'Propio'.",
        unidad: 4, orden: 126, subtema: "4.4 Bancarias", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Cuál es la 'ventaja' del 'Financiamiento Bancario' (Deuda) (vs 'VC')?",
        opciones: { A: "*No* hay 'dilución' (no 'pierdes' 'propiedad' (equity) de la 'empresa').", B: "*Sí* hay 'dilución' (pierdes 'propiedad').", C: "Es 'fácil' de 'conseguir' para 'Startups' (sin historial).", D: "Es 'flexible' (no hay 'plan de pagos')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'VC'. (C) es 'falso' (es 'muy difícil'). (D) es 'falso' (es 'rígido').",
        unidad: 4, orden: 127, subtema: "4.4 Bancarias", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Cuál es la 'desventaja' del 'Financiamiento Bancario' (Deuda)?",
        opciones: { A: "*No* hay 'dilución'.", B: "Se 'requiere' 'devolver' el 'capital' *más* 'intereses' (es un 'pago fijo').", C: "Se 'requiere' 'colateral' (garantía) o 'historial crediticio'.", D: "B y C son correctas." },
        respuesta_correcta: "D",
        dificultad: "Media",
        explicacion: "Correcto (D). (A) es 'ventaja'. (B) y (C) son 'desventajas'.",
        unidad: 4, orden: 128, subtema: "4.4 Bancarias", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "¿Por qué es 'difícil' para una 'Startup de Software' (PBT) 'obtener' 'Financiamiento Bancario'?",
        opciones: { A: "Porque los 'Bancos' 'prestan' contra 'activos tangibles' (colateral) (ej. 'edificios', 'maquinaria'), no 'intangibles' (ej. 'código', 'ideas').", B: "Porque los 'Bancos' 'aman' el 'alto riesgo' (VC).", C: "Porque los 'Bancos' 'piden' 'acciones' (equity) (VC).", D: "No es 'difícil', es 'fácil'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso' (odian el 'riesgo'). (C) es 'VC'. (D) es 'falso'.",
        unidad: 4, orden: 129, subtema: "4.4 Bancarias", tituloUnidad: "Comercialización y financiamiento"
    },
    {
        pregunta: "El 'Financiamiento Bancario' (Deuda) es 'adecuado' para 'negocios estables' (con 'flujo de caja'), no para 'Startups' (sin 'flujo').",
        opciones: { A: "Verdadero.", B: "Falso, es 'ideal' para 'Startups'.", C: "Falso, es 'ideal' para 'VCs'.", D: "Falso, es 'ideal' para 'Gobierno'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'falso'. (C) es 'VC'. (D) es 'Público'.",
        unidad: 4, orden: 130, subtema: "4.4 Bancarias", tituloUnidad: "Comercialización y financiamiento"
    },
    // --- UNIDAD 5: Comunicación de negocios TI ---

    // 5.1. Difusión y comunicación de la empresa
    {
        pregunta: "¿Qué es la 'Comunicación Empresarial' (o Corporativa)?",
        opciones: { A: "Es 'solo' la 'publicidad' (Marketing).", B: "Es el 'proceso' de 'transmitir información' (interna y externa) para 'lograr' los 'objetivos' de la 'empresa'.", C: "Es 'solo' la 'comunicación interna' (con empleados).", D: "Es 'solo' la 'comunicación externa' (con clientes)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Marketing' (parte de (B)). (C) es 'Interna'. (D) es 'Externa'.",
        unidad: 5, orden: 131, subtema: "5.1. Difusión y comunicación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Cuál es la 'diferencia' entre 'Comunicación Interna' y 'Externa'?",
        opciones: { A: "Interna (con 'empleados'); Externa (con 'clientes', 'inversionistas', 'público').", B: "Interna (con 'clientes'); Externa (con 'empleados').", C: "Son lo mismo.", D: "Interna (Email); Externa (Redes Sociales)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es al revés. (C) es falso. (D) es 'herramienta', no 'audiencia'.",
        unidad: 5, orden: 132, subtema: "5.1. Difusión y comunicación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es la 'Difusión' (Difussion) de la empresa?",
        opciones: { A: "Es 'ocultar' la 'información' (Secreto).", B: "Es 'comunicar' (esparcir) 'masivamente' la 'información' (ej. 'misión', 'valores', 'productos') al 'público'.", C: "Es 'comunicar' 'solo' al 'CEO'.", D: "Es 'comunicar' 'solo' a 'un cliente'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es lo opuesto. (C) y (D) son 'comunicación' (limitada), no 'difusión' (masiva).",
        unidad: 5, orden: 133, subtema: "5.1. Difusión y comunicación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es la 'Identidad Corporativa' (Corporate Identity)?",
        opciones: { A: "Es la 'percepción' (imagen) que 'tiene' el 'público'.", B: "Son los 'elementos visuales' (Logo, Colores, Tipografía) que 'definen' la 'personalidad' de la 'empresa'.", C: "Es el 'Análisis FODA' (SWOT).", D: "Es el 'Plan de Negocio'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Imagen Corporativa' (el 'resultado' de (B)). (C) es 'Análisis'. (D) es 'Plan'.",
        unidad: 5, orden: 134, subtema: "5.1. Difusión y comunicación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "La 'comunicación' (difusión) 'efectiva' de una 'empresa de TI' (Software) debe 'enfocarse' en...",
        opciones: { A: "La 'complejidad' 'técnica' (el 'cómo').", B: "El 'beneficio' (valor) y la 'solución' al 'problema' del 'cliente' (el 'por qué').", C: "El 'número' de 'líneas de código'.", D: "El 'lenguaje' de 'programación' usado." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A), (C) y (D) son 'irrelevantes' para el 'cliente'.",
        unidad: 5, orden: 135, subtema: "5.1. Difusión y comunicación", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.1.1. Redacción de informes técnicos
    {
        pregunta: "¿Qué es un 'Informe Técnico' (Technical Report)?",
        opciones: { A: "Es un 'documento' que 'describe' el 'proceso', 'progreso' o 'resultados' de una 'investigación' o 'proyecto técnico'.", B: "Es un 'documento' de 'Marketing' (Folleto).", C: "Es un 'documento' 'Financiero' (Presupuesto).", D: "Es un 'documento' 'Legal' (Contrato)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Marketing'. (C) es 'Finanzas'. (D) es 'Legal'.",
        unidad: 5, orden: 136, subtema: "5.1.1 Redacción de informes técnicos", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Cuál es la 'característica' *más importante* de la 'redacción técnica'?",
        opciones: { A: "Ser 'ambigua' y 'subjetiva' (literaria).", B: "Ser 'clara', 'precisa', 'concisa' y 'objetiva'.", C: "Ser 'larga' y 'compleja' (difícil de leer).", D: "Ser 'emocional' y 'persuasiva' (Marketing)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'mala práctica'. (C) es 'mala práctica'. (D) es 'Marketing'.",
        unidad: 5, orden: 137, subtema: "5.1.1 Redacción de informes técnicos", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "En la 'redacción técnica', ¿se debe 'evitar' el 'lenguaje técnico' (jargon)?",
        opciones: { A: "Sí, 'siempre' (debe ser 'simple').", B: "No, 'nunca' (debe ser 'complejo').", C: "Depende de la 'audiencia' (usar 'jargon' si es 'técnica'; 'evitarlo' si es 'gerencial').", D: "No, 'solo' se usa 'jargon'." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'falso' (si la audiencia es 'técnica'). (B) es 'falso' (si es 'gerencial'). (D) es 'falso'.",
        unidad: 5, orden: 138, subtema: "5.1.1 Redacción de informes técnicos", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Cuál es la 'estructura' (típica) de un 'Informe Técnico'?",
        opciones: { A: "Introducción (Problema), Metodología (Cómo), Resultados (Datos), Conclusión (Análisis).", B: "Introducción (Problema), Nudo (Trama), Clímax (Resolución).", C: "Precio, Descuento, Garantía.", D: "Inicio, Planificación, Ejecución, Cierre." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Narrativa'. (C) es 'Ventas'. (D) es 'PM'.",
        unidad: 5, orden: 139, subtema: "5.1.1 Redacción de informes técnicos", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "Un 'Informe Técnico' (ej. un 'Post-mortem' de un 'bug') debe 'enfocarse' en...",
        opciones: { A: "'Culpar' (Blaming) a la 'persona' que 'causó' el 'problema'.", B: "'Analizar' (objetivamente) la 'causa raíz' (RCA) del 'proceso' que 'causó' el 'problema'.", C: "'Ignorar' el 'problema'.", D: "'Minimizar' el 'problema'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'mala cultura'. (C) y (D) son 'mala práctica'.",
        unidad: 5, orden: 140, subtema: "5.1.1 Redacción de informes técnicos", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.1.2. Catálogo o demostración digital de productos y/o servicios
    {
        pregunta: "¿Qué es un 'Catálogo Digital' de 'Servicios de TI'?",
        opciones: { A: "Es una 'lista' (página web, PDF) que 'describe' los 'servicios' (ej. 'Desarrollo Web', 'Consultoría Cloud') que 'ofrece' la 'empresa'.", B: "Es el 'código fuente' de la 'app'.", C: "Es el 'presupuesto' (costo).", D: "Es el 'Plan de Riesgos'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'código'. (C) es 'costo'. (D) es 'riesgo'.",
        unidad: 5, orden: 141, subtema: "5.1.2 Catálogo o demo digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es una 'Demostración Digital' (Demo)?",
        opciones: { A: "Es una 'lista' (Catálogo).", B: "Es una 'presentación' (en vivo o video) que 'muestra' el 'producto' (software) 'en acción' (cómo 'funciona').", C: "Es el 'precio' del producto.", D: "Es el 'plan' del proyecto." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Catálogo'. (C) es 'Precio'. (D) es 'Plan'.",
        unidad: 5, orden: 142, subtema: "5.1.2 Catálogo o demo digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Cuál es el 'objetivo' *principal* de un 'Catálogo' o 'Demo'?",
        opciones: { A: "Es 'educar' (informar) al 'cliente' sobre la 'Propuesta de Valor' y 'generar' 'interés' (Leads/Ventas).", B: "Es 'mostrar' 'todos' los 'bugs' (errores).", C: "Es 'mostrar' 'todo' el 'código' (complejidad).", D: "Es 'reemplazar' el 'Análisis de Mercado'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'mala práctica'. (C) es 'irrelevante' (para el cliente). (D) es 'falso'.",
        unidad: 5, orden: 143, subtema: "5.1.2 Catálogo o demo digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "Una 'Demo' (demostración) 'efectiva' debe 'enfocarse' en...",
        opciones: { A: "Mostrar *todas* las 'características' (features) (largo).", B: "Mostrar *solo* las 'características' (features) que 'resuelven' el 'problema' *específico* del 'cliente' (corto y enfocado).", C: "Mostrar 'solo' el 'código'.", D: "Mostrar 'solo' el 'precio'." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'aburrido' (mala práctica). (C) es 'irrelevante'. (D) es 'negociación'.",
        unidad: 5, orden: 144, subtema: "5.1.2 Catálogo o demo digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "Un 'Prototipo Cliqueable' (ej. Figma) es una 'herramienta' (técnica) para 'crear' una 'Demo' *antes* de 'escribir' el 'código'.",
        opciones: { A: "Verdadero.", B: "Falso, el 'Prototipo' es 'código'.", C: "Falso, el 'Prototipo' es 'costo'.", D: "Falso, el 'Prototipo' es 'riesgo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son falsos.",
        unidad: 5, orden: 145, subtema: "5.1.2 Catálogo o demo digital", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.1.3. Elementos gráficos y herramientas tecnológicas
    {
        pregunta: "¿Cuál es el 'propósito' de usar 'Elementos Gráficos' (Diagramas, Infografías) en la 'comunicación' de 'negocios TI'?",
        opciones: { A: "Es 'reemplazar' el 'texto' (por completo).", B: "Es 'simplificar' 'conceptos complejos' (ej. 'arquitectura', 'datos') y 'hacerlos' 'más fáciles' de 'entender'.", C: "Es 'hacer' que el 'documento' se 'vea bonito' (decorar).", D: "Es 'ocultar' (ofuscar) la 'información'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'falso' (complementan). (C) es 'secundario'. (D) es lo 'opuesto'.",
        unidad: 5, orden: 146, subtema: "5.1.3 Elementos gráficos y herramientas", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'elemento gráfico' se usa para 'representar' (visualizar) 'datos' y 'estadísticas' de 'forma atractiva'?",
        opciones: { A: "Una 'Infografía' (Infographic).", B: "Un 'Diagrama de Flujo' (Flowchart).", C: "Un 'Diagrama UML' (UML Diagram).", D: "Un 'Video'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'proceso'. (C) es 'diseño'. (D) es 'video'.",
        unidad: 5, orden: 147, subtema: "5.1.3 Elementos gráficos y herramientas", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'elemento gráfico' (técnica) se usa para 'mostrar' (visualizar) un 'proceso' o 'algoritmo' 'paso a paso'?",
        opciones: { A: "Una 'Infografía' (Infographic).", B: "Un 'Diagrama de Flujo' (Flowchart).", C: "Un 'Diagrama de Gantt'.", D: "Un 'Video'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'datos'. (C) es 'tiempo'. (D) es 'video'.",
        unidad: 5, orden: 148, subtema: "5.1.3 Elementos gráficos y herramientas", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "Herramientas como 'Canva' o 'Piktochart' se usan para 'crear' (principalmente):",
        opciones: { A: "Diagramas UML (Técnicos).", B: "Infografías y Gráficos (Marketing).", C: "Videos (Animación).", D: "Código (Software)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Lucidchart/draw.io'. (C) es 'Adobe Premiere'. (D) es 'VS Code'.",
        unidad: 5, orden: 149, subtema: "5.1.3 Elementos gráficos y herramientas", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "Herramientas como 'Lucidchart', 'draw.io' o 'Visio' se usan para 'crear' (principalmente):",
        opciones: { A: "Diagramas (UML, Flujo, Redes).", B: "Infografías (Marketing).", C: "Videos (Animación).", D: "Código (Software)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Canva'. (C) es 'Premiere'. (D) es 'VS Code'.",
        unidad: 5, orden: 150, subtema: "5.1.3 Elementos gráficos y herramientas", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.1.4. Habilidades de presentación (pitch).
    {
        pregunta: "¿Qué es un 'Pitch'?",
        opciones: { A: "Es una 'presentación' (discurso) 'corta' y 'persuasiva' de una 'idea de negocio'.", B: "Es un 'informe técnico' (largo) (Reporte).", C: "Es un 'manual de usuario'.", D: "Es un 'contrato' (Legal)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Reporte'. (C) es 'Manual'. (D) es 'Contrato'.",
        unidad: 5, orden: 151, subtema: "5.1.4 Habilidades de presentación (pitch)", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es un 'Elevator Pitch' (Pitch de Ascensor)?",
        opciones: { A: "Una 'presentación' de '1 hora' (Demo).", B: "Una 'presentación' de '30-60 segundos' (el 'tiempo' de un 'viaje en ascensor').", C: "Una 'presentación' 'solo' para 'ascensores'.", D: "Una 'presentación' 'sin' 'audiencia'." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Demo'. (C) y (D) son falsos.",
        unidad: 5, orden: 152, subtema: "5.1.4 Habilidades de presentación (pitch)", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es un 'Pitch Deck' (Deck de Pitch)?",
        opciones: { A: "Es un 'documento' de 'Word' (largo).", B: "Es una 'presentación visual' (ej. 10-20 diapositivas) 'usada' para 'apoyar' un 'pitch' (ej. a 'inversionistas').", C: "Es el 'código' (Software).", D: "Es el 'prototipo' (Demo)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Plan de Negocio'. (C) es 'Implementación'. (D) es 'Demo'.",
        unidad: 5, orden: 153, subtema: "5.1.4 Habilidades de presentación (pitch)", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "La 'habilidad' de 'Storytelling' (Contar Historias) es 'importante' en un 'pitch'.",
        opciones: { A: "Verdadero (ayuda a 'conectar' 'emocionalmente' con la 'audiencia' y 'contextualizar' el 'problema').", B: "Falso (un 'pitch' debe ser 'solo datos' y 'números').", C: "Falso (es 'solo' para 'niños').", D: "Falso (es 'solo' para 'Marketing')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'incompleto'. (C) es falso. (D) es falso (un 'pitch' *es* 'Marketing').",
        unidad: 5, orden: 154, subtema: "5.1.4 Habilidades de presentación (pitch)", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "Un 'pitch' (presentación) 'efectivo' debe 'enfocarse' en...",
        opciones: { A: "El 'Problema' (grande), la 'Solución' (única), el 'Mercado' (grande) y el 'Equipo' (capaz).", B: "Solo' el 'Problema'.", C: "Solo' la 'Solución'.", D: "Solo' el 'Equipo'." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B), (C) y (D) son 'incompletos'.",
        unidad: 5, orden: 155, subtema: "5.1.4 Habilidades de presentación (pitch)", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.2. Mercadotecnia digital
    {
        pregunta: "¿Qué es la 'Mercadotecnia Digital' (Digital Marketing)?",
        opciones: { A: "Es 'Mercadotecnia Tradicional' (ej. 'TV', 'Radio', 'Prensa').", B: "Es 'usar' 'canales digitales' (ej. 'Web', 'Redes Sociales', 'Email') para 'promocionar' (mercadear) 'productos'.", C: "Es 'vender' 'software' (Ventas).", D: "Es 'programar' 'software' (Implementación)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Tradicional'. (C) es 'Ventas'. (D) es 'Implementación'.",
        unidad: 5, orden: 156, subtema: "5.2. Mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es 'SEO' (Search Engine Optimization)?",
        opciones: { A: "Es 'pagar' (Ads) para 'aparecer' en 'Google' (SEM).", B: "Es 'optimizar' (mejorar) un 'sitio web' para 'aparecer' 'orgánicamente' (gratis) en 'Google'.", C: "Es 'enviar' 'correos' (Email Marketing).", D: "Es 'publicar' en 'Facebook' (Social Media)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'SEM'. (C) es 'Email'. (D) es 'Social Media'.",
        unidad: 5, orden: 157, subtema: "5.2. Mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es 'SEM' (Search Engine Marketing)?",
        opciones: { A: "Es 'pagar' (Ads) (ej. 'Google Ads') para 'aparecer' en los 'resultados' de 'búsqueda'.", B: "Es 'optimizar' (gratis) para 'aparecer' en 'búsqueda' (SEO).", C: "Es 'enviar' 'correos' (Email Marketing).", D: "Es 'publicar' en 'Facebook' (Social Media)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'SEO'. (C) es 'Email'. (D) es 'Social Media'.",
        unidad: 5, orden: 158, subtema: "5.2. Mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es 'Marketing de Contenidos' (Content Marketing)?",
        opciones: { A: "Es 'pagar' por 'anuncios' (Ads).", B: "Es 'crear' y 'distribuir' 'contenido valioso' (ej. 'blogs', 'videos') para 'atraer' y 'retener' 'clientes'.", C: "Es 'ignorar' a los 'clientes'.", D: "Es 'vender' 'directamente' (Ventas)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'SEM'. (C) es 'mala práctica'. (D) es 'Ventas'.",
        unidad: 5, orden: 159, subtema: "5.2. Mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "'SEO' y 'SEM' son 'Marketing de...' (Pull); 'Email' y 'Redes Sociales' son 'Marketing de...' (Push).",
        opciones: { A: "Búsqueda (Search); Interrupción (Interruption).", B: "Interrupción (Interruption); Búsqueda (Search).", C: "Salida (Outbound); Entrada (Inbound).", D: "Entrada (Inbound); Salida (Outbound)." },
        respuesta_correcta: "A",
        dificultad: "Difícil",
        explicacion: "Correcto (A). (B) es 'al revés'. (C) y (D) son 'Inbound/Outbound' (que es 'similar' pero 'no exacto').",
        unidad: 5, orden: 160, subtema: "5.2. Mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.2.1. Estudio de mercado digitales.
    {
        pregunta: "¿Qué es un 'Estudio de Mercado Digital'?",
        opciones: { A: "Es 'ignorar' el 'mercado'.", B: "Es 'usar' 'herramientas digitales' (ej. 'Google Trends', 'Analytics') para 'entender' el 'mercado', 'cliente' y 'competencia'.", C: "Es 'hacer' 'encuestas' (Entrevistas) 'en persona' (Tradicional).", D: "Es 'crear' el 'producto' (Implementación)." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'mala práctica'. (C) es 'Tradicional'. (D) es 'Implementación'.",
        unidad: 5, orden: 161, subtema: "5.2.1 Estudio de mercado digitales", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es la 'Investigación de Palabras Clave' (Keyword Research)?",
        opciones: { A: "Es 'analizar' 'qué' (términos) 'busca' la 'gente' en 'Google' (Demanda) y 'quién' (competencia) 'aparece'.", B: "Es 'buscar' 'sinónimos' en un 'diccionario'.", C: "Es 'buscar' 'errores' (Bugs) en el 'código'.", D: "Es 'buscar' 'inversionistas' (VC)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'lingüística'. (C) es 'QC'. (D) es 'Financiamiento'.",
        unidad: 5, orden: 162, subtema: "5.2.1 Estudio de mercado digitales", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'herramienta' (digital) se usa para 'medir' el 'tráfico' (audiencia) de 'tu propio' sitio web?",
        opciones: { A: "Google Analytics.", B: "Google Trends.", C: "Google Ads.", D: "Google Docs." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'tendencias'. (C) es 'anuncios'. (D) es 'documentos'.",
        unidad: 5, orden: 163, subtema: "5.2.1 Estudio de mercado digitales", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'herramienta' (digital) se usa para 'comparar' el 'interés' (tendencia) de 'búsqueda' de 'dos términos' (ej. 'Python' vs 'Java')?",
        opciones: { A: "Google Analytics.", B: "Google Trends.", C: "Google Ads.", D: "Google Docs." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'tu sitio'. (C) es 'anuncios'. (D) es 'documentos'.",
        unidad: 5, orden: 164, subtema: "5.2.1 Estudio de mercado digitales", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'herramienta' (digital) se usa para 'analizar' la 'estrategia de SEO/SEM' de la 'competencia'?",
        opciones: { A: "SEMrush / Ahrefs / SimilarWeb.", B: "Google Analytics.", C: "Google Trends.", D: "Google Docs." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'tu sitio'. (C) es 'tendencias'. (D) es 'documentos'.",
        unidad: 5, orden: 165, subtema: "5.2.1 Estudio de mercado digitales", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.2.2. Herramientas tecnológicas para la mercadotecnia digital.
    {
        pregunta: "¿Qué 'herramienta' se usa para 'gestionar' 'campañas de Email Marketing'?",
        opciones: { A: "Mailchimp / SendGrid / Brevo (antes Sendinblue).", B: "Google Analytics (Analítica).", C: "Google Ads (SEM).", D: "Hootsuite (Social Media)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Analítica'. (C) es 'SEM'. (D) es 'Redes Sociales'.",
        unidad: 5, orden: 166, subtema: "5.2.2 Herramientas de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'herramienta' se usa para 'gestionar' (programar) 'publicaciones' en 'múltiples redes sociales'?",
        opciones: { A: "Mailchimp (Email).", B: "Google Analytics (Analítica).", C: "Google Ads (SEM).", D: "Hootsuite / Buffer." },
        respuesta_correcta: "D",
        dificultad: "Fácil",
        explicacion: "Correcto (D). (A) es 'Email'. (B) es 'Analítica'. (C) es 'SEM'.",
        unidad: 5, orden: 167, subtema: "5.2.2 Herramientas de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'herramienta' se usa para 'administrar' la 'relación' (datos, historial) con 'clientes' y 'leads'?",
        opciones: { A: "CRM (ej. Salesforce, HubSpot).", B: "Google Analytics (Analítica).", C: "Google Ads (SEM).", D: "Hootsuite (Social Media)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Analítica'. (C) es 'SEM'. (D) es 'Redes Sociales'.",
        unidad: 5, orden: 168, subtema: "5.2.2 Herramientas de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'herramienta' se usa para 'comprar' 'anuncios' (Ads) en 'Google Search'?",
        opciones: { A: "Google Analytics.", B: "Google Ads (antes AdWords).", C: "Google AdSense.", D: "Google Trends." },
        respuesta_correcta: "B",
        dificultad: "Fácil",
        explicacion: "Correcto (B). (A) es 'Analítica'. (C) es 'para *vender* anuncios (Publisher)'. (D) es 'Tendencias'.",
        unidad: 5, orden: 169, subtema: "5.2.2 Herramientas de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "Un 'CMS' (Content Management System) (ej. 'WordPress') es una 'herramienta' para 'crear' y 'administrar' 'sitios web' (Content Marketing).",
        opciones: { A: "Verdadero.", B: "Falso, es un 'CRM'.", C: "Falso, es 'Email Marketing'.", D: "Falso, es 'SEO'." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'CRM'. (C) es 'Email'. (D) es 'SEO'.",
        unidad: 5, orden: 170, subtema: "5.2.2 Herramientas de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.2.3. Plan de mercadotecnia digital
    {
        pregunta: "¿Qué es un 'Plan de Mercadotecnia Digital'?",
        opciones: { A: "Es la 'estrategia' (documento) que 'define' 'objetivos', 'canales', 'tácticas', 'presupuesto' y 'KPIs' para 'marketing digital'.", B: "Es el 'calendario' (Gantt) del 'proyecto'.", C: "Es el 'presupuesto' (Costo) del 'proyecto'.", D: "Es el 'plan' de 'SQA' (Calidad)." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Tiempo'. (C) es 'Costo'. (D) es 'SQA'.",
        unidad: 5, orden: 171, subtema: "5.2.3 Plan de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es un 'Buyer Persona' (Persona del Comprador)?",
        opciones: { A: "Es el 'PM' (Gerente).", B: "Es el 'Programador'.", C: "Es una 'representación semi-ficticia' (arquetipo) de tu 'cliente ideal', 'basada' en 'investigación'.", D: "Es el 'Inversionista'." },
        respuesta_correcta: "C",
        dificultad: "Fácil",
        explicacion: "Correcto (C). (A), (B) y (D) son 'roles'.",
        unidad: 5, orden: 172, subtema: "5.2.3 Plan de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué es el 'Marketing Funnel' (Embudo de Marketing)?",
        opciones: { A: "Es el 'proceso' (etapas) por el que 'pasa' un 'cliente' (ej. 'TOFU', 'MOFU', 'BOFU').", B: "Es el 'canal' (ej. 'Email', 'SEO').", C: "Es el 'KPI' (ej. 'CTR').", D: "Es el 'objetivo' (ej. 'Ventas')." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Canal'. (C) es 'KPI'. (D) es 'Objetivo'.",
        unidad: 5, orden: 173, subtema: "5.2.3 Plan de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "La 'etapa' 'TOFU' (Top of the Funnel - Superior) del 'Plan' se 'enfoca' en:",
        opciones: { A: "'Generar Ventas' (Conversión).", B: "'Generar Atracción' (Awareness) (ej. 'Blogs', 'Social Media').", C: "'Generar Consideración' (Evaluación) (ej. 'Webinars').", D: "'Generar Retención' (Fidelidad)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'BOFU'. (C) es 'MOFU'. (D) es 'Post-Venta'.",
        unidad: 5, orden: 174, subtema: "5.2.3 Plan de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "La 'etapa' 'BOFU' (Bottom of the Funnel - Inferior) del 'Plan' se 'enfoca' en:",
        opciones: { A: "'Generar Ventas' (Conversión) (ej. 'Demos', 'Trials').", B: "'Generar Atracción' (Awareness) (ej. 'Blogs').", C: "'Generar Consideración' (Evaluación) (ej. 'Webinars').", D: "'Generar Retención' (Fidelidad)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'TOFU'. (C) es 'MOFU'. (D) es 'Post-Venta'.",
        unidad: 5, orden: 175, subtema: "5.2.3 Plan de mercadotecnia digital", tituloUnidad: "Comunicación de negocios TI"
    },

    // 5.2.4. KPI de análisis y evaluación.
    {
        pregunta: "¿Qué es un 'KPI' (Key Performance Indicator) en 'Marketing Digital'?",
        opciones: { A: "Es la 'métrica' (cuantitativa) 'clave' para 'medir' (evaluar) el 'éxito' de un 'objetivo'.", B: "Es la 'opinión' (cualitativa) del 'cliente'.", C: "Es el 'Plan' (estrategia).", D: "Es la 'Herramienta' (ej. 'Google Analytics')." },
        respuesta_correcta: "A",
        dificultad: "Fácil",
        explicacion: "Correcto (A). (B) es 'Cualitativo'. (C) es 'Plan'. (D) es 'Herramienta'.",
        unidad: 5, orden: 176, subtema: "5.2.4 KPI de análisis y evaluación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'KPI' mide el 'porcentaje' de 'clics' (Clicks) vs. 'impresiones' (Impressions)?",
        opciones: { A: "CPC (Costo por Clic).", B: "CPM (Costo por Mil).", C: "CTR (Click-Through Rate).", D: "CAC (Costo de Adquisición)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Costo'. (B) es 'Costo'. (D) es 'Costo'.",
        unidad: 5, orden: 177, subtema: "5.2.4 KPI de análisis y evaluación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'KPI' mide el 'porcentaje' de 'visitantes' que 'realizan' una 'acción' (ej. 'comprar', 'registrarse')?",
        opciones: { A: "Tasa de Conversión (Conversion Rate).", B: "Tasa de Rebote (Bounce Rate).", C: "Tasa de Clics (CTR).", D: "Tasa de Abandono (Churn Rate)." },
        respuesta_correcta: "A",
        dificultad: "Media",
        explicacion: "Correcto (A). (B) es 'Rebote'. (C) es 'CTR'. (D) es 'Churn'.",
        unidad: 5, orden: 178, subtema: "5.2.4 KPI de análisis y evaluación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'KPI' mide el 'costo total' (Marketing + Ventas) para 'conseguir' *un* 'nuevo cliente'?",
        opciones: { A: "LTV (Valor de Vida del Cliente).", B: "CAC (Costo de Adquisición de Cliente).", C: "ROI (Retorno de Inversión).", D: "CPC (Costo por Clic)." },
        respuesta_correcta: "B",
        dificultad: "Media",
        explicacion: "Correcto (B). (A) es 'Ganancia'. (C) es 'Ganancia'. (D) es 'Costo (Clic)'.",
        unidad: 5, orden: 179, subtema: "5.2.4 KPI de análisis y evaluación", tituloUnidad: "Comunicación de negocios TI"
    },
    {
        pregunta: "¿Qué 'KPI' mide la 'ganancia' (Revenue) 'generada' por 'cada dólar' 'gastado' en 'marketing'?",
        opciones: { A: "CAC (Costo de Adquisición).", B: "LTV (Valor de Vida).", C: "ROI (Retorno de Inversión) o ROAS (Retorno de Gasto Publicitario).", D: "Churn (Abandono)." },
        respuesta_correcta: "C",
        dificultad: "Media",
        explicacion: "Correcto (C). (A) es 'Costo'. (B) es 'Ganancia (Cliente)'. (D) es 'Pérdida'.",
        unidad: 5, orden: 180, subtema: "5.2.4 KPI de análisis y evaluación", tituloUnidad: "Comunicación de negocios TI"
    }
];