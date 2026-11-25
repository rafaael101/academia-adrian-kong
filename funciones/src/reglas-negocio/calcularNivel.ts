/**
 * @file calcularNivel.ts
 * @description Calcula el nivel a partir de los AK Points acumulados.
 * @requerimientos RF-15 | HU-19
 */
import { NIVEL_INICIAL } from '../constantes/reglasJuego';

import { calcularUmbralNivel } from './calcularUmbralNivel';

export function calcularNivel(akPointsTotal: number): number {
	let nivel = NIVEL_INICIAL;
	while (calcularUmbralNivel(nivel + 1) <= akPointsTotal) {
		nivel += 1;
	}
	return nivel;
}
