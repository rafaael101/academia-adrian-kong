/**
 * @file perfil.ts
 * @description Guarda y lee en Firestore el perfil del estudiante con sesión.
 * @requerimientos RF-04, RF-05, RF-49 | HU-03, HU-05
 */
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';

import { autenticacion, baseDatos } from './firebase';

import type { Perfil } from '../tipos/perfil';

/** Crea el perfil una sola vez. @throws si no hay sesión o si las reglas de seguridad rechazan la escritura. */
export async function crearPerfil(semestre: number, areasInteres: string[]): Promise<void> {
	const usuario = autenticacion.currentUser;
	if (usuario === null) {
		throw new Error('No hay sesión para crear el perfil');
	}

	// serverTimestamp pone la hora del servidor; las reglas de seguridad rechazan la hora del navegador.
	const perfil = { semestre, areasInteres, creadoEn: serverTimestamp() };
	await setDoc(doc(baseDatos, 'perfiles', usuario.uid), perfil);
}

/** Lee el semestre del propio perfil. @throws si no hay sesión o si la lectura falla. */
export async function obtenerSemestre(): Promise<number> {
	const usuario = autenticacion.currentUser;
	if (usuario === null) {
		throw new Error('No hay sesión para leer el perfil');
	}

	const documento = await getDoc(doc(baseDatos, 'perfiles', usuario.uid));
	return documento.get('semestre');
}

/** Lee el propio perfil. @throws si no hay sesión o si la lectura falla. */
export async function obtenerPerfil(): Promise<Perfil> {
	const usuario = autenticacion.currentUser;
	if (usuario === null) {
		throw new Error('No hay sesión para leer el perfil');
	}

	const documento = await getDoc(doc(baseDatos, 'perfiles', usuario.uid));
	return { semestre: documento.get('semestre'), areasInteres: documento.get('areasInteres') };
}
