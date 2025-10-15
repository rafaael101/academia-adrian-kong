import { initializeApp } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.4.0/firebase-firestore.js";

// objeto 'firebaseConfig' de la consola de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyBvCdHtjn1z1l-skfgyEJmOSn_X0NGm0J0",
  authDomain: "annular-strata-473818-m1.firebaseapp.com",
  projectId: "annular-strata-473818-m1",
  storageBucket: "annular-strata-473818-m1.firebasestorage.app",
  messagingSenderId: "105635802439",
  appId: "1:105635802439:web:d44573e5d56d0819d23062",
  measurementId: "G-7M706M4EKT"
};

// 3. inicializacion de Firebase
const app = initializeApp(firebaseConfig);

// 4. se inicializa Firestore y se exporta
export const db = getFirestore(app);

// 5. se exporta la 'app' (esto no cambia)
export default app;