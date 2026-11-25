/**
 * @file calcularRachaMostrada.ts
 * @description Calcula la racha diaria que se muestra según el último día respondido.
 * @requerimientos RF-28, RF-30 | HU-21
 */
import { calcularDiaAnterior } from './calcularDia';

import type { RachaMostrada } from '../tipos/juego';

export function calcularRachaMostrada(
	rachaDiaria: number,
	ultimoDiaRespondido: string | null,
	hoy: string,
): RachaMostrada {
	if (ultimoDiaRespondido === hoy) {
		return { dias: rachaDiaria, estado: 'jugo_hoy' };
	}
	if (ultimoDiaRespondido === calcularDiaAnterior(hoy)) {
		return { dias: rachaDiaria, estado: 'falta_hoy' };
	}
	// RF-28: Si no respondió ayer ni hoy, se muestra 0 aunque el valor guardado sea otro.
	return { dias: 0, estado: 'sin_racha' };
}
