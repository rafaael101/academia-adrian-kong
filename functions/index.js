/* eslint-disable max-len */

const {onCall, HttpsError} = require("firebase-functions/v2/https");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore} = require("firebase-admin/firestore");

// Inicializar Firebase Admin
initializeApp();
const db = getFirestore();

/**
 * ===============================================================
 * 🚀 FUNCIÓN PRINCIPAL DEL QUIZ (HU-10)
 * Obtiene la siguiente pregunta secuencial basada en el progreso del usuario.
 * ===============================================================
 */
exports.obtenerSiguientePregunta = onCall(
    async (request) => {
      const courseId = request.data.courseId;
      // Asume que el usuario está autenticado
      const userId = request.auth.uid;

      if (!courseId || !userId) {
        throw new HttpsError("unauthenticated", "Autenticación o courseId faltantes.");
      }

      // --- 1. Determinar qué pregunta sigue (Estado de Progreso) ---
      const progresoRef = db.collection("users").doc(userId).collection("progreso_asignaturas").doc(courseId);
      const progresoSnap = await progresoRef.get();

      let targetUnidad = 1;
      let targetOrden = 1;

      if (progresoSnap.exists) {
        const progreso = progresoSnap.data();
        // La siguiente pregunta es la que sigue al último 'orden' respondido.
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

      // --- 3. Si no existe en el orden, buscar la primera de la siguiente unidad ---
      if (querySnapshot.empty) {
        // Si la pregunta con el orden específico no existe, se busca la siguiente unidad
        querySnapshot = await preguntasRef
            .where("unidad", ">", targetUnidad)
            .orderBy("unidad", "asc")
            .orderBy("orden", "asc")
            .limit(1)
            .get();

        if (querySnapshot.empty) {
          // El usuario ha terminado todas las preguntas del curso
          return {quizCompleto: true, message: "¡Felicidades, has terminado todas las preguntas!"};
        }
      }

      // --- 4. Devolver la pregunta encontrada ---
      const preguntaDoc = querySnapshot.docs[0];
      const questionData = preguntaDoc.data();

      // 🔑 FIX DE ESLINT: Deshabilitamos las reglas en esta línea para permitir snake_case
      // y variables no usadas, ya que DEBEMOS separar estos datos para que no lleguen al cliente.
      // eslint-disable-next-line camelcase, no-unused-vars
      const {respuesta_correcta, explicacion, ...quizDataToClient} = questionData;

      return {
        ...quizDataToClient,
        preguntaId: preguntaDoc.id, // ID del documento de Firestore (Clave para HU-11)
        titulo: `${questionData.nombreCurso || "Curso"} / Unidad ${questionData.unidad}: ${questionData.tituloUnidad}`,
      };
    },
);
