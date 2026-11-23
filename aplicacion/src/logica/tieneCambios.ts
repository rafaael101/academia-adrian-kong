/**
 * @file tieneCambios.ts
 * @description Compara la edición en pantalla con el reto cargado, para saber si hay cambios sin guardar.
 * @requerimientos RF-57 | HU-29
 */
import type { EdicionReto } from '../tipos/docente';

export function tieneCambios(cargada: EdicionReto, enPantalla: EdicionReto): boolean {
	if (cargada.enunciado !== enPantalla.enunciado) {
		return true;
	}
	if (cargada.fragmentoCodigo !== enPantalla.fragmentoCodigo) {
		return true;
	}
	if (cargada.indiceCorrecto !== enPantalla.indiceCorrecto) {
		return true;
	}
	if (cargada.argumentacion !== enPantalla.argumentacion || cargada.concepto !== enPantalla.concepto) {
		return true;
	}
	return cargada.opciones.some((opcion, i) => opcion !== enPantalla.opciones[i]);
}
