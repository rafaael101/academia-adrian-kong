// 1. IMPORTS Y CONFIGURACIÓN INICIAL (Fuera de cualquier evento)
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
import app, { db } from './firebase-config.js';

const auth = getAuth(app);

// 2. LÓGICA QUE INTERACTÚA CON LA PÁGINA (Dentro de DOMContentLoaded)
document.addEventListener('DOMContentLoaded', () => {

    // --- Lógica del Modal (abrir y cerrar) ---
    const registerModal = document.getElementById('register-modal');
    const registerButton = document.querySelector('header .btn-primary');
    const closeButton = document.querySelector('.close-button');

    if (registerButton && registerModal) {
        registerButton.addEventListener('click', () => {
            registerModal.style.display = 'block';
        });
    }
    if (closeButton && registerModal) {
        closeButton.addEventListener('click', () => {
            registerModal.style.display = 'none';
        });
    }
    window.addEventListener('click', (event) => {
        if (event.target == registerModal) {
            registerModal.style.display = 'none';
        }
    });

    // --- Lógica del Formulario de Registro ---
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const emailInput = document.getElementById('email');
            const usernameInput = document.getElementById('username');
            const passwordInput = document.getElementById('password');
            const confirmPasswordInput = document.getElementById('confirm-password');

            // Referencias y limpieza de errores
            const emailError = emailInput.nextElementSibling;
            const usernameError = usernameInput.nextElementSibling;
            const passwordError = passwordInput.nextElementSibling;
            const confirmPasswordError = confirmPasswordInput.nextElementSibling;

            emailError.classList.remove('show');
            usernameError.classList.remove('show');
            passwordError.classList.remove('show');
            confirmPasswordError.classList.remove('show');
            let isValid = true;

            // Ejecutar validaciones
            if (!emailInput.value.endsWith('@uabc.edu.mx')) {
                emailError.textContent = 'Correo Electrónico no válido.';
                emailError.classList.add('show');
                isValid = false;
            }

            const usernameRegex = /^[a-zA-Z0-9_.-]+$/;
            if (!usernameRegex.test(usernameInput.value)) {
                usernameError.textContent = 'Nombre de Usuario no válido, no puede tener espacios ni símbolos.';
                usernameError.classList.add('show');
                isValid = false;
            }

            if (passwordInput.value.length < 8) {
                passwordError.textContent = 'Contraseña no válida, debe tener al menos 8 caracteres.';
                passwordError.classList.add('show');
                isValid = false;
            }

            if (passwordInput.value !== confirmPasswordInput.value) {
                confirmPasswordError.textContent = 'Las contraseñas no coinciden.';
                confirmPasswordError.classList.add('show');
                isValid = false;
            }

            if (isValid) {
                const email = emailInput.value;
                const password = passwordInput.value;
                const username = usernameInput.value;

                createUserWithEmailAndPassword(auth, email, password)
                    .then((userCredential) => {
                        const user = userCredential.user;
                        return setDoc(doc(db, "users", user.uid), {
                            nombre: username,
                            email: email,
                            puntosTotales: 0,
                            semestre: document.getElementById('semester').value
                        });
                    })
                    .then(() => {
                        // Acciones a realizar DESPUÉS de que todo fue exitoso
                        console.log("Datos del usuario guardados en Firestore.");

                        const successMessage = document.getElementById('success-message');
                        successMessage.textContent = '¡Registro exitoso! Redirigiendo...';
                        successMessage.classList.add('show'); // Hazlo visible con la clase

                        // Espera 2 segundos para que el usuario pueda leer el mensaje
                        setTimeout(() => {
                            registerForm.reset();
                            if (registerModal) registerModal.style.display = 'none'; // <-- Y esta también
                            window.location.href = 'dashboard.html';
                        }, 2000);
                    })
                    .catch((error) => {
                        if (error.code === 'auth/email-already-in-use') {
                            alert('Error: Este correo electrónico ya está registrado.');
                        } else {
                            alert(`Error en el registro: ${error.message}`);
                        }
                    });
            }
        });
    }
});