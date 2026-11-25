/**
 * @file useMisMaterias.ts
 * @description Carga las materias asignadas al docente con los conteos de sus retos, ya ordenadas.
 * @requerimientos RF-43 | HU-29
 */
import { ordenarMateriasDocente } from '../logica/ordenarMateriasDocente';
import { obtenerMateria } from '../servicios/catalogo';
import { contarRetosMateria, obtenerMateriaIds } from '../servicios/docente';
import { useCarga } from './useCarga';

import type { Carga } from './useCarga';
import type { MateriaDocente } from '../tipos/docente';

export function useMisMaterias(): Carga<MateriaDocente[]> {
	return useCarga(cargarMisMaterias);
}

async function cargarMisMaterias(): Promise<MateriaDocente[]> {
	const materiaIds = await obtenerMateriaIds();
	// Las materias se cargan en paralelo para no esperar una por una.
	const cargadas = await Promise.all(materiaIds.map(cargarMateria));

	// Una materia de la lista que no existe en el catálogo no se muestra.
	const materias: MateriaDocente[] = [];
	for (const materia of cargadas) {
		if (materia !== null) {
			materias.push(materia);
		}
	}
	return ordenarMateriasDocente(materias);
}

async function cargarMateria(materiaId: string): Promise<MateriaDocente | null> {
	// La materia y sus conteos se piden en paralelo.
	const [materia, conteo] = await Promise.all([obtenerMateria(materiaId), contarRetosMateria(materiaId)]);
	if (materia === null) {
		return null;
	}
	return { materia, conteo };
}
