/**
 * @file ajustarDificultad.ts
 * @description Calcula la dificultad del siguiente bloque de un tema según los aciertos del bloque que terminó.
 * @requerimientos RF-07 | HU-08
 */
import { ACIERTOS_PARA_BAJAR, ACIERTOS_PARA_SUBIR } from '../constantes/reglasJuego';

import type { Dificultad } from '../tipos/reto';

export function ajustarDificultad(dificultad: Dificultad, aciertos: number): Dificultad {
	if (aciertos >= ACIERTOS_PARA_SUBIR) {
		return dificultad === 'facil' ? 'media' : 'dificil';
	}
	if (aciertos <= ACIERTOS_PARA_BAJAR) {
		return dificultad === 'dificil' ? 'media' : 'facil';
	}
	return dificultad;
}
