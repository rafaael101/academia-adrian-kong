import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { getFunctions, httpsCallable } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-functions.js";
import { doc, getDoc, getFirestore } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js"; // Necesario para la racha del header
import app, { db } from './firebase-config.js'; // Asegúrate que exportas db en tu config

const auth = getAuth(app);
const functions = getFunctions(app);
const generarRetroalimentacionMentor = httpsCallable(functions, 'generarRetroalimentacionMentor');

// --- Elementos del DOM ---
const loadingOverlay = document.getElementById('loading-overlay');
const contentContainer = document.getElementById('content-container');
const continueBtn = document.getElementById('continue-btn');

// Imagen del Mentor (Dinámica)
const mentorAvatarImg = document.getElementById('mentor-avatar-img');

// Textos IA
const elAnalysis = document.getElementById('mentor-analysis');
const elAdvice = document.getElementById('mentor-advice');
const elMotivation = document.getElementById('mentor-motivation');

// Estadísticas
const elRecentScore = document.getElementById('recent-score');
const elGlobalScore = document.getElementById('global-score');
const elRecentSpeed = document.getElementById('recent-speed');
const elWeakTopic = document.getElementById('weak-topic');
const elFooterMessage = document.getElementById('footer-message');

// Barras
const barRecentAcc = document.getElementById('bar-recent-acc');
const barGlobalAcc = document.getElementById('bar-global-acc');

// Header Racha
const headerStreakCount = document.getElementById('header-streak-count');

// --- Lógica Principal ---
onAuthStateChanged(auth, async (user) => {
    if (user) {
        // Cargar racha visualmente (opcional pero recomendado)
        loadHeaderStreak(user.uid);

        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('cid');

        if (!courseId) {
            alert("Error: No se especificó el curso.");
            window.location.href = 'dashboard.html';
            return;
        }

        // Configurar botón continuar
        continueBtn.addEventListener('click', () => {
            window.location.href = `quiz.html?id=${courseId}`;
        });

        // Llamar a la IA
        await cargarReporteMentor(courseId);

    } else {
        window.location.href = 'login.html';
    }
});

async function cargarReporteMentor(courseId) {
    try {
        const result = await generarRetroalimentacionMentor({ courseId: courseId });
        const data = result.data;

        if (!data || !data.mentor) {
            throw new Error("Datos incompletos recibidos del servidor.");
        }

        // 1. Renderizar Textos IA
        elAnalysis.innerHTML = data.mentor.analisis; // El texto ya viene formateado o limpio
        elAdvice.textContent = data.mentor.consejo_tecnico || data.mentor.consejo;
        elMotivation.textContent = `"${data.mentor.motivacion}"`;

        // 2. Renderizar Estadísticas
        updateStats(data.statsReciente, data.statsGlobal);

        // 3. 🔑 Lógica de Imagen: Adrian Feliz vs Triste
        // Umbral: Si la precisión reciente es >= 60%, está feliz. Si no, triste.
        const precisionReciente = parseFloat(data.statsReciente.precision) || 0;
        
        if (precisionReciente >= 60) {
            // Caso FELIZ
            mentorAvatarImg.src = 'assets/images/AdrianKong_feliz.jpg'; // Asegúrate que sea .png o .jpg
            elFooterMessage.textContent = "¡Vas por buen camino!";
            elFooterMessage.style.color = "#00ff88"; // Verde
        } else {
            // Caso TRISTE / PREOCUPADO
            mentorAvatarImg.src = 'assets/images/AdrianKong_triste.jpg';
            elFooterMessage.textContent = "Podemos mejorar esto.";
            elFooterMessage.style.color = "#ff6b6b"; // Rojo suave
        }

        // 4. Mostrar contenido
        loadingOverlay.style.display = 'none';
        contentContainer.style.display = 'flex'; // Usamos flex porque en CSS definimos display flex para column

    } catch (error) {
        console.error("Error cargando mentor:", error);
        // Fallback visual
        document.querySelector('.loader-content h3').textContent = "Hubo un error al contactar al mentor.";
        setTimeout(() => {
             window.location.href = `course-details.html?id=${courseId}`;
        }, 3000);
    }
}

function updateStats(reciente, global) {
    // --- Sección Reciente ---
    elRecentScore.textContent = `${Math.round(reciente.precision)}%`;
    elRecentSpeed.textContent = `${reciente.velocidad}s`;
    
    // Barras
    barRecentAcc.style.width = `${reciente.precision}%`;

    // --- Sección Global ---
    elGlobalScore.textContent = `${Math.round(global.precision)}%`;
    elWeakTopic.textContent = global.temaDebil || "Ninguno";
    
    barGlobalAcc.style.width = `${global.precision}%`;
}

// Función auxiliar para el header (copiada de tu quiz.js para mantener consistencia)
async function loadHeaderStreak(userId) {
    try {
        if (!headerStreakCount) return;
        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
            const userData = userSnap.data();
            headerStreakCount.textContent = userData.racha || 0;
        }
    } catch (error) {
        console.error("Error racha header:", error);
    }
}