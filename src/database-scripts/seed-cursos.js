// Importamos las herramientas de Firebase
import { doc, updateDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { db } from '../scripts/firebase-config.js';

// --- IDs DE FIRESTORE (REEMPLAZA ESTO) ---
const ID_ESTRUCTURAS = "estructuras-de-datos";
const ID_PARADIGMAS = "paradigmas";
const ID_ATE = "ate";

// --- DATOS PARA ESTRUCTURAS DE DATOS ---
const datosEstructuras = {
    proposito: "La unidad de aprendizaje tiene como finalidad que el alumno conozca las estructuras de datos para que sea capaz de seleccionar y aplicar las mismas de manera adecuada en la construcción de software de procesamiento de información de forma eficiente, permitiéndole al alumno desarrollar habilidades de análisis y programación. Está unidad de aprendizaje forma parte de la etapa disciplinaria, es de carácter obligatoria, pertenece al área de conocimiento de métodos y tecnologías de software de la licenciatura de Ingeniero en Software y Tecnologías Emergentes y no es necesario haber aprobado una unidad de aprendizaje previa para cursarla.",
    temario: [
        { unidad: 1, titulo: "Listas Enlazadas", temas: ["1.1 Definición", "1.1.1 Listas enlazadas sencillas", "1.1.2 Listas enlazadas dobles", "1.1.3 Listas enlazadas circulares", "1.2 Implementación y aplicaciones", "1.3 Solución de problemas"] },
        { unidad: 2, titulo: "Pilas", temas: ["2.1 Definición", "2.2 Implementación y aplicaciones", "2.3 Solución de problemas"] },
        { unidad: 3, titulo: "Colas", temas: ["3.1 Definición", "3.2 Implementación y aplicaciones", "3.3 Solución de problemas"] },
        { unidad: 4, titulo: "Arboles", temas: ["4.1 Definición", "4.1.1 Árboles binarios", "4.1.2 Árboles genéricos", "4.1.3 Árboles de expresiones", "4.1.4 Árboles de búsqueda", "4.1.5 Otros tipos de árboles", "4.2 Implementación y aplicaciones", "4.3 Solución de problemas"] },
        { unidad: 5, titulo: "Colas con prioridad y montones", temas: ["5.1 Definiciones", "5.1.1 Implementación y aplicaciones de las colas con prioridad", "5.1.2 Montones (heaps)", "5.2 Implementación y aplicaciones de los montones", "5.3 Solución de problemas"] },
        { unidad: 6, titulo: "Tablas hash", temas: ["6.1 Definición", "6.2 Implementación y aplicaciones", "6.3 Solución de problemas"] }
    ]
};

// --- DATOS PARA PARADIGMAS DE LA PROGRAMACIÓN ---
const datosParadigmas = {
    proposito: "La finalidad de la unidad de aprendizaje es la comparación de los diferentes paradigmas de programación para el desarrollo de programas de cómputo. La utilidad de esta radica en que le permite al estudiante determinar el paradigma de programación que debe utilizar considerando la problemática a la que se enfrenta, así como seleccionar el lenguaje de programación adecuado. Se imparte en la etapa disciplinaria con carácter optativo. Pertenece al área de conocimiento Métodos y Tecnologías de Software.",
    temario: [
        { unidad: 1, titulo: "Lenguajes de programación", temas: ["1.1 Historia y antecedentes", "1.2 Niveles de descripción", "1.2.1 Léxico y sintaxis", "1.2.2 Semántica", "1.2.3 Pragmática", "1.2.4 Compiladores e intérpretes"] },
        { unidad: 2, titulo: "Elementos fundamentales de los lenguajes de programación", temas: ["2.1 Nombres y entorno", "2.1.1 Nombres y objetos", "2.1.2 Entornos y bloques", "2.1.3 Reglas de alcance", "2.2 Administración de la memoria", "2.3 Estructuras de control", "2.3.1 Expresiones", "2.3.2 Comandos", "2.3.3 Secuencia", "2.3.4 Selección", "2.3.5 Iteración", "2.3.6 Recursión", "2.4 Subprogramas", "2.5 Tipos de datos"] },
        { unidad: 3, titulo: "El paradigma orientado a objetos", temas: ["3.1 Conceptos fundamentales", "3.2 Aspectos de implementación", "3.3 Polimorfismo y genéricos"] },
        { unidad: 4, titulo: "El paradigma funcional", temas: ["4.1 Conceptos fundamentales", "4.2 Evaluación", "4.3 Programación en un lenguaje funcional"] },
        { unidad: 5, titulo: "El paradigma lógico", temas: ["5.1 Conceptos fundamentales", "5.2 Sintaxis y el modelo computacional", "5.3 Programación en un lenguaje lógico"] }
    ]
};

// --- DATOS PARA ANÁLISIS DE TECNOLOGÍAS EMERGENTES ---
const datosATE = {
    proposito: "Análisis de Tecnologías Emergentes sitúa el estudio de una variedad de herramientas actuales que facilitan la comprensión y solución de problemas complejos tanto en la industria como en la sociedad a través del uso de las tecnologías de software y hardware. Esto le permitirá al estudiante que conozca, analice e interactúe con la diversidad de tecnologías emergentes para identificar las mejores soluciones a problemáticas de usuarios finales. Esta asignatura es de carácter obligatorio de la etapa disciplinaria y contribuye al área de conocimiento Métodos y Tecnologías de Software.",
    temario: [
        { 
            unidad: 1, 
            titulo: "Introducción a las tecnologías emergentes", 
            temas: [
                "1.1. Conceptualización y contextualización de tecnologías emergentes",
                "1.2. Componentes base de tecnologías emergentes",
                "1.2.1. Sensores",
                "1.2.2. Datos",
                "1.2.3. Redes y protocolos de comunicación",
                "1.2.4. Dispositivos de cómputo y embebidos para sistemas inteligentes"
            ] 
        },
        { 
            unidad: 2, 
            titulo: "Tecnologías Emergentes", 
            temas: [
                "2.1. Aprendizaje automático",
                "2.2. Datos masivos",
                "2.3. Ambientes inteligentes",
                "2.4. Cómputo móvil y vestible",
                "2.5. Cómputo en la nube",
                "2.6. Internet de las cosas",
                "2.7. Realidad Virtual",
                "2.8. Realidad aumentada",
                "2.9. Visión computacional"
            ] 
        }
    ]
};

// --- FUNCIÓN QUE SE EJECUTA SOLA ---
(async () => {
    try {
        console.log("Actualizando 'Estructuras de Datos'...");
        const estructurasRef = doc(db, "cursos", ID_ESTRUCTURAS);
        await updateDoc(estructurasRef, datosEstructuras);
        console.log("✅ ¡'Estructuras' actualizado con éxito!");

        console.log("Actualizando 'Paradigmas de la Programación'...");
        const paradigmasRef = doc(db, "cursos", ID_PARADIGMAS);
        await updateDoc(paradigmasRef, datosParadigmas);
        console.log("✅ ¡'Paradigmas' actualizado con éxito!");
        
        console.log("Actualizando 'Análisis de Tecnologías Emergentes'...");
        const ateRef = doc(db, "cursos", ID_ATE);
        await updateDoc(ateRef, datosATE);
        console.log("✅ ¡'ATE' actualizado con éxito!");

        console.log("--- ¡PROCESO COMPLETADO! ---");

    } catch (error) {
        console.error("🚨 ¡ERROR AL ACTUALIZAR!", error);
    }
})();