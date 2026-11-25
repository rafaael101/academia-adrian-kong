/**
 * @file sumarRanking.ts
 * @description Lee y escribe el ranking de la semana dentro de la transacción de quien lo llama.
 * @requerimientos RF-14, RF-27, RNF-08, RC-06 | HU-25, HU-26
 */
import { Timestamp } from 'firebase-admin/firestore';

import { baseDatos } from '../comun/firestore';
import { LIMITE_TOP_RANKING } from '../constantes/reglasJuego';
import { calcularSemana } from '../reglas-negocio/calcularSemana';
import { armarTop, ordenarTop } from '../reglas-negocio/armarTop';
import { elegirNombreVisible } from '../reglas-negocio/elegirNombreVisible';

import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore';
import type { Participante, UsuarioVisible } from '../tipos/ranking';

export interface LecturaRanking {
	semanaId: string;
	uid: string;
	// null si todavía no tiene AK Points en la semana.
	participante: Participante | null;
	top: Participante[];
}

/** Va antes de las escrituras de la transacción. */
export async function leerRanking(transaccion: Transaction, uid: string, ahora: Timestamp): Promise<LecturaRanking> {
	const semanaId = calcularSemana(ahora.toMillis());
	const participantes = baseDatos.collection(`rankingSemanal/${semanaId}/participantes`);

	const participante = await transaccion.get(participantes.doc(uid));
	const consultaTop = participantes.orderBy('akPoints', 'desc').orderBy('alcanzadoEn', 'asc');
	const top = await transaccion.get(consultaTop.limit(LIMITE_TOP_RANKING));
	// Solo se lee para que dos sumas a la vez no se pisen: si otra lo cambia, la transacción se repite.
	await transaccion.get(baseDatos.doc(`rankingPublico/${semanaId}`));

	return {
		semanaId,
		uid,
		participante: participante.exists ? convertirParticipante(participante) : null,
		top: top.docs.map(convertirParticipante),
	};
}

export function sumarRanking(
	transaccion: Transaction,
	ranking: LecturaRanking,
	usuario: UsuarioVisible,
	akPoints: number,
	ahora: Timestamp,
): void {
	const akPointsAntes = ranking.participante === null ? 0 : ranking.participante.akPoints;
	const participante: Participante = {
		uid: ranking.uid,
		akPoints: akPointsAntes + akPoints,
		alcanzadoEn: ahora.toMillis(),
		nombreVisible: elegirNombreVisible(usuario),
		anonimo: usuario.anonimo,
	};
	guardarParticipante(transaccion, ranking, participante, ahora);
}

export function cambiarNombre(
	transaccion: Transaction,
	ranking: LecturaRanking,
	usuario: UsuarioVisible,
	ahora: Timestamp,
): void {
	if (ranking.participante === null) {
		return;
	}
	const participante: Participante = {
		...ranking.participante,
		nombreVisible: elegirNombreVisible(usuario),
		anonimo: usuario.anonimo,
	};
	guardarParticipante(transaccion, ranking, participante, ahora);
}

function guardarParticipante(
	transaccion: Transaction,
	ranking: LecturaRanking,
	participante: Participante,
	ahora: Timestamp,
): void {
	const { semanaId, uid } = ranking;
	transaccion.set(baseDatos.doc(`rankingSemanal/${semanaId}/participantes/${uid}`), {
		akPoints: participante.akPoints,
		alcanzadoEn: Timestamp.fromMillis(participante.alcanzadoEn),
		nombreVisible: participante.nombreVisible,
		anonimo: participante.anonimo,
	});

	const otros = ranking.top.filter((otro) => otro.uid !== uid);
	const top = ordenarTop([...otros, participante]);
	const estaEnTop = top.some((otro) => otro.uid === uid);
	if (estaEnTop) {
		transaccion.set(baseDatos.doc(`rankingPublico/${semanaId}`), { top: armarTop(top), actualizadoEn: ahora });
	}
}

function convertirParticipante(documento: DocumentSnapshot): Participante {
	return {
		uid: documento.id,
		akPoints: documento.get('akPoints'),
		alcanzadoEn: documento.get('alcanzadoEn').toMillis(),
		nombreVisible: documento.get('nombreVisible'),
		anonimo: documento.get('anonimo'),
	};
}
