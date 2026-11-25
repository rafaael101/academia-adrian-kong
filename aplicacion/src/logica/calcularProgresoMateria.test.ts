import { describe, expect, it } from 'vitest';

import { calcularProgresoMateria } from './calcularProgresoMateria';

import type { Materia } from '../tipos/catalogo';
import type { TemaUsuario } from '../tipos/progreso';

function crearMateria(id: string, semestre: number | null, areaId: string, totalTemas: number): Materia {
	return { id, nombre: id, semestre, optativa: semestre === null, areaId, unidades: [], totalTemas, orden: 1 };
}

function crearTema(temaId: string, materiaId: string, intentosNormal: number, aciertosNormal: number): TemaUsuario {
	return { temaId, materiaId, dificultadActual: 'media', intentosNormal, aciertosNormal, akPoints: 40 };
}

const MATERIA = crearMateria('bases-datos', 5, 'area', 21);

describe('calcularProgresoMateria', () => {
	it('suma los temas de la materia y no los de otra', () => {
		const temas = [
			crearTema('t1', 'bases-datos', 3, 2),
			crearTema('t2', 'bases-datos', 3, 2),
			crearTema('t3', 'otra', 9, 9),
		];
		expect(calcularProgresoMateria(temas, MATERIA)).toEqual({
			akPoints: 80,
			temasDificil: 0,
			totalTemas: 21,
			temasPracticados: 2,
			intentos: 6,
			porcentaje: 67,
		});
	});

	it('los temas en difícil cuentan solo la dificultad difícil', () => {
		const temas: TemaUsuario[] = [
			{ ...crearTema('t1', 'bases-datos', 5, 4), dificultadActual: 'dificil' },
			{ ...crearTema('t2', 'bases-datos', 5, 1), dificultadActual: 'facil' },
			crearTema('t3', 'bases-datos', 5, 3),
		];
		expect(calcularProgresoMateria(temas, MATERIA).temasDificil).toBe(1);
	});

	it('una materia sin práctica queda en 0 y sin porcentaje', () => {
		expect(calcularProgresoMateria([crearTema('t3', 'otra', 9, 9)], MATERIA)).toEqual({
			akPoints: 0,
			temasDificil: 0,
			totalTemas: 21,
			temasPracticados: 0,
			intentos: 0,
			porcentaje: null,
		});
	});
});
