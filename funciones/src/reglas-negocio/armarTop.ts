/**
 * @file armarTop.ts
 * @description Ordena a los participantes del ranking y arma las filas públicas de los primeros lugares.
 * @requerimientos RF-27, RNF-08, RC-06 | HU-25, HU-26
 */
import { LIMITE_TOP_RANKING } from '../constantes/reglasJuego';

import type { FilaRanking, Participante } from '../tipos/ranking';

/** Regresa a los participantes que quedan en el top, en orden. En un empate va primero quien llegó antes. */
export function ordenarTop(participantes: Participante[]): Participante[] {
	const ordenados = [...participantes];
	ordenados.sort((primero, segundo) => {
		if (primero.akPoints !== segundo.akPoints) {
			return segundo.akPoints - primero.akPoints;
		}
		return primero.alcanzadoEn - segundo.alcanzadoEn;
	});
	return ordenados.slice(0, LIMITE_TOP_RANKING);
}

export function armarTop(participantes: Participante[]): FilaRanking[] {
	const filas: FilaRanking[] = [];
	for (const participante of ordenarTop(participantes)) {
		filas.push({
			lugar: filas.length + 1,
			nombre: participante.nombreVisible,
			akPoints: participante.akPoints,
			anonimo: participante.anonimo,
		});
	}
	return filas;
}
