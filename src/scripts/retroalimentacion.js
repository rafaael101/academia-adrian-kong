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

// --- 4. GUARDIÁN DE AUTENTICACIÓN Y LÓGICA PRINCIPAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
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
        
        chosenOptionLetter.textContent = userAnswerLetter === "TIME_OUT" ? "⌛" : userAnswerLetter;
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
 * Configura la UI compartida (menú de usuario, etc.)
 */
function setupUI(user) {
    const userProfileButton = document.getElementById('user-profile-button');
    const userDropdown = document.getElementById('user-dropdown');
    const logoutButton = document.getElementById('logout-button');
    
    // Aquí puedes añadir lógica para cargar la racha y avatar del usuario si lo deseas

    if (userProfileButton) {
        userProfileButton.addEventListener('click', () => userDropdown.classList.toggle('show'));
    }
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            signOut(auth);
        });
    }
}
