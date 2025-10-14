// 1. Importa la función que necesitas del SDK de Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

// 2. Pega aquí el objeto 'firebaseConfig' que copiaste de la consola de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBvCdHtjn1z1l-skfgyEJmOSn_X0NGm0J0",
  authDomain: "annular-strata-473818-m1.firebaseapp.com",
  projectId: "annular-strata-473818-m1",
  storageBucket: "annular-strata-473818-m1.firebasestorage.app",
  messagingSenderId: "105635802439",
  appId: "1:105635802439:web:d44573e5d56d0819d23062",
  measurementId: "G-7M706M4EKT"
};

// 3. Inicializa Firebase
const app = initializeApp(firebaseConfig);

// 4. Inicializa Firestore y expórtalo
export const db = getFirestore(app); // <-- AÑADE ESTA LÍNEA

// 5. Exporta la 'app' (esto no cambia)
export default app;