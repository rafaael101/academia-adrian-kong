// --- 1. IMPORTACIONES (CORREGIDAS) ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, getDoc, updateDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

const auth = getAuth(app);

// --- 2. FUNCIONES HELPER DE FECHA (PARA LA RACHA) ---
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

// --- 3. GUARDIÁN DE AUTENTICACIÓN Y LÓGICA PRINCIPAL ---
onAuthStateChanged(auth, (user) => {
    if (user) {
        loadHeaderStreak(user.uid); 
        
        const urlParams = new URLSearchParams(window.location.search);
        const courseId = urlParams.get('id');

        if (!courseId) {
            alert("Error: No se ha especificado un curso. Redirigiendo al dashboard.");
            window.location.href = 'dashboard.html';
            return;
        }

        loadCourseDetails(user.uid, courseId);
        setupUI(user);
        setupSidebar();
        
    } else {
        window.location.href = 'login.html';
    }
});

// --- 4. FUNCIÓN PARA CARGAR LOS DATOS DEL CURSO (LÓGICA COMBINADA) ---
async function loadCourseDetails(userId, courseId) {
    try {
        // --- PASO A: OBTENER DATOS DEL CURSO ---
        const courseRef = doc(db, "cursos", courseId);
        const courseSnap = await getDoc(courseRef);

        if (!courseSnap.exists()) {
            alert("Error: El curso no existe.");
            window.location.href = 'dashboard.html';
            return;
        }
        const courseData = courseSnap.data();

        // 2. Llenar los datos básicos (sin cambios)
        document.title = `${courseData.nombre} - Academia Adrian Kong`;
        document.getElementById('course-name').textContent = courseData.nombre;
        document.getElementById('course-proposito').textContent = courseData.proposito;
        if (courseData.icono) {
            const logoEl = document.getElementById('course-logo');
            logoEl.src = courseData.icono;
            logoEl.alt = `Logo de ${courseData.nombre}`;
        }

        // 3. Renderizar el temario (sin cambios)
        const temarioContainer = document.querySelector('.temario-container');
        temarioContainer.innerHTML = ''; 
        courseData.temario.forEach(unidad => {
            let temasHTML = '';
            unidad.temas.forEach(tema => {
                temasHTML += `<li>${tema}</li>`;
            });
            const unidadCardHTML = `
                <div class="unidad-card">
                    <h2>Unidad ${unidad.unidad}: ${unidad.titulo}</h2>
                    <ul>
                        ${temasHTML}
                    </ul>
                </div>
            `;
            temarioContainer.innerHTML += unidadCardHTML;
        });

        // --- 🔑 PASO B: LÓGICA DE 3 ESTADOS (INSCRITO + PROGRESO) ---
        
        // 1. Obtenemos los datos del USUARIO
        const userRef = doc(db, "users", userId);
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
            throw new Error("Datos de usuario no encontrados.");
        }
        const userData = userSnap.data();

        // 2. Revisamos el array de INSCRIPCIÓN
        const asignaturasInscritas = userData.asignaturas_inscritas || [];
        const isEnrolled = asignaturasInscritas.includes(courseId);

        // 3. Revisamos el PROGRESO (la lógica original que tenías)
        const progressRef = doc(db, "users", userId, "progreso_asignaturas", courseId);
        const progressSnap = await getDoc(progressRef);
        const hasProgress = progressSnap.exists(); // true si ya empezó, false si no

        // 4. Ajustamos el botón con 3 ESTADOS
        const actionBtn = document.getElementById('action-btn');
        if (isEnrolled) {
            if (hasProgress) {
                actionBtn.textContent = 'Continuar'; // Inscrito Y con progreso
            } else {
                actionBtn.textContent = 'Comenzar'; // Inscrito PERO sin progreso
            }
        } else {
            actionBtn.textContent = 'Inscribirme'; // No inscrito
        }

        // 5. Añadimos el listener
        // La acción de "Comenzar" y "Continuar" es la misma (isEnrolled = true)
        // La acción de "Inscribirme" es diferente (isEnrolled = false)
        actionBtn.addEventListener('click', () => {
            handleActionClick(isEnrolled, userRef, courseId);
        });

    } catch (error) {
        console.error("Error cargando los detalles del curso:", error);
        alert("Hubo un error al cargar la información.");
    }
}

/**
 * 🔑 --- PASO C: FUNCIÓN DE CLIC (Esta función no cambia) ---
 * Maneja el clic en "Inscribirme", "Comenzar" o "Continuar".
 * El booleano 'isEnrolled' decide la acción.
 */
async function handleActionClick(isEnrolled, userRef, courseId) {
    const actionBtn = document.getElementById('action-btn');
    actionBtn.disabled = true;

    if (isEnrolled) {
        // --- Lógica de "COMENZAR" / "CONTINUAR" ---
        // Ambas acciones solo deben llevar al quiz.
        actionBtn.textContent = 'Cargando...';
        window.location.href = `instructions.html?id=${courseId}`;
    } else {
        // --- Lógica de "INSCRIBIRME" ---
        actionBtn.textContent = 'Inscribiendo...';
        try {
            await updateDoc(userRef, {
                asignaturas_inscritas: arrayUnion(courseId)
            });
            
            // Recargamos para que la lógica de 3 estados se re-evalúe
            location.reload(); 

        } catch (error) {
            console.error("Error al inscribir al usuario:", error);
            alert("Hubo un error al inscribirte. Por favor, intenta de nuevo.");
            actionBtn.disabled = false;
            actionBtn.textContent = 'Inscribirme';
        }
    }
}


// --- 5. LÓGICA COMPARTIDA DE UI (Sidebar y Menú de Usuario) ---
// (Estas funciones se quedan igual)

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