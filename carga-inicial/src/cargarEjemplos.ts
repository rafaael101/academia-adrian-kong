/**
 * @file cargarEjemplos.ts
 * @description Carga los retos de ejemplo, solo en el emulador.
 * @requerimientos RC-11 | HU-08, T-03
 */
import { initializeApp } from 'firebase-admin/app';

import { cargarRetos } from './cargarRetos';

const ID_PROYECTO = 'academia-adrian-kong-7d27c';

async function cargarEjemplos(): Promise<void> {
	// Sin esta variable, Firebase Admin escribiría en el proyecto real.
	if (process.env.FIRESTORE_EMULATOR_HOST === undefined) {
		process.stderr.write('Los retos de ejemplo solo se cargan en el emulador: define FIRESTORE_EMULATOR_HOST.\n');
		process.exitCode = 1;
		return;
	}

	initializeApp({ projectId: ID_PROYECTO });
	await cargarRetos('datos/retos.ejemplo.json');
}

cargarEjemplos();
