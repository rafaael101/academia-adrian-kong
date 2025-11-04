// Importamos las herramientas de Firebase
import { doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
// Asegúrate que la ruta a tu config sea correcta
import { db } from '../scripts/firebase-config.js'; 

// --- 1. DEFINE AQUÍ LOS CURSOS A ACTUALIZAR ---
// Añade aquí los IDs de los cursos existentes a los que
// quieres añadir estos tres campos.
const CURSOS_A_ACTUALIZAR = [
    {
        id: "redes-de-computadoras",
        url_contenido: "http://fiad.uabc.mx/perch/resources/documents/cartas/istye/36294.pdf", 
        estado_ia: "pendiente",
        publicado: false
    },
    {
        id: "estructuras-de-datos",
        url_contenido: "http://fiad.uabc.mx/perch/resources/documents/cartas/istye/40007.pdf", 
        estado_ia: "pendiente",
        publicado: false
    },
    {
        id: "ate",
        url_contenido: "http://fiad.uabc.mx/perch/resources/documents/cartas/istye/40009.pdf", 
        estado_ia: "pendiente",
        publicado: false
    },
    {
        id: "paradigmas",
        url_contenido: "http://fiad.ens.uabc.mx/perch/resources/documents/cartas/istye/optativas/40032.pdf", 
        estado_ia: "pendiente",
        publicado: false
    },
    {
        id: "programacion-poo",
        url_contenido: "http://fiad.uabc.mx/perch/resources/documents/cartas/istye/40006.pdf", 
        estado_ia: "pendiente",
        publicado: false
    },
    {
        id: "python",
        url_contenido: "http://fiad.ens.uabc.mx/perch/resources/documents/cartas/computacion/optativas/36305.pdf", 
        estado_ia: "pendiente",
        publicado: false
    }
];


// --- 2. FUNCIÓN DE ACTUALIZACIÓN (Se ejecuta sola) ---
(async () => {
    console.log("--- INICIANDO ACTUALIZACIÓN DE METADATOS DE CURSOS ---");
    const tasks = []; // Aquí guardaremos todas las promesas de actualización

    // Iteramos sobre cada curso que definiste arriba
    for (const curso of CURSOS_A_ACTUALIZAR) {
        console.log(`Preparando actualización para: ${curso.id}`);
        
        // 1. Apunta al documento específico en la colección "cursos"
        const docRef = doc(db, "cursos", curso.id);
        
        // 2. Define los datos que se van a actualizar
        const updateData = {
            url_contenido: curso.url_contenido,
            estado_ia: curso.estado_ia,
            publicado: curso.publicado
        };
        
        // 3. Prepara la tarea de actualización
        // updateDoc AÑADIRÁ o MODIFICARÁ estos 3 campos,
        // sin tocar ningún otro dato del curso.
        const updateTask = updateDoc(docRef, updateData);

        tasks.push(updateTask);
    }

    // Si no hay tareas (porque no se cambió ningún placeholder), avisa.
    if (tasks.length === 0) {
        console.warn("No hay tareas para ejecutar. ¿Actualizaste las URLs en el script?");
        alert("No se actualizó nada. Revisa las URLs en el script `update-cursos-metadata.js` y quita los placeholders.");
        return;
    }

    try {
        // 4. Ejecuta todas las tareas de actualización en paralelo
        await Promise.all(tasks);
        
        const successMsg = `✅ ¡Éxito! Se actualizaron ${tasks.length} cursos con los campos 'url_contenido', 'estado_ia' y 'publicado'.`;
        console.log(successMsg);
        alert(successMsg);

    } catch (error) {
        console.error("🚨 Error al actualizar los cursos:", error);
        alert(`Error al actualizar: ${error.message}`);
    }

    console.log("--- PROCESO COMPLETADO ---");
})();