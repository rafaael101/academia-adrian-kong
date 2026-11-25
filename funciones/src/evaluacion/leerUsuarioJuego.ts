/**
 * @file leerUsuarioJuego.ts
 * @description Lee los datos de juego de un estudiante.
 * @requerimientos RF-14, RF-15, RF-28, RF-29 | HU-18, HU-19, HU-21
 */
import { baseDatos } from '../comun/firestore';

import type { Transaction } from 'firebase-admin/firestore';
import type { UsuarioJuego } from '../tipos/juego';

export async function leerUsuarioJuego(transaccion: Transaction, uid: string): Promise<UsuarioJuego> {
	const documento = await transaccion.get(baseDatos.doc(`usuarios/${uid}`));
	return {
		akPointsTotal: documento.get('akPointsTotal'),
		nivel: documento.get('nivel'),
		rachaDiaria: documento.get('rachaDiaria'),
		ultimoDiaRespondido: documento.get('ultimoDiaRespondido'),
		rachaAciertos: documento.get('rachaAciertos'),
	};
}
