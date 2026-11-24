/**
 * @file perfil.ts
 * @description Guarda en Firestore el perfil inicial del estudiante con sesión.
 * @requerimientos RF-04, RF-49 | HU-03
 */
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';

import { autenticacion, baseDatos } from './firebase';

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
