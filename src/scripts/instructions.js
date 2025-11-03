import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import app from './firebase-config.js';

const auth = getAuth(app);

// --- GUARDIÁN DE AUTENTICACIÓN Y LÓGICA PRINCIPAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        // Usuario está autenticado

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
        
        // 4. LÓGICA DEL MENÚ DESPLEGABLE DEL USUARIO
        const userProfileButton = document.getElementById('user-profile-button');
        const userDropdown = document.getElementById('user-dropdown');
        if (userProfileButton) {
            userProfileButton.addEventListener('click', () => {
                userDropdown.classList.toggle('show');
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
