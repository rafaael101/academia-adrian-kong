/**
 * @file actualizarTemaUsuario.ts
 * @description Calcula el progreso y la dificultad de un estudiante en un tema después de un intento.
 * @requerimientos RF-07, RF-11, RF-14 | HU-08, HU-09, HU-10
 */
import { DIFICULTAD_INICIAL, RETOS_POR_BLOQUE } from '../constantes/reglasJuego';

import { ajustarDificultad } from './ajustarDificultad';

import type { ResultadoIntento, TemaUsuario } from '../tipos/intento';
import type { Modo } from '../tipos/reto';

/** El tema es null en el primer intento del estudiante en ese tema. Regresa null si el tema no debe cambiar. */
export function actualizarTemaUsuario(
	tema: TemaUsuario | null,
	materiaId: string,
	resultado: ResultadoIntento,
	akPoints: number,
	modo: Modo,
): TemaUsuario | null {
	// RF-07, RF-11: El entrenamiento no cuenta para el progreso ni para la dificultad.
	if (modo === 'entrenamiento') {
		return null;
	}

	const temaNuevo = tema === null ? crearTemaUsuario(materiaId) : { ...tema };

	temaNuevo.bloqueRetos += 1;
	temaNuevo.intentosNormal += 1;
	temaNuevo.akPoints += akPoints;
	if (resultado === 'acierto') {
		temaNuevo.bloqueAciertos += 1;
		temaNuevo.aciertosNormal += 1;
	}

	// RF-07: La dificultad solo cambia al completar el bloque.
	if (temaNuevo.bloqueRetos === RETOS_POR_BLOQUE) {
		temaNuevo.dificultadActual = ajustarDificultad(temaNuevo.dificultadActual, temaNuevo.bloqueAciertos);
		temaNuevo.bloqueRetos = 0;
		temaNuevo.bloqueAciertos = 0;
	}
	return temaNuevo;
}

function crearTemaUsuario(materiaId: string): TemaUsuario {
	return {
		materiaId,
		dificultadActual: DIFICULTAD_INICIAL,
		bloqueRetos: 0,
		bloqueAciertos: 0,
		intentosNormal: 0,
		aciertosNormal: 0,
		akPoints: 0,
	};
}
