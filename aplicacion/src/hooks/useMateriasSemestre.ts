/**
 * @file useMateriasSemestre.ts
 * @description Carga el semestre del estudiante y las materias de ese semestre.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { obtenerMateriasSemestre } from '../servicios/catalogo';
import { obtenerSemestre } from '../servicios/perfil';
import { useCarga } from './useCarga';

import type { Carga } from './useCarga';
import type { Materia } from '../tipos/catalogo';

interface MateriasSemestre {
	semestre: number;
	materias: Materia[];
}

export function useMateriasSemestre(): Carga<MateriasSemestre> {
	return useCarga(cargarMateriasSemestre);
}

async function cargarMateriasSemestre(): Promise<MateriasSemestre> {
	const semestre = await obtenerSemestre();
	const materias = await obtenerMateriasSemestre(semestre);
	return { semestre, materias };
}
