/**
 * @file validarReto.ts
 * @description Revisa un reto antes de publicarlo. El enunciado repetido se revisa aparte, porque necesita Firestore.
 * @requerimientos RF-13, RF-23 | HU-08, HU-15, T-03
 */
import { MAX_PALABRAS_ARGUMENTACION, OPCIONES_POR_RETO, TIEMPO_MAXIMO_RETO_SEG } from '../constantes/reglasJuego';

import { separarPalabras } from './separarPalabras';

const FORMATOS_CON_CODIGO = ['encuentra_error', 'completa_codigo'];
const MODALIDADES = ['teoria', 'practica'];
const DIFICULTADES = ['facil', 'media', 'dificil'];

/** Recibe un reto de un JSON, sin tipos garantizados. Regresa los motivos de rechazo; sin motivos, el reto es válido. */
export function validarReto(reto: Record<string, unknown>): string[] {
	const motivos: string[] = [];

	if (!esTextoConContenido(reto.enunciado)) {
		motivos.push('enunciado vacío');
	}
	// RF-23: Solo hay tres formatos; no se aceptan verdadero o falso ni texto libre.
	if (reto.formato !== 'opcion_multiple' && !estaEnLista(FORMATOS_CON_CODIGO, reto.formato)) {
		motivos.push('formato no válido');
	}
	if (!esFragmentoValido(reto.formato, reto.fragmentoCodigo)) {
		motivos.push('fragmento de código no válido');
	}
	if (!estaEnLista(MODALIDADES, reto.modalidad)) {
		motivos.push('modalidad no válida');
	}
	if (!estaEnLista(DIFICULTADES, reto.dificultad)) {
		motivos.push('dificultad no válida');
	}
	if (!tieneOpcionesValidas(reto.opciones)) {
		motivos.push('opciones no válidas');
	}
	if (tieneOpcionesRepetidas(reto.opciones)) {
		motivos.push('opciones repetidas');
	}
	if (!esEnteroEntre(reto.indiceCorrecto, 0, OPCIONES_POR_RETO - 1)) {
		motivos.push('opción correcta no válida');
	}
	if (!esArgumentacionValida(reto.argumentacion)) {
		motivos.push('argumentación vacía o demasiado larga');
	}
	if (!esTextoConContenido(reto.concepto)) {
		motivos.push('concepto vacío');
	}
	if (!esEnteroEntre(reto.tiempoEstimadoSeg, 1, TIEMPO_MAXIMO_RETO_SEG)) {
		motivos.push('tiempo estimado no válido');
	}

	return motivos;
}

function esTextoConContenido(valor: unknown): boolean {
	return typeof valor === 'string' && valor.trim() !== '';
}

function estaEnLista(lista: string[], valor: unknown): boolean {
	return typeof valor === 'string' && lista.includes(valor);
}

function esEnteroEntre(valor: unknown, minimo: number, maximo: number): boolean {
	return typeof valor === 'number' && Number.isInteger(valor) && valor >= minimo && valor <= maximo;
}

function esFragmentoValido(formato: unknown, fragmento: unknown): boolean {
	if (estaEnLista(FORMATOS_CON_CODIGO, formato)) {
		return esTextoConContenido(fragmento);
	}
	return fragmento === null;
}

function tieneOpcionesValidas(opciones: unknown): boolean {
	if (!Array.isArray(opciones) || opciones.length !== OPCIONES_POR_RETO) {
		return false;
	}
	return opciones.every(esTextoConContenido);
}

// RF-13: Con dos opciones iguales habría más de una correcta.
function tieneOpcionesRepetidas(opciones: unknown): boolean {
	if (!Array.isArray(opciones)) {
		return false;
	}
	const textos = opciones.filter((opcion) => typeof opcion === 'string');
	const normalizadas = textos.map((texto) => separarPalabras(texto.toLowerCase()).join(' '));
	return new Set(normalizadas).size < normalizadas.length;
}

function esArgumentacionValida(argumentacion: unknown): boolean {
	if (typeof argumentacion !== 'string') {
		return false;
	}
	const palabras = separarPalabras(argumentacion).length;
	return palabras > 0 && palabras <= MAX_PALABRAS_ARGUMENTACION;
}
