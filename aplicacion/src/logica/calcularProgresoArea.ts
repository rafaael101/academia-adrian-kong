/**
 * @file calcularProgresoArea.ts
 * @description Calcula el progreso de un área con todas sus materias, solo para mostrarlo.
 * @requerimientos RF-17 | HU-23
 */
import { sumarProgreso } from './sumarProgreso';

import type { Materia } from '../tipos/catalogo';
import type { ResumenProgreso, TemaUsuario } from '../tipos/progreso';

export function calcularProgresoArea(temas: TemaUsuario[], materias: Materia[], areaId: string): ResumenProgreso {
	const temasArea: TemaUsuario[] = [];
	let totalTemas = 0;
	for (const materia of materias) {
		if (materia.areaId === areaId) {
			temasArea.push(...temas.filter((tema) => tema.materiaId === materia.id));
			totalTemas += materia.totalTemas;
		}
	}
	return sumarProgreso(temasArea, totalTemas);
}
