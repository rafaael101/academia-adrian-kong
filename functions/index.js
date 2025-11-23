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

      // ➕ NUEVO: REVISAR SI TOCA MENTORÍA (Checkpoints)
      // Si lleva 5 o más preguntas respondidas desde la última vez...
      const preguntasParaMentoria = 5; // <--- PUEDES CAMBIAR ESTE NÚMERO
      const contador = data.contadorMentoria || 0;

      if (contador >= preguntasParaMentoria) {
        return {
          cambioDeUnidad: true, // Reusamos tu bandera de redirección
          message: "¡Buen avance! Hagamos una pausa para analizar tu rendimiento con el Mentor.",
        };
      }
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
      // Obtener respuesta correcta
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
          ultimaInteraccion: FieldValue.serverTimestamp(),
          // ➕ NUEVO: Incrementamos el contador para saber cuándo llamar al mentor
          contadorMentoria: FieldValue.increment(1),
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
        const historialRef = progresoRef.collection("historial_respuestas").doc(); // ID automático

        await historialRef.set({
          preguntaId: preguntaId,
          esCorrecta: esCorrecta,
          respuestaUsuario: respuestaUsuario,
          tiempoTomado: 30 - (timeLeft || 0), // Calculamos cuánto tardó (30 - lo que sobró)
          fecha: FieldValue.serverTimestamp(),
          subtema: data.subtema || "General", // Importante para detectar debilidades
          dificultad: dificultad,
        });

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

/**
 * ===============================================================
 * FUNCIÓN HU-XX: GENERAR RETROALIMENTACIÓN DEL MENTOR
 * Analiza el historial reciente y global para dar consejos.
 * ===============================================================
 */
exports.generarRetroalimentacionMentor = onCall(async (request) => {
  const {courseId} = request.data;
  const userId = request.auth.uid;

  if (!userId || !courseId) throw new HttpsError("unauthenticated", "Faltan datos.");

  try {
    const userDocRef = db.collection("users").doc(userId);
    const progresoRef = userDocRef.collection("progreso_asignaturas").doc(courseId);

    // 🔑 PASO 1: OBTENER DATOS DEL USUARIO (NOMBRE)
    const userSnap = await userDocRef.get();
    const userData = userSnap.data() || {};
    // Si no tiene nombre, usamos "Estudiante" por defecto
    const nombreEstudiante = userData.nombre || "Estudiante";

    const progresoSnap = await progresoRef.get();
    const progresoData = progresoSnap.data() || {};
    const ultimaMentoria = toJsDate(progresoData.fecha_ultima_mentoria) || new Date(0);

    // Obtenemos historial
    const historialSnap = await progresoRef.collection("historial_respuestas")
        .orderBy("fecha", "asc")
        .get();

    if (historialSnap.empty) {
      console.log("⚠️ No se encontró historial para analizar.");
      return {
        mentor: {
          analisis: `Hola ${nombreEstudiante}, aún estoy recolectando datos sobre tu desempeño. Necesito que respondas más preguntas para generar tu perfil.`,
          consejo: "Continúa respondiendo para activar mi análisis detallado.",
          motivacion: "¡Estás en el inicio de algo grande!",
        },
        statsGlobal: {precision: 100, velocidad: 0, temaDebil: "Recopilando..."},
        statsReciente: {precision: 100, velocidad: 0},
      };
    }

    // 3. Procesar Estadísticas (Global vs Reciente)
    const statsGlobal = {correctas: 0, incorrectas: 0, totalTiempo: 0, totalPreguntas: 0, temasFuertes: {}, temasDebiles: {}};
    const statsReciente = {correctas: 0, incorrectas: 0, totalTiempo: 0, totalPreguntas: 0, temas: []};

    historialSnap.docs.forEach((doc) => {
      const data = doc.data();
      const fechaPregunta = toJsDate(data.fecha);
      const esReciente = fechaPregunta ? (fechaPregunta > ultimaMentoria) : true;
      const tema = data.subtema || "General";

      statsGlobal.totalPreguntas++;
      statsGlobal.totalTiempo += (data.tiempoTomado || 0);
      if (data.esCorrecta) {
        statsGlobal.correctas++;
        statsGlobal.temasFuertes[tema] = (statsGlobal.temasFuertes[tema] || 0) + 1;
      } else {
        statsGlobal.incorrectas++;
        statsGlobal.temasDebiles[tema] = (statsGlobal.temasDebiles[tema] || 0) + 1;
      }

      if (esReciente) {
        statsReciente.totalPreguntas++;
        statsReciente.totalTiempo += (data.tiempoTomado || 0);
        if (data.esCorrecta) statsReciente.correctas++;
        else statsReciente.incorrectas++;
        statsReciente.temas.push(tema);
      }
    });

    if (statsReciente.totalPreguntas === 0) {
      return {
        mentor: {
          analisis: `Hola ${nombreEstudiante}, no has respondido preguntas nuevas desde la última vez.`,
          consejo: "Intenta completar una nueva unidad.",
          motivacion: "¡Vuelve a intentarlo!",
        },
        statsGlobal: {
          precision: ((statsGlobal.correctas / statsGlobal.totalPreguntas) * 100).toFixed(1),
          velocidad: (statsGlobal.totalTiempo / statsGlobal.totalPreguntas).toFixed(1),
          temaDebil: "Sin cambios",
        },
        statsReciente: {precision: 0, velocidad: 0},
      };
    }

    // 4. Preparar el Prompt para Gemini
    const promedioTiempoGlobal = (statsGlobal.totalTiempo / statsGlobal.totalPreguntas).toFixed(1);
    const promedioTiempoReciente = (statsReciente.totalTiempo / statsReciente.totalPreguntas).toFixed(1);
    const precisionGlobal = ((statsGlobal.correctas / statsGlobal.totalPreguntas) * 100).toFixed(1);
    const precisionReciente = ((statsReciente.correctas / statsReciente.totalPreguntas) * 100).toFixed(1);

    let temaMasDebil = "Ninguno";
    if (Object.keys(statsGlobal.temasDebiles).length > 0) {
      temaMasDebil = Object.keys(statsGlobal.temasDebiles).reduce((a, b) => statsGlobal.temasDebiles[a] > statsGlobal.temasDebiles[b] ? a : b);
    }

    // 🔑 PASO 2: REINICIAMOS EL CONTADOR AQUÍ (Antes de llamar a la IA)
    try {
      await progresoRef.update({
        fecha_ultima_mentoria: FieldValue.serverTimestamp(),
        contadorMentoria: 0,
      });
    } catch (e) {
      console.error("Error reseteando contador:", e);
    }

    // 🔑 PASO 3: INYECTAR EL NOMBRE EN EL PROMPT
    const prompt = `
            Actúa como un Mentor Senior de Ingeniería de Software (Estilo: Profesional, motivador, analítico pero cercano).
            Analiza al estudiante "${nombreEstudiante}" en el curso.
            
            DATOS DE LA SESIÓN RECIENTE (Últimas ${statsReciente.totalPreguntas} preguntas):
            - Precisión: ${precisionReciente}%
            - Velocidad promedio: ${promedioTiempoReciente} segundos/pregunta.
            - Temas tocados: ${statsReciente.temas.join(", ")}.

            CONTEXTO HISTÓRICO (GLOBAL):
            - Precisión acumulada: ${precisionGlobal}%
            - Velocidad histórica: ${promedioTiempoGlobal} segundos/pregunta.
            - Tema con más errores históricos: ${temaMasDebil}.

            TAREA:
            Escribe un feedback de 3 párrafos cortos (formato JSON):
            1. "analisis": Saluda a ${nombreEstudiante} y compara su rendimiento reciente con su histórico. ¿Mejoró o empeoró?
            2. "consejo_tecnico": Un consejo específico sobre el tema "${temaMasDebil}" o sobre sus hábitos de estudio.
            3. "motivacion": Una frase de cierre retadora para que suba su ranking.

            Responde SOLO un JSON válido: { "analisis": "...", "consejo": "...", "motivacion": "..." }
        `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    let jsonResponse;
    try {
      let cleanText = text.replace(/```json/g, "").replace(/```/g, "");
      const firstOpen = cleanText.indexOf("{");
      const lastClose = cleanText.lastIndexOf("}");
      if (firstOpen !== -1 && lastClose !== -1) {
        cleanText = cleanText.substring(firstOpen, lastClose + 1);
      }
      jsonResponse = JSON.parse(cleanText);
    } catch (e) {
      console.error("JSON Error, enviando fallback");
      jsonResponse = {
        analisis: `Hola ${nombreEstudiante}, ${text.substring(0, 100)}...`,
        consejo: "Revisa tus conceptos básicos.",
        motivacion: "Sigue practicando.",
      };
    }

    return {
      mentor: jsonResponse,
      statsGlobal: {
        precision: precisionGlobal,
        velocidad: promedioTiempoGlobal,
        total: statsGlobal.totalPreguntas,
        temaDebil: temaMasDebil,
      },
      statsReciente: {
        precision: precisionReciente,
        velocidad: promedioTiempoReciente,
        total: statsReciente.totalPreguntas,
      },
    };
  } catch (error) {
    console.error("Error en Mentor IA:", error);
    throw new HttpsError("internal", error.message);
  }
});

exports.terminarMentoria = onCall(async (request) => {
  const {courseId} = request.data;
  const userId = request.auth.uid;

  if (!userId || !courseId) throw new HttpsError("unauthenticated", "Faltan datos.");

  const progresoRef = db.collection("users").doc(userId).collection("progreso_asignaturas").doc(courseId);

  try {
    await progresoRef.update({
      fecha_ultima_mentoria: FieldValue.serverTimestamp(), // Marca el "ahora" como el nuevo punto de partida
      contadorMentoria: 0, // Resetea el contador para las siguientes 5 preguntas
    });
    return {success: true};
  } catch (error) {
    console.error("Error terminando mentoría:", error);
    throw new HttpsError("internal", "No se pudo actualizar el progreso.");
  }
});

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
