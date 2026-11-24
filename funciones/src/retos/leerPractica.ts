/**
 * @file leerPractica.ts
 * @description Lee la última práctica del estudiante con los temas que sí son de su materia.
 * @requerimientos RF-06, RF-08 | HU-08
 */
import { HttpsError } from 'firebase-functions/https';

import { baseDatos } from '../comun/firestore';
import { MENSAJES } from '../constantes/mensajes';

import type { Modalidad, Modo } from '../tipos/reto';

export interface TemaPractica {
	id: string;
	nombre: string;
	retosDisponibles: { teoria: number; practica: number };
}

export interface Practica {
	materiaId: string;
	modalidad: Modalidad;
	modo: Modo;
	temas: TemaPractica[];
}

/** @throws failed-precondition si no hay práctica o ninguno de sus temas es de la materia. */
export async function leerPractica(uid: string): Promise<Practica> {
	const practica = await baseDatos.doc(`ultimasPracticas/${uid}`).get();
	if (!practica.exists) {
		throw new HttpsError('failed-precondition', MENSAJES.sinPractica);
	}

	const materiaId: string = practica.get('materiaId');
	const temaIds: string[] = practica.get('temaIds');

	// Las reglas de seguridad no revisan que los temas sean de la materia, así que se revisa aquí.
	const temas: TemaPractica[] = [];
	for (const temaId of temaIds) {
		const tema = await baseDatos.doc(`temas/${temaId}`).get();
		if (tema.exists && tema.get('materiaId') === materiaId) {
			temas.push({ id: temaId, nombre: tema.get('nombre'), retosDisponibles: tema.get('retosDisponibles') });
		}
	}
	if (temas.length === 0) {
		throw new HttpsError('failed-precondition', MENSAJES.sinPractica);
	}

	return { materiaId, modalidad: practica.get('modalidad'), modo: practica.get('modo'), temas };
}
