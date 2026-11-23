/**
 * @file validarEdicionReto.ts
 * @description Revisa la edición de un reto que hizo el docente y devuelve el error de cada campo. Debe coincidir con
 * aplicacion/src/logica/validarEdicionReto.ts.
 * @requerimientos RF-55 | HU-29
 */
import { MAX_PALABRAS_ARGUMENTACION } from '../constantes/reglasJuego';

import { separarPalabras } from './separarPalabras';

import type { EdicionReto, ErrorOpcion, ErroresEdicion, Formato } from '../tipos/reto';

export function validarEdicionReto(edicion: EdicionReto, formato: Formato): ErroresEdicion {
	return {
		enunciado: estaVacio(edicion.enunciado) ? 'vacio' : null,
		fragmentoCodigo: revisarFragmento(edicion.fragmentoCodigo, formato),
		opciones: revisarOpciones(edicion.opciones),
		argumentacion: revisarArgumentacion(edicion.argumentacion),
		concepto: estaVacio(edicion.concepto) ? 'vacio' : null,
	};
}

/** Cuenta los campos con error; cada opción cuenta como un campo. Con 0, la edición es válida. */
export function contarErrores(errores: ErroresEdicion): number {
	const campos = [errores.enunciado, errores.fragmentoCodigo, errores.argumentacion, errores.concepto];
	const conError = campos.filter((error) => error !== null);
	const opcionesConError = errores.opciones.filter((error) => error !== null);
	return conError.length + opcionesConError.length;
}

function estaVacio(texto: string): boolean {
	return texto.trim() === '';
}

function revisarFragmento(fragmento: string | null, formato: Formato): 'vacio' | null {
	// RF-55: Solo Encuentra el error y Completa el código llevan fragmento.
	if (formato === 'opcion_multiple') {
		return null;
	}
	if (fragmento === null || estaVacio(fragmento)) {
		return 'vacio';
	}
	return null;
}

// RF-55: Con dos opciones iguales habría más de una correcta. Se comparan sin mayúsculas ni espacios de más y se
// marca la de índice mayor.
function revisarOpciones(opciones: string[]): (ErrorOpcion | null)[] {
	const normalizadas = opciones.map((opcion) => separarPalabras(opcion.toLowerCase()).join(' '));
	const errores: (ErrorOpcion | null)[] = [];
	for (let i = 0; i < normalizadas.length; i++) {
		const primeraIgual = normalizadas.indexOf(normalizadas[i]);
		if (normalizadas[i] === '') {
			errores.push({ tipo: 'vacia', igualA: null });
		} else if (primeraIgual < i) {
			errores.push({ tipo: 'repetida', igualA: primeraIgual });
		} else {
			errores.push(null);
		}
	}
	return errores;
}

function revisarArgumentacion(argumentacion: string): 'vacia' | 'larga' | null {
	const palabras = separarPalabras(argumentacion).length;
	if (palabras === 0) {
		return 'vacia';
	}
	if (palabras > MAX_PALABRAS_ARGUMENTACION) {
		return 'larga';
	}
	return null;
}
