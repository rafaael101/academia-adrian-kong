// 1. IMPORTS Y CONFIGURACIÓN INICIAL (Fuera de cualquier evento)
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, fetchSignInMethodsForEmail } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-auth.js";
import { doc, setDoc, collection, query, where, getDocs } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";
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
        registerForm.addEventListener('submit', async (event) => {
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

                try {
                    // 1. se crea una consulta a la colección "users" para buscar el username
                    const usersRef = collection(db, "users");
                    const q = query(usersRef, where("nombre", "==", username));

                    // 2. se ejecuta la consulta
                    const querySnapshot = await getDocs(q);

                    // 3. se verifica si la consulta devolvió algún documento
                    if (!querySnapshot.empty) {
                        // si no está vacía, el nombre de usuario ya existe
                        const usernameError = usernameInput.nextElementSibling;
                        usernameError.textContent = 'Este nombre de usuario ya está en uso.';
                        usernameError.classList.add('show');
                        return; // se detiene la ejecución aquí
                    }

                    // USERNAME ESTÁ DISPONIBLE ---

                    // 4. se crea la cuenta en Authentication
                    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                    const user = userCredential.user;

                    // 5. se guardan los datos en Firestore
                    await setDoc(doc(db, "users", user.uid), {
                        nombre: username,
                        email: email,
                        puntosTotales: 0,
                        semestre: document.getElementById('semester').value
                    });

                    // 6. se muestra el mensaje de éxito y redirigimos
                    const successMessage = document.getElementById('success-message');
                    successMessage.textContent = '¡Registro exitoso! Redirigiendo...';
                    successMessage.classList.add('show');

                    setTimeout(() => {
                        window.location.href = 'dashboard.html';
                    }, 2000);

                } catch (error) {
                    // Manejo de errores (tanto de Firestore como de Auth)
                    console.error("Error en el registro:", error);
                    const emailError = emailInput.nextElementSibling;

                    if (error.code === 'auth/email-already-in-use') {
                        emailError.textContent = 'Este correo electrónico ya está en uso.';
                        emailError.classList.add('show');
                    } else {
                        alert(`Error en el registro: ${error.message}`);
                    }
                }
            }
        });
    }

    // --- Lógica del Formulario de Inicio de Sesión ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const emailInput = document.getElementById('login-email');
            const passwordInput = document.getElementById('login-password');
            const emailError = emailInput.nextElementSibling;
            const passwordError = passwordInput.nextElementSibling;
            emailError.classList.remove('show');
            passwordError.classList.remove('show');

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            // Validación de frontend
            if (!email.endsWith('@uabc.edu.mx')) {
                emailError.textContent = 'Correo Electrónico no válido.';
                emailError.classList.add('show');
                return;
            }

            // Llamada a Firebase
            signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    // Éxito
                    window.location.href = 'dashboard.html';
                })
                .catch((error) => {
                    // Manejo de errores de Firebase
                    console.error("Error al iniciar sesión:", error.code, error.message);

                    // Buscamos el párrafo de error de la contraseña
                    const passwordError = passwordInput.nextElementSibling;

                    // Para CUALQUIER error al iniciar sesión, mostraremos el mismo mensaje.
                    // Esto cubre contraseña incorrecta, correo no encontrado, etc., de forma segura.
                    passwordError.textContent = 'El correo o la contraseña son incorrectos.';
                    passwordError.classList.add('show');
                });
        });
    }
});