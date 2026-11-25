/**
 * @file useProgreso.ts
 * @description Carga los datos de la pantalla Progreso.
 * @requerimientos RF-17 | HU-23
 */
import { ordenarMateriasProgreso } from '../logica/ordenarMateriasProgreso';
import { obtenerMaterias, obtenerTemas } from '../servicios/catalogo';
import { obtenerPerfil } from '../servicios/perfil';
import { obtenerTemasUsuario } from '../servicios/progreso';
import { useCarga } from './useCarga';

import type { Materia, Tema } from '../tipos/catalogo';
import type { Perfil } from '../tipos/perfil';
import type { TemaUsuario } from '../tipos/progreso';
import type { Carga } from './useCarga';

export interface DatosProgreso {
	perfil: Perfil;
	materias: Materia[];
	// Las que se muestran en la pestaña por tema, en su orden.
	materiasPorTema: Materia[];
	temasUsuario: TemaUsuario[];
	// Temas de las materias con práctica, en el orden de cada materia.
	temas: Tema[];
}

export function useProgreso(): Carga<DatosProgreso> {
	return useCarga(cargarProgreso);
}

async function cargarProgreso(): Promise<DatosProgreso> {
	const perfil = await obtenerPerfil();
	const materias = await obtenerMaterias();
	const temasUsuario = await obtenerTemasUsuario();
	const materiasPorTema = ordenarMateriasProgreso(materias, perfil.semestre, temasUsuario);

	const temas: Tema[] = [];
	for (const materia of materiasPorTema) {
		const tienePractica = temasUsuario.some((tema) => tema.materiaId === materia.id);
		if (tienePractica) {
			temas.push(...(await obtenerTemas(materia)));
		}
	}
	return { perfil, materias, materiasPorTema, temasUsuario, temas };
}
