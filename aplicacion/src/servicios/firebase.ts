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
	apiKey: 'AIzaSyCSD5lJi25uDfWlFY7ex7dPlVkGxA3N0UE',
	authDomain: 'academia-adrian-kong-7d27c.firebaseapp.com',
	projectId: 'academia-adrian-kong-7d27c',
	appId: '1:2516605478:web:6cda6f106f91ef8023a4e7',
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
