import { describe, expect, it } from 'vitest';

import { calcularProgresoArea } from './calcularProgresoArea';

import type { Materia } from '../tipos/catalogo';
import type { TemaUsuario } from '../tipos/progreso';

function crearMateria(id: string, semestre: number | null, areaId: string, totalTemas: number): Materia {
	return { id, nombre: id, semestre, optativa: semestre === null, areaId, unidades: [], totalTemas, orden: 1 };
}

function crearTema(temaId: string, materiaId: string, intentosNormal: number, aciertosNormal: number): TemaUsuario {
	return { temaId, materiaId, dificultadActual: 'media', intentosNormal, aciertosNormal, akPoints: 40 };
}

const MATERIAS = [
	crearMateria('uno', 5, 'area-a', 10),
	crearMateria('dos', 6, 'area-a', 15),
	crearMateria('tres', 5, 'area-b', 20),
];

describe('calcularProgresoArea', () => {
	it('suma las dos materias del área', () => {
		const temas = [crearTema('t1', 'uno', 2, 1), crearTema('t2', 'dos', 3, 2), crearTema('t3', 'tres', 9, 9)];
		expect(calcularProgresoArea(temas, MATERIAS, 'area-a')).toEqual({
			akPoints: 80,
			temasDificil: 0,
			totalTemas: 25,
			temasPracticados: 2,
			intentos: 5,
			porcentaje: 60,
		});
	});

	it('con menos de 5 intentos en el área no hay porcentaje', () => {
		const progreso = calcularProgresoArea([crearTema('t1', 'uno', 4, 4)], MATERIAS, 'area-a');
		expect(progreso.akPoints).toBe(40);
		expect(progreso.porcentaje).toBeNull();
	});

	it('una materia sin práctica no suma', () => {
		const progreso = calcularProgresoArea([crearTema('t1', 'uno', 5, 5)], MATERIAS, 'area-b');
		expect(progreso.akPoints).toBe(0);
		expect(progreso.temasPracticados).toBe(0);
	});
});
