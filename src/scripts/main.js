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
    // --- LÓGICA PARA MOSTRAR/OCULTAR CONTRASEÑA ---
    const togglePasswordIcons = document.querySelectorAll('.toggle-password');

    togglePasswordIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            const passwordInput = icon.previousElementSibling;

            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.src = 'assets/icons/eye-off.svg';
                icon.alt = 'Ocultar';
            } else {
                passwordInput.type = 'password';
                icon.src = 'assets/icons/eye.svg';
                icon.alt = 'Mostrar';
            }
        });
    });
    // --- Lógica del Formulario de Registro ---
    const registerForm = document.getElementById('register-form');
    if (registerForm) {

        // --- 1. DECLARAMOS TODAS LAS VARIABLES UNA SOLA VEZ ---
        // Las definimos aquí arriba para que AMBAS funciones las puedan usar.
        const submitButton = registerForm.querySelector('.btn-submit');
        const emailInput = document.getElementById('email');
        const usernameInput = document.getElementById('username');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirm-password');
        const semesterInput = document.getElementById('semester');

        // Referencias a los mensajes de error
        const emailError = emailInput.nextElementSibling;
        const usernameError = usernameInput.nextElementSibling;
        const passwordError = passwordInput.closest('.password-wrapper').nextElementSibling;
        const confirmPasswordError = confirmPasswordInput.closest('.password-wrapper').nextElementSibling;

        // Lista de todos los inputs para la validación de "vacío"
        const allInputs = [
            emailInput,
            usernameInput,
            passwordInput,
            confirmPasswordInput,
            semesterInput
        ];

        // --- 2. FUNCIÓN PARA HABILITAR EL BOTÓN ---
        function checkFormValidity() {
            const allFieldsFilled = allInputs.every(input => input.value.trim() !== "");
            submitButton.disabled = !allFieldsFilled;
        }

        // 'input' se dispara cada vez que el usuario escribe o selecciona algo
        allInputs.forEach(input => {
            input.addEventListener('input', checkFormValidity);
        });

        // --- 3. FUNCIÓN QUE SE EJECUTA AL HACER CLIC ---
        // --- 3. FUNCIÓN QUE SE EJECUTA AL HACER CLIC (CORREGIDA) ---
        registerForm.addEventListener('submit', async (event) => {
            event.preventDefault();

            // --- 1. MOSTRAR "CARGANDO..." INMEDIATAMENTE ---
            submitButton.textContent = 'Cargando...';
            submitButton.disabled = true; // Deshabilitamos al inicio

            // Limpiamos todos los errores antes de volver a validar
            emailError.classList.remove('show');
            usernameError.classList.remove('show');
            passwordError.classList.remove('show');
            confirmPasswordError.classList.remove('show');
            let isValid = true;

            // --- 2. VALIDACIONES (igual que antes) ---
            if (!emailInput.value.endsWith('@uabc.edu.mx')) {
                emailError.textContent = 'Correo Electrónico no válido.';
                emailError.classList.add('show');
                isValid = false;
            }

            const hasSpaceRegex = / /;
            if (hasSpaceRegex.test(usernameInput.value)) {
                usernameError.textContent = 'Nombre de Usuario no válido, no puede tener espacios.';
                usernameError.classList.add('show');
                isValid = false;
            }

            const passwordRegex = /^[a-zA-Z0-9]+$/;
            if (passwordInput.value.length < 8) {
                passwordError.textContent = 'Contraseña no válida, debe tener al menos 8 caracteres.';
                passwordError.classList.add('show');
                isValid = false;
            } else if (!passwordRegex.test(passwordInput.value)) {
                passwordError.textContent = 'Error: carácter inválido.';
                passwordError.classList.add('show');
                isValid = false;
            }

            if (passwordInput.value !== confirmPasswordInput.value) {
                confirmPasswordError.textContent = 'Las contraseñas no coinciden.';
                confirmPasswordError.classList.add('show');
                isValid = false;
            }

            // --- 3. SI HAY UN ERROR, REVERTIR EL BOTÓN ---
            if (!isValid) {
                submitButton.textContent = 'Registrarse'; // Revertir texto
                submitButton.disabled = false; // Re-habilitar
                return; // Detener la ejecución
            }

            // --- 4. SI TODO ES VÁLIDO, PROCEDEMOS A REGISTRAR (El botón ya dice "Cargando...") ---
            const email = emailInput.value;
            const password = passwordInput.value;
            const username = usernameInput.value;

            try {
                // (El resto de tu código 'try/catch' para Firebase va aquí)
                // (No necesitas cambiar nada dentro del try/catch)
                const usersRef = collection(db, "users");
                const q = query(usersRef, where("nombre", "==", username));
                const querySnapshot = await getDocs(q);

                if (!querySnapshot.empty) {
                    usernameError.textContent = 'Este nombre de usuario ya está en uso.';
                    usernameError.classList.add('show');
                    submitButton.textContent = 'Registrarse';
                    submitButton.disabled = false;
                    return;
                }

                const userCredential = await createUserWithEmailAndPassword(auth, email, password);
                const user = userCredential.user;

                await setDoc(doc(db, "users", user.uid), {
                    nombre: username,
                    email: email,
                    puntosTotales: 0,
                    // 🔑 ASEGURAMOS QUE EL VALOR GUARDADO SEA UN NÚMERO
                    semestre: parseInt(document.getElementById('semester').value, 10)
                });

                submitButton.textContent = '¡Registro Exitoso!';

                setTimeout(() => {
                    window.location.href = 'dashboard.html';
                }, 2000);

            } catch (error) {
                console.error("Error en el registro:", error);
                if (error.code === 'auth/email-already-in-use') {
                    emailError.textContent = 'Este correo electronico ya esta registrado';
                    emailError.classList.add('show');
                } else {
                    alert(`Error en el registro: ${error.message}`);
                }
                submitButton.textContent = 'Registrarse';
                submitButton.disabled = false;
            }
        });
    }

    // --- Lógica del Formulario de Inicio de Sesión ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {

        // --- 1. DECLARAMOS TODAS LAS VARIABLES DE LOGIN ---
        const submitButton = loginForm.querySelector('.btn-submit');
        const emailInput = document.getElementById('login-email');
        const passwordInput = document.getElementById('login-password');
        const emailError = emailInput.nextElementSibling;
        const passwordError = passwordInput.closest('.password-wrapper').nextElementSibling;

        const allLoginInputs = [emailInput, passwordInput];

        // --- 2. FUNCIÓN PARA HABILITAR EL BOTÓN ---
        // (Revisa si los campos están llenos)
        function checkLoginValidity() {
            const allFieldsFilled = allLoginInputs.every(input => input.value.trim() !== "");
            submitButton.disabled = !allFieldsFilled;
        }

        // Añadimos el "oyente" a cada campo
        allLoginInputs.forEach(input => {
            input.addEventListener('input', checkLoginValidity);
        });


        // --- 3. FUNCIÓN DE SUBMIT (AL HACER CLIC) ---
        loginForm.addEventListener('submit', (event) => {
            event.preventDefault();

            // --- 1. MOSTRAR "CARGANDO..." AL HACER CLIC ---
            submitButton.textContent = 'Cargando...';
            submitButton.disabled = true;

            // Limpiamos errores
            emailError.classList.remove('show');
            passwordError.classList.remove('show');

            const email = emailInput.value.trim();
            const password = passwordInput.value;

            // Validación de frontend
            if (!email.endsWith('@uabc.edu.mx')) {
                emailError.textContent = 'Correo Electrónico no válido.';
                emailError.classList.add('show');

                // --- 2. REVERTIR BOTÓN SI LA VALIDACIÓN FALLA ---
                submitButton.textContent = 'Iniciar Sesión';
                submitButton.disabled = false; // Lo re-habilitamos
                return;
            }

            // Llamada a Firebase
            signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                    // Éxito: El botón no importa, la página redirige
                    window.location.href = 'dashboard.html';
                })
                .catch((error) => {
                    // Manejo de errores de Firebase
                    console.error("Error al iniciar sesión:", error.code, error.message);

                    passwordError.textContent = 'El correo o la contraseña son incorrectos.';
                    passwordError.classList.add('show');

                    // --- 3. REVERTIR BOTÓN SI FIREBASE FALLA ---
                    submitButton.textContent = 'Iniciar Sesión';
                    submitButton.disabled = false; // Lo re-habilitamos
                });
        });
    }
});