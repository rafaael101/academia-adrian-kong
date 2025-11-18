// --- 1. IMPORTACIONES ---
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, getDoc, collection, query, orderBy, getDocs } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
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
        loadGlobalRanking(user.uid);
        setupUI(user);
        setupSidebar();
    } else {
        window.location.href = 'login.html';
    }
});

/**
 * 🔑 FUNCIÓN PRINCIPAL (HU-20): Carga el ranking desde 'ranking_global'
 */
async function loadGlobalRanking(currentUserId) {
    const top1Container = document.getElementById('top-1-container');
    const rankingList = document.getElementById('ranking-list');
    
    // Limpiamos el estado de carga
    top1Container.innerHTML = '';
    rankingList.innerHTML = '';

    try {
        // 1. Consultar la colección cacheada (de HU-19)
        const rankingRef = collection(db, "ranking_global");
        const q = query(rankingRef, orderBy("posicion", "asc")); 
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            rankingList.innerHTML = "<p>El ranking aún no se ha generado. Vuelve más tarde.</p>";
            return;
        }

        // 2. Procesar los resultados
        querySnapshot.forEach((doc) => {
            const userData = doc.data();
            
            // Revisa si el documento actual es el del usuario logueado
            const isCurrentUser = (doc.id === currentUserId);
            const rowClass = isCurrentUser ? "ranking-row mi-fila" : "ranking-row";
            const youTag = isCurrentUser ? " (Tú)" : "";

            // 3. Separar al TOP 1
            if (userData.posicion === 1) {
                top1Container.innerHTML = `
                    <img src="assets/images/user-avatar-placeholder.png" alt="Avatar TOP 1" class="avatar">
                    <h3>${userData.nombre}${youTag}</h3>
                    <p>${userData.puntosTotales} Puntos</p>
                    <img src="assets/icons/corona.svg" alt="Corona" class="corona-icon">
                `;
            } else {
                // 4. Renderizar el resto de la lista (del 2 al 100)
                rankingList.innerHTML += `
                    <div class="${rowClass}">
                        <span>#${userData.posicion}</span>
                        <div class="ranking-user-info">
                            <img src="assets/images/user-avatar-placeholder.png" alt="Avatar">
                            <span>${userData.nombre}${youTag}</span>
                        </div>
                        <span>${userData.puntosTotales} Pts</span>
                    </div>
                `;
            }
        });
    } catch (error) {
        console.error("Error al cargar el ranking global:", error);
        rankingList.innerHTML = "<p>Error al cargar el ranking.</p>";
    }
}


/**
 * 🔑 FUNCIÓN DE RACHA (HU-03)
 * Carga la racha actual del usuario y actualiza el header.
 */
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

/**
 * 🔑 FUNCIÓN DE UI: Configura el menú de perfil y logout
 */
function setupUI(user) {
    // Menú desplegable
    const userProfileButton = document.getElementById('user-profile-button');
    const userDropdown = document.getElementById('user-dropdown');
    if (userProfileButton) {
        userProfileButton.addEventListener('click', () => {
            userDropdown.classList.toggle('show');
        });
    }

    // Botón de Logout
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

/**
 * 🔑 FUNCIÓN DE UI: Configura la barra lateral expandible
 */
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