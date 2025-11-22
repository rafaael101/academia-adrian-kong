// 1. IMPORTACIONES (AÑADIMOS 'documentId')
import { doc, getDoc, collection, query, where, getDocs, updateDoc, documentId } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import app, { db } from './firebase-config.js';

const auth = getAuth(app);

// --- 2. FUNCIONES HELPER PARA FECHAS (SIN CAMBIOS) ---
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

// --- 3. LÓGICA DE AUTENTICACIÓN (Guardian) ---
onAuthStateChanged(auth, (user) => {
  if (user) {
    highlightActiveLink(); // Resalta "Inicio"
    loadDashboardData(user.uid); // Carga todo
  } else {
    window.location.href = 'login.html';
  }
});

/**
 * 4. FUNCIÓN PRINCIPAL DE CARGA
 * Carga todos los datos del usuario y luego llama a las funciones
 * específicas para Racha, Ranking y Cursos.
 */
async function loadDashboardData(userId) {
    const userRef = doc(db, "users", userId);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
        console.error("Datos de usuario no encontrados.");
        return;
    }
    const userData = userSnap.data();
    
    // Obtenemos los datos clave una sola vez
    const userPuntos = userData.puntosTotales || 0;
    const asignaturasInscritas = userData.asignaturas_inscritas || [];
    const semesterNumber = parseInt(userData.semestre, 10);

    // --- EJECUTAR TODAS LAS CARGAS ---
    // Puntos totales del alumno
    const pointsWidget = document.getElementById('widget-points-text');
    if (pointsWidget) {
        pointsWidget.textContent = userPuntos;
    }

    // Carga Racha y Ranking (sin cambios)
    await checkAndDisplayStreak(userRef, userData);
    await loadUserRank(userPuntos);
    
    // Llamamos a las dos nuevas funciones de carga, una para cada sección
    await loadMyAsignaturas(asignaturasInscritas);
    await loadRecomendado(semesterNumber, asignaturasInscritas);

    // 🔑 Aplicamos los listeners UNA VEZ que todo el HTML esté cargado
    applyAllCardListeners();
}

/**
 * 🔑 NUEVA FUNCIÓN (HU-18 / HU-23)
 * Carga SOLO las asignaturas en las que el usuario está inscrito.
 * (Es la misma lógica de courses.js)
 */
async function loadMyAsignaturas(asignaturasInscritas) {
    const grid = document.getElementById('mis-asignaturas-grid');
    if (!grid) return;

    grid.innerHTML = ''; // Limpiar

    if (asignaturasInscritas.length === 0) {
        grid.innerHTML = "<p>Aún no te has inscrito a ninguna asignatura.</p>";
        return;
    }

    try {
        const coursesRef = collection(db, "cursos");
        // Consulta 'in' para traer solo los cursos de la lista
        const q = query(coursesRef, where(documentId(), "in", asignaturasInscritas));
        const querySnapshot = await getDocs(q);

        querySnapshot.forEach((doc) => {
            const course = doc.data();
            const courseId = doc.id;
            grid.innerHTML += `
                <div class="course-card" data-course-id="${courseId}">
                    <h3>${course.nombre}</h3>
                    <img src="${course.icono}" alt="Logo ${course.nombre}">
                    <div class="loading-overlay">Cargando...</div>
                </div>
            `;
        });

    } catch (error) {
        console.error("Error al cargar 'Mis Asignaturas' (Dashboard):", error);
        grid.innerHTML = "<p>Error al cargar tus asignaturas.</p>";
    }
}

/**
 * 🔑 NUEVA FUNCIÓN (HU-18)
 * Carga SOLO las asignaturas del semestre del usuario en las que NO está inscrito.
 */
async function loadRecomendado(semesterNumber, asignaturasInscritas) {
    const grid = document.getElementById('recomendado-grid');
    const section = document.getElementById('recomendado-section');
    if (!grid || !section) return;

    grid.innerHTML = ''; // Limpiar

    if (isNaN(semesterNumber)) {
        console.error("Formato de semestre no reconocido.");
        return;
    }

    try {
        const coursesRef = collection(db, "cursos");
        // Consulta 'where' para traer solo los cursos de ESE semestre
        const q = query(coursesRef, where("semestre", "==", semesterNumber));
        const querySnapshot = await getDocs(q);

        let recomendadoIsEmpty = true;

        querySnapshot.forEach(doc => {
            const courseId = doc.id;
            // 🔑 Filtramos en el frontend
            if (!asignaturasInscritas.includes(courseId)) {
                // Si no estamos inscritos, lo mostramos
                recomendadoIsEmpty = false;
                const course = doc.data();
                grid.innerHTML += `
                    <div class="course-card" data-course-id="${courseId}">
                        <h3>${course.nombre}</h3>
                        <img src="${course.icono}" alt="Logo ${course.nombre}">
                        <div class="loading-overlay">Cargando...</div>
                    </div>
                `;
            }
        });

        // Ocultar sección si está vacía
        if (recomendadoIsEmpty) {
            section.style.display = 'none';
        } else {
            section.style.display = 'block';
        }

    } catch (error) {
        console.error("Error al cargar 'Recomendado':", error);
        grid.innerHTML = "<p>Error al cargar recomendaciones.</p>";
    }
}


// --- 5. FUNCIONES DE WIDGETS (Racha y Ranking - Sin cambios) ---

async function checkAndDisplayStreak(userRef, userData) {
    const headerStreakImg = document.getElementById('header-streak-img');
    const headerStreakCount = document.getElementById('header-streak-count');
    const widgetStreakImg = document.getElementById('widget-streak-img');
    const widgetStreakText = document.getElementById('widget-streak-text');
    
    let currentStreak = userData.racha || 0;
    const lastStreakTimestamp = userData.fecha_ultima_racha;

    const wasToday = isTodayClient(lastStreakTimestamp);
    const wasYesterday = isYesterdayClient(lastStreakTimestamp);

    if (lastStreakTimestamp && !wasToday && !wasYesterday) {
        if (currentStreak > 0) {
            console.log("Racha rota. Reseteando a 0.");
            currentStreak = 0;
            await updateDoc(userRef, { racha: 0 }); 
        }
    }

    if (wasToday) {
        widgetStreakText.innerHTML = `Tu racha actual es de <strong>${currentStreak}</strong> días`;
        headerStreakCount.textContent = currentStreak;
        headerStreakImg.src = 'assets/icons/flame.svg';
        widgetStreakImg.src = 'assets/icons/flame.svg';
    } else if (wasYesterday && currentStreak > 0) {
        widgetStreakText.innerHTML = `¡Mantén tu racha de <strong>${currentStreak}</strong> días!`;
        headerStreakCount.textContent = currentStreak;
        headerStreakImg.src = 'assets/icons/flame-off.svg';
        widgetStreakImg.src = 'assets/icons/flame-off.svg';
    } else {
        widgetStreakText.innerHTML = '¡Responde una pregunta correcta para iniciar tu racha!';
        headerStreakCount.textContent = '0';
        headerStreakImg.src = 'assets/icons/flame-off.svg';
        widgetStreakImg.src = 'assets/icons/flame-off.svg';
    }
}

async function loadUserRank(currentUserPuntos) {
    const rankTextEl = document.getElementById('widget-rank-text');
    if (!rankTextEl) return;

    try {
        const usersRef = collection(db, "users");
        const q = query(usersRef, where("puntosTotales", ">", currentUserPuntos));
        const querySnapshot = await getDocs(q);
        const rank = querySnapshot.size + 1;
        rankTextEl.innerHTML = `Tu posición actual en el ranking global es <strong>${rank}</strong>`;
    } catch (error) {
        console.error("Error al calcular el ranking:", error);
        rankTextEl.textContent = "Ranking no disponible";
    }
}

// --- 6. LÓGICA COMPARTIDA DE UI (Menú, Sidebar, Clics - Sin cambios) ---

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

const menuToggleButton = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const dashboardLayout = document.querySelector('.dashboard-layout');
if (menuToggleButton && sidebar && dashboardLayout) {
  menuToggleButton.addEventListener('click', () => {
    sidebar.classList.toggle('expanded');
    dashboardLayout.classList.toggle('sidebar-expanded');
  });
}

function handleCardClick(card) {
    const overlay = card.querySelector('.loading-overlay');
    if (overlay) {
        overlay.classList.add('show');
    }
    const courseId = card.dataset.courseId;
    if (courseId) {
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

function highlightActiveLink() {
    const currentPath = window.location.pathname.split('/').pop(); 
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

// --- FIX: LIMPIAR TARJETAS AL REGRESAR ---
window.addEventListener('pageshow', (event) => {
    // Buscamos cualquier overlay que se haya quedado con la clase 'show'
    const stuckOverlays = document.querySelectorAll('.loading-overlay.show');
    
    // Se la quitamos a todos
    stuckOverlays.forEach(overlay => {
        overlay.classList.remove('show');
    });
});