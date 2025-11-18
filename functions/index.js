/* eslint-disable max-len */

const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore, FieldValue} = require("firebase-admin/firestore");

// Inicializar Firebase Admin
initializeApp();
const db = getFirestore();
// --- 🔑 FUNCIONES HELPER PARA FECHAS (EN EL SERVIDOR) ---
/**
 * Convierte cualquier cosa (Timestamp o Date) a un objeto Date de JS.
 * @param {object} timestamp - El timestamp o fecha a convertir.
 * @return {Date} - El objeto Date o null si no es válido.
 */
function toJsDate(timestamp) {
  if (!timestamp) return null;
  // Si tiene el método toDate (es un Timestamp de Firestore), úsalo.
  if (typeof timestamp.toDate === "function") {
    return timestamp.toDate();
  }
  // Si ya es una fecha de JS, úsala directamente.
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
  // Comparamos solo la fecha (día/mes/año)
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
  // Comparamos solo la fecha
  return date.toDateString() === yesterday.toDateString();
}

/**
 * ===============================================================
 * 🚀 FUNCIÓN HU-10: OBTENER PREGUNTA
 * (Esta función ya estaba bien)
 * ===============================================================
 */
exports.obtenerSiguientePregunta = onCall(
    async (request) => {
      const courseId = request.data.courseId;
      const userId = request.auth.uid;

      if (!courseId || !userId) {
        throw new HttpsError("unauthenticated", "Autenticación o courseId faltantes.");
      }

      // --- 1. Determinar qué pregunta sigue (Estado de Progreso) ---
      const progresoRef = db.collection("users").doc(userId).collection("progreso_asignaturas").doc(courseId);
      const progresoSnap = await progresoRef.get();

      let targetUnidad = 1;
      let targetOrden = 1;

      // 🔑 AQUÍ SÍ VA .exists (SIN paréntesis) porque es el Admin SDK
      if (progresoSnap.exists) {
        const progreso = progresoSnap.data();
        targetUnidad = progreso.unidadActual || 1;
        targetOrden = (progreso.ordenActual || 0) + 1;
      }

      // --- 2. Buscar la siguiente pregunta en la unidad actual ---
      const preguntasRef = db.collection("cursos").doc(courseId).collection("preguntas");
      let querySnapshot = await preguntasRef
          .where("unidad", "==", targetUnidad)
          .where("orden", "==", targetOrden)
          .limit(1)
          .get();

      // --- 3. Si no existe, buscar la primera de la siguiente unidad ---
      if (querySnapshot.empty) {
        querySnapshot = await preguntasRef
            .where("unidad", ">", targetUnidad)
            .orderBy("unidad", "asc")
            .orderBy("orden", "asc")
            .limit(1)
            .get();

        if (querySnapshot.empty) {
          return {quizCompleto: true, message: "¡Felicidades, has terminado todas las preguntas!"};
        }
      }

      // --- 4. Devolver la pregunta encontrada ---
      const preguntaDoc = querySnapshot.docs[0];
      const questionData = preguntaDoc.data();

      // eslint-disable-next-line camelcase, no-unused-vars
      const {respuesta_correcta, explicacion, ...quizDataToClient} = questionData;

      return {
        ...quizDataToClient,
        preguntaId: preguntaDoc.id,
        titulo: `${questionData.nombreCurso || "Curso"} / Unidad ${questionData.unidad}: ${questionData.tituloUnidad}`,
      };
    },
);

/**
 * ===============================================================
 * 🛡️ FUNCIÓN HU-11: EVALUAR RESPUESTA (CORREGIDA)
 * ===============================================================
 */
exports.evaluarRespuesta = onCall(
    async (request) => {
      const {courseId, preguntaId, respuestaUsuario, timeLeft} = request.data;
      const userId = request.auth.uid;

      if (!userId || !courseId || !preguntaId) {
        throw new HttpsError("unauthenticated", "Faltan parámetros de autenticación o del quiz.");
      }

      const isExitOrTimeout = (respuestaUsuario === "USER_EXIT" || respuestaUsuario === "TIME_OUT");
      let esCorrecta = false;
      let puntosGanados = 0;

      try {
      // --- 1. Obtener la respuesta correcta de Firestore ---
        const preguntaRef = db.collection("cursos").doc(courseId).collection("preguntas").doc(preguntaId);
        const preguntaSnap = await preguntaRef.get(); // <--- .get() en Admin SDK

        // 🔑 LA LÍNEA CORREGIDA (sin paréntesis en .exists)
        if (!preguntaSnap.exists) {
          throw new HttpsError("not-found", "La pregunta no existe en la base de datos.");
        }
        const data = preguntaSnap.data();

        // eslint-disable-next-line camelcase
        const respuestaCorrecta = data.respuesta_correcta;
        // eslint-disable-next-line camelcase
        const explicacion = data.explicacion; // Para HU-12
        const dificultad = data.dificultad || "Fácil";

        // --- 2. Evaluar la respuesta ---
        if (isExitOrTimeout) {
          esCorrecta = false;
        } else {
          esCorrecta = (respuestaUsuario === respuestaCorrecta);
        }

        // --- 3. Actualizar el progreso Y LA RACHA ---

        // 3.1. Referencia al documento del usuario
        const userRef = db.collection("users").doc(userId);

        const progresoRef = db.collection("users").doc(userId).collection("progreso_asignaturas").doc(courseId);
        const progresoData = {
          unidadActual: data.unidad,
          ordenActual: data.orden,
        };
        await progresoRef.set(progresoData, {merge: true});

        // 4.2. 🔑 LÓGICA DE PUNTOS Y RACHA
        const userSnap = await userRef.get();
        const userData = userSnap.data();
        const updates = {}; // Objeto para todas las actualizaciones del usuario

        // 3.3. 🔑 LÓGICA DE RACHA (SOLO SI ES CORRECTA)
        if (esCorrecta) {
        // --- CÁLCULO DE PUNTOS (NUEVO) ---
          let puntosBase = 0;
          switch (dificultad) {
            case "Fácil": puntosBase = 10; break;
            case "Media": puntosBase = 20; break;
            case "Difícil": puntosBase = 30; break;
            default: puntosBase = 10;
          }
          // Bonus de tiempo (asegurándonos de que sea un número)
          const bonusTiempo = Number.isInteger(timeLeft) && timeLeft > 0 ? timeLeft : 0;
          puntosGanados = puntosBase + bonusTiempo; // Fórmula Final

          // Añadimos los puntos al objeto de actualización
          updates.puntosTotales = FieldValue.increment(puntosGanados);

          const lastStreakTimestamp = userData.fecha_ultima_racha; // (será undefined si no existe)

          if (lastStreakTimestamp && isToday(lastStreakTimestamp)) {
          // El usuario ya contestó una bien hoy. No hacer nada.
          } else if (lastStreakTimestamp && isYesterday(lastStreakTimestamp)) {
          // Racha continúa: Incrementar y actualizar fecha
            updates.racha = FieldValue.increment(1);
            updates.fecha_ultima_racha = FieldValue.serverTimestamp();
          } else {
          // Racha rota o nueva: Empezar/Resetear en 1
            updates.racha = 1;
            updates.fecha_ultima_racha = FieldValue.serverTimestamp();
          }
        }
        // (Si no es correcta, puntosGanados se queda en 0 y no se actualiza la racha)

        // 4.3. Aplicar actualizaciones al usuario (si hay algo que actualizar)
        if (Object.keys(updates).length > 0) {
          await userRef.update(updates);
        }

        // --- 4. Devolver la retroalimentación al Frontend ---
        return {
          esCorrecta: esCorrecta,
          respuestaCorrecta: respuestaCorrecta,
          explicacion: explicacion,
          puntosGanados: puntosGanados, // 🔑 Devolvemos los puntos
        };
      } catch (error) {
        console.error("Error al evaluar la respuesta:", error);
        throw new HttpsError("internal", "Error al procesar la respuesta: " + error.message);
      }
    },
);

// 🔑 --- INICIO DE NUEVA FUNCIÓN (HU-19) --- 🔑

// Importamos el 'onSchedule'
const {onSchedule} = require("firebase-functions/v2/scheduler");

/**
 * ===============================================================
 * cron 🚀 FUNCIÓN HU-19: ACTUALIZAR RANKING GLOBAL
 * Se ejecuta automáticamente cada 60 minutos.
 * ===============================================================
 */
exports.actualizarRankingGlobal = onSchedule("every 60 minutes", async (event) => {
  console.log("Ejecutando actualización de ranking global...");

  try {
    // 1. Obtener el Top 100 de usuarios por puntos
    const usersRef = db.collection("users");
    const snapshot = await usersRef
        .orderBy("puntosTotales", "desc") // Ordenar de mayor a menor
        .limit(100) // Solo nos interesan los primeros 100
        .get();

    if (snapshot.empty) {
      console.log("No se encontraron usuarios.");
      return;
    }

    // 2. Usar un "Batch" para escribir todos los cambios en una sola operación
    const batch = db.batch();
    const rankingRef = db.collection("ranking_global"); // Colección de destino

    // (Opcional: Borrar el ranking antiguo antes de escribir el nuevo)
    // (Por ahora, simplemente sobrescribiremos)

    // 3. Crear los documentos en la colección 'ranking_global'
    snapshot.docs.forEach((userDoc, index) => {
      const userData = userDoc.data();

      // Usamos el UID del usuario como ID del documento en el ranking
      const docRef = rankingRef.doc(userDoc.id);

      batch.set(docRef, {
        posicion: index + 1, // Asignar posición
        nombre: userData.nombre,
        puntosTotales: userData.puntosTotales,
        // (Añade aquí el campo de la foto de perfil si lo tienes, ej. userData.avatarUrl)
        // avatarUrl: userData.avatarUrl || "assets/images/user-avatar-placeholder.png",
        userId: userDoc.id, // Guardamos el ID para la HU-20
      });
    });

    // 4. Ejecutar el batch
    await batch.commit();
    console.log("Ranking Global (Top 100) actualizado exitosamente.");
  } catch (error) {
    console.error("Error al actualizar el ranking global:", error);
  }
});
// 🔑 --- FIN DE NUEVA FUNCIÓN (HU-19) --- 🔑
