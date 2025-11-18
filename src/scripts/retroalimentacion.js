// --- 1. IMPORTACIONES (CORREGIDAS) ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, getDoc, getFirestore, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

// --- 2. INICIALIZACIÓN DE SERVICIOS ---
const auth = getAuth(app);

// --- 3. ELEMENTOS DEL DOM (TODOS) ---
const quizTitleEl = document.getElementById('quiz-title');
const questionTextEl = document.getElementById('question-text');
const chosenAnswerCard = document.getElementById('chosen-answer-card');
const chosenOptionLetter = document.getElementById('chosen-option-letter');
const chosenOptionText = document.getElementById('chosen-option-text');
const correctAnswerCard = document.getElementById('correct-answer-card');
const correctOptionLetter = document.getElementById('correct-option-letter');
const correctOptionText = document.getElementById('correct-option-text');
const explanationTextEl = document.getElementById('explanation-text');
const resultMessageEl = document.getElementById('result-message');
const continueBtn = document.getElementById('continue-btn');
const exitButton = document.getElementById('exit-quiz-btn');

// 🔑 NUEVOS ELEMENTOS DE RANKING
const rankPointsEl = document.getElementById('rank-points-earned');
const rankPositionEl = document.getElementById('rank-position-current');

// --- 4. FUNCIONES HELPER DE FECHA (PARA LA RACHA) ---
/** Comprueba si un Timestamp de Firestore es de hoy */
function isTodayClient(timestamp) {
  if (!timestamp) return false;
  const today = new Date();
  const checkDate = timestamp.toDate();
  return checkDate.toDateString() === today.toDateString();
}

/** Comprueba si un Timestamp de Firestore es de ayer */
function isYesterdayClient(timestamp) {
  if (!timestamp) return false;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const checkDate = timestamp.toDate();
  return checkDate.toDateString() === yesterday.toDateString();
}

// --- 5. GUARDIÁN DE AUTENTICACIÓN Y LÓGICA PRINCIPAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        // 1. Cargar racha del header
        loadHeaderStreak(user.uid); 

        // 2. Leer todos los parámetros de la URL
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('cid');
        const questionId = urlParams.get('q');
        const wasCorrect = urlParams.get('correct') === 'true';
        const userAnswerLetter = urlParams.get('ans');
        const correctLetter = urlParams.get('correctans');
        const puntosGanados = urlParams.get('pts') || '0'; 

        if (!courseId || !questionId) {
            alert("Error: Faltan datos para cargar la retroalimentación.");
            window.location.href = 'dashboard.html';
            return;
        }

        // 3. Configurar botones
        exitButton.href = `course-details.html?id=${courseId}`;
        
        continueBtn.addEventListener('click', () => {
            window.location.href = `quiz.html?id=${courseId}`;
        });

        // 4. Ejecutar las funciones de carga
        loadFeedbackData(courseId, questionId, wasCorrect, userAnswerLetter, correctLetter);
        loadRankingProgress(user.uid, puntosGanados);
        setupUI(user); 

    } else {
        window.location.href = 'login.html';
    }
});

/**
 * Carga los datos de la pregunta y la explicación desde Firestore.
 */
async function loadFeedbackData(courseId, questionId, wasCorrect, userAnswerLetter, correctLetter) {
    try {
        const qDocRef = doc(db, "cursos", courseId, "preguntas", questionId);
        const qSnap = await getDoc(qDocRef);

        if (!qSnap.exists()) {
            throw new Error("El documento de la pregunta no fue encontrado.");
        }

        const qData = qSnap.data();

        // 1. Título y Pregunta
        quizTitleEl.textContent = `${qData.nombreCurso || 'Curso'} / Unidad ${qData.unidad}: ${qData.tituloUnidad}`;
        questionTextEl.textContent = qData.pregunta;

        // 2. Tarjeta de Respuesta Correcta
        const correctText = qData.opciones[correctLetter];
        correctOptionLetter.textContent = correctLetter;
        correctOptionText.textContent = correctText;
        correctAnswerCard.classList.add('correct');

        // 3. Tarjeta de Respuesta Elegida
        let userText = "";
        if (userAnswerLetter === "TIME_OUT") {
            userText = "Se acabó el tiempo.";
        } else if (userAnswerLetter === "USER_EXIT") {
            userText = "Saliste de la pregunta.";
        } else {
            userText = qData.opciones[userAnswerLetter];
        }
        
        chosenOptionLetter.textContent = userAnswerLetter === "TIME_OUT" ? "" : userAnswerLetter;
        chosenOptionText.textContent = userText;

        // 4. Explicación y Mensaje
        explanationTextEl.textContent = qData.explicacion;

        // 5. Aplicar estilos y mensaje final
        if (wasCorrect) {
            chosenAnswerCard.classList.add('correct');
            resultMessageEl.textContent = "¡MUY BIEN HECHO!";
        } else {
            chosenAnswerCard.classList.add('incorrect');
            resultMessageEl.textContent = "¡SUERTE PARA LA PRÓXIMA!";
        }

    } catch (error) {
        console.error("Error al cargar datos de retroalimentación:", error);
        questionTextEl.textContent = "Error al cargar la retroalimentación. Intenta recargar.";
    }
}

/**
 * Muestra los puntos ganados y calcula el nuevo ranking.
 */
async function loadRankingProgress(userId, puntosGanados) {
    rankPointsEl.textContent = `+${puntosGanados} Puntos`;

    try {
        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
            throw new Error("Usuario no encontrado para ranking.");
        }
        const currentUserPuntos = userSnap.data().puntosTotales || 0; 

        const usersRef = collection(db, "users");
        const q = query(usersRef, where("puntosTotales", ">", currentUserPuntos)); 
        const querySnapshot = await getDocs(q);
        
        const rank = querySnapshot.size + 1;

        rankPositionEl.textContent = `Ranking Global: #${rank}`;

    } catch (error)
    {
        console.error("Error al calcular el ranking en retroalimentación:", error);
        rankPositionEl.textContent = "Ranking no disponible";
    }
}

/**
 * 🔑 LÓGICA DE RACHA (3 ESTADOS) - AHORA COMPLETA
 */
async function loadHeaderStreak(userId) {
    try {
        const headerStreakImg = document.getElementById('header-streak-img');
        const headerStreakCount = document.getElementById('header-streak-count');

        if (!headerStreakImg || !headerStreakCount) {
            return;
        }

        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            console.warn("No se encontraron datos de racha para el header.");
            return; // 🔑 <--- AQUÍ FALTABA EL CIERRE DE LA FUNCIÓN
        }
        
        const userData = userSnap.data();
        const currentStreak = userData.racha || 0;
        const lastStreakTimestamp = userData.fecha_ultima_racha;

        const wasToday = isTodayClient(lastStreakTimestamp);
        const wasYesterday = isYesterdayClient(lastStreakTimestamp);

        // LÓGICA DE UI DE 3 ESTADOS
        if (wasToday && currentStreak > 0) {
            headerStreakCount.textContent = currentStreak;
            headerStreakImg.src = 'assets/icons/flame.svg';
        } else if (wasYesterday && currentStreak > 0) {
            headerStreakCount.textContent = currentStreak;
            headerStreakImg.src = 'assets/icons/flame-off.svg';
        } else {
            headerStreakCount.textContent = '0';
            headerStreakImg.src = 'assets/icons/flame-off.svg';
        }
        
    } catch (error) {
        console.error("Error al cargar la racha del header:", error);
    }
} // 🔑 <--- Y AQUÍ

/**
 * Configura los listeners de la UI que no están relacionados con el quiz.
 */
function setupUI(user) {
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            signOut(auth).then(() => {
                sessionStorage.setItem('logout_message', 'Has cerrado sesión exitosamente.');
                window.location.href = 'index.html';
            }).catch((error) => {
                console.error("Error al cerrar sesión:", error);
            });
        });
    }
}