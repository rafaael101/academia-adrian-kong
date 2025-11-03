// --- 1. IMPORTACIONES ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-functions.js";
import app, { db } from './firebase-config.js';

// --- 2. INICIALIZACIÓN DE SERVICIOS ---
const auth = getAuth(app);
const functions = getFunctions(app); 

// --- 3. REFERENCIA A LA NUEVA CLOUD FUNCTION ---
// 🔑 CAMBIO: Ahora llama a 'obtenerSiguientePregunta'
const obtenerSiguientePregunta = httpsCallable(functions, 'obtenerSiguientePregunta'); 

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

// --- 5. VARIABLES DE ESTADO DEL QUIZ ---
let selectedOption = null; 
let timerInterval = null;  
let timeLeft = 30;         
let currentCourseId = null; 
let currentQuestionId = null; // ID de la pregunta para HU-11

// --- LÓGICA DE UTILIDAD ---
/**
 * Asigna el ancho y color a la barra de dificultad.
 * @param {string} dificultad - 'Fácil', 'Media', 'Difícil'
 */
function setDifficulty(dificultad) {
    let width = '33%';
    let color = '#29b3c3'; // cyan
    if (dificultad === 'Media') {
        width = '66%';
        color = '#e8cb49'; // gold
    } else if (dificultad === 'Difícil') {
        width = '100%';
        color = '#ff6347'; // rojo/coral
    }
    difficultyEl.textContent = dificultad;
    difficultyBar.style.width = width;
    difficultyBar.style.backgroundColor = color;
}

/**
 * Muestra un estado de "Cargando..." mientras se busca la pregunta.
 */
function setLoadingState(isLoading) {
    if (isLoading) {
        questionTextEl.textContent = "Buscando siguiente pregunta...";
        // Limpiamos las opciones
        optionAEl.textContent = "..."; optionBEl.textContent = "...";
        optionCEl.textContent = "..."; optionDEl.textContent = "...";
        confirmButton.disabled = true;
        optionCards.forEach(card => card.style.pointerEvents = 'none');
    } else {
        optionCards.forEach(card => card.style.pointerEvents = 'auto');
    }
}

/**
 * Llama al backend (Cloud Function) para obtener la siguiente pregunta.
 */
async function loadQuestionFromBackend() {
    if (!currentCourseId) return;

    setLoadingState(true); 
    clearInterval(timerInterval); // Detiene el timer mientras carga

    try {
        const result = await obtenerSiguientePregunta({ courseId: currentCourseId });
        const questionData = result.data; 

        if (questionData.quizCompleto) {
            alert(questionData.message);
            window.location.href = `course-details.html?id=${currentCourseId}`;
            return;
        }

        // 🔑 Guardamos el ID de la pregunta
        currentQuestionId = questionData.preguntaId;
        
        // 3. Mostramos la pregunta real
        displayQuestion(questionData);

    } catch (error) {
        console.error("Error al llamar la Cloud Function:", error);
        questionTextEl.textContent = "Error: No se pudo cargar la pregunta. ¿Está el backend desplegado?";
        setLoadingState(false);
    }
}

/**
 * Carga la pregunta y las opciones en la pantalla.
 */
function displayQuestion(questionData) {
    // 🔑 Usamos el título completo que viene del backend
    quizTitleEl.textContent = questionData.titulo; 
    questionTextEl.textContent = questionData.pregunta;
    
    // Inyectamos las opciones
    optionAEl.textContent = questionData.opciones.A;
    optionBEl.textContent = questionData.opciones.B;
    optionCEl.textContent = questionData.opciones.C;
    optionDEl.textContent = questionData.opciones.D;

    // Actualizamos la dificultad
    setDifficulty(questionData.dificultad);

    // Resetear la UI
    timeLeft = 30;
    timerElement.textContent = timeLeft;
    selectedOption = null;
    confirmButton.disabled = true;
    optionCards.forEach(c => c.classList.remove('selected'));
    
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
            confirmButton.disabled = false;
            // 🔑 El tiempo agotado envía la respuesta (HU-11)
            handleConfirm(); 
        }
    }, 1000);
}

/**
 * Función que se llamará al confirmar la respuesta (o al agotarse el tiempo).
 */
function handleConfirm() {
    clearInterval(timerInterval); 
    
    if (selectedOption) {
        // --- PREPARACIÓN PARA HU-11: EVALUAR RESPUESTA ---
        console.log(`Respuesta enviada: ${selectedOption}. ID: ${currentQuestionId}`);
        
        // En el futuro, aquí se llama a la función evaluarRespuesta()
        alert(`Respuesta seleccionada: ${selectedOption}. Redirigiendo a evaluación (HU-11)...`);
        
        // Simulamos la redirección a la siguiente pantalla (HU-11: Evaluación)
        window.location.href = `evaluation.html?q=${currentQuestionId}&ans=${selectedOption}`;

    }
}

/**
 * Función que se llamará al hacer clic en el botón de Salir.
 */
function handleExit(reason = "USER_EXIT") {
    clearInterval(timerInterval); 
    
    // --- PREPARACIÓN PARA HU-11: EVALUAR SALIDA ---
    console.log(`El usuario abandona el quiz por: ${reason}. Enviando como incorrecta.`);
    
    alert(`Salida registrada como incorrecta. Redirigiendo a detalles del curso.`);
    // Aquí se debería llamar a evaluarRespuesta(..., respuesta: reason)
    
    window.location.href = `course-details.html?id=${currentCourseId}`;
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

// Modificamos el botón de salir para usar la nueva lógica de abandono
exitButton.addEventListener('click', (event) => {
    event.preventDefault(); // Previene la navegación inmediata del <a>
    handleExit("USER_EXIT");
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
        
        // --- Carga inicial de la pregunta ---
        loadQuestionFromBackend(); 

        // --- Lógica de Menús (Se mantiene) ---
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
