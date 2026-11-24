/**
 * @file convertirError.ts
 * @description Convierte una falla inesperada en el error internal que recibe el navegador.
 * @requerimientos RI-04, RNF-05 | HU-08
 */
import { logger } from 'firebase-functions';
import { HttpsError } from 'firebase-functions/https';

import { MENSAJES } from '../constantes/mensajes';

export function convertirError(error: unknown, nombreFuncion: string): HttpsError {
	if (error instanceof HttpsError) {
		return error;
	}
	// RNF-05: solo se registra el tipo del error, porque su mensaje podría incluir el uid.
	const tipoError = error instanceof Error ? error.name : typeof error;
	logger.error(`Falló ${nombreFuncion}`, { tipoError });
	return new HttpsError('internal', MENSAJES.fallaInterna);
}
