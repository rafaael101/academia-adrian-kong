/**
 * @file sumarProgreso.ts
 * @description Suma el progreso de varios temas, solo para mostrarlo.
 * @requerimientos RF-17 | HU-23
 */
import { calcularPorcentaje } from './calcularPorcentaje';

import type { ResumenProgreso, TemaUsuario } from '../tipos/progreso';

export function sumarProgreso(temas: TemaUsuario[], totalTemas: number): ResumenProgreso {
	let akPoints = 0;
	let temasDificil = 0;
	let intentos = 0;
	let aciertos = 0;
	for (const tema of temas) {
		akPoints += tema.akPoints;
		intentos += tema.intentosNormal;
		aciertos += tema.aciertosNormal;
		if (tema.dificultadActual === 'dificil') {
			temasDificil += 1;
		}
	}
	const porcentaje = calcularPorcentaje(aciertos, intentos);
	return { akPoints, temasDificil, totalTemas, temasPracticados: temas.length, intentos, porcentaje };
}
