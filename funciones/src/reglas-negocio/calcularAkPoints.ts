/**
 * @file calcularAkPoints.ts
 * @description Calcula los AK Points que gana un intento.
 * @requerimientos RF-14 | HU-09, HU-18
 */
import { AK_POINTS_POR_DIFICULTAD } from '../constantes/reglasJuego';

import type { ResultadoIntento } from '../tipos/intento';
import type { Dificultad, Modo } from '../tipos/reto';

export function calcularAkPoints(
	resultado: ResultadoIntento,
	modo: Modo,
	dificultad: Dificultad,
	esRepetido: boolean,
): number {
	// RF-14: solo un acierto en modo normal da AK Points; un error nunca resta.
	if (modo === 'entrenamiento') {
		return 0;
	}
	if (resultado !== 'acierto') {
		return 0;
	}
	// Quien ya vio el reto también vio la opción correcta, así que su acierto no suma.
	if (esRepetido) {
		return 0;
	}
	return AK_POINTS_POR_DIFICULTAD[dificultad];
}
