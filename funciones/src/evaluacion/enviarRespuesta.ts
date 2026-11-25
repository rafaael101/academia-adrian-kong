/**
 * @file enviarRespuesta.ts
 * @description Evalúa la respuesta a la última entrega del estudiante y regresa la retroalimentación.
 * @requerimientos RF-09, RF-10, RF-11, RF-14, RF-15, RF-22, RF-27, RF-30, RF-50, RNF-03, RNF-07 | HU-09, HU-10, HU-11, HU-18, HU-19,
 * HU-21, HU-25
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
import { leerRanking } from '../ranking/sumarRanking';
import { calcularAkPoints } from '../reglas-negocio/calcularAkPoints';
import { calcularNivel } from '../reglas-negocio/calcularNivel';
import { evaluarRespuesta } from '../reglas-negocio/evaluarRespuesta';
import { leerUltimaEntrega } from '../retos/leerUltimaEntrega';

import { leerTemaUsuario } from './leerTemaUsuario';
import { leerUsuarioJuego } from './leerUsuarioJuego';
import { registrarIntento } from './registrarIntento';

import type { Transaction } from 'firebase-admin/firestore';
import type { Intento, RespuestaEnviarRespuesta, SolicitudEnviarRespuesta } from '../tipos/intento';
import type { JuegoActualizado } from '../tipos/juego';
import type { Entrega, Reto } from '../tipos/reto';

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

	const usuario = await leerUsuarioJuego(transaccion, uid);

	// RF-50: Si la respuesta ya se había registrado, se regresa el mismo resultado sin escribir.
	if (intentoGuardado.exists) {
		const intento = convertirIntento(intentoGuardado);
		const nivelAnterior = calcularNivel(usuario.akPointsTotal - intento.akPoints);
		const tieneNivelNuevo = calcularNivel(usuario.akPointsTotal) > nivelAnterior;
		return armarRespuesta(entrega, reto, intento, { usuario, subioNivel: tieneNivelNuevo });
	}

	const tema = await leerTemaUsuario(transaccion, uid, entrega.temaId);
	const venceEn = entrega.venceEn === null ? null : entrega.venceEn.toMillis();
	const resultado = evaluarRespuesta(opcionElegida, reto.indiceCorrecto, entrega.modo, venceEn, ahora.toMillis());
	if (resultado === null) {
		throw new HttpsError('invalid-argument', MENSAJES.opcionNoValida);
	}
	const akPoints = calcularAkPoints(resultado, entrega.modo, entrega.dificultad, entrega.repetido);
	// RF-27: Solo cambia el ranking un intento que da AK Points. Se lee aquí porque después ya se escribe.
	const ranking = akPoints > 0 ? await leerRanking(transaccion, uid, ahora) : null;
	const datos = { entrega, reto, tema, usuario, akPoints, opcionElegida, resultado, ranking, ahora };
	const { intento, juego } = registrarIntento(transaccion, datos);
	return armarRespuesta(entrega, reto, intento, juego);
}

// RNF-03: La opción correcta, la argumentación y el concepto solo salen del Servidor en esta respuesta.
function armarRespuesta(
	entrega: Entrega,
	reto: Reto,
	intento: Intento,
	juego: JuegoActualizado,
): RespuestaEnviarRespuesta {
	return {
		resultado: intento.resultado,
		opcionElegida: intento.opcionElegida,
		indiceCorrecto: reto.indiceCorrecto,
		argumentacion: reto.argumentacion,
		concepto: intento.concepto,
		tiempoEmpleadoSeg: intento.tiempoEmpleadoSeg,
		akPoints: intento.akPoints,
		akPointsTotal: juego.usuario.akPointsTotal,
		nivel: juego.usuario.nivel,
		subioNivel: juego.subioNivel,
		rachaAciertos: juego.usuario.rachaAciertos,
		repetido: entrega.repetido,
	};
}
