/**
 * @file convertirEntrega.ts
 * @description Convierte un documento de la colección entregas en una Entrega.
 * @requerimientos RF-09 | HU-09
 */
import type { DocumentSnapshot } from 'firebase-admin/firestore';
import type { Entrega } from '../tipos/reto';

export function convertirEntrega(documento: DocumentSnapshot): Entrega {
	return {
		id: documento.id,
		uid: documento.get('uid'),
		retoId: documento.get('retoId'),
		temaId: documento.get('temaId'),
		materiaId: documento.get('materiaId'),
		modo: documento.get('modo'),
		modalidad: documento.get('modalidad'),
		dificultad: documento.get('dificultad'),
		tiempoLimiteSeg: documento.get('tiempoLimiteSeg'),
		horaEntrega: documento.get('horaEntrega'),
		venceEn: documento.get('venceEn'),
		intentoRegistrado: documento.get('intentoRegistrado'),
		// Las entregas anteriores a este campo no lo traen y cuentan como no repetidas.
		repetido: documento.get('repetido') === true,
	};
}
