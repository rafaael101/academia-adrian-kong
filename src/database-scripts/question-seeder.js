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

// Semestre 4
//import { ID_PYTHON, preguntasPython } from './data/semestre-4/python.js';
//import { ID_REQUERIMIENTOS, preguntasRequerimientos } from './data/semestre-4/ing-requerimientos.js';
//import { ID_ESTRUCTURAS, preguntasEstructuras } from './data/semestre-4/estructuras-de-datos.js';
//import { ID_PARADIGMAS, preguntasParadigmas } from './data/semestre-4/paradigmas.js';
//import { ID_ATE, preguntasATE } from './data/semestre-4/ate.js';
//import { ID_POO, preguntasPOO } from './data/semestre-4/programacion-poo.js';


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
        
        // Tareas 4to Semestre
        //seedCourseQuestions(ID_PYTHON, preguntasPython, "Lenguaje de Programación Python", true),
        //seedCourseQuestions(ID_REQUERIMIENTOS, preguntasRequerimientos, "Ingeniería de Requerimientos", true),
        //seedCourseQuestions(ID_ESTRUCTURAS, preguntasEstructuras, "Estructuras de Datos", true),
        //seedCourseQuestions(ID_PARADIGMAS, preguntasParadigmas, "Paradigmas de la Programación", true),
        //seedCourseQuestions(ID_ATE, preguntasATE, "Análisis de Tecnologías Emergentes", true),
        //seedCourseQuestions(ID_POO, preguntasPOO, "Programación Orientada a Objetos", true),

        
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