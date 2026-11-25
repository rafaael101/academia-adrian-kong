/**
 * @file juego.ts
 * @description Lee los datos de juego del propio estudiante.
 * @requerimientos RF-14, RF-15, RF-28, RF-29, RI-03 | HU-18, HU-19, HU-21
 */
import { doc, getDocFromServer } from 'firebase/firestore';

import { autenticacion, baseDatos } from './firebase';

import type { DatosJuego } from '../tipos/juego';

/** @throws si no hay sesión o si la lectura falla. */
export async function obtenerDatosJuego(): Promise<DatosJuego> {
	const usuario = autenticacion.currentUser;
	if (usuario === null) {
		throw new Error('No hay sesión para leer los datos de juego');
	}

	// Sin conexión, getDoc mostraría los datos que ya tenía en memoria en lugar del botón para reintentar.
	const documento = await getDocFromServer(doc(baseDatos, 'usuarios', usuario.uid));
	return {
		akPointsTotal: documento.get('akPointsTotal'),
		nivel: documento.get('nivel'),
		rachaDiaria: documento.get('rachaDiaria'),
		ultimoDiaRespondido: documento.get('ultimoDiaRespondido'),
		rachaAciertos: documento.get('rachaAciertos'),
	};
}
