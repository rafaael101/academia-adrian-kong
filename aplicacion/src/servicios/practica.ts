/**
 * @file practica.ts
 * @description Lee y guarda en Firestore la última práctica del estudiante con sesión.
 * @requerimientos RF-06, RF-44 | HU-06, HU-07
 */
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';

import { autenticacion, baseDatos } from './firebase';

import type { DocumentReference } from 'firebase/firestore';
import type { UltimaPractica } from '../tipos/practica';

/** Regresa null si el estudiante todavía no ha practicado. */
export async function obtenerUltimaPractica(): Promise<UltimaPractica | null> {
	const documento = await getDoc(obtenerReferencia());
	if (!documento.exists()) {
		return null;
	}

	const campos = documento.data();
	return {
		materiaId: campos.materiaId,
		temaIds: campos.temaIds,
		modalidad: campos.modalidad,
		modo: campos.modo,
	};
}

/** Sobrescribe la última práctica. @throws si no hay sesión o si las reglas de seguridad rechazan la escritura. */
export async function guardarUltimaPractica(practica: UltimaPractica): Promise<void> {
	// serverTimestamp pone la hora del servidor; las reglas de seguridad rechazan la hora del navegador.
	await setDoc(obtenerReferencia(), { ...practica, actualizadoEn: serverTimestamp() });
}

/** Regresa los nombres en el mismo orden de los IDs. Un tema que ya no existe se omite. */
export async function obtenerNombresTemas(temaIds: string[]): Promise<string[]> {
	const nombres: string[] = [];
	for (const temaId of temaIds) {
		const documento = await getDoc(doc(baseDatos, 'temas', temaId));
		if (documento.exists()) {
			nombres.push(documento.get('nombre'));
		}
	}
	return nombres;
}

function obtenerReferencia(): DocumentReference {
	const usuario = autenticacion.currentUser;
	if (usuario === null) {
		throw new Error('No hay sesión para la última práctica');
	}
	return doc(baseDatos, 'ultimasPracticas', usuario.uid);
}
