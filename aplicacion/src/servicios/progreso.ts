/**
 * @file progreso.ts
 * @description Lee el progreso por tema del propio estudiante.
 * @requerimientos RF-17, RI-03 | HU-23
 */
import { collection, getDocsFromServer } from 'firebase/firestore';

import { autenticacion, baseDatos } from './firebase';

import type { QueryDocumentSnapshot } from 'firebase/firestore';
import type { TemaUsuario } from '../tipos/progreso';

/** Regresa los temas con práctica en modo normal. @throws si no hay sesión o si la lectura falla. */
export async function obtenerTemasUsuario(): Promise<TemaUsuario[]> {
	const usuario = autenticacion.currentUser;
	if (usuario === null) {
		throw new Error('No hay sesión para leer el progreso');
	}

	// Sin conexión, getDocs no falla y mostraría el progreso vacío; por eso se lee del servidor.
	const resultado = await getDocsFromServer(collection(baseDatos, 'usuarios', usuario.uid, 'temas'));
	return resultado.docs.map(convertirTema);
}

function convertirTema(documento: QueryDocumentSnapshot): TemaUsuario {
	const campos = documento.data();
	return {
		temaId: documento.id,
		materiaId: campos.materiaId,
		dificultadActual: campos.dificultadActual,
		intentosNormal: campos.intentosNormal,
		aciertosNormal: campos.aciertosNormal,
		akPoints: campos.akPoints,
	};
}
