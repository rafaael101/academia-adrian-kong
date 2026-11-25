import { describe, expect, it } from 'vitest';

import { ordenarMateriasDocente } from './ordenarMateriasDocente';

import type { MateriaDocente } from '../tipos/docente';

function crearMateria(id: string, semestre: number | null, orden: number): MateriaDocente {
	const materia = {
		id,
		nombre: id,
		semestre,
		optativa: semestre === null,
		areaId: 'calidad-pruebas',
		unidades: [],
		totalTemas: 1,
		orden,
	};
	return { materia, conteo: { total: 0, revisados: 0, sinRevisar: 0 } };
}

describe('ordenarMateriasDocente', () => {
	it('ordena por semestre, después por orden, y deja las optativas al final', () => {
		const materias = [
			crearMateria('optativa', null, 1),
			crearMateria('quinto-b', 5, 2),
			crearMateria('cuarto', 4, 3),
			crearMateria('quinto-a', 5, 1),
		];
		const ids = ordenarMateriasDocente(materias).map((materiaDocente) => materiaDocente.materia.id);
		expect(ids).toEqual(['cuarto', 'quinto-a', 'quinto-b', 'optativa']);
	});

	it('no cambia la lista que recibe', () => {
		const materias = [crearMateria('quinto', 5, 1), crearMateria('cuarto', 4, 1)];
		ordenarMateriasDocente(materias);
		expect(materias[0].materia.id).toBe('quinto');
	});
});
