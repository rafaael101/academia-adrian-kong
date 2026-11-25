/**
 * @file filtrarRetos.ts
 * @description Deja solo los retos cuyo estado está marcado en las casillas "Sin revisar" y "Revisados".
 * @requerimientos RF-43 | HU-29
 */
import type { FiltroEstados, RetoDocente } from '../tipos/docente';

export function filtrarRetos(retos: RetoDocente[], filtro: FiltroEstados): RetoDocente[] {
	return retos.filter((reto) => {
		if (reto.estado === 'revisado') {
			return filtro.revisados;
		}
		return filtro.sinRevisar;
	});
}
