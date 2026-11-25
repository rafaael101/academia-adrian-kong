/**
 * @file useDatosJuego.ts
 * @description Carga los datos de juego del estudiante para la barra superior y para Inicio.
 * @requerimientos RF-14, RF-15, RI-06 | HU-18, HU-19
 */
import { obtenerDatosJuego } from '../servicios/juego';
import { useCarga } from './useCarga';

import type { DatosJuego } from '../tipos/juego';
import type { Carga } from './useCarga';

export function useDatosJuego(): Carga<DatosJuego> {
	return useCarga(obtenerDatosJuego);
}
