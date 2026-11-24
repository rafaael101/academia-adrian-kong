/**
 * @file elegirArea.ts
 * @description Calcula las áreas de interés elegidas después de pulsar un área.
 * @requerimientos RF-04, RF-49 | HU-03
 */
import { MAXIMO_AREAS } from '../constantes/reglasJuego';

/** Regresa la nueva lista de áreas elegidas, o null si el área pulsada no cabe porque ya se eligió el máximo. */
export function elegirArea(areasElegidas: string[], areaPulsada: string): string[] | null {
	if (areasElegidas.includes(areaPulsada)) {
		return areasElegidas.filter((area) => area !== areaPulsada);
	}
	if (areasElegidas.length === MAXIMO_AREAS) {
		return null;
	}
	return [...areasElegidas, areaPulsada];
}
