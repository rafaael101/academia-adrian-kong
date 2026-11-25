/**
 * @file ranking.ts
 * @description Lee el ranking de la semana y cambia la participación anónima.
 * @requerimientos RF-27, RF-31, RI-03, RI-04 | HU-25, HU-26
 */
import { doc, getDoc } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';

import { autenticacion, baseDatos, funciones } from './firebase';

import type {
	FilaRanking,
	Participacion,
	RespuestaCambiarAnonimato,
	RespuestaConsultarPosicion,
	SolicitudCambiarAnonimato,
} from '../tipos/ranking';

export async function consultarPosicionRanking(): Promise<RespuestaConsultarPosicion> {
	const llamada = httpsCallable<void, RespuestaConsultarPosicion>(funciones, 'consultarPosicionRanking');
	const resultado = await llamada();
	return resultado.data;
}

export async function cambiarAnonimato(esAnonimo: boolean): Promise<RespuestaCambiarAnonimato> {
	const llamada = httpsCallable<SolicitudCambiarAnonimato, RespuestaCambiarAnonimato>(funciones, 'cambiarAnonimato');
	const resultado = await llamada({ anonimo: esAnonimo });
	return resultado.data;
}

/** Regresa una lista vacía si nadie ha sumado en la semana. */
export async function obtenerTop(semanaId: string): Promise<FilaRanking[]> {
	const documento = await getDoc(doc(baseDatos, 'rankingPublico', semanaId));
	if (!documento.exists()) {
		return [];
	}
	return documento.get('top');
}

/** @throws si no hay sesión o si la lectura falla. */
export async function obtenerParticipacion(): Promise<Participacion> {
	const usuario = autenticacion.currentUser;
	if (usuario === null) {
		throw new Error('No hay sesión para leer la participación');
	}

	const documento = await getDoc(doc(baseDatos, 'usuarios', usuario.uid));
	return { alias: documento.get('alias'), anonimo: documento.get('anonimo') };
}
