/**
 * @file calcularUmbralNivel.ts
 * @description Calcula los AK Points que se necesitan para llegar a un nivel.
 * @requerimientos RF-15 | HU-19
 */
import { NIVEL_INICIAL } from '../constantes/reglasJuego';

// La fórmula debe coincidir con aplicacion/src/constantes/reglasJuego.ts.
export function calcularUmbralNivel(nivel: number): number {
	if (nivel === NIVEL_INICIAL) {
		return 0;
	}
	return 25 * nivel * (nivel + 1) - 50;
}
