// --- 1. IMPORTACIONES ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

const auth = getAuth(app);

// --- 2. GUARDIÁN DE AUTENTICACIÓN Y LÓGICA PRINCIPAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        // Usuario está autenticado
        
        // 2.1. Leer el ID del curso de la URL
        // (Esto busca en la URL algo como: ?id=ABC123XYZ)
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('id');

        if (!courseId) {
            // Si no hay ID, no podemos cargar nada
            alert("Error: No se ha especificado un curso. Redirigiendo al dashboard.");
            window.location.href = 'dashboard.html';
            return; // Detenemos la ejecución
        }

        // 2.2. Si tenemos ID y usuario, cargamos todo
        loadCourseDetails(user.uid, courseId);
        
    } else {
        // Usuario no autenticado, redirigir al login
        window.location.href = 'login.html';
    }
});

// --- 3. FUNCIÓN PARA CARGAR LOS DATOS DEL CURSO ---
async function loadCourseDetails(userId, courseId) {
    try {
        // --- PASO A: OBTENER LOS DATOS DE LA ASIGNATURA ---
        
        // 1. Referencia al documento de la asignatura
        const courseRef = doc(db, "cursos", courseId);
        const courseSnap = await getDoc(courseRef);

        if (!courseSnap.exists()) {
            // Si el ID no corresponde a ningún curso
            alert("Error: El curso no existe.");
            window.location.href = 'dashboard.html';
            return;
        }

        const courseData = courseSnap.data();

        // 2. Llenar los datos básicos de la página
        document.title = `${courseData.nombre} - Academia Adrian Kong`;
        document.getElementById('course-name').textContent = courseData.nombre;
        document.getElementById('course-proposito').textContent = courseData.proposito;
        
        // Leemos el logo desde el campo "icono"
        if (courseData.icono) { // <-- CAMBIADO DE 'imagen_url' A 'icono'
            const logoEl = document.getElementById('course-logo');
            logoEl.src = courseData.icono;
            logoEl.alt = `Logo de ${courseData.nombre}`;
        }

        // 3. Renderizar el temario
        const temarioContainer = document.querySelector('.temario-container');
        temarioContainer.innerHTML = ''; // Limpiamos el "Cargando..."

        courseData.temario.forEach(unidad => {
            // 3.1. Creamos la lista de temas (los <li>)
            let temasHTML = '';
            unidad.temas.forEach(tema => {
                temasHTML += `<li>${tema}</li>`;
            });

            // 3.2. Creamos la tarjeta completa de la unidad
            const unidadCardHTML = `
                <div class="unidad-card">
                    <h2>Unidad ${unidad.unidad}: ${unidad.titulo}</h2>
                    <ul>
                        ${temasHTML}
                    </ul>
                </div>
            `;
            // 3.3. La añadimos al contenedor
            temarioContainer.innerHTML += unidadCardHTML;
        });

        // --- PASO B: VERIFICAR PROGRESO Y AJUSTAR EL BOTÓN ---
        
        const actionBtn = document.getElementById('action-btn');
        
        // 1. Referencia al progreso del usuario PARA ESTE CURSO
        const progressRef = doc(db, "users", userId, "progreso_asignaturas", courseId);
        const progressSnap = await getDoc(progressRef);

        // 2. Decidimos el texto del botón
        if (progressSnap.exists()) {
            // El usuario SÍ tiene progreso
            actionBtn.textContent = 'Continuar';
        } else {
            // El usuario NO tiene progreso
            actionBtn.textContent = 'Comenzar';
        }

        // 3. Añadimos el evento de clic al botón (para HU-09)
        actionBtn.addEventListener('click', () => {
            console.log(`Redirigiendo a HU-09 para el curso: ${courseId}`);
            // En el futuro, esto te llevará a la siguiente pantalla:
            // window.location.href = `instructions.html?id=${courseId}`;
        });

    } catch (error) {
        console.error("Error cargando los detalles del curso:", error);
        alert("Hubo un error al cargar la información.");
    }
}


// --- 4. LÓGICA COMPARTIDA DE UI (Sidebar y Menú de Usuario) ---
// (Esta es la misma lógica que tienes en profile.js, courses.js, etc.)

// --- LÓGICA DEL MENÚ DESPLEGABLE DEL USUARIO ---
const userProfileButton = document.getElementById('user-profile-button');
const userDropdown = document.getElementById('user-dropdown');
if (userProfileButton) {
    userProfileButton.addEventListener('click', () => {
        userDropdown.classList.toggle('show');
    });
}

// --- LÓGICA PARA CERRAR SESIÓN ---
const logoutButton = document.getElementById('logout-button');
if (logoutButton) {
    logoutButton.addEventListener('click', (event) => {
        event.preventDefault();
        signOut(auth); // onAuthStateChanged se encargará de la redirección
    });
}

// --- LÓGICA PARA EXPANDIR/COLAPSAR LA SIDEBAR ---
const menuToggleButton = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const dashboardLayout = document.querySelector('.dashboard-layout');
if (menuToggleButton && sidebar && dashboardLayout) {
    menuToggleButton.addEventListener('click', () => {
        sidebar.classList.toggle('expanded');
        dashboardLayout.classList.toggle('sidebar-expanded');
    });
}