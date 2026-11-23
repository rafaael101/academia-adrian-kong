/**
 * @file calcularRachaDiaria.ts
 * @description Calcula la racha de días seguidos después de un intento en modo normal.
 * @requerimientos RF-28 | HU-21
 */
import { calcularDiaAnterior } from './calcularDia';

import type { ResultadoIntento } from '../tipos/intento';
import type { RachaDiaria } from '../tipos/juego';

export function calcularRachaDiaria(racha: RachaDiaria, resultado: ResultadoIntento, hoy: string): RachaDiaria {
	// RF-28: Solo cuenta un reto respondido, acertado o no. El tiempo agotado no sube ni reinicia la racha.
	if (resultado === 'tiempo_agotado') {
		return racha;
	}
	if (racha.ultimoDiaRespondido === hoy) {
		return racha;
	}
	if (racha.ultimoDiaRespondido === calcularDiaAnterior(hoy)) {
		return { rachaDiaria: racha.rachaDiaria + 1, ultimoDiaRespondido: hoy };
	}
	return { rachaDiaria: 1, ultimoDiaRespondido: hoy };
}
