import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import app from './firebase-config.js';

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