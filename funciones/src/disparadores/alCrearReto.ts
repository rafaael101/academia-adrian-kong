/**
 * @file alCrearReto.ts
 * @description Suma 1 a los retos disponibles del tema cada vez que se crea un reto.
 * @requerimientos RF-05, RF-08 | HU-05, HU-08
 */
import { FieldValue } from 'firebase-admin/firestore';
import { onDocumentCreated } from 'firebase-functions/firestore';

import { baseDatos } from '../comun/firestore';
import { REGION_FUNCIONES } from '../constantes/region';

export const alCrearReto = onDocumentCreated(
	{ document: 'retos/{retoId}', region: REGION_FUNCIONES },
	async (evento) => {
		// El tipo de la librería permite undefined, aunque al crear un documento siempre hay datos.
		if (evento.data === undefined) {
			return;
		}
		const temaId: string = evento.data.get('temaId');
		const modalidad: string = evento.data.get('modalidad');

		// El incremento es atómico: varios retos creados a la vez no se pisan.
		const campo = `retosDisponibles.${modalidad}`;
		await baseDatos.doc(`temas/${temaId}`).update(campo, FieldValue.increment(1));
	},
);
