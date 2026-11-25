/**
 * @file tieneFormatoPermitido.ts
 * @description Revisa que el formato de un reto corresponda a su modalidad: la teoría solo usa opción múltiple, y la
 * práctica también, en las materias sin código.
 * @requerimientos RC-11, RF-23 | T-03
 */
import type { Formato, Modalidad } from '../tipos/reto';

export function tieneFormatoPermitido(modalidad: Modalidad, formato: Formato, esSinCodigo: boolean): boolean {
	if (modalidad === 'practica' && !esSinCodigo) {
		return true;
	}
	return formato === 'opcion_multiple';
}
