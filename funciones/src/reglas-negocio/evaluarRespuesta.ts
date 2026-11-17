/**
 * @file evaluarRespuesta.ts
 * @description Compara la opción elegida con la correcta.
 * @requerimientos RF-09 | HU-09
 */
import type { ResultadoIntento } from '../tipos/intento';

export function evaluarRespuesta(opcionElegida: number | null, indiceCorrecto: number): ResultadoIntento {
	return opcionElegida === indiceCorrecto ? 'acierto' : 'error';
}
