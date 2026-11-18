/**
 * @file evaluarRespuesta.ts
 * @description Compara la opción elegida con la correcta.
 * @requerimientos RF-09, RF-11 | HU-09, HU-10
 */
import type { ResultadoIntento } from '../tipos/intento';
import type { Modo } from '../tipos/reto';

/** Regresa null si la respuesta no es válida: en entrenamiento no hay tiempo agotado, así que siempre lleva opción. */
export function evaluarRespuesta(
	opcionElegida: number | null,
	indiceCorrecto: number,
	modo: Modo,
): ResultadoIntento | null {
	if (opcionElegida === null && modo === 'entrenamiento') {
		return null;
	}
	return opcionElegida === indiceCorrecto ? 'acierto' : 'error';
}
