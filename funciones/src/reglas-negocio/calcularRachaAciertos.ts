/**
 * @file calcularRachaAciertos.ts
 * @description Calcula la racha de aciertos seguidos después de un intento en modo normal.
 * @requerimientos RF-29 | HU-21
 */
import type { ResultadoIntento } from '../tipos/intento';

export function calcularRachaAciertos(rachaAciertos: number, resultado: ResultadoIntento): number {
	if (resultado === 'acierto') {
		return rachaAciertos + 1;
	}
	return 0;
}
