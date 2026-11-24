/**
 * @file enviarRespuesta.ts
 * @description Evalúa la respuesta a la última entrega del estudiante y regresa la retroalimentación.
 * @requerimientos RF-09, RF-10, RF-11, RF-22, RF-50, RNF-03, RNF-07 | HU-09, HU-10, HU-11
 */
import { Timestamp } from 'firebase-admin/firestore';
import { HttpsError, onCall } from 'firebase-functions/https';

import { convertirError } from '../comun/convertirError';
import { convertirIntento } from '../comun/convertirIntento';
import { convertirReto } from '../comun/convertirReto';
import { baseDatos } from '../comun/firestore';
import { validarEstudiante } from '../comun/validarEstudiante';
import { MENSAJES } from '../constantes/mensajes';
import { REGION_FUNCIONES } from '../constantes/region';
import { OPCIONES_POR_RETO } from '../constantes/reglasJuego';
import { evaluarRespuesta } from '../reglas-negocio/evaluarRespuesta';
import { leerUltimaEntrega } from '../retos/leerUltimaEntrega';

import { leerTemaUsuario } from './leerTemaUsuario';
import { registrarIntento } from './registrarIntento';

import type { Transaction } from 'firebase-admin/firestore';
import type { Intento, RespuestaEnviarRespuesta, SolicitudEnviarRespuesta } from '../tipos/intento';
import type { Reto } from '../tipos/reto';

export const enviarRespuesta = onCall<SolicitudEnviarRespuesta | null>(
	{ region: REGION_FUNCIONES },
	async (solicitud) => {
		const uid = validarEstudiante(solicitud);
		const opcionElegida = validarOpcion(solicitud.data?.opcionElegida);
		// La hora se toma al recibir la respuesta, para que un reintento de la transacción no le sume tiempo.
		const ahora = Timestamp.now();
		try {
			// La transacción registra el intento, la entrega y el tema juntos, o ninguno.
			return await baseDatos.runTransaction((transaccion) => evaluar(transaccion, uid, opcionElegida, ahora));
		} catch (error) {
			throw convertirError(error, 'enviarRespuesta');
		}
	},
);

// El valor llega del navegador, así que puede ser cualquier cosa.
function validarOpcion(opcion: unknown): number | null {
	if (opcion === null) {
		return null;
	}
	if (typeof opcion !== 'number' || !Number.isInteger(opcion) || opcion < 0 || opcion >= OPCIONES_POR_RETO) {
		throw new HttpsError('invalid-argument', MENSAJES.opcionNoValida);
	}
	return opcion;
}

async function evaluar(
	transaccion: Transaction,
	uid: string,
	opcionElegida: number | null,
	ahora: Timestamp,
): Promise<RespuestaEnviarRespuesta> {
	const entrega = await leerUltimaEntrega(transaccion, uid);
	if (entrega === null) {
		throw new HttpsError('failed-precondition', MENSAJES.sinEntrega);
	}

	const intentoGuardado = await transaccion.get(baseDatos.doc(`usuarios/${uid}/intentos/${entrega.id}`));
	const reto = convertirReto(await transaccion.get(baseDatos.doc(`retos/${entrega.retoId}`)));

	// RF-50: Si la respuesta ya se había registrado, se regresa el mismo resultado sin escribir.
	if (intentoGuardado.exists) {
		return armarRespuesta(convertirIntento(intentoGuardado), reto);
	}

	const tema = await leerTemaUsuario(transaccion, uid, entrega.temaId);
	const venceEn = entrega.venceEn === null ? null : entrega.venceEn.toMillis();
	const resultado = evaluarRespuesta(opcionElegida, reto.indiceCorrecto, entrega.modo, venceEn, ahora.toMillis());
	if (resultado === null) {
		throw new HttpsError('invalid-argument', MENSAJES.opcionNoValida);
	}
	const intento = registrarIntento(transaccion, { entrega, reto, tema, opcionElegida, resultado, ahora });
	return armarRespuesta(intento, reto);
}

// RNF-03: La opción correcta, la argumentación y el concepto solo salen del Servidor en esta respuesta.
function armarRespuesta(intento: Intento, reto: Reto): RespuestaEnviarRespuesta {
	return {
		resultado: intento.resultado,
		opcionElegida: intento.opcionElegida,
		indiceCorrecto: reto.indiceCorrecto,
		argumentacion: reto.argumentacion,
		concepto: intento.concepto,
		tiempoEmpleadoSeg: intento.tiempoEmpleadoSeg,
		akPoints: intento.akPoints,
	};
}
