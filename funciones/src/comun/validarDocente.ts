/**
 * @file validarDocente.ts
 * @description Revisa que quien llama a una función sea un docente con sesión de Google.
 * @requerimientos RF-18, RNF-02, RI-04 | HU-29
 */
import { HttpsError } from 'firebase-functions/https';

import { MENSAJES } from '../constantes/mensajes';
import { esCuentaPermitida } from '../reglas-negocio/esCuentaPermitida';

import type { CallableRequest } from 'firebase-functions/https';

interface Docente {
	uid: string;
	// En minúsculas, como el ID de su entrada en docentesAutorizados.
	correo: string;
}

/** @throws unauthenticated sin sesión y permission-denied si no es docente. */
export function validarDocente(solicitud: CallableRequest): Docente {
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
	if (token.rol !== 'docente') {
		throw new HttpsError('permission-denied', MENSAJES.soloDocentes);
	}
	return { uid, correo: token.email.toLowerCase() };
}
