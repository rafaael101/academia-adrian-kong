/**
 * @file useUltimaPractica.ts
 * @description Carga la última práctica con los nombres de su materia y sus temas. Es null si no hay ninguna.
 * @requerimientos RF-44 | HU-07
 */
import { obtenerMateria } from '../servicios/catalogo';
import { obtenerNombresTemas, obtenerUltimaPractica } from '../servicios/practica';
import { useCarga } from './useCarga';

import type { Carga } from './useCarga';
import type { Materia } from '../tipos/catalogo';
import type { UltimaPractica } from '../tipos/practica';

export interface ResumenPractica {
	practica: UltimaPractica;
	// null si la materia ya no existe.
	materia: Materia | null;
	nombresTemas: string[];
}

export function useUltimaPractica(): Carga<ResumenPractica | null> {
	return useCarga(cargarUltimaPractica);
}

async function cargarUltimaPractica(): Promise<ResumenPractica | null> {
	const practica = await obtenerUltimaPractica();
	if (practica === null) {
		return null;
	}
	const materia = await obtenerMateria(practica.materiaId);
	const nombresTemas = await obtenerNombresTemas(practica.temaIds);
	return { practica, materia, nombresTemas };
}
