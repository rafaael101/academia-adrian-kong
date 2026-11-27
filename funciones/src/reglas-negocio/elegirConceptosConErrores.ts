/**
 * @file elegirConceptosConErrores.ts
 * @description Elige los conceptos del tema en los que el estudiante tiene más errores o tiempos agotados, para
 * personalizar el lote.
 * @requerimientos RF-11, RF-12 | HU-16
 */
import { MAXIMO_CONCEPTOS } from '../constantes/llm';

import { separarPalabras } from './separarPalabras';

import type { IntentoConcepto } from '../tipos/lote';

interface ConteoConcepto {
	// Como se escribió en el intento más reciente.
	forma: string;
	errores: number;
	ultimoMs: number;
}

/** Recibe los intentos del tema en los dos modos. El empate lo gana el concepto con el error más reciente. */
export function elegirConceptosConErrores(intentos: IntentoConcepto[]): string[] {
	const conteos = new Map<string, ConteoConcepto>();
	for (const intento of intentos) {
		// RF-12: Solo cuentan los errores y los tiempos agotados.
		if (intento.resultado === 'acierto') {
			continue;
		}
		const forma = separarPalabras(intento.concepto).join(' ');
		// "Herencia" y " herencia " son el mismo concepto.
		const clave = forma.toLowerCase();
		const conteo = conteos.get(clave);
		if (conteo === undefined) {
			conteos.set(clave, { forma, errores: 1, ultimoMs: intento.creadoEnMs });
			continue;
		}
		conteo.errores += 1;
		if (intento.creadoEnMs > conteo.ultimoMs) {
			conteo.forma = forma;
			conteo.ultimoMs = intento.creadoEnMs;
		}
	}

	const ordenados = [...conteos.values()].sort(compararConteos);
	return ordenados.slice(0, MAXIMO_CONCEPTOS).map((conteo) => conteo.forma);
}

// Primero el de más errores; con el mismo número, el del error más reciente.
function compararConteos(primero: ConteoConcepto, segundo: ConteoConcepto): number {
	if (primero.errores !== segundo.errores) {
		return segundo.errores - primero.errores;
	}
	return segundo.ultimoMs - primero.ultimoMs;
}
