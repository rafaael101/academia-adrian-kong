/**
 * @file convertirReto.ts
 * @description Convierte un documento de la colección retos en un Reto.
 * @requerimientos RF-08 | HU-08
 */
import type { DocumentSnapshot } from 'firebase-admin/firestore';
import type { Reto } from '../tipos/reto';

export function convertirReto(documento: DocumentSnapshot): Reto {
	return {
		id: documento.id,
		temaId: documento.get('temaId'),
		materiaId: documento.get('materiaId'),
		enunciado: documento.get('enunciado'),
		fragmentoCodigo: documento.get('fragmentoCodigo'),
		opciones: documento.get('opciones'),
		formato: documento.get('formato'),
		modalidad: documento.get('modalidad'),
		dificultad: documento.get('dificultad'),
		tiempoEstimadoSeg: documento.get('tiempoEstimadoSeg'),
		estado: documento.get('estado'),
		indiceCorrecto: documento.get('indiceCorrecto'),
		argumentacion: documento.get('argumentacion'),
		concepto: documento.get('concepto'),
	};
}
