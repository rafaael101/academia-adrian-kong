/**
 * @file crearEntrega.ts
 * @description Arma la entrega de un reto con la hora del Servidor.
 * @requerimientos RF-08, RF-14, RF-22 | HU-08, HU-18
 */
import { Timestamp } from 'firebase-admin/firestore';

import type { DatosEntrega, Reto } from '../tipos/reto';
import type { Practica } from './leerPractica';

export function crearEntrega(
	uid: string,
	reto: Reto,
	practica: Practica,
	esRepetido: boolean,
	ahora: Timestamp,
): DatosEntrega {
	// RF-22: Solo el modo normal tiene tiempo límite.
	const esNormal = practica.modo === 'normal';
	const venceEn = Timestamp.fromMillis(ahora.toMillis() + reto.tiempoEstimadoSeg * 1000);

	return {
		uid,
		retoId: reto.id,
		temaId: reto.temaId,
		materiaId: practica.materiaId,
		modo: practica.modo,
		modalidad: practica.modalidad,
		dificultad: reto.dificultad,
		tiempoLimiteSeg: esNormal ? reto.tiempoEstimadoSeg : null,
		horaEntrega: ahora,
		venceEn: esNormal ? venceEn : null,
		intentoRegistrado: false,
		repetido: esRepetido,
	};
}
