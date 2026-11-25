/**
 * @file useMateria.ts
 * @description Carga una materia, sus temas y, si se pide precargar, la última práctica. La materia es null si el ID
 * no existe.
 * @requerimientos RF-05, RF-44, RC-10 | HU-05, HU-07
 */
import { obtenerMateria, obtenerTemas } from '../servicios/catalogo';
import { obtenerUltimaPractica } from '../servicios/practica';
import { obtenerTemasUsuario } from '../servicios/progreso';
import { useCarga } from './useCarga';

import type { Carga } from './useCarga';
import type { Materia, Tema } from '../tipos/catalogo';
import type { UltimaPractica } from '../tipos/practica';
import type { TemaUsuario } from '../tipos/progreso';

interface DatosMateria {
	materia: Materia | null;
	temas: Tema[];
	practica: UltimaPractica | null;
	temasUsuario: TemaUsuario[];
}

export function useMateria(materiaId: string, debePrecargar: boolean): Carga<DatosMateria> {
	return useCarga(debePrecargar ? cargarConPractica : cargarMateria, materiaId);
}

async function cargarMateria(materiaId: string): Promise<DatosMateria> {
	const materia = await obtenerMateria(materiaId);
	if (materia === null) {
		return { materia: null, temas: [], practica: null, temasUsuario: [] };
	}
	const temas = await obtenerTemas(materia);
	const temasUsuario = await obtenerTemasUsuario();
	return { materia, temas, practica: null, temasUsuario };
}

async function cargarConPractica(materiaId: string): Promise<DatosMateria> {
	const datosMateria = await cargarMateria(materiaId);
	const practica = await obtenerUltimaPractica();
	return { ...datosMateria, practica };
}
