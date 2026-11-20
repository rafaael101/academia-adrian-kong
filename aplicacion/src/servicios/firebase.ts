/**
 * @file firebase.ts
 * @description Inicializa Firebase y, en desarrollo, conecta la aplicación a los emuladores.
 * @requerimientos RC-01, RC-02 | T-01
 */
import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth } from 'firebase/auth';
import { connectFirestoreEmulator, getFirestore } from 'firebase/firestore';
import { connectFunctionsEmulator, getFunctions } from 'firebase/functions';

// Debe coincidir con la región de funciones/src/constantes/region.ts.
const REGION_FUNCIONES = 'us-central1';

// Estos valores identifican al proyecto y no son secretos: la seguridad la dan las reglas y el Servidor.
const firebaseConfig = {
	apiKey: 'AIzaSyBvCdHtjn1z1l-skfgyEJmOSn_X0NGm0J0',
	authDomain: 'annular-strata-473818-m1.firebaseapp.com',
	projectId: 'annular-strata-473818-m1',
	appId: '1:105635802439:web:d44573e5d56d0819d23062',
};

const aplicacion = initializeApp(firebaseConfig);

export const autenticacion = getAuth(aplicacion);
export const baseDatos = getFirestore(aplicacion);
export const funciones = getFunctions(aplicacion, REGION_FUNCIONES);

if (import.meta.env.DEV) {
	connectAuthEmulator(autenticacion, 'http://127.0.0.1:9099');
	connectFirestoreEmulator(baseDatos, '127.0.0.1', 8080);
	connectFunctionsEmulator(funciones, '127.0.0.1', 5001);
}
