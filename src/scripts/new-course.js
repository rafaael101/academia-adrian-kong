// --- 1. IMPORTACIONES ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
// 🔑 IMPORTAMOS TODO LO DE FIRESTORE
import { doc, getDoc, collection, query, where, getDocs, orderBy } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

// --- 2. INICIALIZACIÓN ---
const auth = getAuth(app);

// 🔑 Variables globales para guardar los datos y evitar re-consultas
let allCourses = []; // Guarda TODOS los cursos
let userEnrolledCourses = []; // Guarda los IDs de los cursos inscritos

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
        highlightActiveLink(); // 🔑 Resalta "Nueva Asignatura"
        loadNewCourseData(user.uid); // 🔑 Carga todo
    } else {
        window.location.href = 'login.html';
    }
});

/**
 * 🔑 FUNCIÓN PRINCIPAL (HU-24): Carga los datos iniciales
 */
async function loadNewCourseData(userId) {
    try {
        // 1. Obtener los datos del USUARIO (para saber en cuáles SÍ está inscrito)
        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);
        if (userSnap.exists()) {
            userEnrolledCourses = userSnap.data().asignaturas_inscritas || [];
        }

        // 2. Obtener TODOS los cursos de la base de datos
        const coursesRef = collection(db, "cursos");
        const q = query(coursesRef, orderBy("semestre", "asc")); // Ordenados por semestre
        const querySnapshot = await getDocs(q);
        
        allCourses = []; // Limpiamos el array global
        querySnapshot.forEach(doc => {
            allCourses.push({ id: doc.id, ...doc.data() });
        });

        // 3. Crear los botones de filtro
        populateSemesterFilters();
        
        // 4. Mostrar todos los cursos (no inscritos) por defecto
        filterAndDisplayCourses('all');

    } catch (error) {
        console.error("Error al cargar datos de 'Nuevas Asignaturas':", error);
        document.getElementById('new-courses-grid').innerHTML = "<p>Error al cargar las asignaturas.</p>";
    }
}

/**
 * 🔑 FUNCIÓN DE FILTRADO: Crea los botones de filtro
 */
function populateSemesterFilters() {
    const filterContainer = document.getElementById('semester-filters');
    if (!filterContainer) return;

    // 1. Obtener una lista única de semestres (ej: [3, 4, 5, 6, 7, 8])
    const semesters = [...new Set(allCourses.map(course => course.semestre))];
    semesters.sort((a, b) => a - b); // Ordenar numéricamente

    // 2. Crear botón "Todos"
    let filterHTML = `<button class="filter-btn active" data-semestre="all">Todos los Semestres</button>`;

    // 3. Crear un botón por cada semestre
    semesters.forEach(semestre => {
        // Convertimos '4' a '4to Semestre'
        let suffix = 'to Semestre';
        if (semestre == 1) suffix = 'er Semestre';
        if (semestre == 2) suffix = 'do Semestre';
        if (semestre == 3) suffix = 'er Semestre';
        
        filterHTML += `<button class="filter-btn" data-semestre="${semestre}">${semestre}${suffix}</button>`;
    });

    filterContainer.innerHTML = filterHTML;

    // 4. Añadir listeners a los botones
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            // Quitar 'active' de todos
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
            // Añadir 'active' al presionado
            e.currentTarget.classList.add('active');
            
            // Volver a dibujar los cursos
            const semesterFilter = e.currentTarget.dataset.semestre;
            filterAndDisplayCourses(semesterFilter);
        });
    });
}

/**
 * 🔑 FUNCIÓN DE RENDERIZADO: Filtra y muestra los cursos en la cuadrícula
 */
function filterAndDisplayCourses(semesterFilter) {
    const gridContainer = document.getElementById('new-courses-grid');
    gridContainer.innerHTML = ''; // Limpiar la cuadrícula

    // 1. Filtrar el array global 'allCourses'
    const filteredCourses = allCourses.filter(course => {
        // Criterio 1: El usuario NO debe estar inscrito
        const isEnrolled = userEnrolledCourses.includes(course.id);
        
        // Criterio 2: Debe coincidir con el filtro de semestre
        // (Si el filtro es 'all', siempre coincide)
        const semesterMatch = (semesterFilter === 'all' || course.semestre == semesterFilter);

        return !isEnrolled && semesterMatch;
    });

    if (filteredCourses.length === 0) {
        gridContainer.innerHTML = "<p>No hay asignaturas nuevas en esta sección.</p>";
        return;
    }

    // 2. Renderizar las tarjetas
    filteredCourses.forEach(course => {
        const cardHTML = `
            <div class="course-card" data-course-id="${course.id}">
                <h3>${course.nombre}</h3>
                <img src="${course.icono}" alt="Logo ${course.nombre}">
                <div class="loading-overlay">
                    Cargando...
                </div>
            </div>
        `;
        gridContainer.innerHTML += cardHTML;
    });

    // 3. Aplicar listeners de clic
    applyAllCardListeners();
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
    const currentPath = window.location.pathname.split('/').pop(); // "new-course.html"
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
// (Funciones estándar que ya tienes)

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