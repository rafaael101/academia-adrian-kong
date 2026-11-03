/**
 * @file cargarDatos.ts
 * @description Carga en el emulador la configuración de la sesión. El resto de la carga inicial se completa en T-03.
 * @requerimientos RNF-10 | HU-01, T-03
 */
import { readFileSync } from 'node:fs';

import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// Con esta variable, Firebase Admin solo se conecta al emulador: el script no puede tocar el proyecto real.
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';

const ID_PROYECTO = 'academia-adrian-kong-7d27c';

async function cargarDatos(): Promise<void> {
	initializeApp({ projectId: ID_PROYECTO });

	const configSesion = JSON.parse(readFileSync('datos/sesion.emulador.json', 'utf8'));
	await getFirestore().doc('config/sesion').set(configSesion);

	process.stdout.write('Datos cargados en el emulador.\n');
}

cargarDatos();
