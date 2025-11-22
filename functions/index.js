/* eslint-disable max-len */
const {GoogleGenerativeAI} = require("@google/generative-ai");

const GEN_AI_KEY = "AIzaSyAZaAULQMZ9fJ6dAjJdLH0TWIYpw-0gvmk";

const genAI = new GoogleGenerativeAI(GEN_AI_KEY);
const model = genAI.getGenerativeModel({model: "gemini-2.0-flash"});

const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore, FieldValue} = require("firebase-admin/firestore");

// Firebase Admin
initializeApp();
const db = getFirestore();
// --- FUNCIONES HELPER PARA FECHAS (EN EL SERVIDOR) ---
/**
 * Convierte cualquier cosa (Timestamp o Date) a un objeto Date de JS.
 * @param {object} timestamp - El timestamp o fecha a convertir.
 * @return {Date} - El objeto Date o null si no es válido.
 */
function toJsDate(timestamp) {
  if (!timestamp) return null;
  if (typeof timestamp.toDate === "function") {
    return timestamp.toDate();
  }

  if (timestamp instanceof Date) {
    return timestamp;
  }
  return null;
}

/**
 * Comprueba si un Timestamp de Firestore es de hoy.
 * @param {object} timestamp - El timestamp a comprobar.
 * @return {boolean} - True si es hoy.
 */
function isToday(timestamp) {
  const date = toJsDate(timestamp);
  if (!date) return false;

  const today = new Date();

  return date.toDateString() === today.toDateString();
}

/**
 * Comprueba si un Timestamp de Firestore es de ayer.
 * @param {object} timestamp - El timestamp a comprobar.
 * @return {boolean} - True si es ayer.
 */
function isYesterday(timestamp) {
  const date = toJsDate(timestamp);
  if (!date) return false;

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  return date.toDateString() === yesterday.toDateString();
}

/**
 * ===============================================================
 * FUNCIÓN HU-10: OBTENER PREGUNTA
 * ===============================================================
 */
exports.obtenerSiguientePregunta = onCall(async (request) => {
  const {courseId} = request.data;
  const userId = request.auth.uid;

  if (!courseId || !userId) throw new HttpsError("unauthenticated", "Faltan datos.");

  try {
    // Obtener progreso del usuario
    const userRef = db.collection("users").doc(userId);
    const progresoRef = userRef.collection("progreso_asignaturas").doc(courseId);
    const progresoSnap = await progresoRef.get();

    let unidadActual = 1;
    let preguntasVistasIds = [];

    if (progresoSnap.exists) {
      const data = progresoSnap.data();
      unidadActual = data.unidadActual || 1;
      // Leemos el historial de preguntas respondidas (para no repetir)
      preguntasVistasIds = data.preguntasVistas || [];
    }

    // Obtener TODAS las preguntas de la unidad actual
    const preguntasRef = db.collection("cursos").doc(courseId).collection("preguntas");
    const snapshot = await preguntasRef
        .where("unidad", "==", unidadActual)
        .select("dificultad", "subtema", "tituloUnidad") // Solo info para la IA
        .get();

    if (snapshot.empty) {
      return {quizCompleto: true, message: "No hay contenido en esta unidad."};
    }

    // Filtrar preguntas de la DB no vistas por el usuario
    const preguntasDisponibles = snapshot.docs
        .map((doc) => ({id: doc.id, ...doc.data()}))
        .filter((p) => !preguntasVistasIds.includes(p.id));

    // CASO: FIN DE UNIDAD (No quedan preguntas disponibles)
    if (preguntasDisponibles.length === 0) {
      const nuevaUnidad = unidadActual + 1;

      // Guardamos el avance de unidad en la DB
      await progresoRef.set({
        unidadActual: nuevaUnidad,
      }, {merge: true});

      // Avisamos al frontend para que recargue y pida preguntas de la nueva unidad
      return {
        cambioDeUnidad: true,
        message: `¡Unidad ${unidadActual} completada! Avanzando a la Unidad ${nuevaUnidad}...`,
      };
    }

    // CASO: SELECCIÓN CON IA (Gemini)
    const esNuevo = preguntasVistasIds.length === 0;

    const prompt = `
      Actúa como un profesor experto.
      CONTEXTO: Estudiante en Unidad ${unidadActual}.
      ESTADO: ${esNuevo ? "Nuevo en el tema (iniciar con BÁSICO)." : "Ya ha avanzado."}
      
      TAREA: De la siguiente lista JSON, elige el ID de la mejor pregunta para continuar.
      LISTA: ${JSON.stringify(preguntasDisponibles)}
      
      REGLA: Responde SOLO con el ID (string). Nada más.
    `;

    const result = await model.generateContent(prompt);
    let selectedId = result.response.text().trim().replace(/['"`]/g, ""); // Limpiar respuesta

    console.log(`🤖 Gemini eligió: ${selectedId}`);

    // Obtener la pregunta elegida de la DB
    let preguntaFinalDoc = await preguntasRef.doc(selectedId).get();

    // Fallback de seguridad (por si la IA alucina un ID que no existe)
    if (!preguntaFinalDoc.exists) {
      console.warn("Gemini falló ID. Usando fallback.");
      selectedId = preguntasDisponibles[0].id;
      preguntaFinalDoc = await preguntasRef.doc(selectedId).get();
    }

    // Retornar al Frontend
    const qData = preguntaFinalDoc.data();
    // eslint-disable-next-line no-unused-vars
    const {respuesta_correcta: respuestaCorrecta, explicacion, ...safeData} = qData;

    return {
      ...safeData,
      preguntaId: selectedId,
      titulo: `${qData.nombreCurso || "Curso"} / Unidad ${unidadActual}: ${qData.tituloUnidad || "General"}`,
    };
  } catch (error) {
    console.error("Error IA:", error);
    throw new HttpsError("internal", "Error obteniendo pregunta.");
  }
});

/**
 * ===============================================================
 * FUNCIÓN HU-11: EVALUAR RESPUESTA (CORREGIDA)
 * ===============================================================
 */
exports.evaluarRespuesta = onCall(
    async (request) => {
      const {courseId, preguntaId, respuestaUsuario, timeLeft} = request.data;
      const userId = request.auth.uid;

      if (!userId || !courseId || !preguntaId) {
        throw new HttpsError("unauthenticated", "Faltan datos.");
      }

      const isExitOrTimeout = (respuestaUsuario === "USER_EXIT" || respuestaUsuario === "TIME_OUT");
      let esCorrecta = false;
      let puntosGanados = 0;

      try {
      //Obtener respuesta correcta
        const preguntaRef = db.collection("cursos").doc(courseId).collection("preguntas").doc(preguntaId);
        const preguntaSnap = await preguntaRef.get();
        if (!preguntaSnap.exists) throw new HttpsError("not-found", "Pregunta no encontrada.");

        const data = preguntaSnap.data();
        const respuestaCorrecta = data.respuesta_correcta;
        const explicacion = data.explicacion;
        const dificultad = data.dificultad || "Fácil";

        // Evaluar
        if (isExitOrTimeout) {
          esCorrecta = false;
        } else {
          esCorrecta = (respuestaUsuario === respuestaCorrecta);
        }

        // Actualizar Progreso (Unidad/Orden) y PREGUNTAS VISTAS
        // CORRECCIÓN: Esto va al documento de progreso, no al usuario
        const progresoRef = db.collection("users").doc(userId).collection("progreso_asignaturas").doc(courseId);

        const progresoUpdates = {
          unidadActual: data.unidad,
          ordenActual: data.orden,
          // Guardamos el historial para que la IA lo lea
          preguntasVistas: FieldValue.arrayUnion(preguntaId),
        };
        await progresoRef.set(progresoUpdates, {merge: true});


        // Actualizar Usuario (Puntos y Racha) - Solo si es correcta
        if (esCorrecta) {
          const userRef = db.collection("users").doc(userId);
          const userSnap = await userRef.get();
          const userData = userSnap.data();
          const userUpdates = {};

          // Puntos
          let puntosBase = 10;
          if (dificultad === "Media") puntosBase = 20;
          if (dificultad === "Difícil") puntosBase = 30;

          const bonusTiempo = (Number.isInteger(timeLeft) && timeLeft > 0) ? timeLeft : 0;
          puntosGanados = puntosBase + bonusTiempo;
          userUpdates.puntosTotales = FieldValue.increment(puntosGanados);

          // Racha
          const lastStreak = userData.fecha_ultima_racha;
          if (lastStreak && isToday(lastStreak)) {
          // Ya jugó hoy
          } else if (lastStreak && isYesterday(lastStreak)) {
            userUpdates.racha = FieldValue.increment(1);
            userUpdates.fecha_ultima_racha = FieldValue.serverTimestamp();
          } else {
            userUpdates.racha = 1;
            userUpdates.fecha_ultima_racha = FieldValue.serverTimestamp();
          }

          if (Object.keys(userUpdates).length > 0) {
            await userRef.update(userUpdates);
          }
        }

        return {
          esCorrecta,
          respuestaCorrecta,
          explicacion,
          puntosGanados,
        };
      } catch (error) {
        console.error("Error evaluarRespuesta:", error);
        throw new HttpsError("internal", error.message);
      }
    },
);

// Importamos el 'onSchedule'
const {onSchedule} = require("firebase-functions/v2/scheduler");

/**
 * ===============================================================
 * FUNCIÓN HU-19: ACTUALIZAR RANKING GLOBAL
 * Se ejecuta automáticamente cada 5 minutos.
 * ===============================================================
 */
exports.actualizarRankingGlobal = onSchedule("every 30 minutes", async (event) => {
  console.log("Ejecutando actualización de ranking global...");

  try {
    // Obtener el Top 100 de usuarios por puntos
    const usersRef = db.collection("users");
    const snapshot = await usersRef
        .orderBy("puntosTotales", "desc") // Ordenar de mayor a menor
        .limit(100) // Solo los primeros 100
        .get();

    if (snapshot.empty) {
      console.log("No se encontraron usuarios.");
      return;
    }

    // Usar un "Batch" para escribir todos los cambios en una sola operación
    const batch = db.batch();
    const rankingRef = db.collection("ranking_global"); // Colección de destino

    // Crear los documentos en la colección 'ranking_global'
    snapshot.docs.forEach((userDoc, index) => {
      const userData = userDoc.data();

      // Usamos el UID del usuario como ID del documento en el ranking
      const docRef = rankingRef.doc(userDoc.id);

      batch.set(docRef, {
        posicion: index + 1, // Asignar posición
        nombre: userData.nombre,
        puntosTotales: userData.puntosTotales,
        userId: userDoc.id, // Guardamos el ID para la HU-20
      });
    });

    // Ejecutar el batch
    await batch.commit();
    console.log("Ranking Global (Top 100) actualizado exitosamente.");
  } catch (error) {
    console.error("Error al actualizar el ranking global:", error);
  }
});
