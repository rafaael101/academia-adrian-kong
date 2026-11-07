/**
 * @file cargarDatos.ts
 * @description Carga en el emulador la configuración de la sesión y la lista de docentes de ejemplo. El resto de la
 * carga inicial se completa en T-03.
 * @requerimientos RF-02, RNF-10 | HU-01, HU-02, T-03
 */
import { readFileSync } from 'node:fs';

import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// Con esta variable, Firebase Admin solo se conecta al emulador: el script no puede tocar el proyecto real.
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';

const ID_PROYECTO = 'academia-adrian-kong-7d27c';

interface DocenteAutorizado {
	correo: string;
	materiaIds: string[];
}

async function cargarDatos(): Promise<void> {
	initializeApp({ projectId: ID_PROYECTO });

	const baseDatos = getFirestore();

	const configSesion = JSON.parse(readFileSync('datos/sesion.emulador.json', 'utf8'));
	await baseDatos.doc('config/sesion').set(configSesion);

	const docentes: DocenteAutorizado[] = JSON.parse(readFileSync('datos/docentes.ejemplo.json', 'utf8'));
	for (const docente of docentes) {
		await baseDatos.doc(`docentesAutorizados/${docente.correo}`).set({ materiaIds: docente.materiaIds });
	}

	process.stdout.write('Datos cargados en el emulador.\n');
}

cargarDatos();
