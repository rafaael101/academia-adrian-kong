/**
 * @file leerTemaUsuario.ts
 * @description Lee el progreso de un estudiante en un tema.
 * @requerimientos RF-07 | HU-09
 */
import { baseDatos } from '../comun/firestore';

import type { Transaction } from 'firebase-admin/firestore';
import type { TemaUsuario } from '../tipos/intento';

/** Regresa null si el estudiante todavía no tiene intentos en modo normal en el tema. */
export async function leerTemaUsuario(
	transaccion: Transaction,
	uid: string,
	temaId: string,
): Promise<TemaUsuario | null> {
	const documento = await transaccion.get(baseDatos.doc(`usuarios/${uid}/temas/${temaId}`));
	if (!documento.exists) {
		return null;
	}
	return {
		materiaId: documento.get('materiaId'),
		dificultadActual: documento.get('dificultadActual'),
		bloqueRetos: documento.get('bloqueRetos'),
		bloqueAciertos: documento.get('bloqueAciertos'),
		intentosNormal: documento.get('intentosNormal'),
		aciertosNormal: documento.get('aciertosNormal'),
		akPoints: documento.get('akPoints'),
	};
}
