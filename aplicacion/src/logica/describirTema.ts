/**
 * @file describirTema.ts
 * @description Describe el progreso de un tema para mostrarlo.
 * @requerimientos RF-17 | HU-23
 */
import { INTENTOS_PARA_PORCENTAJE } from '../constantes/reglasJuego';
import { calcularPorcentaje } from './calcularPorcentaje';

import type { DescripcionTema, TemaUsuario } from '../tipos/progreso';

export function describirTema(tema: TemaUsuario): DescripcionTema {
	return {
		dificultad: tema.dificultadActual,
		porcentaje: calcularPorcentaje(tema.aciertosNormal, tema.intentosNormal),
		faltan: Math.max(0, INTENTOS_PARA_PORCENTAJE - tema.intentosNormal),
		retos: tema.intentosNormal,
	};
}
