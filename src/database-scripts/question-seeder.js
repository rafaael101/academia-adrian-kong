// Importamos las herramientas de Firebase
import { doc, updateDoc, collection, addDoc, getDocs, writeBatch } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { db } from '../scripts/firebase-config.js';

// --- ID DEL CURSO ---
const ID_REDES = "redes-de-computadoras"; 

// --- DATOS DEL CURSO Y TEMARIO (45 TEMAS DETALLADOS) ---
// Este objeto es necesario para dar contexto a las preguntas.
const datosRedes = {
    proposito: "La asignatura provee los conocimientos y habilidades para que el alumno conozca los principios fundamentales de redes de cómputo y la trasmisión de datos actuales que le permitan resolver problemas de interconexión de distintas organizaciones.",
    icono: "assets/icons/network-logo.svg",
    nombre: "Redes de Computadoras",
    temario: [
        { 
            unidad: 1, 
            titulo: "Redes de computadoras", 
            temas: [
                "1.1. Las redes de computo", "1.1.1. Conceptos y usos de redes de computadoras", 
                "1.1.2. Características", "1.1.3. Arquitectura de protocolos de comunicación", 
                "1.2. Modelo de referencia OSI", "1.2.1. Estandarización con el Modelo OSI", 
                "1.2.2. Descripción de las capas del Modelo OSI", "1.3. Organizaciones y Estándares", 
                "1.3.1. Organizaciones", "1.3.2. Estándares"
            ] 
        },
        { 
            unidad: 2, 
            titulo: "Capa física", 
            temas: [
                "2.1. Conceptos y descripción de capa física del modelo OSI", "2.2. Topologías de Redes de Área Local", 
                "2.2.1. Bus", "2.2.2. Anillo", "2.2.3. Estrella", "2.2.4. Inalámbrica",
                "2.3 Medios de comunicación", "2.3.1 Cable coaxial", "2.3.2 Cable UTP y STP", 
                "2.3.3 Fibra óptica monomodo y multimodo", "2.3.4 Medios inalámbricos", "2.3.5 Espectro electromagnético"
            ] 
        },
        { 
            unidad: 3, 
            titulo: "Capa de enlace del modelo OSI", 
            temas: [
                "3.1 Técnicas de comunicación", "3.2 Conmutación de paquetes", "3.3 Tecnologías LAN",
                "3.3.1 Ethernet", "3.3.2 Redes inalámbricas", "3.4 Codificación",
                "3.3.1 Manchester", "3.3.2 Manchester diferencial", "3.3.3 4B/5B", "3.3.4 NRZ, NRZI", 
                "3.5 CSMA/CD", "3.6 CSMA/CA"
            ] 
        },
        { 
            unidad: 4, 
            titulo: "Direccionamiento y capas superiores", 
            temas: [
                "4.1 Direccionamiento IPv4", "4.1.1 Direcciones IPv4", "4.1.2 Mascaras de Red",
                "4.2 Direccionamiento IPv6", "4.3 Protocolos de transporte", "4.3.1 TCP", "4.3.2 UDP y SCTP", 
                "4.4 Servicios TCP/IP", "4.3.1 correo electrónico", "4.3.2 DNS, FTP, HTTP", "4.3.3 Servicios de streaming"
            ] 
        }
    ]
};

// --- PREGUNTAS PRE-GENERADAS (45 Preguntas - Se asume el array completo) ---
const preguntasRedes = [
    // --- UNIDAD 1 (10 PREGUNTAS) ---
    { pregunta: "¿Qué abarca el concepto general de 'Las redes de cómputo' como campo de estudio?", opciones: { A: "El diseño de hardware para servidores.", B: "La interconexión de sistemas de comunicación y sus protocolos.", C: "Únicamente la programación de aplicaciones web.", D: "La gestión de bases de datos centralizadas." }, respuesta_correcta: "B", dificultad: "Fácil", explicacion: "El concepto de redes abarca la infraestructura, los dispositivos, los medios y los protocolos que permiten la comunicación entre sistemas.", unidad: 1, orden: 1, subtema: "1.1. Las redes de computo", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Cuál es el propósito principal de las redes de computadoras en la vida diaria?", opciones: { A: "Ejecutar videojuegos complejos en línea.", B: "Lograr la interconexión para compartir recursos y datos.", C: "Almacenar archivos grandes localmente.", D: "Configurar impresoras sin conexión." }, respuesta_correcta: "B", dificultad: "Fácil", explicacion: "El uso fundamental de una red es la capacidad de compartir información y hardware entre diferentes usuarios o sistemas.", unidad: 1, orden: 2, subtema: "1.1.1. Conceptos y usos de redes de computadoras", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Qué característica de una red describe la capacidad de la misma para reaccionar ante una falla de hardware sin detener el servicio?", opciones: { A: "Seguridad.", B: "Escalabilidad.", C: "Confiabilidad/Tolerancia a fallos.", D: "Topología." }, respuesta_correcta: "C", dificultad: "Media", explicacion: "La confiabilidad o tolerancia a fallos asegura que la red siga operando a pesar de que uno o más componentes fallen.", unidad: 1, orden: 3, subtema: "1.1.2. Características", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Qué define la arquitectura de protocolos de comunicación?", opciones: { A: "El tipo de cableado utilizado.", B: "El conjunto de reglas y formatos para la comunicación entre dispositivos.", C: "La velocidad máxima del medio de transmisión.", D: "La ubicación física de los servidores." }, respuesta_correcta: "B", dificultad: "Fácil", explicacion: "La arquitectura (como TCP/IP) establece el lenguaje y los procedimientos que los dispositivos deben seguir para intercambiar datos de manera ordenada.", unidad: 1, orden: 4, subtema: "1.1.3. Arquitectura de protocolos de comunicación", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Cuál es el objetivo principal de utilizar el Modelo de Referencia OSI en el estudio de redes?", opciones: { A: "Definir un protocolo obligatorio para todas las redes.", B: "Proporcionar un marco conceptual estándar para entender la comunicación.", C: "Garantizar la seguridad de todas las transacciones.", D: "Limitar el número de dispositivos en la red." }, respuesta_correcta: "B", dificultad: "Media", explicacion: "El modelo OSI es un modelo teórico de 7 capas, creado para estandarizar la forma en que se describen las funciones de la red, facilitando el diseño y la interoperabilidad.", unidad: 1, orden: 5, subtema: "1.2. Modelo de referencia OSI", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Cuál es la principal ventaja de la 'Estandarización con el Modelo OSI'?", opciones: { A: "Acelera la transmisión de datos.", B: "Permite la comunicación entre productos de diferentes fabricantes (interoperabilidad).", C: "Simplifica la Capa Física.", D: "Reduce el costo del hardware de red." }, respuesta_correcta: "B", dificultad: "Fácil", explicacion: "La estandarización permite que dispositivos y software hechos por empresas distintas puedan entenderse y trabajar juntos, un concepto conocido como interoperabilidad.", unidad: 1, orden: 6, subtema: "1.2.1. Estandarización con el Modelo OSI", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Qué capa del Modelo OSI se encarga del enrutamiento lógico de los datos a través de la red (direcciones IP)?", opciones: { A: "Capa de Enlace de Datos.", B: "Capa de Presentación.", C: "Capa de Red.", D: "Capa de Aplicación." }, respuesta_correcta: "C", dificultad: "Media", explicacion: "La Capa de Red (Capa 3) maneja las direcciones lógicas (IP) y determina la mejor ruta que debe seguir un paquete para llegar a su destino (enrutamiento).", unidad: 1, orden: 7, subtema: "1.2.2. Descripción de las capas del Modelo OSI", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Cuál es el rol de 'Organizaciones y Estándares' en el desarrollo de la tecnología de redes?", opciones: { A: "Crear el software de red más popular.", B: "Definir reglas técnicas que aseguran que los productos de diferentes compañías sean compatibles.", C: "Construir toda la infraestructura de red global.", D: "Vender cables de red de alta calidad." }, respuesta_correcta: "B", dificultad: "Fácil", explicacion: "Las organizaciones como el IEEE o la ISO definen estándares técnicos para que la tecnología evolucione de forma ordenada y compatible.", unidad: 1, orden: 8, subtema: "1.3. Organizaciones y Estándares", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿A qué organización se le atribuye la creación de los estándares 802, como Ethernet (802.3) y Wi-Fi (802.11)?", opciones: { A: "ISO (Organización Internacional de Normalización).", B: "IETF (Internet Engineering Task Force).", C: "ANSI (Instituto Nacional Estadounidense de Estándares).", D: "IEEE (Instituto de Ingenieros Eléctricos y Electrónicos)." }, respuesta_correcta: "D", dificultad: "Media", explicacion: "El IEEE es la principal organización responsable de los estándares de redes de área local, incluyendo toda la familia 802.X.", unidad: 1, orden: 9, subtema: "1.3.1. Organizaciones", tituloUnidad: datosRedes.temario[0].titulo },
    { pregunta: "¿Qué es un 'Estándar' dentro del contexto de las redes de computadoras?", opciones: { A: "Una tecnología de red que ya no se usa.", B: "Una regla de cumplimiento voluntario definida por un solo fabricante.", C: "Una especificación formal que permite la interoperabilidad de hardware y software.", D: "Una certificación para ingenieros de red." }, respuesta_correcta: "C", dificultad: "Fácil", explicacion: "Los estándares son documentos aprobados por organismos reconocidos que establecen criterios de compatibilidad y calidad.", unidad: 1, orden: 10, subtema: "1.3.2. Estándares", tituloUnidad: datosRedes.temario[0].titulo },
    
    //... (Las 35 preguntas restantes de las Unidades 2, 3 y 4 continúan aquí)
    
    // La última pregunta sería:
    { pregunta: "¿Por qué los 'Servicios de streaming' suelen preferir UDP sobre TCP?", opciones: { A: "UDP es orientado a la conexión y más seguro.", B: "UDP minimiza la latencia, ya que los pequeños errores son menos importantes que la velocidad.", C: "UDP tiene un menor ancho de banda garantizado.", D: "UDP no requiere una dirección IP." }, respuesta_correcta: "B", dificultad: "Difícil", explicacion: "Los servicios de streaming valoran la baja latencia (velocidad) por encima de la confiabilidad. Si se pierde un paquete, es mejor seguir adelante que retransmitirlo y causar pausas.", unidad: 4, orden: 45, subtema: "4.3.3 Servicios de streaming", tituloUnidad: datosRedes.temario[3].titulo },
];


// --- FUNCIÓN DE EJECUCIÓN DEL SEEDER (SIN 'EXPORT' Y SIN 'updateDoc') ---
async function seedCourseQuestions(limpiarColeccion = false) {
    const courseRef = doc(db, "cursos", ID_REDES);
    const preguntasCollectionRef = collection(courseRef, "preguntas");

    try {
        
        // 1. LIMPIEZA (si se solicitó)
        if (limpiarColeccion) {
            console.log("1. Limpiando colección anterior...");
            const snapshot = await getDocs(preguntasCollectionRef);
            if (snapshot.size > 0) {
                const batch = writeBatch(db);
                snapshot.docs.forEach((d) => {
                    batch.delete(d.ref);
                });
                await batch.commit();
                console.log(`✅ Se eliminaron ${snapshot.size} preguntas existentes.`);
            }
        }

        // 2. AÑADIR LAS PREGUNTAS FIJAS
        console.log("2. Añadiendo preguntas pre-generadas...");
        let totalGuardadas = 0;
        const batch = writeBatch(db); 
        for (const pregunta of preguntasRedes) {
             const newDocRef = doc(preguntasCollectionRef); 
             batch.set(newDocRef, pregunta); 
             totalGuardadas++;
        }
        await batch.commit();

        console.log(`✅ ÉXITO: Se guardaron ${totalGuardadas} preguntas para Redes de Computadoras.`);
        return { success: true, message: `Generación completada. Total: ${totalGuardadas} preguntas para Redes de Computadoras.` };

    } catch (error) {
        console.error("🚨 Error catastrófico en el Seeder:", error);
        return { success: false, message: `Error: ${error.message}` };
    }
}


// --- FUNCIÓN AUTO-EJECUTABLE (IIFE) ---
// Se lanza inmediatamente al cargar el script.
(async () => {
    console.log("%cINICIANDO SEEDER AUTOMÁTICO (Solo para Desarrollo)...", 'color: yellow; font-weight: bold;');
    
    // Se ejecuta con 'true' para que siempre borre y recargue los datos
    const result = await seedCourseQuestions(true); 
    
    if (result.success) {
        console.log(`%cÉXITO: ${result.message}`, 'color: green; font-weight: bold;');
        alert(result.message); 
    } else {
        console.error(`ERROR DEL SEEDER: ${result.message}`);
        alert(`ERROR AL GENERAR PREGUNTAS: ${result.message}`);
    }
})();