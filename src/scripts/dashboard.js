import { doc, getDoc, collection, query, where, getDocs, updateDoc} from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
// Eliminamos la importación de Firestore (doc, getDoc, etc.) para evitar errores de inicialización.
import app, { db } from './firebase-config.js';

const auth = getAuth(app);

// --- 🔑 FUNCIONES HELPER PARA FECHAS (EN EL CLIENTE) ---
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

// --- LÓGICA DE AUTENTICACIÓN (Guardian) ---
// onAuthStateChanged se ejecuta cada vez que el estado de sesión cambia.
onAuthStateChanged(auth, (user) => {
  if (user) {
    // El usuario está conectado.
    highlightActiveLink();
    console.log("Acceso permitido para:", user.email);
    // 🔑 Llamamos a la lógica principal que asigna los clics DESPUÉS de asegurar la autenticación.
    loadDashboardData(user.uid);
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
    // 1. Ejecutar la lógica de la racha
    // Pasa la ref para poder actualizar si la racha se rompió
    await checkAndDisplayStreak(userRef, userData);
    // 2. 🔑 AÑADE ESTAS DOS LÍNEAS
    const userPuntos = userData.puntosTotales || 0;
    await loadUserRank(userPuntos);

    // 3. Cargar los cursos 
    await loadDashboardCourses(userData);
}

/**
 * 🔑 FUNCIÓN ACTUALIZADA (HU-18)
 * Carga TODOS los cursos del semestre del usuario,
 * luego los filtra y los dibuja en "Mis Asignaturas" O "Recomendado".
 * @param {object} userData - Los datos del usuario.
 */
async function loadDashboardCourses(userData) {
    
    // 1. Obtener datos clave del usuario
    const semesterNumber = parseInt(userData.semestre, 10);
    
    // 🔑 ¡AQUÍ ESTÁ TU LÓGICA "A PRUEBA DE INDEFINIDOS"!
    // Si 'asignaturas_inscritas' no existe, usa un array vacío [].
    const asignaturasInscritas = userData.asignaturas_inscritas || [];

    if (isNaN(semesterNumber)) {
        console.error("Formato de semestre no reconocido:", userData.semestre);
        return;
    }

    // 2. Obtener referencias a los contenedores HTML
    const misAsignaturasGrid = document.getElementById('mis-asignaturas-grid');
    const recomendadoGrid = document.getElementById('recomendado-grid');
    const recomendadoSection = document.getElementById('recomendado-section');

    // 3. Limpiar cualquier contenido previo (en caso de recarga)
    misAsignaturasGrid.innerHTML = '';
    recomendadoGrid.innerHTML = '';

    // 4. Consultar TODOS los cursos del semestre del usuario
    const coursesRef = collection(db, "cursos");
    const q = query(coursesRef, where("semestre", "==", semesterNumber));
    const querySnapshot = await getDocs(q);

    let recomendadoIsEmpty = true; // Bandera para ocultar la sección si está vacía

    // 5. Filtrar y dibujar en la grilla correcta
    querySnapshot.forEach(doc => {
        const courseId = doc.id;
        const course = doc.data();
        
        // Generamos el HTML de la tarjeta (tu código original)
        const cardHTML = `
            <div class="course-card" data-course-id="${courseId}">
                <h3>${course.nombre}</h3>
                <img src="${course.icono}" alt="Logo ${course.nombre}">
                <div class="loading-overlay">
                    Cargando...
                </div>
            </div>
        `;

        // 🔑 LA LÓGICA DE FILTRADO
        if (asignaturasInscritas.includes(courseId)) {
            // Criterio 1: "Mis Asignaturas"
            misAsignaturasGrid.innerHTML += cardHTML;
        } else {
            // Criterio 2: "Recomendado"
            recomendadoGrid.innerHTML += cardHTML;
            recomendadoIsEmpty = false; // Marcamos que SÍ hay cursos recomendados
        }
    });

    // 6. Ocultar sección si no hay recomendados
    if (recomendadoIsEmpty) {
        recomendadoSection.style.display = 'none';
    }

    // 7. Re-aplicar los listeners (esta función ya la tienes)
    applyAllCardListeners(); 
}

/**
 * 🔑 NUEVA FUNCIÓN MEJORADA: Revisa la racha y actualiza la UI.
 * Maneja el reseteo Y el estado de "Racha en Riesgo" (flama gris).
 * @param {DocumentReference} userRef - Referencia al doc del usuario.
 * @param {object} userData - Los datos del usuario.
 */
async function checkAndDisplayStreak(userRef, userData) {
    // 1. Obtener elementos de la UI (sin cambios)
    const headerStreakImg = document.getElementById('header-streak-img');
    const headerStreakCount = document.getElementById('header-streak-count');
    const widgetStreakImg = document.getElementById('widget-streak-img');
    const widgetStreakText = document.getElementById('widget-streak-text');
    
    // 2. Leer datos de la racha (sin cambios)
    let currentStreak = userData.racha || 0;
    const lastStreakTimestamp = userData.fecha_ultima_racha;

    // 3. Revisar estado de las fechas
    const wasToday = isTodayClient(lastStreakTimestamp);
    const wasYesterday = isYesterdayClient(lastStreakTimestamp);

    // 4. Lógica de Reseteo (sin cambios)
    // Si la última racha NO fue hoy Y NO fue ayer, está rota.
    if (lastStreakTimestamp && !wasToday && !wasYesterday) {
        if (currentStreak > 0) {
            console.log("Racha rota. Reseteando a 0.");
            currentStreak = 0;
            await updateDoc(userRef, { racha: 0 });
        }
    }

    // 5. 🔑 LÓGICA DE UI ACTUALIZADA (El cambio está aquí)
    
    if (wasToday) {
        // --- CASO 1: Racha SEGURA (Ya jugó hoy) ---
        // Flama encendida, muestra el número
        widgetStreakText.innerHTML = `Tu racha actual es de <strong>${currentStreak}</strong> días`;
        headerStreakCount.textContent = currentStreak;
        headerStreakImg.src = 'assets/icons/flame.svg';
        widgetStreakImg.src = 'assets/icons/flame.svg';

    } else if (wasYesterday && currentStreak > 0) {
        // --- CASO 2: Racha EN RIESGO (Jugó ayer, debe jugar hoy) ---
        // Flama APAGADA, pero MUESTRA el número (Tu nueva solicitud)
        widgetStreakText.innerHTML = `¡Mantén tu racha de <strong>${currentStreak}</strong> días!`;
        headerStreakCount.textContent = currentStreak; // Muestra el número
        headerStreakImg.src = 'assets/icons/flame-off.svg'; // Pero la flama está gris
        widgetStreakImg.src = 'assets/icons/flame-off.svg';
        
    } else {
        // --- CASO 3: Racha ROTA o NUEVA (currentStreak es 0) ---
        // Flama apagada, muestra 0 y el mensaje de inicio
        widgetStreakText.innerHTML = '¡Responde una pregunta correcta para iniciar tu racha!';
        headerStreakCount.textContent = '0';
        headerStreakImg.src = 'assets/icons/flame-off.svg';
        widgetStreakImg.src = 'assets/icons/flame-off.svg';
    }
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

/**
 * 🔑 NUEVA FUNCIÓN: Calcula y muestra el ranking global del usuario.
 * @param {number} currentUserPuntos - Los puntos del usuario actual.
 */
async function loadUserRank(currentUserPuntos) {
    const rankTextEl = document.getElementById('widget-rank-text');
    if (!rankTextEl) return; // Si el widget no existe, no hace nada

    try {
        // 1. Referencia a la colección 'users'
        const usersRef = collection(db, "users");

        // 2. Crear la consulta: Contar cuántos usuarios tienen MÁS puntos que yo
        // Nota: Firestore requiere un índice para esta consulta. 
        // Si falla, la consola te dará un link para crearlo con un clic.
        const q = query(usersRef, where("puntosTotales", ">", currentUserPuntos));
        
        // 3. Ejecutar la consulta
        const querySnapshot = await getDocs(q);

        // 4. El ranking es (Nro de usuarios con más puntos) + 1
        const rank = querySnapshot.size + 1;

        // 5. Actualizar el widget
        rankTextEl.innerHTML = `Tu posición actual en el ranking global es <strong>${rank}</strong>`;

    } catch (error) {
        console.error("Error al calcular el ranking:", error);
        rankTextEl.textContent = "Ranking no disponible";
        
        // --- IMPORTANTE: MANEJO DE ÍNDICE ---
        // Si el error dice "index required", la consola mostrará un link largo.
        // Cópialo, pégalo en tu navegador, y Firebase creará el índice
        // que necesita para ordenar por 'puntos_totales'.
    }
}

function highlightActiveLink() {
    // Obtenemos el nombre del archivo actual (ej. "dashboard.html")
    const currentPath = window.location.pathname.split('/').pop(); 
    const sidebarLinks = document.querySelectorAll('.sidebar a');
    
    sidebarLinks.forEach(link => {
        const linkPath = link.getAttribute('href').split('/').pop();
        
        // Comparamos el href del link con el archivo actual
        if (linkPath === currentPath) {
            link.classList.add('active'); // Aplica la clase .active
        } else {
            link.classList.remove('active'); // Se asegura que los otros no la tengan
        }
    });
}