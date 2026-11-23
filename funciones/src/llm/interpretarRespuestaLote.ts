/**
 * @file interpretarRespuestaLote.ts
 * @description Lee los retos de la respuesta del LLM y revisa que tengan los campos y tipos del esquema. Las reglas de
 * contenido se revisan después, para registrar el motivo de cada reto descartado.
 * @requerimientos RC-03, RF-13, RI-02 | T-02, T-03
 */
import { HERRAMIENTA_LOTE } from './armarSolicitudLote';
import { esObjeto, leerLista } from './leerLista';

import type { RetoPropuesto } from '../tipos/llm';

const FORMATOS: unknown[] = ['opcion_multiple', 'encuentra_error', 'completa_codigo'];

/** @throws Error de formato si la respuesta no cumple el esquema. */
export function interpretarRespuestaLote(contenido: unknown): RetoPropuesto[] {
	const retos: RetoPropuesto[] = [];
	for (const reto of leerLista(contenido, HERRAMIENTA_LOTE, 'retos')) {
		if (!esRetoPropuesto(reto)) {
			throw new Error('Un reto no cumple el esquema.');
		}
		retos.push(reto);
	}
	return retos;
}

function esRetoPropuesto(reto: unknown): reto is RetoPropuesto {
	if (!esObjeto(reto)) {
		return false;
	}
	return (
		FORMATOS.includes(reto.formato) &&
		typeof reto.enunciado === 'string' &&
		(reto.fragmentoCodigo === null || typeof reto.fragmentoCodigo === 'string') &&
		typeof reto.opcionCorrecta === 'string' &&
		esListaTextos(reto.opcionesIncorrectas) &&
		typeof reto.argumentacion === 'string' &&
		typeof reto.concepto === 'string' &&
		Number.isInteger(reto.tiempoEstimadoSeg)
	);
}

function esListaTextos(valor: unknown): boolean {
	return Array.isArray(valor) && valor.every((texto) => typeof texto === 'string');
}
