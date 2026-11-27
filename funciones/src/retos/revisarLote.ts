/**
 * @file revisarLote.ts
 * @description Después de entregar un reto, revisa si a la selección del estudiante le quedan pocos retos sin ver y,
 * si es así, pide la reserva de un lote del tema entregado.
 * @requerimientos RF-08, RF-11, RF-12, RNF-05 | HU-16
 */
import { baseDatos } from '../comun/firestore';
import { MINIMO_NO_VISTOS } from '../constantes/llm';
import { armarPersonalizacion } from '../llm/armarPersonalizacion';

import { reservarLote } from './reservarLote';

import type { IntentoConcepto } from '../tipos/lote';
import type { Dificultad } from '../tipos/reto';
import type { Practica } from './leerPractica';

/** La dificultad es la actual del estudiante en el tema entregado. */
export async function revisarLote(
	uid: string,
	practica: Practica,
	temaId: string,
	dificultad: Dificultad,
): Promise<void> {
	// RF-12: Se cuentan los no vistos de toda la selección, en cualquier dificultad.
	if ((await contarNoVistos(uid, practica)) >= MINIMO_NO_VISTOS) {
		return;
	}

	const perfil = await baseDatos.doc(`perfiles/${uid}`).get();
	// RF-11: Los intentos de los dos modos cuentan para los conceptos con errores.
	const documentos = await baseDatos.collection(`usuarios/${uid}/intentos`).where('temaId', '==', temaId).get();
	const intentos: IntentoConcepto[] = [];
	for (const intento of documentos.docs) {
		intentos.push({
			concepto: intento.get('concepto'),
			resultado: intento.get('resultado'),
			creadoEnMs: intento.get('creadoEn').toMillis(),
		});
	}

	const personalizacion = armarPersonalizacion(perfil.get('areasInteres'), intentos);
	await reservarLote(uid, { temaId, modalidad: practica.modalidad, dificultad, personalizacion });
}

// Se detiene en cuanto llega al mínimo: con eso ya no hace falta el lote.
async function contarNoVistos(uid: string, practica: Practica): Promise<number> {
	let noVistos = 0;
	for (const tema of practica.temas) {
		if (tema.retosDisponibles[practica.modalidad] === 0) {
			continue;
		}
		const consultaRetos = baseDatos.collection('retos').where('temaId', '==', tema.id);
		const retos = await consultaRetos.where('modalidad', '==', practica.modalidad).get();
		// RF-08: Un reto entregado en cualquier modo cuenta como visto.
		const consultaEntregas = baseDatos.collection('entregas').where('uid', '==', uid);
		const entregas = await consultaEntregas.where('temaId', '==', tema.id).get();
		const vistos = new Set(entregas.docs.map((entrega) => entrega.get('retoId')));
		for (const reto of retos.docs) {
			if (!vistos.has(reto.id)) {
				noVistos += 1;
			}
		}
		if (noVistos >= MINIMO_NO_VISTOS) {
			return noVistos;
		}
	}
	return noVistos;
}
