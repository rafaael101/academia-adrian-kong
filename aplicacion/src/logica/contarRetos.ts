/**
 * @file contarRetos.ts
 * @description Cuenta los retos de una lista: el total, los revisados y los que están sin revisar.
 * @requerimientos RF-43 | HU-29
 */
import type { ConteoRetos, RetoDocente } from '../tipos/docente';

export function contarRetos(retos: RetoDocente[]): ConteoRetos {
	const revisados = retos.filter((reto) => reto.estado === 'revisado').length;
	return { total: retos.length, revisados, sinRevisar: retos.length - revisados };
}
