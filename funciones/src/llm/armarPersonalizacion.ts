/**
 * @file armarPersonalizacion.ts
 * @description Arma la parte de la solicitud del lote que depende del estudiante: los nombres de sus áreas de interés y
 * sus conceptos con más errores en el tema.
 * @requerimientos RF-11, RF-12, RNF-05 | HU-16
 */
import { AREAS } from '../constantes/areas';
import { elegirConceptosConErrores } from '../reglas-negocio/elegirConceptosConErrores';

import type { IntentoConcepto, Personalizacion } from '../tipos/lote';

// RNF-05: No recibe el uid, el nombre ni el correo, así que no pueden llegar al LLM.
export function armarPersonalizacion(areaIds: string[], intentos: IntentoConcepto[]): Personalizacion {
	// Un ID desconocido se ignora. Sin áreas ("Aún no lo sé") la lista queda vacía.
	const areasInteres: string[] = [];
	for (const area of AREAS) {
		if (areaIds.includes(area.id)) {
			areasInteres.push(area.nombre);
		}
	}
	return { areasInteres, conceptosConErrores: elegirConceptosConErrores(intentos) };
}
