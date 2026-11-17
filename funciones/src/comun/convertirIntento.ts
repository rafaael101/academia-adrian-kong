/**
 * @file convertirIntento.ts
 * @description Convierte un documento de la colección intentos en un Intento.
 * @requerimientos RF-50 | HU-09
 */
import type { DocumentSnapshot } from 'firebase-admin/firestore';
import type { Intento } from '../tipos/intento';

export function convertirIntento(documento: DocumentSnapshot): Intento {
	return {
		retoId: documento.get('retoId'),
		temaId: documento.get('temaId'),
		materiaId: documento.get('materiaId'),
		modo: documento.get('modo'),
		modalidad: documento.get('modalidad'),
		dificultad: documento.get('dificultad'),
		opcionElegida: documento.get('opcionElegida'),
		resultado: documento.get('resultado'),
		tiempoEmpleadoSeg: documento.get('tiempoEmpleadoSeg'),
		akPoints: documento.get('akPoints'),
		concepto: documento.get('concepto'),
		creadoEn: documento.get('creadoEn'),
	};
}
