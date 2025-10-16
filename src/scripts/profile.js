import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, getDoc, updateDoc, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

const auth = getAuth(app);

// Variables de estado y referencias a elementos HTML
let isEditMode = false;
const editProfileBtn = document.getElementById('edit-profile-btn');
const profileUsernameEl = document.getElementById('profile-username');
const profileAgeEl = document.getElementById('profile-age');
const editUsernameIcon = document.getElementById('edit-username-icon');
const editAgeIcon = document.getElementById('edit-age-icon');
const usernameErrorEl = document.getElementById('username-error-message');
const ageErrorEl = document.getElementById('age-error-message'); // Nuevo elemento de error

let originalUsername = "";

// --- 1. GUARDIÁN DE LA PÁGINA Y OBTENCIÓN DE DATOS ---
onAuthStateChanged(auth, async (user) => {
    if (user) {
        console.log("Usuario autenticado:", user.uid);

        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const userData = docSnap.data();
            console.log("Datos del usuario:", userData);

            profileUsernameEl.textContent = userData.nombre;
            document.getElementById('profile-email').textContent = userData.email;
            document.getElementById('profile-semester').textContent = userData.semestre;

            profileAgeEl.textContent = userData.edad ? userData.edad : 'Añadir edad';
            originalUsername = userData.nombre;

            const usernameElements = document.querySelectorAll('.dynamic-username');
            usernameElements.forEach(element => {
                element.textContent = userData.nombre;
            });
        } else {
            console.log("No se encontraron datos para este usuario en Firestore.");
        }
    } else {
        console.log("Usuario no autenticado, redirigiendo...");
        window.location.href = 'login.html';
    }
});

// --- 2. LÓGICA DEL MODO DE EDICIÓN ---
editProfileBtn.addEventListener('click', async () => {
    isEditMode = !isEditMode;

    usernameErrorEl.textContent = "";
    ageErrorEl.textContent = "";

    if (isEditMode) {
        editProfileBtn.textContent = 'Guardar cambios';
        editUsernameIcon.style.display = 'inline';
        editAgeIcon.style.display = 'inline';

        profileUsernameEl.contentEditable = true;
        profileUsernameEl.focus();

        profileAgeEl.contentEditable = true;
        profileAgeEl.textContent = profileAgeEl.textContent === 'Añadir edad' ? '' : profileAgeEl.textContent;

    } else {
        editProfileBtn.textContent = 'Editar perfil';
        editUsernameIcon.style.display = 'none';
        editAgeIcon.style.display = 'none';

        profileUsernameEl.contentEditable = false;
        profileAgeEl.contentEditable = false;

        const newUsername = profileUsernameEl.textContent.trim();
        const newAgeString = profileAgeEl.textContent.trim();
        const newAge = parseInt(newAgeString, 10);

        // Validaciones del nuevo nombre de usuario
        const usernameRegex = /^[a-zA-Z0-9_.-]+$/;
        if (!usernameRegex.test(newUsername) || newUsername.length < 3) {
            usernameErrorEl.textContent = 'Nombre de usuario no válido. Mínimo 3 caracteres, sin espacios ni símbolos.';
            return;
        }

        if (newUsername !== originalUsername) {
            const usersRef = collection(db, "users");
            const q = query(usersRef, where("nombre", "==", newUsername));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                usernameErrorEl.textContent = 'Este nombre de usuario ya está en uso.';
                return;
            }
        }

        // --- NUEVAS VALIDACIONES DE EDAD ---
        if (newAgeString !== '') { // Solo valida si el campo no está vacío
            if (isNaN(newAge) || newAge < 17 || newAge > 30) {
                ageErrorEl.textContent = 'La edad debe ser un número entre 17 y 30.';
                return;
            }
        }

        // Actualizar datos en Firestore
        const user = auth.currentUser;
        if (user) {
            try {
                const userRef = doc(db, "users", user.uid);
                const updates = {};

                if (newUsername !== originalUsername) {
                    updates.nombre = newUsername;
                }

                if (newAgeString !== '') {
                    updates.edad = newAge;
                } else {
                    updates.edad = null; // O elimina el campo si lo prefieres
                }

                if (Object.keys(updates).length > 0) {
                    await updateDoc(userRef, updates);
                    console.log("Perfil actualizado con éxito.");

                    const successMessageEl = document.getElementById('profile-success-message');
                    successMessageEl.style.display = 'block';

                    setTimeout(() => {
                        window.location.reload();
                    }, 1500);

                } else {
                    console.log("No se realizaron cambios en el perfil.");
                }

            } catch (error) {
                console.error("Error al actualizar el perfil:", error);
                alert("Hubo un error al guardar los cambios.");
            }
        }
    }
});

// --- NUEVA LÓGICA: HACER CLIC EN LOS ÍCONOS DE LÁPIZ ---
editUsernameIcon.addEventListener('click', () => {
    if (isEditMode) {
        profileUsernameEl.focus();
    }
});

editAgeIcon.addEventListener('click', () => {
    if (isEditMode) {
        profileAgeEl.focus();
    }
});

// --- 3. LÓGICA DEL MENÚ DESPLEGABLE ---
const userProfileButton = document.getElementById('user-profile-button');
const userDropdown = document.getElementById('user-dropdown');
if (userProfileButton && userDropdown) {
    userProfileButton.addEventListener('click', () => {
        userDropdown.classList.toggle('show');
    });
}

// --- 4. LÓGICA PARA CERRAR SESIÓN ---
const logoutButton = document.getElementById('logout-button');
if (logoutButton) {
    logoutButton.addEventListener('click', (event) => {
        event.preventDefault();
        signOut(auth).then(() => {
            console.log("Usuario ha cerrado sesión.");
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