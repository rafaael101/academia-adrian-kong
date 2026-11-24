/**
 * @file registrarPendientes.ts
 * @description Registra como tiempo agotado los retos en modo normal que el estudiante dejó sin responder.
 * @requerimientos RF-22 | HU-11
 */
import { Timestamp } from 'firebase-admin/firestore';

import { convertirEntrega } from '../comun/convertirEntrega';
import { convertirReto } from '../comun/convertirReto';
import { baseDatos } from '../comun/firestore';
import { leerTemaUsuario } from '../evaluacion/leerTemaUsuario';
import { registrarIntento } from '../evaluacion/registrarIntento';

import type { Transaction } from 'firebase-admin/firestore';

export async function registrarPendientes(uid: string): Promise<void> {
	const entregasNormal = baseDatos.collection('entregas').where('uid', '==', uid).where('modo', '==', 'normal');
	const pendientes = await entregasNormal.where('intentoRegistrado', '==', false).get();
	for (const pendiente of pendientes.docs) {
		// La transacción vuelve a leer la entrega, por si su respuesta llegó mientras tanto.
		await baseDatos.runTransaction((transaccion) => registrarPendiente(transaccion, pendiente.id));
	}
}

async function registrarPendiente(transaccion: Transaction, entregaId: string): Promise<void> {
	const entrega = convertirEntrega(await transaccion.get(baseDatos.doc(`entregas/${entregaId}`)));
	if (entrega.intentoRegistrado) {
		return;
	}

	const reto = convertirReto(await transaccion.get(baseDatos.doc(`retos/${entrega.retoId}`)));
	const tema = await leerTemaUsuario(transaccion, entrega.uid, entrega.temaId);
	registrarIntento(transaccion, {
		entrega,
		reto,
		tema,
		opcionElegida: null,
		resultado: 'tiempo_agotado',
		ahora: Timestamp.now(),
	});
}
