/**
 * @file useMateria.ts
 * @description Carga una materia y sus temas. La materia es null si el ID no existe.
 * @requerimientos RF-05, RC-10 | HU-05
 */
import { obtenerMateria, obtenerTemas } from '../servicios/catalogo';
import { useCarga } from './useCarga';

import type { Carga } from './useCarga';
import type { Materia, Tema } from '../tipos/catalogo';

interface DatosMateria {
	materia: Materia | null;
	temas: Tema[];
}

export function useMateria(materiaId: string): Carga<DatosMateria> {
	return useCarga(cargarMateria, materiaId);
}

async function cargarMateria(materiaId: string): Promise<DatosMateria> {
	const materia = await obtenerMateria(materiaId);
	if (materia === null) {
		return { materia: null, temas: [] };
	}
	const temas = await obtenerTemas(materia);
	return { materia, temas };
}
