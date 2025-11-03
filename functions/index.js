/* eslint-disable max-len */

const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore} = require("firebase-admin/firestore");

// Inicializar Firebase Admin
initializeApp();
const db = getFirestore();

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
      const {courseId, preguntaId, respuestaUsuario} = request.data;
      const userId = request.auth.uid;

      if (!userId || !courseId || !preguntaId) {
        throw new HttpsError("unauthenticated", "Faltan parámetros de autenticación o del quiz.");
      }

      const isExitOrTimeout = (respuestaUsuario === "USER_EXIT" || respuestaUsuario === "TIME_OUT");
      let esCorrecta = false;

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

        // --- 2. Evaluar la respuesta ---
        if (isExitOrTimeout) {
          esCorrecta = false;
        } else {
          esCorrecta = (respuestaUsuario === respuestaCorrecta);
        }

        // --- 3. Actualizar el progreso del usuario ---
        const progresoRef = db.collection("users").doc(userId).collection("progreso_asignaturas").doc(courseId);
        const progresoData = {
          unidadActual: data.unidad,
          ordenActual: data.orden,
        };
        await progresoRef.set(progresoData, {merge: true});


        // --- 4. Devolver la retroalimentación al Frontend ---
        return {
          esCorrecta: esCorrecta,
          respuestaCorrecta: respuestaCorrecta,
          explicacion: explicacion,
        };
      } catch (error) {
        console.error("Error al evaluar la respuesta:", error);
        throw new HttpsError("internal", "Error al procesar la respuesta: " + error.message);
      }
    },
);
