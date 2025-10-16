import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import app from './firebase-config.js';

const auth = getAuth(app);

// --- GUARDIÁN DE LA PÁGINA ---
onAuthStateChanged(auth, (user) => {
  if (!user) {
    // Si no hay usuario, lo redirige al login.
    window.location.href = 'login.html';
  }
});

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

// --- LÓGICA PARA LAS TARJETAS DE CURSO INTERACTIVAS ---
const courseCards = document.querySelectorAll('.course-card');
courseCards.forEach(card => {
    card.addEventListener('click', () => {
        const overlay = card.querySelector('.loading-overlay');
        if (overlay) {
            overlay.classList.add('show');
            setTimeout(() => {
                overlay.classList.remove('show');
            }, 1500); // 1.5 segundos
        }
    });
});