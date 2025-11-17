// Importamos las herramientas de Firebase
import { doc, getDocs, collection, addDoc, writeBatch } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { db } from '../scripts/firebase-config.js';

// --- II. IMPORTAR PREGUNTAS (DATOS) ---

// Semestre 3
//import { ID_LENGUAJE_C, preguntasLenguajeC } from './data/semestre-3/lenguaje-c.js';
//import { ID_TECNOLOGIA_SOCIEDAD, preguntasTecnologiaSociedad } from './data/semestre-3/tecnologia-y-sociedad.js';
//import { ID_MATEMATICAS_DISCRETAS, preguntasMatematicasDiscretas } from './data/semestre-3/matematicas-discretas.js';
//import { ID_METODOLOGIA_INVESTIGACION, preguntasMetodologiaInvestigacion } from './data/semestre-3/metodologia-investigacion.js';
//import { ID_ORGANIZACION_COMPUTADORAS, preguntasOrganizacionComputadoras } from './data/semestre-3/organizacion-computadoras.js';
//import { ID_PROGRAMACION_ESTRUCTURADA, preguntasProgramacionEstructurada } from './data/semestre-3/programacion-estructurada.js';
//import { ID_ESTADISTICA_AVANZADA, preguntasEstadisticaAvanzada } from './data/semestre-3/estadistica-avanzada.js';
//import { ID_TALLER_UNIX, preguntasTallerUnix } from './data/semestre-3/taller-sistema-operativo-unix.js';

// Semestre 4
//import { ID_PYTHON, preguntasPython } from './data/semestre-4/python.js';
//import { ID_REQUERIMIENTOS, preguntasRequerimientos } from './data/semestre-4/ing-requerimientos.js';
//import { ID_ESTRUCTURAS, preguntasEstructuras } from './data/semestre-4/estructuras-de-datos.js';
//import { ID_PARADIGMAS, preguntasParadigmas } from './data/semestre-4/paradigmas.js';
//import { ID_ATE, preguntasTecnologiasEmergentes} from './data/semestre-4/ate.js';
//import { ID_POO, preguntasPOO } from './data/semestre-4/programacion-poo.js';
//import { ID_REDES, preguntasRedes } from "./data/semestre-4/redes.js";

// Semestre 5
//import {ID_ADMINISTRACION_SISTEMAS_OPERATIVOS, preguntasAdministracionSistemasOperativos } from './data/semestre-5/admin-sistemas-operativos.js';
//import {ID_AMBIENTES_PROGRAMACION_VISUAL, preguntasAmbientesProgramacionVisual } from './data/semestre-5/ambientes-prog-visual.js';
//import {ID_ANALISIS_ALGORITMOS, preguntasAnalisisAlgoritmos } from './data/semestre-5/analisis-algoritmos.js';
//import {ID_BASES_DATOS, preguntasBasesDatos } from './data/semestre-5/bases-de-datos.js';
//import {ID_INGENIERIA_PROCESOS, preguntasIngenieriaProcesos } from './data/semestre-5/ing-procesos.js';
//import {ID_JAVA, preguntasJava} from './data/semestre-5/java.js';
//import {ID_PATRONES_SOFTWARE, preguntasPatronesSoftware} from './data/semestre-5/patrones-software.js';
//import {ID_TEDS, preguntasTEDS} from './data/semestre-5/teds.js';

// Semestre 6
//import { ID_ANALISIS_DISENO_SOFTWARE, preguntasAnalisisDisenoSoftware } from "./data/semestre-6/analisis-y-diseno-software.js";
//import { ID_APLICACIONES_WEB, preguntasAplicacionesWeb } from "./data/semestre-6/aplicaciones-web.js";
//import { ID_DESARROLLO_ORGANIZACIONAL, preguntasDesarrolloOrganizacional } from "./data/semestre-6/desarrollo-organizacional.js";
//import { ID_GESTION_SEGURIDAD_REDES, preguntasGestionSeguridadRedes } from "./data/semestre-6/gestion-seguridad-redes.js";
//import { ID_HERRAMIENTAS_DESARROLLO_SOFTWARE, preguntasHerramientasDesarrolloSoftware } from "./data/semestre-6/herramientas-desarrollo-software.js";
//import { ID_INTERACCION_HUMANO_COMPUTADORA, preguntasInteraccionHumanoComputadora } from "./data/semestre-6/interaccion-hum-computadora.js";
//import { ID_VALIDACION_VERIFICACION_SOFTWARE, preguntasValidacionVerificacionSoftware } from "./data/semestre-6/validacion-verificacion-soft.js";

// Semestre 7
//import { ID_ADMIN_PROYECTOS_SOFTWARE, preguntasAdminProyectosSoftware } from "./data/semestre-7/administracion-proyectos-software.js";
//import { ID_APLICACIONES_MOVILES, preguntasAplicacionesMoviles } from "./data/semestre-7/aplicaciones-moviles.js";
//import { ID_ASEGURAMIENTO_CALIDAD_SOFTWARE, preguntasAseguramientoCalidadSoftware } from "./data/semestre-7/aseguramiento-calidad-software.js";
//import { ID_COMPUTO_NUBE, preguntasComputoNube } from "./data/semestre-7/computo-en-la-nube.js";
//import { ID_EMPRENDIMIENTO_SOFTWARE, preguntasEmprendimientoSoftware } from "./data/semestre-7/emprendimiento-negocios-software.js";
//import { ID_SEGURIDAD_SOFTWARE, preguntasSeguridadSoftware } from "./data/semestre-7/seguridad-software.js";

// Semestre 8
//import { preguntasAplicacionesInnovadoras, ID_APLICACIONES_INNOVADORAS } from "./data/semestre-8/desarrollo-aplicaciones-innovadoras.js";
//import { ID_DESARROLLO_ORGANIZACIONAL, preguntasDesarrolloOrganizacional } from "./data/semestre-8/desarrollo-organizacional.js";
//import { ID_GESTION_INNOVACION, preguntasGestionInnovacion } from "./data/semestre-8/gestion-innovacion.js";
//import { ID_LABORATORIO_USABILIDAD, preguntasLaboratorioUsabilidad } from "./data/semestre-8/laboratorio-usabilidad.js";
//import { ID_TOPICOS_INVESTIGACION, preguntasTopicosInvestigacion } from "./data/semestre-8/topicos-selectos-investigacion.js";

// --- FUNCIÓN DE EJECUCIÓN DEL SEEDER (Genérica) ---
async function seedCourseQuestions(courseId, preguntasArray, nombreCurso, limpiarColeccion = false) {
    const courseRef = doc(db, "cursos", courseId);
    const preguntasCollectionRef = collection(courseRef, "preguntas");

    try {

        // 1. LIMPIEZA (si se solicitó)
        if (limpiarColeccion) {
            console.log(`1. Limpiando colección anterior para ${nombreCurso}...`);
            const snapshot = await getDocs(preguntasCollectionRef);
            if (snapshot.size > 0) {
                const batch = writeBatch(db);
                snapshot.docs.forEach((d) => {
                    batch.delete(d.ref);
                });
                await batch.commit();
                console.log(`✅ Se eliminaron ${snapshot.size} preguntas existentes.`);
            } else {
                console.log("No había preguntas anteriores que limpiar.");
            }
        }

        // 2. AÑADIR LAS PREGUNTAS
        console.log(`2. Añadiendo ${preguntasArray.length} preguntas para ${nombreCurso}...`);
        const batch = writeBatch(db);
        for (const pregunta of preguntasArray) {
            const newDocRef = doc(preguntasCollectionRef);
            // Añadimos el nombre del curso a CADA pregunta
            batch.set(newDocRef, { ...pregunta, nombreCurso: nombreCurso });
        }
        await batch.commit();

        const successMsg = `✅ ÉXITO: Se guardaron ${preguntasArray.length} preguntas para ${nombreCurso}.`;
        console.log(`%c${successMsg}`, 'color: green; font-weight: bold;');
        alert(successMsg);

        return { success: true, curso: nombreCurso };

    } catch (error) {
        console.error(`🚨 Error catastrófico en el Seeder para ${nombreCurso}:`, error);
        alert(`ERROR (Python): ${error.message}`);

        return { success: false, curso: nombreCurso, message: error.message };
    }
}


// --- IV. FUNCIÓN AUTO-EJECUTABLE (IIFE) - EJECUTA TODO (¡Añadido!) ---
(async () => {
    console.log("%cINICIANDO SEEDER COMPLETO PARA 4TO SEMESTRE...", 'color: yellow; font-weight: bold;');

    // Lista de todas las tareas a ejecutar
    const tareas = [
        // Tareas 3er Semestre
        //seedCourseQuestions(ID_LENGUAJE_C, preguntasLenguajeC, "Lenguaje C", true),
        //seedCourseQuestions(ID_TECNOLOGIA_SOCIEDAD, preguntasTecnologiaSociedad, "Tecnología y Sociedad", true),
        //seedCourseQuestions(ID_MATEMATICAS_DISCRETAS, preguntasMatematicasDiscretas, "Matemáticas Discretas", true),
        //seedCourseQuestions(ID_METODOLOGIA_INVESTIGACION, preguntasMetodologiaInvestigacion, "Metodología de la Investigación", true),
        //seedCourseQuestions(ID_ORGANIZACION_COMPUTADORAS, preguntasOrganizacionComputadoras, "Organización de Computadoras", true),
        //seedCourseQuestions(ID_PROGRAMACION_ESTRUCTURADA, preguntasProgramacionEstructurada, "Programación Estructurada", true),
        //seedCourseQuestions(ID_ESTADISTICA_AVANZADA, preguntasEstadisticaAvanzada, "Estadística Avanzada", true),
        //seedCourseQuestions(ID_TALLER_UNIX, preguntasTallerUnix, "Taller de Sistema Operativo Unix", true),
        
        // Tareas 4to Semestre
        //seedCourseQuestions(ID_PYTHON, preguntasPython, "Lenguaje de Programación Python", true),
        //seedCourseQuestions(ID_REQUERIMIENTOS, preguntasRequerimientos, "Ingeniería de Requerimientos", true),
        //seedCourseQuestions(ID_ESTRUCTURAS, preguntasEstructuras, "Estructuras de Datos", true),
        //seedCourseQuestions(ID_PARADIGMAS, preguntasParadigmas, "Paradigmas de la Programación", true),
        //seedCourseQuestions(ID_ATE, preguntasTecnologiasEmergentes, "Análisis de Tecnologías Emergentes", true),
        //seedCourseQuestions(ID_POO, preguntasPOO, "Programación Orientada a Objetos", true),
        //seedCourseQuestions(ID_REDES, preguntasRedes, "Redes de computadoras", true),

        // Tareas 5to Semestre
        //eedCourseQuestions(ID_ADMINISTRACION_SISTEMAS_OPERATIVOS, preguntasAdministracionSistemasOperativos, "Administración de Sistemas Operativos", true),
        //seedCourseQuestions(ID_AMBIENTES_PROGRAMACION_VISUAL, preguntasAmbientesProgramacionVisual, "Ambientes de Programación Visual", true),
        //seedCourseQuestions(ID_ANALISIS_ALGORITMOS, preguntasAnalisisAlgoritmos, "Análisis de Algoritmos", true),
        //seedCourseQuestions(ID_BASES_DATOS, preguntasBasesDatos, "Bases de Datos", true),
        //seedCourseQuestions(ID_INGENIERIA_PROCESOS, preguntasIngenieriaProcesos, "Ingeniería de Procesos", true),
        //seedCourseQuestions(ID_JAVA, preguntasJava, "Lenguaje de Programación Java", true),
        //seedCourseQuestions(ID_PATRONES_SOFTWARE, preguntasPatronesSoftware, "Patrones de Software", true),
        //seedCourseQuestions(ID_TEDS, preguntasTEDS, "Teoría de Estabilidad y Diseño de Sistemas", true),
        
        // Tareas 6to Semestre
        //seedCourseQuestions(ID_ANALISIS_DISENO_SOFTWARE, preguntasAnalisisDisenoSoftware, "Análisis y Diseño de Software", true),
        //seedCourseQuestions(ID_APLICACIONES_WEB, preguntasAplicacionesWeb, "Desarrollo de Aplicaciones Web", true),
        //seedCourseQuestions(ID_DESARROLLO_ORGANIZACIONAL, preguntasDesarrolloOrganizacional, "Desarrollo Organizacional", true),
        //seedCourseQuestions(ID_GESTION_SEGURIDAD_REDES, preguntasGestionSeguridadRedes, "Gestión y Seguridad de Redes", true),
        //seedCourseQuestions(ID_HERRAMIENTAS_DESARROLLO_SOFTWARE, preguntasHerramientasDesarrolloSoftware, "Herramientas para el Desarrollo de Software", true),
        //seedCourseQuestions(ID_INTERACCION_HUMANO_COMPUTADORA, preguntasInteraccionHumanoComputadora, "Interacción Humano-Computadora", true),
        //seedCourseQuestions(ID_VALIDACION_VERIFICACION_SOFTWARE, preguntasValidacionVerificacionSoftware, "Validación y Verificación del Software", true),

        // Tareas 7mo Semestre
        //seedCourseQuestions(ID_ADMIN_PROYECTOS_SOFTWARE, preguntasAdminProyectosSoftware, "Administración de Proyectos de Software", true),
        //seedCourseQuestions(ID_APLICACIONES_MOVILES, preguntasAplicacionesMoviles, "Aplicaciones Móviles", true),
        //seedCourseQuestions(ID_ASEGURAMIENTO_CALIDAD_SOFTWARE, preguntasAseguramientoCalidadSoftware, "Aseguramiento de la Calidad del Software", true),
        //seedCourseQuestions(ID_COMPUTO_NUBE, preguntasComputoNube, "Cómputo en la Nube", true),
        //seedCourseQuestions(ID_EMPRENDIMIENTO_SOFTWARE, preguntasEmprendimientoSoftware, "Emprendimiento de Negocios de Software", true),
        //seedCourseQuestions(ID_SEGURIDAD_SOFTWARE, preguntasSeguridadSoftware, "Seguridad del Software", true),

        // Tareas 8vo Semestre
        //seedCourseQuestions(ID_APLICACIONES_INNOVADORAS, preguntasAplicacionesInnovadoras, "Desarrollo de Aplicaciones Innovadoras", true),
        //seedCourseQuestions(ID_DESARROLLO_ORGANIZACIONAL, preguntasDesarrolloOrganizacional, "Desarrollo Organizacional", true),
        //seedCourseQuestions(ID_GESTION_INNOVACION, preguntasGestionInnovacion, "Gestión de la Innovación", true),
        //seedCourseQuestions(ID_LABORATORIO_USABILIDAD, preguntasLaboratorioUsabilidad, "Laboratorio de Usabilidad", true),
        //seedCourseQuestions(ID_TOPICOS_INVESTIGACION, preguntasTopicosInvestigacion, "Tópicos Selectos de Investigación", true),

    ];

    // Ejecutar todas las tareas en paralelo
    const resultados = await Promise.all(tareas);

    let errores = 0;
    resultados.forEach(res => {
        if (!res.success) {
            console.error(res.message);
            errores++;
        }
    });

    if (errores === 0) {
        const finalMsg = `\n\n--- 🎉 ¡SEMESTRADO COMPLETO! 🎉 ---\nSe insertaron 60 preguntas (10 por curso) con éxito en la base de datos.`;
        console.log(`%c${finalMsg}`, 'color: #007bff; font-weight: bold; font-size: 16px;');
        alert(finalMsg);
    } else {
        const errorMsg = `\n\n--- ⚠️ PROCESO TERMINADO CON ${errores} ERRORES ⚠️ ---\nRevisa la consola para ver qué cursos fallaron.`;
        console.error(errorMsg);
        alert(errorMsg);
    }
})();