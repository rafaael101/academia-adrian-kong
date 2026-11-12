/**
 * @file retos.ts
 * @description Pide al Servidor los retos de la práctica.
 * @requerimientos RF-08 | HU-08
 */
import { FirebaseError } from 'firebase/app';
import { httpsCallable } from 'firebase/functions';

import { funciones } from './firebase';

import type { RespuestaPedirSiguienteReto } from '../tipos/retos';

export async function pedirSiguienteReto(): Promise<RespuestaPedirSiguienteReto> {
	const llamada = httpsCallable<void, RespuestaPedirSiguienteReto>(funciones, 'pedirSiguienteReto');
	const resultado = await llamada();
	return resultado.data;
}

export function esErrorSinPractica(error: unknown): boolean {
	return error instanceof FirebaseError && error.code === 'functions/failed-precondition';
}
