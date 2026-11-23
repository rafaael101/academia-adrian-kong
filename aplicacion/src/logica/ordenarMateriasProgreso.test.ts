import { describe, expect, it } from 'vitest';

import { ordenarMateriasProgreso } from './ordenarMateriasProgreso';

import type { Materia } from '../tipos/catalogo';
import type { TemaUsuario } from '../tipos/progreso';

function crearMateria(id: string, semestre: number | null, areaId: string, totalTemas: number): Materia {
	return { id, nombre: id, semestre, optativa: semestre === null, areaId, unidades: [], totalTemas, orden: 1 };
}

function crearTema(temaId: string, materiaId: string, intentosNormal: number, aciertosNormal: number): TemaUsuario {
	return { temaId, materiaId, dificultadActual: 'media', intentosNormal, aciertosNormal, akPoints: 40 };
}

const MATERIAS = [
	crearMateria('optativa', null, 'area', 10),
	crearMateria('quinto-a', 5, 'area', 10),
	crearMateria('septimo', 7, 'area', 10),
	crearMateria('tercero', 3, 'area', 10),
	crearMateria('quinto-b', 5, 'area', 10),
];

function obtenerIds(temas: TemaUsuario[]): string[] {
	return ordenarMateriasProgreso(MATERIAS, 5, temas).map((materia) => materia.id);
}

describe('ordenarMateriasProgreso', () => {
	it('sin práctica solo salen las del semestre', () => {
		expect(obtenerIds([])).toEqual(['quinto-a', 'quinto-b']);
	});

	it('después van las de otros semestres con práctica y al final las optativas', () => {
		const temas = [
			crearTema('t1', 'optativa', 1, 1),
			crearTema('t2', 'septimo', 1, 1),
			crearTema('t3', 'tercero', 1, 1),
			crearTema('t4', 'quinto-b', 1, 1),
		];
		expect(obtenerIds(temas)).toEqual(['quinto-a', 'quinto-b', 'tercero', 'septimo', 'optativa']);
	});
});
