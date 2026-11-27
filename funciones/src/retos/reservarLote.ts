/**
 * @file reservarLote.ts
 * @description Reserva un lote para el estudiante si no alcanzó el tope diario, no se llegó al presupuesto del mes y no
 * tiene otro lote en curso. El trigger del lote lo genera después.
 * @requerimientos RF-12, RF-52, RC-08, RNF-05 | HU-16
 */
import { Timestamp } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';

import { baseDatos } from '../comun/firestore';
import { calcularDia, calcularMes } from '../reglas-negocio/calcularDia';
import { contarLotesHoy, decidirLote } from '../reglas-negocio/decidirLote';

import type { DocumentSnapshot, Transaction } from 'firebase-admin/firestore';
import type { ConfigLlm, DatosDecision, LotesDia, Personalizacion } from '../tipos/lote';
import type { Dificultad, Modalidad } from '../tipos/reto';

interface PedidoLote {
	temaId: string;
	modalidad: Modalidad;
	dificultad: Dificultad;
	personalizacion: Personalizacion;
}

export async function reservarLote(uid: string, pedido: PedidoLote): Promise<void> {
	// La transacción evita que dos peticiones seguidas reserven dos lotes o se salten el tope.
	await baseDatos.runTransaction((transaccion) => reservarEnTransaccion(transaccion, uid, pedido));
}

async function reservarEnTransaccion(transaccion: Transaction, uid: string, pedido: PedidoLote): Promise<void> {
	const ahora = Timestamp.now();
	const hoy = calcularDia(ahora.toMillis());
	const referenciaInterno = baseDatos.doc(`usuariosInterno/${uid}`);

	const documentoConfig = await transaccion.get(baseDatos.doc('config/llm'));
	const uso = await transaccion.get(baseDatos.doc(`usoLlm/${calcularMes(ahora.toMillis())}`));
	const interno = await transaccion.get(referenciaInterno);

	let configuracion: ConfigLlm | null = null;
	if (documentoConfig.exists) {
		configuracion = {
			topeDiarioLotes: documentoConfig.get('topeDiarioLotes'),
			presupuestoMensual: documentoConfig.get('presupuestoMensual'),
			unidadPresupuesto: documentoConfig.get('unidadPresupuesto'),
		};
	}
	// Sin documento interno, el estudiante todavía no ha pedido ningún lote.
	const lotesDia: LotesDia | null = interno.exists ? interno.get('lotesDia') : null;

	const motivo = decidirLote({
		configuracion,
		gastoMes: uso.exists ? uso.get('gasto') : 0,
		lotesDia,
		hoy,
		loteEnCurso: await leerLoteEnCurso(transaccion, interno),
		ahoraMs: ahora.toMillis(),
	});
	if (motivo !== null) {
		// RNF-05: Solo IDs técnicos en el log, nunca el uid.
		logger.info('No se reservó un lote', { motivo, temaId: pedido.temaId });
		return;
	}

	const referenciaLote = baseDatos.collection('lotes').doc();
	// RF-52: El lote cuenta para el tope desde que se reserva, aunque después falle.
	transaccion.set(referenciaInterno, {
		lotesDia: { dia: hoy, cantidad: contarLotesHoy(lotesDia, hoy) + 1 },
		loteEnCurso: { loteId: referenciaLote.id, desde: ahora },
	});
	// RNF-05: El lote no guarda el uid; la personalización solo tiene nombres de áreas y de conceptos.
	transaccion.create(referenciaLote, {
		temaId: pedido.temaId,
		modalidad: pedido.modalidad,
		dificultad: pedido.dificultad,
		estado: 'pendiente',
		solicitud: pedido.personalizacion,
		reintentos: 0,
		error: null,
		retosPublicados: [],
		descartados: [],
		costo: null,
		creadoEn: ahora,
		actualizadoEn: ahora,
	});
}

// El estado sale del documento del lote, porque al terminar el trigger no toca los datos del estudiante.
async function leerLoteEnCurso(
	transaccion: Transaction,
	interno: DocumentSnapshot,
): Promise<DatosDecision['loteEnCurso']> {
	if (!interno.exists) {
		return null;
	}
	const reservado = interno.get('loteEnCurso');
	const lote = await transaccion.get(baseDatos.doc(`lotes/${reservado.loteId}`));
	return { desdeMs: reservado.desde.toMillis(), estado: lote.exists ? lote.get('estado') : null };
}
