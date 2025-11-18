// --- 1. IMPORTACIONES ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, getDoc, getFirestore } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

// --- 2. INICIALIZACIÓN DE SERVICIOS ---
const auth = getAuth(app);

// --- 3. ELEMENTOS DEL DOM ---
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

// 🔑 PÉGALAS CERCA DEL INICIO DE CADA ARCHIVO JS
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

// --- 4. GUARDIÁN DE AUTENTICACIÓN Y LÓGICA PRINCIPAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        loadHeaderStreak(user.uid);
        // Leer los datos de la URL
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('cid');
        const questionId = urlParams.get('q');
        const wasCorrect = urlParams.get('correct') === 'true';
        const userAnswerLetter = urlParams.get('ans'); // La letra que eligió el usuario
        const correctLetter = urlParams.get('correctans'); // La letra correcta (enviada desde quiz.js)

        if (!courseId || !questionId) {
            alert("Error: Faltan datos para cargar la retroalimentación.");
            window.location.href = 'dashboard.html';
            return;
        }

        // Configurar botón de "Salir"
        exitButton.href = `course-details.html?id=${courseId}`;
        
        // Configurar botón "Continuar"
        // Siempre vuelve al quiz. quiz.js se encargará de cargar la sig. pregunta o terminar.
        continueBtn.addEventListener('click', () => {
            window.location.href = `quiz.html?id=${courseId}`;
        });

        // Cargar los datos de la pregunta desde Firestore
        loadFeedbackData(courseId, questionId, wasCorrect, userAnswerLetter, correctLetter);

        // Lógica de UI (Menú de usuario, etc.)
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

        // --- Llenar la UI con los datos ---

        // 1. Título y Pregunta
        quizTitleEl.textContent = `${qData.nombreCurso || 'Curso'} / Unidad ${qData.unidad}: ${qData.tituloUnidad}`;
        questionTextEl.textContent = qData.pregunta;

        // 2. Tarjeta de Respuesta Correcta (Siempre se llena)
        const correctText = qData.opciones[correctLetter];
        correctOptionLetter.textContent = correctLetter;
        correctOptionText.textContent = correctText;
        correctAnswerCard.classList.add('correct'); // La correcta siempre es dorada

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
 * 🔑 REEMPLAZA la vieja 'loadHeaderStreak' CON ESTA
 * Carga la racha actual del usuario y actualiza el header.
 * Muestra la flama gris si la racha está "en riesgo".
 */
async function loadHeaderStreak(userId) {
    try {
        // 1. IDs de los elementos del header
        const headerStreakImg = document.getElementById('header-streak-img');
        const headerStreakCount = document.getElementById('header-streak-count');

        if (!headerStreakImg || !headerStreakCount) {
            return; // La página no tiene header de racha
        }

        // 2. Referencia al usuario
        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);

        if (!userSnap.exists()) {
            console.warn("No se encontraron datos de racha para el header.");
            return;
        }
        
        const userData = userSnap.data();
        const currentStreak = userData.racha || 0;
        const lastStreakTimestamp = userData.fecha_ultima_racha;

        // 3. Revisar estado de las fechas
        const wasToday = isTodayClient(lastStreakTimestamp);
        const wasYesterday = isYesterdayClient(lastStreakTimestamp);

        // 4. LÓGICA DE UI ACTUALIZADA
        
        if (wasToday && currentStreak > 0) {
            // --- CASO 1: Racha SEGURA (Ya jugó hoy) ---
            headerStreakCount.textContent = currentStreak;
            headerStreakImg.src = 'assets/icons/flame.svg';

        } else if (wasYesterday && currentStreak > 0) {
            // --- CASO 2: Racha EN RIESGO (Jugó ayer) ---
            headerStreakCount.textContent = currentStreak;
            headerStreakImg.src = 'assets/icons/flame-off.svg'; // Flama gris
            
        } else {
            // --- CASO 3: Racha ROTA o NUEVA (currentStreak es 0) ---
            // (O si no fue hoy ni ayer)
            headerStreakCount.textContent = '0';
            headerStreakImg.src = 'assets/icons/flame-off.svg';
        }
        
    } catch (error) {
        console.error("Error al cargar la racha del header:", error);
    }
}