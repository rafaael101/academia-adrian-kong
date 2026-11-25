/**
 * @file ordenarMateriasDocente.ts
 * @description Ordena las materias del docente por semestre, con las optativas al final, y dentro de cada semestre
 * por su orden del catálogo, que es alfabético.
 * @requerimientos RF-43 | HU-29
 */
import type { MateriaDocente } from '../tipos/docente';

// Mayor que cualquier semestre, para que las optativas queden al final.
const SEMESTRE_OPTATIVAS = 99;

export function ordenarMateriasDocente(materias: MateriaDocente[]): MateriaDocente[] {
	const ordenadas = [...materias];
	ordenadas.sort((primera, segunda) => {
		const diferenciaSemestre = obtenerSemestre(primera) - obtenerSemestre(segunda);
		if (diferenciaSemestre !== 0) {
			return diferenciaSemestre;
		}
		return primera.materia.orden - segunda.materia.orden;
	});
	return ordenadas;
}

function obtenerSemestre(materiaDocente: MateriaDocente): number {
	if (materiaDocente.materia.semestre === null) {
		return SEMESTRE_OPTATIVAS;
	}
	return materiaDocente.materia.semestre;
}
