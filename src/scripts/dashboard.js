import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import app from './firebase-config.js';
import { seedCourseQuestions } from '.database-scripts/question-seeder.js';
const auth = getAuth(app);

// onAuthStateChanged se ejecuta cada vez que el estado de sesión cambia.
onAuthStateChanged(auth, (user) => {
  if (user) {
    // El usuario está conectado. Puede ver la página.
    console.log("Acceso permitido para:", user.email);
  } else {
    // El usuario no está conectado. Redirigir a la página de login.
    console.log("Acceso denegado. Redirigiendo a login...");
    window.location.href = 'login.html';
  }
});

// --- LÓGICA DEL MENÚ DESPLEGABLE ---
const userProfileButton = document.getElementById('user-profile-button');
const userDropdown = document.getElementById('user-dropdown');

if (userProfileButton) {
  userProfileButton.addEventListener('click', () => {
    // 'toggle' añade la clase si no está, y la quita si ya está.
    userDropdown.classList.toggle('show');
  });
}

// --- LÓGICA PARA CERRAR SESIÓN ---
const logoutButton = document.getElementById('logout-button');
if (logoutButton) {
  logoutButton.addEventListener('click', (event) => {
    event.preventDefault(); // Previene que el enlace navegue a '#'
    signOut(auth).then(() => {
      // Cierre de sesión exitoso.
      console.log("Usuario ha cerrado sesión.");
      // onAuthStateChanged se encargará de la redirección automáticamente.
    }).catch((error) => {
      console.error("Error al cerrar sesión:", error);
    });
  });
}

// --- LÓGICA PARA EXPANDIR/COLAPSAR EL MENÚ ---
const menuToggleButton = document.getElementById('menu-toggle');
const sidebar = document.getElementById('sidebar');
const dashboardLayout = document.querySelector('.dashboard-layout');

if (menuToggleButton && sidebar && dashboardLayout) {
  menuToggleButton.addEventListener('click', () => {
    // Añade/quita la clase 'expanded' al sidebar para mostrar/ocultar el texto
    sidebar.classList.toggle('expanded');
    // Añade/quita la clase al layout principal para que el contenido se ajuste
    dashboardLayout.classList.toggle('sidebar-expanded');
  });
}

// 1. Seleccionamos todas las tarjetas de curso que encuentren en la página
const courseCards = document.querySelectorAll('.course-card');

// 2. Recorremos cada una de las tarjetas para añadirles la funcionalidad
courseCards.forEach(card => {
  // 3. A cada tarjeta le asignamos un evento 'click'
  card.addEventListener('click', () => {

    // 4. Buscamos el overlay de carga DENTRO de la tarjeta que fue clickeada
    const overlay = card.querySelector('.loading-overlay');

    // 5. Si encontramos el overlay, lo mostramos añadiendo la clase 'show'
    if (overlay) {
      overlay.classList.add('show');

      // 6. Creamos un temporizador para que el mensaje desaparezca solo
      // después de 1.5 segundos (1500 milisegundos).
      setTimeout(() => {
        overlay.classList.remove('show');
      }, 1500);
    }
  });
});

// --- LÓGICA PARA REDIRIGIR A DETALLES DEL CURSO ---

const ID_DEL_CURSO_DE_REDES = "redes-de-computadoras";

// 2. Seleccionamos la tarjeta específica que identificamos en el HTML
const cardRedes = document.getElementById('card-redes');

if (cardRedes) {
    // 3. Le asignamos un nuevo evento de 'click'
    cardRedes.addEventListener('click', (event) => {
        
        // 4. Prevenimos que se ejecute el otro 'click' (el del overlay)
        event.stopPropagation(); 
        
        // 5. Mostramos el overlay para que el usuario vea el "Cargando..."
        const overlay = cardRedes.querySelector('.loading-overlay');
        if (overlay) {
            overlay.classList.add('show');
        }

        // 6. Redirigimos a la página de detalles, pasando el ID en la URL
        // (Le damos un pequeño retraso para que el "Cargando..." se alcance a ver)
        setTimeout(() => {
            window.location.href = `course-details.html?id=${ID_DEL_CURSO_DE_REDES}`;
        }, 500); // 0.5 segundos
    });
}

// Al final de scripts/dashboard.js
window.seedCourseQuestions = seedCourseQuestions;