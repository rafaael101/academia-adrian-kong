// --- 1. IMPORTACIONES (CORREGIDAS PARA PRODUCCIÓN) ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-functions.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js'; // <-- Solo importamos 'app' y 'db'

// --- 2. INICIALIZACIÓN DE SERVICIOS ---
const auth = getAuth(app); // <-- Aquí creamos 'auth' (una sola vez)
const functions = getFunctions(app); // <-- Aquí creamos 'functions'

// --- 3. REFERENCIAS A CLOUD FUNCTIONS ---
const obtenerSiguientePregunta = httpsCallable(functions, 'obtenerSiguientePregunta');
const evaluarRespuesta = httpsCallable(functions, 'evaluarRespuesta');

// --- 4. ELEMENTOS DEL DOM ---
const optionCards = document.querySelectorAll('.option-card');
const confirmButton = document.getElementById('confirm-btn');
const timerElement = document.getElementById('quiz-timer');
const exitButton = document.getElementById('exit-quiz-btn');
const questionTextEl = document.getElementById('question-text');
const quizTitleEl = document.getElementById('quiz-title');
const difficultyEl = document.getElementById('quiz-difficulty');
const difficultyBar = document.querySelector('.difficulty-bar .bar-fill');
const optionAEl = document.getElementById('option-text-A');
const optionBEl = document.getElementById('option-text-B');
const optionCEl = document.getElementById('option-text-C');
const optionDEl = document.getElementById('option-text-D');

// Elementos del Modal (HU-11)
const modalOverlay = document.getElementById('modal-overlay');
const feedbackModal = document.getElementById('feedback-modal');
const modalTitle = document.getElementById('modal-title');
const modalContinueBtn = document.getElementById('modal-continue-btn');

// 🔑 AÑADE EL NUEVO ELEMENTO DEL MODAL
const modalPointsEl = document.getElementById('modal-points');

// 🔑 --- ¡AÑADE ESTAS 3 LÍNEAS! --- 🔑
const exitConfirmModal = document.getElementById('exit-confirm-modal');
const exitCancelBtn = document.getElementById('exit-cancel-btn');
const exitConfirmBtn = document.getElementById('exit-confirm-btn');

// --- 5. VARIABLES DE ESTADO DEL QUIZ ---
let selectedOption = null;
let timerInterval = null;
let timeLeft = 30;
let currentCourseId = null;
let currentQuestionId = null;
let lastEvaluationResult = null;
let isExiting = false;
let isExitModalOpen = false;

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
// --- 6. LÓGICA DEL QUIZ ---

async function loadQuestionFromBackend() {
    if (!currentCourseId) return;

    setLoadingState(true);
    clearInterval(timerInterval);

    try {
        const result = await obtenerSiguientePregunta({ courseId: currentCourseId });
        const questionData = result.data;

        // 🔑 LÓGICA NUEVA: CAMBIO DE UNIDAD AUTOMÁTICO
        // Si el backend dice que cambiamos de unidad, avisamos y recargamos.
        if (questionData.cambioDeUnidad) {
            alert(questionData.message);
            // Volvemos a llamar a la función recursivamente para pedir
            // la primera pregunta de la NUEVA unidad.
            window.location.href = `mentor.html?cid=${currentCourseId}`;
            //loadQuestionFromBackend();
            return;
        }

        // Lógica de fin de curso (ya la tenías)
        if (questionData.quizCompleto) {
            alert(questionData.message);
            window.location.href = `course-details.html?id=${currentCourseId}`;
            return;
        }

        currentQuestionId = questionData.preguntaId;
        displayQuestion(questionData);

    } catch (error) {
        console.error("Error al cargar la pregunta:", error);
        questionTextEl.textContent = "Error: No se pudo cargar la pregunta o la IA no está disponible.";
        setLoadingState(false);
    }
}

function displayQuestion(questionData) {
    quizTitleEl.textContent = questionData.titulo;
    questionTextEl.textContent = questionData.pregunta;
    optionAEl.textContent = questionData.opciones.A;
    optionBEl.textContent = questionData.opciones.B;
    optionCEl.textContent = questionData.opciones.C;
    optionDEl.textContent = questionData.opciones.D;
    setDifficulty(questionData.dificultad);

    // Resetear la UI
    timeLeft = 30;
    timerElement.textContent = timeLeft;
    selectedOption = null;
    confirmButton.disabled = true;
    confirmButton.textContent = 'Confirmar';
    optionCards.forEach(c => {
        c.classList.remove('selected');
        c.style.pointerEvents = 'auto';
    });

    setLoadingState(false);
    startTimer();
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            // 🔑 --- INICIO DEL CAMBIO (Edge Case Timer) --- 🔑
            // Requerimiento: Si el temporizador llega a 0 mientras el modal
            // de "Salir" está abierto, ciérralo y procede al timeout.
            if (isExitModalOpen) {
                // 1. Cierra el modal de "Salir"
                modalOverlay.classList.remove('show');
                exitConfirmModal.classList.remove('show');
                isExitModalOpen = false;
            }
            // 🔑 --- FIN DEL CAMBIO --- 🔑
            selectedOption = "TIME_OUT";
            optionCards.forEach(card => card.style.pointerEvents = 'none');
            handleConfirm();
        }
    }, 1000);
}

async function handleConfirm() {
    clearInterval(timerInterval);
    isExiting = false;

    if (selectedOption) {
        confirmButton.disabled = true;
        confirmButton.textContent = 'Evaluando...';
        optionCards.forEach(card => card.style.pointerEvents = 'none');

        try {
            const result = await evaluarRespuesta({
                courseId: currentCourseId,
                preguntaId: currentQuestionId,
                respuestaUsuario: selectedOption,
                timeLeft: timeLeft
            });

            lastEvaluationResult = result.data;

            // 🔑 ACTUALIZAMOS LA UI DEL MODAL CON LOS PUNTOS
            if (lastEvaluationResult.esCorrecta) {
                modalTitle.textContent = "Respuesta Correcta";
                modalPointsEl.textContent = `+${lastEvaluationResult.puntosGanados} Puntos`;
            } else {
                modalTitle.textContent = "Respuesta Incorrecta";
                modalPointsEl.textContent = "+0 Puntos"; // Muestra +0 Puntos
            }

            modalOverlay.classList.add('show');
            feedbackModal.classList.add('show');

        } catch (error) {
            console.error("Error al evaluar en el backend:", error);
            alert("Error de conexión con el servidor. Intenta de nuevo.");
            confirmButton.disabled = false;
            confirmButton.textContent = 'Confirmar';
            optionCards.forEach(card => card.style.pointerEvents = 'auto');
        }
    }
}

async function handleExit() {
    clearInterval(timerInterval);
    isExiting = true;

    confirmButton.disabled = true;
    optionCards.forEach(card => card.style.pointerEvents = 'none');

    try {
        await evaluarRespuesta({
            courseId: currentCourseId,
            preguntaId: currentQuestionId,
            respuestaUsuario: "USER_EXIT"
        });

        // 2. Redirigir directamente a Detalles de Asignatura (HU-08)
        // (Ya no pasamos por el modal de feedback HU-11)
        window.location.href = `course-details.html?id=${currentCourseId}`;

    } catch (error) {
        console.error("Error al registrar salida, saliendo de todas formas...", error);
        window.location.href = `course-details.html?id=${currentCourseId}`;
    }
}

// --- 7. ASIGNACIÓN DE EVENTOS ---
optionCards.forEach(card => {
    card.addEventListener('click', () => {
        optionCards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        selectedOption = card.dataset.option;
        confirmButton.disabled = false;
    });
});

confirmButton.addEventListener('click', handleConfirm);

exitButton.addEventListener('click', (e) => {
    e.preventDefault();

    // Requerimiento: NO detener el timer.
    // Solo mostramos el modal de confirmación.
    modalOverlay.classList.add('show');
    exitConfirmModal.classList.add('show');
    isExitModalOpen = true; // Ponemos la bandera de estado
});
// 🔑 --- AÑADIR LISTENERS PARA EL NUEVO MODAL --- 🔑

// Requerimiento: Si el usuario cancela, cerrar el modal y continuar.
exitCancelBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('show');
    exitConfirmModal.classList.remove('show');
    isExitModalOpen = false; // Quitamos la bandera
});

// Requerimiento: Si el usuario confirma, llamar a la lógica de salida (handleExit)
exitConfirmBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('show');
    exitConfirmModal.classList.remove('show');
    isExitModalOpen = false; // Quitamos la bandera

    // Ahora sí llamamos a la función que detiene el timer,
    // marca como incorrecto y redirige.
    handleExit();
});

// 🔑 --- BOTÓN "CONTINUAR" DEL MODAL (MODIFICADO) ---
modalContinueBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('show');
    feedbackModal.classList.remove('show');

    if (isExiting) {
        isExiting = false;
        window.location.href = `course-details.html?id=${currentCourseId}`;
    } else {
        // 🔑 ¡AQUÍ ESTÁ EL CAMBIO!
        // Añadimos 'cid' (courseId) a la URL para que la siguiente página sepa qué curso es.
        const correctParam = lastEvaluationResult.esCorrecta ? 'true' : 'false';
        const answerParam = selectedOption; // Pasamos la letra que el usuario eligió
        const correctLetterParam = lastEvaluationResult.respuestaCorrecta; // Pasamos la letra correcta

        const puntosGanadosParam = lastEvaluationResult.puntosGanados || 0;
        window.location.href = `retroalimentacion.html?cid=${currentCourseId}&q=${currentQuestionId}&correct=${correctParam}&ans=${answerParam}&correctans=${correctLetterParam}&pts=${puntosGanadosParam}`;
    }
});


// --- 8. GUARDIÁN DE AUTENTICACIÓN Y CARGA INICIAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        loadHeaderStreak(user.uid);
        const urlParams = new URLSearchParams(window.location.search);
        currentCourseId = urlParams.get('id');

        if (!currentCourseId) {
            // Esta lógica es para cuando se entra a quiz.html directamente
            // Si venimos de retroalimentacion.html, usamos el 'cid'
            const retroUrlParams = new URLSearchParams(window.location.search);
            currentCourseId = retroUrlParams.get('cid');

            if (!currentCourseId) {
                alert("Error: No se ha especificado un curso.");
                window.location.href = 'dashboard.html';
                return;
            }
        }

        loadQuestionFromBackend();

    } else {
        window.location.href = 'login.html';
    }
});

// --- Funciones de utilidad (sin cambios) ---
function setDifficulty(dificultad) {
    let width = '33%';
    let color = '#e8cb49';
    if (dificultad === 'Media') {
        width = '66%';
        color = '#e8cb49';
    } else if (dificultad === 'Difícil') {
        width = '100%';
        color = '#e8cb49';
    }
    difficultyEl.textContent = dificultad;
    if (difficultyBar) {
        difficultyBar.style.width = width;
        difficultyBar.style.backgroundColor = color;
    }
}

function setLoadingState(isLoading) {
    if (isLoading) {
        questionTextEl.textContent = "Buscando siguiente pregunta...";
        optionAEl.textContent = "..."; optionBEl.textContent = "...";
        optionCEl.textContent = "..."; optionDEl.textContent = "...";
        confirmButton.disabled = true;
        optionCards.forEach(card => card.style.pointerEvents = 'none');
    } else {
        optionCards.forEach(card => card.style.pointerEvents = 'auto');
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