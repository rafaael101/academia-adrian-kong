/**
 * @file armarRetoPublico.ts
 * @description Arma la parte del reto que puede ver el estudiante antes de responder.
 * @requerimientos RF-08, RNF-03 | HU-08
 */
import type { Reto, RetoPublico } from '../tipos/reto';

export function armarRetoPublico(reto: Reto): RetoPublico {
	// RNF-03: Se copia campo por campo, sin ...reto, para que un campo nuevo o la respuesta nunca salgan por descuido.
	return {
		enunciado: reto.enunciado,
		fragmentoCodigo: reto.fragmentoCodigo,
		opciones: reto.opciones,
		formato: reto.formato,
		modalidad: reto.modalidad,
		dificultad: reto.dificultad,
		tiempoEstimadoSeg: reto.tiempoEstimadoSeg,
		estado: reto.estado,
	};
}
