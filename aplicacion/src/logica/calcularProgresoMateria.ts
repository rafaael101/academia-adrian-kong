/**
 * @file calcularProgresoMateria.ts
 * @description Calcula el progreso de una materia, solo para mostrarlo.
 * @requerimientos RF-17 | HU-23
 */
import { sumarProgreso } from './sumarProgreso';

import type { Materia } from '../tipos/catalogo';
import type { ResumenProgreso, TemaUsuario } from '../tipos/progreso';

export function calcularProgresoMateria(temas: TemaUsuario[], materia: Materia): ResumenProgreso {
	const temasMateria = temas.filter((tema) => tema.materiaId === materia.id);
	return sumarProgreso(temasMateria, materia.totalTemas);
}
