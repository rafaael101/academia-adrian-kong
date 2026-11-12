/**
 * @file leerCandidatos.ts
 * @description Lee lo que se necesita para elegir el reto de un tema: sus retos, los ya vistos y la dificultad.
 * @requerimientos RF-07, RF-08 | HU-08
 */
import { convertirReto } from '../comun/convertirReto';
import { baseDatos } from '../comun/firestore';
import { DIFICULTAD_INICIAL } from '../constantes/reglasJuego';

import type { Transaction } from 'firebase-admin/firestore';
import type { Dificultad, Modalidad, Reto } from '../tipos/reto';

interface Candidatos {
	retos: Reto[];
	// Hora de la última entrega de cada reto visto, en milisegundos.
	vistos: Map<string, number>;
	dificultad: Dificultad;
}

export async function leerCandidatos(
	transaccion: Transaction,
	uid: string,
	temaId: string,
	modalidad: Modalidad,
): Promise<Candidatos> {
	const consultaTema = baseDatos.collection('retos').where('temaId', '==', temaId);
	const documentosRetos = await transaccion.get(consultaTema.where('modalidad', '==', modalidad));

	// RF-08: Un reto entregado en cualquier modo cuenta como visto.
	const consultaEntregas = baseDatos.collection('entregas').where('uid', '==', uid).where('temaId', '==', temaId);
	const entregas = await transaccion.get(consultaEntregas);
	const vistos = new Map<string, number>();
	for (const entrega of entregas.docs) {
		const retoId: string = entrega.get('retoId');
		const hora: number = entrega.get('horaEntrega').toMillis();
		const horaAnterior = vistos.get(retoId);
		if (horaAnterior === undefined || hora > horaAnterior) {
			vistos.set(retoId, hora);
		}
	}

	// RF-07: Sin documento, el estudiante está en el primer bloque del tema.
	const temaUsuario = await transaccion.get(baseDatos.doc(`usuarios/${uid}/temas/${temaId}`));
	const dificultad: Dificultad = temaUsuario.exists ? temaUsuario.get('dificultadActual') : DIFICULTAD_INICIAL;

	return { retos: documentosRetos.docs.map(convertirReto), vistos, dificultad };
}
