/**
 * @file ordenarMateriasProgreso.ts
 * @description Ordena las materias que se muestran en Progreso: las del semestre y después las demás con práctica.
 * @requerimientos RF-17 | HU-23
 */
import type { Materia } from '../tipos/catalogo';
import type { TemaUsuario } from '../tipos/progreso';

// Mayor que cualquier semestre, para que las optativas queden al final.
const SEMESTRE_OPTATIVAS = 99;

/** Las materias ya vienen en el orden del catálogo. */
export function ordenarMateriasProgreso(materias: Materia[], semestre: number, temas: TemaUsuario[]): Materia[] {
	const delSemestre = materias.filter((materia) => materia.semestre === semestre);
	const otras: Materia[] = [];
	for (const materia of materias) {
		const tienePractica = temas.some((tema) => tema.materiaId === materia.id);
		if (tienePractica && materia.semestre !== semestre) {
			otras.push(materia);
		}
	}
	otras.sort((primera, segunda) => obtenerSemestre(primera) - obtenerSemestre(segunda));
	return [...delSemestre, ...otras];
}

function obtenerSemestre(materia: Materia): number {
	if (materia.semestre === null) {
		return SEMESTRE_OPTATIVAS;
	}
	return materia.semestre;
}
