/**
 * @file leerUltimaEntrega.ts
 * @description Lee la última entrega de un estudiante.
 * @requerimientos RF-08, RF-09 | HU-08, HU-09
 */
import { convertirEntrega } from '../comun/convertirEntrega';
import { baseDatos } from '../comun/firestore';

import type { Transaction } from 'firebase-admin/firestore';
import type { Entrega } from '../tipos/reto';

/** Regresa null si el estudiante todavía no tiene entregas. */
export async function leerUltimaEntrega(transaccion: Transaction, uid: string): Promise<Entrega | null> {
	const consulta = baseDatos.collection('entregas').where('uid', '==', uid).orderBy('horaEntrega', 'desc').limit(1);
	const entregas = await transaccion.get(consulta);
	return entregas.empty ? null : convertirEntrega(entregas.docs[0]);
}
