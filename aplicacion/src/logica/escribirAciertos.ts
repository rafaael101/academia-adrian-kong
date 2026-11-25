/**
 * @file escribirAciertos.ts
 * @description Escribe los aciertos de un tema: su porcentaje o los retos que faltan para verlo.
 * @requerimientos RF-17 | HU-23
 */
import { TEXTOS_INTERFAZ } from '../constantes/textosInterfaz';

import type { DescripcionTema } from '../tipos/progreso';

const TEXTOS = TEXTOS_INTERFAZ.progreso;

export function escribirAciertos(descripcion: DescripcionTema): string {
	if (descripcion.porcentaje !== null) {
		return `${descripcion.porcentaje} %`;
	}
	if (descripcion.faltan === 1) {
		return TEXTOS.faltaUno;
	}
	return `${TEXTOS.faltan} ${descripcion.faltan} ${TEXTOS.retos}`;
}
