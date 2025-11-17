import { doc, getDoc, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
// Eliminamos la importación de Firestore (doc, getDoc, etc.) para evitar errores de inicialización.
import app, { db } from './firebase-config.js';

const auth = getAuth(app);

// --- LÓGICA DE AUTENTICACIÓN (Guardian) ---
// onAuthStateChanged se ejecuta cada vez que el estado de sesión cambia.
onAuthStateChanged(auth, (user) => {
  if (user) {
    // El usuario está conectado.
    console.log("Acceso permitido para:", user.email);
    // 🔑 Llamamos a la lógica principal que asigna los clics DESPUÉS de asegurar la autenticación.
    loadDashboardData(user.uid);
    applyAllCardListeners(); 
  } else {
    // Redirigir a la página de login.
    console.log("Acceso denegado. Redirigiendo a login...");
    window.location.href = 'login.html';
  }
});

/**
 * Carga los datos del usuario y renderiza las asignaturas de su semestre.
 * @param {string} userId - UID del usuario autenticado.
 */
async function loadDashboardData(userId) {
    // 1. Obtener los datos del usuario para saber su semestre
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        console.error("Datos de usuario no encontrados.");
        return;
    }

    // 🔑 USAMOS EL VALOR EXACTO DEL CAMPO 'semestre'
    const userData = userSnap.data();
    const semesterNumber = parseInt(userData.semestre, 10);
    // 2. Consultar asignaturas de ESE semestre
    const coursesRef = collection(db, "cursos");
    // 🔑 Filtramos la colección 'cursos' donde el campo 'semestre' coincida
    const q = query(coursesRef, where("semestre", "==", semesterNumber));
    const querySnapshot = await getDocs(q);

    // 3. Renderizar los cursos
    const myCoursesGrid = document.querySelector('.course-section .course-grid');
    myCoursesGrid.innerHTML = ''; // Limpiamos el contenido estático del HTML
    
    querySnapshot.forEach(doc => {
        const course = doc.data();
        const courseId = doc.id; // ID del documento para la redirección
        
        const cardHTML = `
            <div class="course-card" data-course-id="${courseId}">
                <h3>${course.nombre}</h3>
                <img src="${course.icono}" alt="Logo ${course.nombre}">
                <div class="loading-overlay">
                    Cargando...
                </div>
            </div>
        `;
        myCoursesGrid.innerHTML += cardHTML;
    });

    // 4. Re-aplicar los oyentes de eventos a las nuevas tarjetas (crucial)
    applyAllCardListeners(); 
}

// --- LÓGICA COMPARTIDA DE UI (Menú, Sidebar, Logout) ---

const userProfileButton = document.getElementById('user-profile-button');
const userDropdown = document.getElementById('user-dropdown');
if (userProfileButton) {
  userProfileButton.addEventListener('click', () => {
    userDropdown.classList.toggle('show');
  });
}

// --- LÓGICA PARA CERRAR SESIÓN (MODIFICADA) ---
const logoutButton = document.getElementById('logout-button');
if (logoutButton) {
  logoutButton.addEventListener('click', (event) => {
    event.preventDefault(); // Previene que el enlace navegue a '#'
    
    signOut(auth).then(() => {
      // Cierre de sesión exitoso.
      console.log("Usuario ha cerrado sesión. Redirigiendo a index.html...");
      
      // 1. Guardamos el mensaje de éxito en sessionStorage
      sessionStorage.setItem('logout_message', 'Has cerrado sesión exitosamente.');
      
      // 2. Redirigimos manualmente a la página de inicio (HU-00)
      window.location.href = 'index.html';
      
    }).catch((error) => {
      console.error("Error al cerrar sesión:", error);
    });
  });
}

const menuToggleButton = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const dashboardLayout = document.querySelector('.dashboard-layout');

if (menuToggleButton && sidebar && dashboardLayout) {
  menuToggleButton.addEventListener('click', () => {
    sidebar.classList.toggle('expanded');
    dashboardLayout.classList.toggle('sidebar-expanded');
  });
}

// --- 🔑 FUNCIÓN CENTRAL: Asigna Clics a Todas las Tarjetas (Redirección o Solo Overlay) ---
function handleCardClick(card) {
    // 1. Buscamos el overlay de carga
    const overlay = card.querySelector('.loading-overlay');
    if (overlay) {
        overlay.classList.add('show');
    }

    // 2. Intentamos obtener el ID del curso. Si existe, es una tarjeta para redirigir (Mis Asignaturas).
    const courseId = card.dataset.courseId;

    if (courseId) {
        // Tarjetas de "Mis Asignaturas" (Redirección a detalles del curso)
        setTimeout(() => {
            window.location.href = `course-details.html?id=${courseId}`;
        }, 500); // Pequeño retraso para ver el 'Cargando...'
    } else {
        // Tarjetas sin ID (Asumimos que es la sección "Recomendado" que solo muestra el overlay)
        setTimeout(() => {
            overlay.classList.remove('show');
        }, 1500);
    }
}

// --- 🔑 FUNCIÓN PRINCIPAL: Aplica la lógica de clic a TODAS las tarjetas ---
function applyAllCardListeners() {
    // 1. Seleccionamos TODAS las tarjetas de curso de ambas secciones
    const courseCards = document.querySelectorAll('.course-card');

    // 2. Asignamos la lógica unificada a cada tarjeta.
    courseCards.forEach(card => {
        // Reemplazamos la lógica vieja que solo hacía el overlay.
        card.addEventListener('click', () => {
            handleCardClick(card);
        });
    });

}