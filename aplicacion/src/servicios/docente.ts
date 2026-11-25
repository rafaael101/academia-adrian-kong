/**
 * @file docente.ts
 * @description Lee de Firestore las materias asignadas al docente y los retos de esas materias, y llama al Servidor para
 * guardar la edición de un reto.
 * @requerimientos RF-18, RF-43, RF-56, RI-03, RI-04 | HU-29
 */
import { FirebaseError } from 'firebase/app';
import {
	collection,
	doc,
	getCountFromServer,
	getDocFromServer,
	getDocsFromServer,
	query,
	where,
} from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';

import { autenticacion, baseDatos, funciones } from './firebase';

import type { DocumentSnapshot } from 'firebase/firestore';
import type { ConteoRetos, RetoDocente, SolicitudGuardarEdicionReto } from '../tipos/docente';

// Las lecturas usan las versiones FromServer porque, sin conexión, las normales regresan lo que había en memoria y la
// pantalla no mostraría su error.

/** Regresa los IDs de las materias asignadas; una lista vacía si el docente no tiene. */
export async function obtenerMateriaIds(): Promise<string[]> {
	const usuario = autenticacion.currentUser;
	if (usuario === null || usuario.email === null) {
		throw new Error('No hay sesión para leer las materias del docente');
	}

	// El ID es el correo en minúsculas.
	const documento = await getDocFromServer(doc(baseDatos, 'docentesAutorizados', usuario.email.toLowerCase()));
	if (!documento.exists()) {
		return [];
	}
	return documento.data().materiaIds;
}

export async function contarRetosMateria(materiaId: string): Promise<ConteoRetos> {
	const retos = collection(baseDatos, 'retos');
	// Las tres consultas se piden en paralelo para no esperar una por una.
	const [total, revisados, sinRevisar] = await Promise.all([
		getCountFromServer(query(retos, where('materiaId', '==', materiaId))),
		getCountFromServer(query(retos, where('materiaId', '==', materiaId), where('estado', '==', 'revisado'))),
		getCountFromServer(query(retos, where('materiaId', '==', materiaId), where('estado', '==', 'sin_revisar'))),
	]);
	return { total: total.data().count, revisados: revisados.data().count, sinRevisar: sinRevisar.data().count };
}

export async function obtenerRetosMateria(materiaId: string): Promise<RetoDocente[]> {
	// RNF-02: Las reglas solo dejan consultar los retos filtrando por una materia asignada al docente.
	const consulta = query(collection(baseDatos, 'retos'), where('materiaId', '==', materiaId));
	const resultado = await getDocsFromServer(consulta);
	return resultado.docs.map(convertirReto);
}

/** Regresa null si el reto no existe o es de una materia que el docente no tiene asignada. */
export async function obtenerRetoDocente(retoId: string): Promise<RetoDocente | null> {
	try {
		const documento = await getDocFromServer(doc(baseDatos, 'retos', retoId));
		return convertirReto(documento);
	} catch (error) {
		// Las reglas niegan los dos casos, así que el rechazo significa que el reto no le corresponde. Cualquier otro
		// error sube a la pantalla.
		if (error instanceof FirebaseError && error.code === 'permission-denied') {
			return null;
		}
		throw error;
	}
}

export async function guardarEdicionReto(solicitud: SolicitudGuardarEdicionReto): Promise<void> {
	const llamada = httpsCallable<SolicitudGuardarEdicionReto, void>(funciones, 'guardarEdicionReto');
	await llamada(solicitud);
}

// El contexto laboral llega en el documento, pero no se convierte porque Editar reto no lo muestra.
function convertirReto(documento: DocumentSnapshot): RetoDocente {
	return {
		id: documento.id,
		materiaId: documento.get('materiaId'),
		unidadId: documento.get('unidadId'),
		temaId: documento.get('temaId'),
		formato: documento.get('formato'),
		modalidad: documento.get('modalidad'),
		dificultad: documento.get('dificultad'),
		tiempoEstimadoSeg: documento.get('tiempoEstimadoSeg'),
		enunciado: documento.get('enunciado'),
		fragmentoCodigo: documento.get('fragmentoCodigo'),
		opciones: documento.get('opciones'),
		indiceCorrecto: documento.get('indiceCorrecto'),
		argumentacion: documento.get('argumentacion'),
		concepto: documento.get('concepto'),
		estado: documento.get('estado'),
	};
}
