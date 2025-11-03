// Importamos las herramientas de Firebase
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { db } from '../scripts/firebase-config.js';

// --- DEFINE AQUÍ LOS NUEVOS CURSOS ---
const NUEVOS_CURSOS = [
    {
        // 1. El ID personalizado que tú quieres
        id: "estructuras-de-datos", 
        
        // 2. Todos los datos del curso
        data: {
            caracter: "Obligatoria",
            nombre: "Estructuras de Datos",
            semestre: 4, // (o el semestre que sea)
            icono: "assets/icons/estructuras-logo.svg",
            clave: 40007
        }
    },
    {
        id: "ate", 
        
        data: {
            caracter: "Obligatoria",
            nombre: "Análisis de Tecnologías Emergentes",
            semestre: 4, // (o el semestre que sea)
            icono: "assets/icons/ate-logo.svg",
            clave: 40009
        }
    },
    {
        id: "paradigmas", 
        
        data: {
            caracter: "Optativa",
            nombre: "Paradigmas de la Programación",
            semestre: 4, // (o el semestre que sea)
            icono: "assets/icons/paradigmas-logo.svg",
            clave: 40032
        }
    }
];

// --- FUNCIÓN QUE SE EJECUTA SOLA ---
(async () => {
    console.log("--- INICIANDO CARGA DE NUEVOS CURSOS ---");

    const tasks = [];
    
    NUEVOS_CURSOS.forEach(curso => {
        console.log(`Preparando: ${curso.data.nombre}`);
        const docRef = doc(db, "cursos", curso.id);
        tasks.push( setDoc(docRef, curso.data) );
    });

    try {
        // Esperamos a que todas las tareas de creación terminen
        await Promise.all(tasks);
        console.log(`✅ ¡Éxito! Se añadieron/actualizaron ${NUEVOS_CURSOS.length} cursos.`);
    } catch (error) {
        console.error("🚨 Error al añadir nuevos cursos:", error);
    }

    console.log("--- ¡PROCESO COMPLETADO! ---");
})();