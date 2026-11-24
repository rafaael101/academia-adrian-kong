import { describe, expect, it } from 'vitest';

import { alternarTema, crearSeleccion, ordenarTemaIds } from './configurarPractica';

import type { Tema } from '../tipos/catalogo';
import type { UltimaPractica } from '../tipos/practica';

function crearTema(id: string, retos: number): Tema {
	return {
		id,
		materiaId: 'bases-datos',
		unidadId: 'bases-datos-u1',
		nombre: id,
		orden: 1,
		retosDisponibles: { teoria: retos, practica: retos },
	};
}

const TEMA_UNO = crearTema('t1', 3);
const TEMA_DOS = crearTema('t2', 3);
const TEMA_TRES = crearTema('t3', 3);
const TEMA_SIN_RETOS = crearTema('t4', 0);
const TEMAS = [TEMA_UNO, TEMA_DOS, TEMA_TRES, TEMA_SIN_RETOS];

describe('alternarTema', () => {
	it('marca un tema con retos', () => {
		expect(alternarTema(TEMAS, [], TEMA_DOS)).toEqual(['t2']);
	});

	it('desmarca un tema ya elegido', () => {
		expect(alternarTema(TEMAS, ['t1', 't2'], TEMA_UNO)).toEqual(['t2']);
	});

	it('no marca un tema sin retos', () => {
		expect(alternarTema(TEMAS, ['t1'], TEMA_SIN_RETOS)).toEqual(['t1']);
	});

	it('deja los temas en el orden de la materia aunque se marquen en otro', () => {
		expect(alternarTema(TEMAS, ['t3'], TEMA_UNO)).toEqual(['t1', 't3']);
	});
});

describe('ordenarTemaIds', () => {
	it('ordena los temas como aparecen en la materia', () => {
		expect(ordenarTemaIds(TEMAS, ['t3', 't1', 't2'])).toEqual(['t1', 't2', 't3']);
	});

	it('quita un tema que no es de la materia', () => {
		expect(ordenarTemaIds(TEMAS, ['otra-materia-t1', 't1'])).toEqual(['t1']);
	});
});

describe('crearSeleccion', () => {
	const practica: UltimaPractica = {
		materiaId: 'bases-datos',
		temaIds: ['t1', 't4'],
		modalidad: 'teoria',
		modo: 'entrenamiento',
	};

	it('sin precarga empieza sin temas, en Práctica y Normal', () => {
		expect(crearSeleccion(TEMAS, null)).toEqual({ temaIds: [], modalidad: 'practica', modo: 'normal' });
	});

	it('precarga la modalidad y el modo, y descarta los temas que ya no tienen retos', () => {
		expect(crearSeleccion(TEMAS, practica)).toEqual({
			temaIds: ['t1'],
			modalidad: 'teoria',
			modo: 'entrenamiento',
		});
	});

	it('si ningún tema precargado tiene retos, queda sin temas', () => {
		expect(crearSeleccion(TEMAS, { ...practica, temaIds: ['t4'] }).temaIds).toEqual([]);
	});
});
