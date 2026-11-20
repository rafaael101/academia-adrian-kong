/**
 * @file useMaterias.ts
 * @description Carga todas las materias y el semestre del estudiante, que decide la pestaña que se abre primero.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { obtenerMaterias } from '../servicios/catalogo';
import { obtenerSemestre } from '../servicios/perfil';
import { useCarga } from './useCarga';

import type { Carga } from './useCarga';
import type { Materia } from '../tipos/catalogo';

interface CatalogoMaterias {
	semestre: number;
	materias: Materia[];
}

export function useMaterias(): Carga<CatalogoMaterias> {
	return useCarga(cargarMaterias);
}

async function cargarMaterias(): Promise<CatalogoMaterias> {
	const semestre = await obtenerSemestre();
	const materias = await obtenerMaterias();
	return { semestre, materias };
}
