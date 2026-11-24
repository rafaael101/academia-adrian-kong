/**
 * @file retos.ts
 * @description Pide al Servidor los retos de la práctica y le envía las respuestas.
 * @requerimientos RF-08, RF-09 | HU-08, HU-09
 */
import { FirebaseError } from 'firebase/app';
import { httpsCallable } from 'firebase/functions';

import { funciones } from './firebase';

import type { RespuestaEnviarRespuesta, RespuestaPedirSiguienteReto, SolicitudEnviarRespuesta } from '../tipos/retos';

export async function pedirSiguienteReto(): Promise<RespuestaPedirSiguienteReto> {
	const llamada = httpsCallable<void, RespuestaPedirSiguienteReto>(funciones, 'pedirSiguienteReto');
	const resultado = await llamada();
	return resultado.data;
}

export async function enviarRespuesta(opcionElegida: number | null): Promise<RespuestaEnviarRespuesta> {
	const llamada = httpsCallable<SolicitudEnviarRespuesta, RespuestaEnviarRespuesta>(funciones, 'enviarRespuesta');
	const resultado = await llamada({ opcionElegida });
	return resultado.data;
}

export function esErrorSinPractica(error: unknown): boolean {
	return error instanceof FirebaseError && error.code === 'functions/failed-precondition';
}
