/**
 * @file pedirSiguienteReto.ts
 * @description Elige el siguiente reto del estudiante, guarda su entrega y responde solo la parte pública.
 * @requerimientos RF-07, RF-08, RF-14, RF-22, RF-23, RNF-03 | HU-08, HU-11, HU-15, HU-18
 */
import { Timestamp } from 'firebase-admin/firestore';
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

import type { Transaction } from 'firebase-admin/firestore';
import type { RespuestaPedirSiguienteReto } from '../tipos/reto';
import type { Practica, TemaPractica } from './leerPractica';

export const pedirSiguienteReto = onCall({ region: REGION_FUNCIONES }, async (solicitud) => {
	const uid = validarEstudiante(solicitud);
	try {
		// Va primero para que la dificultad y los contadores estén al día al elegir el reto.
		await registrarPendientes(uid);
		const practica = await leerPractica(uid);
		// La transacción evita que dos peticiones a la vez elijan el tema y el reto con los mismos datos.
		return await baseDatos.runTransaction((transaccion) => entregarReto(transaccion, uid, practica));
	} catch (error) {
		throw convertirError(error, 'pedirSiguienteReto');
	}
});

async function entregarReto(
	transaccion: Transaction,
	uid: string,
	practica: Practica,
): Promise<RespuestaPedirSiguienteReto> {
	for (const tema of await ordenarTemas(transaccion, uid, practica)) {
		const candidatos = await leerCandidatos(transaccion, uid, tema.id, practica.modalidad);
		const reto = elegirReto(candidatos.retos, candidatos.vistos, candidatos.dificultad, sortear);
		if (reto !== null) {
			// RF-12: Aquí se pedirá el lote cuando queden menos de 5 retos no vistos. Mientras tanto se sigue sin él.
			const esRepetido = candidatos.vistos.has(reto.id);
			const entrega = crearEntrega(uid, reto, practica, esRepetido, Timestamp.now());
			transaccion.create(baseDatos.collection('entregas').doc(), entrega);
			return {
				reto: armarRetoPublico(reto),
				temaNombre: tema.nombre,
				modo: practica.modo,
				tiempoLimiteSeg: entrega.tiempoLimiteSeg,
			};
		}
	}
	return { reto: null, temaNombre: null, modo: practica.modo, tiempoLimiteSeg: null };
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
