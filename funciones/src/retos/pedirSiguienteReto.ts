/**
 * @file pedirSiguienteReto.ts
 * @description Elige el siguiente reto del estudiante, guarda su entrega y responde solo la parte pública. Después
 * revisa si hace falta pedir un lote de retos nuevos.
 * @requerimientos RF-07, RF-08, RF-12, RF-14, RF-22, RF-23, RNF-03, RNF-05 | HU-08, HU-11, HU-15, HU-16, HU-18
 */
import { Timestamp } from 'firebase-admin/firestore';
import { logger } from 'firebase-functions';
import { onCall } from 'firebase-functions/https';

import { convertirError } from '../comun/convertirError';
import { baseDatos } from '../comun/firestore';
import { validarEstudiante } from '../comun/validarEstudiante';
import { REGION_FUNCIONES } from '../constantes/region';
import { armarRetoPublico } from '../reglas-negocio/armarRetoPublico';
import { elegirReto } from '../reglas-negocio/elegirReto';
import { elegirTema } from '../reglas-negocio/elegirTema';

import { crearEntrega } from './crearEntrega';
import { leerCandidatos } from './leerCandidatos';
import { leerPractica } from './leerPractica';
import { leerUltimaEntrega } from './leerUltimaEntrega';
import { registrarPendientes } from './registrarPendientes';
import { revisarLote } from './revisarLote';

import type { Transaction } from 'firebase-admin/firestore';
import type { Dificultad, RespuestaPedirSiguienteReto } from '../tipos/reto';
import type { Practica, TemaPractica } from './leerPractica';

interface RetoEntregado {
	respuesta: RespuestaPedirSiguienteReto;
	// El tema entregado y la dificultad actual del estudiante en él; null si no se entregó ningún reto.
	tema: { id: string; dificultad: Dificultad } | null;
}

export const pedirSiguienteReto = onCall({ region: REGION_FUNCIONES }, async (solicitud) => {
	const uid = validarEstudiante(solicitud);
	try {
		// Va primero para que la dificultad y los contadores estén al día al elegir el reto.
		await registrarPendientes(uid);
		const practica = await leerPractica(uid);
		// La transacción evita que dos peticiones a la vez elijan el tema y el reto con los mismos datos.
		const entregado = await baseDatos.runTransaction((transaccion) => entregarReto(transaccion, uid, practica));
		// RF-08, RF-12: Va fuera de la transacción, que Firestore puede repetir. Una falla solo se registra: el reto
		// se entrega de todos modos.
		if (entregado.tema !== null) {
			try {
				await revisarLote(uid, practica, entregado.tema.id, entregado.tema.dificultad);
			} catch (error) {
				// RNF-05: Solo el tipo del error, porque su mensaje podría incluir el uid.
				const tipoError = error instanceof Error ? error.name : typeof error;
				logger.error('Falló revisarLote', { tipoError });
			}
		}
		return entregado.respuesta;
	} catch (error) {
		throw convertirError(error, 'pedirSiguienteReto');
	}
});

async function entregarReto(transaccion: Transaction, uid: string, practica: Practica): Promise<RetoEntregado> {
	for (const tema of await ordenarTemas(transaccion, uid, practica)) {
		const candidatos = await leerCandidatos(transaccion, uid, tema.id, practica.modalidad);
		const reto = elegirReto(candidatos.retos, candidatos.vistos, candidatos.dificultad, sortear);
		if (reto !== null) {
			const esRepetido = candidatos.vistos.has(reto.id);
			const entrega = crearEntrega(uid, reto, practica, esRepetido, Timestamp.now());
			transaccion.create(baseDatos.collection('entregas').doc(), entrega);
			const respuesta = {
				reto: armarRetoPublico(reto),
				temaNombre: tema.nombre,
				modo: practica.modo,
				tiempoLimiteSeg: entrega.tiempoLimiteSeg,
			};
			return { respuesta, tema: { id: tema.id, dificultad: candidatos.dificultad } };
		}
	}
	return { respuesta: { reto: null, temaNombre: null, modo: practica.modo, tiempoLimiteSeg: null }, tema: null };
}

async function ordenarTemas(transaccion: Transaction, uid: string, practica: Practica): Promise<TemaPractica[]> {
	const ultimaEntrega = await leerUltimaEntrega(transaccion, uid);
	const ultimoTemaId = ultimaEntrega === null ? null : ultimaEntrega.temaId;

	const temaIds = practica.temas.map((tema) => tema.id);
	const conRetos = practica.temas.filter((tema) => tema.retosDisponibles[practica.modalidad] > 0);
	const idsConRetos = conRetos.map((tema) => tema.id);

	const temasEnOrden: TemaPractica[] = [];
	for (const temaId of elegirTema(temaIds, ultimoTemaId, idsConRetos)) {
		temasEnOrden.push(...conRetos.filter((tema) => tema.id === temaId));
	}
	return temasEnOrden;
}

function sortear(cantidad: number): number {
	return Math.floor(Math.random() * cantidad);
}
