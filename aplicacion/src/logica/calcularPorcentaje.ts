/**
 * @file calcularPorcentaje.ts
 * @description Calcula, solo para mostrar, el porcentaje de aciertos redondeado.
 * @requerimientos RF-17 | HU-23
 */
import { INTENTOS_PARA_PORCENTAJE } from '../constantes/reglasJuego';

/** Regresa null si todavía no hay intentos suficientes. */
export function calcularPorcentaje(aciertos: number, intentos: number): number | null {
	if (intentos < INTENTOS_PARA_PORCENTAJE) {
		return null;
	}
	return Math.round((aciertos * 100) / intentos);
}
