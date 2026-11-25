/**
 * @file useRanking.ts
 * @description Carga el ranking de la semana para su pantalla y para el extracto de Inicio.
 * @requerimientos RF-27 | HU-25
 */
import { consultarPosicionRanking, obtenerParticipacion, obtenerTop } from '../servicios/ranking';
import { useCarga } from './useCarga';

import type { RankingSemanal } from '../tipos/ranking';
import type { Carga } from './useCarga';

export function useRanking(): Carga<RankingSemanal> {
	return useCarga(cargarRanking);
}

async function cargarRanking(): Promise<RankingSemanal> {
	const posicion = await consultarPosicionRanking();
	// La semana la indica el Servidor, no el reloj del navegador.
	const top = await obtenerTop(posicion.semanaId);
	const participacion = await obtenerParticipacion();
	return { posicion, top, participacion };
}
