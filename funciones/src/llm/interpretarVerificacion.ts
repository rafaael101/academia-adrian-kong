/**
 * @file interpretarVerificacion.ts
 * @description Lee las opciones que eligió el LLM al resolver los retos y las compara con la opción correcta.
 * @requerimientos RC-03, RF-13, RI-02 | T-02, T-03
 */
import { HERRAMIENTA_VERIFICACION } from './armarVerificacion';
import { esObjeto, leerLista } from './leerLista';

import type { RespuestaVerificacion, RetoGenerado } from '../tipos/llm';

/** @throws Error de formato si la respuesta no cumple el esquema. */
export function interpretarVerificacion(contenido: unknown): RespuestaVerificacion[] {
	const respuestas: RespuestaVerificacion[] = [];
	for (const respuesta of leerLista(contenido, HERRAMIENTA_VERIFICACION, 'respuestas')) {
		if (!esRespuesta(respuesta)) {
			throw new Error('Una respuesta de la verificación no cumple el esquema.');
		}
		respuestas.push(respuesta);
	}
	return respuestas;
}

/** El número del reto empieza en 1. Un reto sin respuesta no está confirmado. */
export function confirmaClave(respuestas: RespuestaVerificacion[], numero: number, reto: RetoGenerado): boolean {
	for (const respuesta of respuestas) {
		if (respuesta.numero === numero) {
			return respuesta.indice === reto.indiceCorrecto;
		}
	}
	return false;
}

function esRespuesta(respuesta: unknown): respuesta is RespuestaVerificacion {
	return esObjeto(respuesta) && Number.isInteger(respuesta.numero) && Number.isInteger(respuesta.indice);
}
