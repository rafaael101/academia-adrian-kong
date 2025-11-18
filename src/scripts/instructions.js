import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js'; // Importa 'db'

const auth = getAuth(app);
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
// --- GUARDIÁN DE AUTENTICACIÓN Y LÓGICA PRINCIPAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        // Usuario está autenticado
        loadHeaderStreak(user.uid);
        // 1. Leer el ID del curso de la URL (ej: ?id=redes-de-computadoras)
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('id');

        if (!courseId) {
            alert("Error: No se ha especificado un curso.");
            window.location.href = 'dashboard.html';
            return;
        }

        // 2. Configurar el botón de "Regresar"
        const backButton = document.getElementById('back-button');
        if (backButton) {
            // Lo mandamos de vuelta a la página de detalles de ESE curso
            backButton.href = `course-details.html?id=${courseId}`;
        }

        // 3. Configurar el botón de "Comenzar"
        const startQuizBtn = document.getElementById('start-quiz-btn');
        if (startQuizBtn) {
            startQuizBtn.addEventListener('click', () => {
                // Lo mandamos a la página del quiz (HU-10)
                // Es importante pasarle el ID del curso también
                console.log(`Iniciando quiz para el curso: ${courseId}`);
                
                // 🔑 ¡ESTA ES LA LÍNEA QUE SE ACTIVÓ!
                window.location.href = `quiz.html?id=${courseId}`; 
            });
        }

        // 5. LÓGICA PARA CERRAR SESIÓN
        const logoutButton = document.getElementById('logout-button');
        if (logoutButton) {
            logoutButton.addEventListener('click', (event) => {
                event.preventDefault();
                signOut(auth); // onAuthStateChanged se encargará de la redirección
            });
        }
    } else {
        // Usuario no autenticado
        window.location.href = 'login.html';
    }
});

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