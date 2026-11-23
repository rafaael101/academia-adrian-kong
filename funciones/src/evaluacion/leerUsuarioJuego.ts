/**
 * @file leerUsuarioJuego.ts
 * @description Lee los datos de juego de un estudiante y con qué nombre aparece en el ranking.
 * @requerimientos RF-14, RF-15, RF-28, RF-29 | HU-18, HU-19, HU-21, HU-25
 */
import { baseDatos } from '../comun/firestore';

import type { Transaction } from 'firebase-admin/firestore';
import type { UsuarioEstudiante } from '../tipos/juego';

export async function leerUsuarioJuego(transaccion: Transaction, uid: string): Promise<UsuarioEstudiante> {
	const documento = await transaccion.get(baseDatos.doc(`usuarios/${uid}`));
	return {
		nombre: documento.get('nombre'),
		alias: documento.get('alias'),
		anonimo: documento.get('anonimo'),
		akPointsTotal: documento.get('akPointsTotal'),
		nivel: documento.get('nivel'),
		rachaDiaria: documento.get('rachaDiaria'),
		ultimoDiaRespondido: documento.get('ultimoDiaRespondido'),
		rachaAciertos: documento.get('rachaAciertos'),
	};
}
