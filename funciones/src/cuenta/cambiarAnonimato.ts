/**
 * @file cambiarAnonimato.ts
 * @description Cambia la participación anónima del estudiante y su nombre en el ranking de la semana.
 * @requerimientos RF-31, RNF-08, RI-04 | HU-26
 */
import { Timestamp } from 'firebase-admin/firestore';
import { HttpsError, onCall } from 'firebase-functions/https';

import { convertirError } from '../comun/convertirError';
import { baseDatos } from '../comun/firestore';
import { validarEstudiante } from '../comun/validarEstudiante';
import { MENSAJES } from '../constantes/mensajes';
import { REGION_FUNCIONES } from '../constantes/region';
import { cambiarNombre, leerRanking } from '../ranking/sumarRanking';

import type { Transaction } from 'firebase-admin/firestore';
import type { RespuestaCambiarAnonimato, SolicitudCambiarAnonimato } from '../tipos/ranking';

export const cambiarAnonimato = onCall<SolicitudCambiarAnonimato | null>(
	{ region: REGION_FUNCIONES },
	async (solicitud) => {
		const uid = validarEstudiante(solicitud);
		const esAnonimo = validarAnonimo(solicitud.data?.anonimo);
		try {
			// La transacción cambia el usuario y el ranking juntos, o ninguno.
			return await baseDatos.runTransaction((transaccion) => cambiar(transaccion, uid, esAnonimo));
		} catch (error) {
			throw convertirError(error, 'cambiarAnonimato');
		}
	},
);

// El valor llega del navegador, así que puede ser cualquier cosa.
function validarAnonimo(valor: unknown): boolean {
	if (typeof valor !== 'boolean') {
		throw new HttpsError('invalid-argument', MENSAJES.anonimatoNoValido);
	}
	return valor;
}

async function cambiar(transaccion: Transaction, uid: string, esAnonimo: boolean): Promise<RespuestaCambiarAnonimato> {
	const ahora = Timestamp.now();
	const referenciaUsuario = baseDatos.doc(`usuarios/${uid}`);
	const usuario = await transaccion.get(referenciaUsuario);
	const ranking = await leerRanking(transaccion, uid, ahora);

	transaccion.update(referenciaUsuario, { anonimo: esAnonimo });
	const visible = { nombre: usuario.get('nombre'), alias: usuario.get('alias'), anonimo: esAnonimo };
	cambiarNombre(transaccion, ranking, visible, ahora);
	return { anonimo: esAnonimo };
}
