/**
 * @file evaluarRespuesta.ts
 * @description Compara la opción elegida con la correcta y revisa si se agotó el tiempo.
 * @requerimientos RF-09, RF-11, RF-22, RF-51 | HU-09, HU-10, HU-11
 */
import { MARGEN_LATENCIA_SEG } from '../constantes/reglasJuego';

import type { ResultadoIntento } from '../tipos/intento';
import type { Modo } from '../tipos/reto';

/**
 * Las horas son del Servidor, en milisegundos; venceEn es null en entrenamiento. Regresa null si la respuesta no es
 * válida: en entrenamiento no hay tiempo agotado, así que siempre lleva opción.
 */
export function evaluarRespuesta(
	opcionElegida: number | null,
	indiceCorrecto: number,
	modo: Modo,
	venceEn: number | null,
	ahora: number,
): ResultadoIntento | null {
	if (opcionElegida === null) {
		return modo === 'entrenamiento' ? null : 'tiempo_agotado';
	}
	// RF-22: El margen cubre lo que tarda en llegar la respuesta.
	if (venceEn !== null && ahora > venceEn + MARGEN_LATENCIA_SEG * 1000) {
		return 'tiempo_agotado';
	}
	return opcionElegida === indiceCorrecto ? 'acierto' : 'error';
}
