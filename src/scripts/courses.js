// --- 1. IMPORTACIONES ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
// 🔑 IMPORTAMOS TODO LO DE FIRESTORE
import { doc, getDoc, collection, query, where, getDocs, documentId } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

// --- 2. INICIALIZACIÓN ---
const auth = getAuth(app);

// --- 3. FUNCIONES HELPER DE FECHA (PARA RACHA) ---
function isTodayClient(timestamp) {
  if (!timestamp) return false;
  const today = new Date();
  const checkDate = timestamp.toDate();
  return checkDate.toDateString() === today.toDateString();
}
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
        // Usuario está autenticado
        loadHeaderStreak(user.uid);
        setupUI(user);
        setupSidebar();
        highlightActiveLink(); // 🔑 Resalta el link del sidebar
        loadMyCourses(user.uid); // 🔑 Carga los cursos
    } else {
        window.location.href = 'login.html';
    }
});

/**
 * 🔑 FUNCIÓN PRINCIPAL (HU-23): Carga solo las asignaturas inscritas
 */
async function loadMyCourses(userId) {
    const gridContainer = document.getElementById('courses-page-grid');
    if (!gridContainer) return;

    try {
        // 1. Obtener los datos del USUARIO
        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
            throw new Error("Datos de usuario no encontrados.");
        }
        
        // 2. Obtener el array de inscripciones
        const userData = userSnap.data();
        const asignaturasInscritas = userData.asignaturas_inscritas || [];

        if (asignaturasInscritas.length === 0) {
            gridContainer.innerHTML = "<p>Aún no te has inscrito a ninguna asignatura.</p>";
            return;
        }

        // 3. Consultar la colección 'cursos'
        // Usamos 'in' para traer solo los documentos cuyo ID esté en nuestro array.
        // NOTA: Firestore limita las consultas 'in' a 30 elementos.
        const coursesRef = collection(db, "cursos");
        const q = query(coursesRef, where(documentId(), "in", asignaturasInscritas));
        const querySnapshot = await getDocs(q);

        // 4. Renderizar las tarjetas
        gridContainer.innerHTML = ''; // Limpiar
        querySnapshot.forEach((doc) => {
            const course = doc.data();
            const courseId = doc.id;
            
            const cardHTML = `
                <div class="course-card" data-course-id="${courseId}">
                    <h3>${course.nombre}</h3>
                    <img src="${course.icono}" alt="Logo ${course.nombre}">
                    <div class="loading-overlay">
                        Cargando...
                    </div>
                </div>
            `;
            gridContainer.innerHTML += cardHTML;
        });

        // 5. Aplicar listeners de clic a las nuevas tarjetas
        applyAllCardListeners();

    } catch (error) {
        console.error("Error al cargar 'Mis Asignaturas':", error);
        gridContainer.innerHTML = "<p>Error al cargar tus asignaturas.</p>";
    }
}

/**
 * 🔑 LÓGICA DE CLIC (Copiada de dashboard.js)
 * Asigna Clics a Todas las Tarjetas
 */
function handleCardClick(card) {
    const overlay = card.querySelector('.loading-overlay');
    if (overlay) {
        overlay.classList.add('show'); // Muestra "Cargando..."
    }

    const courseId = card.dataset.courseId;
    if (courseId) {
        // Redirige a Detalles (HU-08)
        setTimeout(() => {
            window.location.href = `course-details.html?id=${courseId}`;
        }, 500); 
    }
}
function applyAllCardListeners() {
    const courseCards = document.querySelectorAll('.course-card');
    courseCards.forEach(card => {
        // Usamos un wrapper para evitar duplicar listeners
        card.removeEventListener('click', handleCardClickWrapper); 
        card.addEventListener('click', handleCardClickWrapper);
    });
}
function handleCardClickWrapper(event) {
    handleCardClick(event.currentTarget);
}


/**
 * 🔑 FUNCIÓN DE UI: Resalta el link activo en el sidebar
 */
function highlightActiveLink() {
    const currentPath = window.location.pathname.split('/').pop(); // Obtiene "courses.html"
    const sidebarLinks = document.querySelectorAll('.sidebar a');
    
    sidebarLinks.forEach(link => {
        const linkPath = link.getAttribute('href').split('/').pop();
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// --- 5. LÓGICA COMPARTIDA DE UI (Racha, Logout, Sidebar) ---
// (Estas funciones ya las conoces)

async function loadHeaderStreak(userId) {
    try {
        const headerStreakImg = document.getElementById('header-streak-img');
        const headerStreakCount = document.getElementById('header-streak-count');
        if (!headerStreakImg || !headerStreakCount) return;

        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) return;
        
        const userData = userSnap.data();
        const currentStreak = userData.racha || 0;
        const lastStreakTimestamp = userData.fecha_ultima_racha;

        const wasToday = isTodayClient(lastStreakTimestamp);
        const wasYesterday = isYesterdayClient(lastStreakTimestamp);

        if (wasToday && currentStreak > 0) {
            headerStreakCount.textContent = currentStreak;
            headerStreakImg.src = 'assets/icons/flame.svg';
        } else if (wasYesterday && currentStreak > 0) {
            headerStreakCount.textContent = currentStreak;
            headerStreakImg.src = 'assets/icons/flame-off.svg';
        } else {
            headerStreakCount.textContent = '0';
            headerStreakImg.src = 'assets/icons/flame-off.svg';
        }
    } catch (error) {
        console.error("Error al cargar la racha del header:", error);
    }
}

function setupUI(user) {
    const userProfileButton = document.getElementById('user-profile-button');
    const userDropdown = document.getElementById('user-dropdown');
    if (userProfileButton) {
        userProfileButton.addEventListener('click', () => {
            userDropdown.classList.toggle('show');
        });
    }

    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            signOut(auth).then(() => {
                sessionStorage.setItem('logout_message', 'Has cerrado sesión exitosamente.');
                window.location.href = 'index.html';
            }).catch((error) => {
                console.error("Error al cerrar sesión:", error);
            });
        });
    }
}

function setupSidebar() {
    const menuToggleButton = document.getElementById('menu-toggle');
    const sidebar = document.getElementById('sidebar');
    const dashboardLayout = document.querySelector('.dashboard-layout');
    if (menuToggleButton && sidebar && dashboardLayout) {
        menuToggleButton.addEventListener('click', () => {
            sidebar.classList.toggle('expanded');
            dashboardLayout.classList.toggle('sidebar-expanded');
        });
    }
}

// --- FIX: LIMPIAR TARJETAS AL REGRESAR ---
window.addEventListener('pageshow', (event) => {
    // Buscamos cualquier overlay que se haya quedado con la clase 'show'
    const stuckOverlays = document.querySelectorAll('.loading-overlay.show');
    
    // Se la quitamos a todos
    stuckOverlays.forEach(overlay => {
        overlay.classList.remove('show');
    });
});