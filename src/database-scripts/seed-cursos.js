// Importamos las herramientas de Firebase
import { doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { db } from '../scripts/firebase-config.js';

// --- IDs DE FIRESTORE---
const ID_PYTHON = "python"; // <--- ¡NUEVO! (Asegúrate que este sea el ID en tu Firestore)


// --- 🚀 DATOS NUEVOS PARA PYTHON (EXTRAÍDOS DEL PDF) ---
const datosPython = {
    proposito: "Esta unidad de aprendizaje proporciona la habilidad en el uso de una herramienta de programación útil en la solución de problemas de ciencia básica e ingeniería. Es un lenguaje de programación libre, de código abierto, multiplataforma que se utiliza para desarrollar aplicaciones y servicios, y está presente en ámbitos de la industria e investigación. Se imparte en la etapa básica con carácter optativo y pertenece al área de conocimiento Ciencias de la Ingeniería.",
    temario: [
        { 
            unidad: 1, 
            titulo: "Lenguaje de programación interpretado", 
            temas: [
                "1.1 Concepto de lenguaje de programación interpretado.", 
                "1.2 Objetos y estructuras de datos.", 
                "1.2.1 Tipos de datos.", 
                "1.2.2 Números.", 
                "1.2.3 Asignación de variables.", 
                "1.2.4 Cadenas.", 
                "1.2.5 Operaciones con cadenas.", 
                "1.2.5.1 Propiedades de las cadenas y métodos", 
                "1.2.6 Listas.", 
                "1.2.7 Diccionarios.", 
                "1.2.8 Tuplas.", 
                "1.2.9 Conjuntos.", 
                "1.2.10 Booleanos." 
            ] 
        },
        { 
            unidad: 2, 
            titulo: "Expresiones declarativas", 
            temas: [
                "2.1 Operadores de comparación", 
                "2.1.1 Operadores lógicos.", 
                "2.2 Declaraciones", 
                "2.2.1 IF, ELIF y ELSE.", 
                "2.2.2 FOR", 
                "2.3.3 WHILE", 
                "2.3.4 Listas de Comprensión." 
            ] 
        },
        { 
            unidad: 3, 
            titulo: "Métodos y funciones", 
            temas: [
                "3.1 Métodos.", 
                "3.1.1 Objetos", 
                "3.2 Funciones.", 
                "3.2.1 Bloque de instrucciones.", 
                "3.2.2 Estructura de la función.", 
                "3.2.2.1 Argumentos de entrada.", 
                "3.2.2.1 Retorno de argumentos.", 
                "3.2.3 Llamado de funciones.",
                "3.3 Declaraciones anidadas y alcance." 
            ] 
        }
    ]
};

// --- FUNCIÓN QUE SE EJECUTA SOLA ---
(async () => {
    try {
        console.log("Actualizando 'Lenguaje de Programación Python'...");
        const pythonRef = doc(db, "cursos", ID_PYTHON);
        await updateDoc(pythonRef, datosPython);
        console.log("✅ ¡'Python' actualizado con éxito!");

        console.log("--- ¡PROCESO COMPLETADO! ---");

    } catch (error) {
        console.error("🚨 ¡ERROR AL ACTUALIZAR!", error);
    }
})();