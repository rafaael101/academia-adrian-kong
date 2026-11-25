/**
 * @file cargarBancoBase.ts
 * @description Carga los retos del banco base: en el emulador o, con --proyecto-real, en el proyecto de Firebase.
 * @requerimientos RC-11, RF-13 | T-03
 */
import { readdirSync } from 'node:fs';

import { initializeApp } from 'firebase-admin/app';

import { CARPETA_BANCO } from './archivosBanco';
import { cargarRetos } from './cargarRetos';
import { BANDERA_PROYECTO_REAL, ID_PROYECTO, usarProyectoReal } from './proyecto';

async function cargarBancoBase(): Promise<void> {
	if (process.argv.includes(BANDERA_PROYECTO_REAL)) {
		usarProyectoReal();
	} else if (process.env.FIRESTORE_EMULATOR_HOST === undefined) {
		// Sin esta variable, Firebase Admin escribiría en el proyecto real.
		process.stderr.write('Para cargar el banco base, define FIRESTORE_EMULATOR_HOST o usa --proyecto-real.\n');
		process.exitCode = 1;
		return;
	}

	initializeApp({ projectId: ID_PROYECTO });

	let cargados = 0;
	let descartados = 0;
	for (const archivo of readdirSync(CARPETA_BANCO)) {
		if (archivo.endsWith('.json')) {
			process.stdout.write(`${archivo}\n`);
			const resultado = await cargarRetos(`${CARPETA_BANCO}/${archivo}`);
			cargados += resultado.cargados;
			descartados += resultado.descartados;
		}
	}
	process.stdout.write(`Total: ${cargados} retos cargados y ${descartados} descartados.\n`);
}

cargarBancoBase();
