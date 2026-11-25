/**
 * @file escribirConteoRetos.ts
 * @description Escribe los retos de una unidad o un tema, como "12 retos · 3 sin revisar". Si no hay retos sin revisar,
 * esa parte no se escribe.
 * @requerimientos RF-43 | HU-29
 */
import { TEXTOS_INTERFAZ } from '../constantes/textosInterfaz';
import { escribirConteo } from './escribirConteo';

import type { ConteoRetos } from '../tipos/docente';

const TEXTOS = TEXTOS_INTERFAZ.retosMateria;

export function escribirConteoRetos(conteo: ConteoRetos): string {
	const retos = escribirConteo(conteo.total, TEXTOS.reto, TEXTOS.retos);
	if (conteo.sinRevisar === 0) {
		return retos;
	}
	return `${retos} · ${conteo.sinRevisar} ${TEXTOS.sinRevisar}`;
}
