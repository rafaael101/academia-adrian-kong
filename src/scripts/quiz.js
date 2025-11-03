// --- 1. IMPORTACIONES ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-functions.js";
import app, { db } from './firebase-config.js';

// --- 2. INICIALIZACIÓN DE SERVICIOS ---
const auth = getAuth(app);
const functions = getFunctions(app); 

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
const userProfileButton = document.getElementById('user-profile-button');
const userDropdown = document.getElementById('user-dropdown');
const logoutButton = document.getElementById('logout-button');

// Elementos del Modal (HU-11)
const modalOverlay = document.getElementById('modal-overlay');
const feedbackModal = document.getElementById('feedback-modal');
const modalTitle = document.getElementById('modal-title');
const modalContinueBtn = document.getElementById('modal-continue-btn');

// --- 5. VARIABLES DE ESTADO DEL QUIZ ---
let selectedOption = null; 
let timerInterval = null;  
let timeLeft = 30;         
let currentCourseId = null; 
let currentQuestionId = null; 
let lastEvaluationResult = null; 
let isExiting = false; // 🔑 NUEVA VARIABLE DE ESTADO

// --- 6. LÓGICA DEL QUIZ ---

/**
 * Llama al backend (Cloud Function) para obtener la siguiente pregunta.
 */
async function loadQuestionFromBackend() {
    if (!currentCourseId) return;

    setLoadingState(true); 
    clearInterval(timerInterval); 

    try {
        const result = await obtenerSiguientePregunta({ courseId: currentCourseId });
        const questionData = result.data; 

        if (questionData.quizCompleto) {
            alert(questionData.message);
            window.location.href = `course-details.html?id=${currentCourseId}`;
            return;
        }

        currentQuestionId = questionData.preguntaId;
        displayQuestion(questionData);

    } catch (error) {
        console.error("Error al cargar la pregunta:", error);
        questionTextEl.textContent = "Error: No se pudo cargar la pregunta.";
        setLoadingState(false);
    }
}

/**
 * Carga la pregunta y las opciones en la pantalla.
 */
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
    confirmButton.textContent = 'Confirmar'; // 🔑 Resetear texto del botón
    optionCards.forEach(c => {
        c.classList.remove('selected');
        c.style.pointerEvents = 'auto'; 
    });
    
    setLoadingState(false); 
    startTimer(); 
}

/**
 * Inicia el contador regresivo.
 */
function startTimer() {
    if (timerInterval) clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            selectedOption = "TIME_OUT"; 
            optionCards.forEach(card => card.style.pointerEvents = 'none');
            handleConfirm(); // Llama a evaluar
        }
    }, 1000);
}

/**
 * Función que se llamará al confirmar la respuesta (o al agotarse el tiempo).
 */
async function handleConfirm() {
    clearInterval(timerInterval); // Detiene el timer
    
    // 🔑 Asegurarnos de que no estamos en modo "Saliendo"
    isExiting = false; 
    
    if (selectedOption) {
        // Deshabilitar la UI mientras se evalúa
        confirmButton.disabled = true;
        confirmButton.textContent = 'Evaluando...';
        optionCards.forEach(card => card.style.pointerEvents = 'none');
        
        try {
            // Llamada a la Cloud Function de evaluación
            const result = await evaluarRespuesta({ 
                courseId: currentCourseId, 
                preguntaId: currentQuestionId, 
                respuestaUsuario: selectedOption 
            });

            lastEvaluationResult = result.data; // Guardamos el resultado

            // Mostrar el modal
            if (lastEvaluationResult.esCorrecta) {
                modalTitle.textContent = "Respuesta Correcta";
            } else {
                modalTitle.textContent = "Respuesta Incorrecta";
            }
            
            modalOverlay.classList.add('show');
            feedbackModal.classList.add('show');

        } catch (error) {
            console.error("Error al evaluar en el backend:", error);
            alert("Error de conexión con el servidor. Intenta de nuevo.");
            // Si falla, re-habilitamos
            confirmButton.disabled = false;
            confirmButton.textContent = 'Confirmar';
            optionCards.forEach(card => card.style.pointerEvents = 'auto');
        }
    }
}

/**
 * 🔑 --- FUNCIÓN DE SALIDA MODIFICADA ---
 * Función que se llamará al hacer clic en el botón de Salir.
 */
async function handleExit() {
    clearInterval(timerInterval); 
    
    // 🔑 1. Establecer el estado de "Saliendo"
    isExiting = true; 
    
    // Deshabilitar UI
    confirmButton.disabled = true;
    optionCards.forEach(card => card.style.pointerEvents = 'none');
    
    try {
        // 🔑 2. Llamar a evaluar para registrar la salida (CA)
        // (Usamos "USER_EXIT" como respuesta para que el backend la marque como incorrecta)
        await evaluarRespuesta({ 
            courseId: currentCourseId, 
            preguntaId: currentQuestionId, 
            respuestaUsuario: "USER_EXIT" 
        });

        // 🔑 3. Mostrar el modal de "Respuesta Incorrecta"
        modalTitle.textContent = "Respuesta Incorrecta"; // Como solicitaste
        modalOverlay.classList.add('show');
        feedbackModal.classList.add('show');

    } catch (error) {
        // Si el backend falla, simplemente salimos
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
    handleExit(); // 🔑 Llamamos a la nueva función asíncrona de salida
});

// 🔑 --- BOTÓN "CONTINUAR" DEL MODAL (MODIFICADO) ---
modalContinueBtn.addEventListener('click', () => {
    // Ocultar modal
    modalOverlay.classList.remove('show');
    feedbackModal.classList.remove('show');
    
    // 🔑 1. Revisar el estado
    if (isExiting) {
        // 🔑 2. Si estábamos saliendo, ir a detalles del curso
        isExiting = false; // Resetear el estado
        window.location.href = `course-details.html?id=${currentCourseId}`;
    } else {
        // 🔑 3. Si era una respuesta normal, ir a retroalimentación (HU-12)
        const correctParam = lastEvaluationResult.esCorrecta ? 'true' : 'false';
        const answerParam = lastEvaluationResult.respuestaCorrecta;
        
        window.location.href = `retroalimentacion.html?q=${currentQuestionId}&correct=${correctParam}&ans=${answerParam}`;
    }
});


// --- 8. GUARDIÁN DE AUTENTICACIÓN Y CARGA INICIAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        const urlParams = new URLSearchParams(window.location.search);
        currentCourseId = urlParams.get('id'); 

        if (!currentCourseId) {
            alert("Error: No se ha especificado un curso.");
            window.location.href = 'dashboard.html';
            return;
        }
        
        loadQuestionFromBackend(); 

        // Lógica de Menús
        if (userProfileButton) {
            userProfileButton.addEventListener('click', () => userDropdown.classList.toggle('show'));
        }
        if (logoutButton) {
            logoutButton.addEventListener('click', (event) => {
                event.preventDefault();
                signOut(auth);
            });
        }
    } else {
        window.location.href = 'login.html';
    }
});

// --- Funciones de utilidad (sin cambios) ---
function setDifficulty(dificultad) {
    let width = '33%';
    let color = '#29b3c3'; 
    if (dificultad === 'Media') {
        width = '66%';
        color = '#e8cb49'; 
    } else if (dificultad === 'Difícil') {
        width = '100%';
        color = '#ff6347'; 
    }
    difficultyEl.textContent = dificultad;
    if(difficultyBar) {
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

