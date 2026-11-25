/**
 * @file calcularAvanceNivel.ts
 * @description Calcula, solo para mostrar, el avance dentro del nivel guardado.
 * @requerimientos RF-15 | HU-19
 */
import { calcularUmbralNivel } from '../constantes/reglasJuego';

import type { AvanceNivel } from '../tipos/juego';

export function calcularAvanceNivel(akPointsTotal: number, nivel: number): AvanceNivel {
	const umbralActual = calcularUmbralNivel(nivel);
	const umbralSiguiente = calcularUmbralNivel(nivel + 1);
	const ganados = akPointsTotal - umbralActual;
	const porcentaje = Math.floor((ganados * 100) / (umbralSiguiente - umbralActual));

	return { umbralActual, umbralSiguiente, faltan: umbralSiguiente - akPointsTotal, porcentaje };
}
