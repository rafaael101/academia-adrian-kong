/**
 * @file validarEstudiante.ts
 * @description Revisa que quien llama a una función sea un estudiante con sesión de Google.
 * @requerimientos RNF-02, RI-04 | HU-08
 */
import { HttpsError } from 'firebase-functions/https';

import { MENSAJES } from '../constantes/mensajes';
import { esCuentaPermitida } from '../reglas-negocio/esCuentaPermitida';

import type { CallableRequest } from 'firebase-functions/https';

/** Regresa el uid del token. @throws unauthenticated sin sesión y permission-denied si no es estudiante. */
export function validarEstudiante(solicitud: CallableRequest): string {
	if (solicitud.auth === undefined) {
		throw new HttpsError('unauthenticated', MENSAJES.sinSesion);
	}

	const { uid, token } = solicitud.auth;
	const estaVerificado = token.email_verified === true;
	const proveedor = token.firebase.sign_in_provider;
	if (token.email === undefined || !esCuentaPermitida(token.email, estaVerificado, proveedor)) {
		throw new HttpsError('permission-denied', MENSAJES.dominioRechazado);
	}
	// RNF-02: El rol viene del custom claim, que solo escribe el Servidor.
	if (token.rol !== 'estudiante') {
		throw new HttpsError('permission-denied', MENSAJES.soloEstudiantes);
	}
	return uid;
}
