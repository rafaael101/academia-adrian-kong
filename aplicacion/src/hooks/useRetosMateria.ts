/**
 * @file useRetosMateria.ts
 * @description Carga una materia del docente con sus temas y todos sus retos. La materia es null si no existe o no está
 * asignada al docente.
 * @requerimientos RF-43 | HU-29
 */
import { obtenerMateria, obtenerTemas } from '../servicios/catalogo';
import { obtenerMateriaIds, obtenerRetosMateria } from '../servicios/docente';
import { useCarga } from './useCarga';

import type { Carga } from './useCarga';
import type { Materia, Tema } from '../tipos/catalogo';
import type { RetoDocente } from '../tipos/docente';

interface DatosRetosMateria {
	materia: Materia | null;
	temas: Tema[];
	retos: RetoDocente[];
}

const SIN_MATERIA: DatosRetosMateria = { materia: null, temas: [], retos: [] };

export function useRetosMateria(materiaId: string): Carga<DatosRetosMateria> {
	return useCarga(cargarRetosMateria, materiaId);
}

async function cargarRetosMateria(materiaId: string): Promise<DatosRetosMateria> {
	// Un docente sin materias o con otra materia en la dirección no la ve: la pantalla lo lleva a Mis materias.
	const materiaIds = await obtenerMateriaIds();
	if (!materiaIds.includes(materiaId)) {
		return SIN_MATERIA;
	}
	const materia = await obtenerMateria(materiaId);
	if (materia === null) {
		return SIN_MATERIA;
	}
	// Los temas y los retos se piden en paralelo; los conteos y el filtro se calculan con esta lista.
	const [temas, retos] = await Promise.all([obtenerTemas(materia), obtenerRetosMateria(materiaId)]);
	return { materia, temas, retos };
}
