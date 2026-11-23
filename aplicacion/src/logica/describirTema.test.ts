import { describe, expect, it } from 'vitest';

import { describirTema } from './describirTema';

import type { TemaUsuario } from '../tipos/progreso';

function crearTema(intentosNormal: number, aciertosNormal: number): TemaUsuario {
	return {
		temaId: 'tema',
		materiaId: 'materia',
		dificultadActual: 'media',
		intentosNormal,
		aciertosNormal,
		akPoints: 0,
	};
}

describe('describirTema', () => {
	it('con 0 intentos faltan 5 retos', () => {
		expect(describirTema(crearTema(0, 0))).toEqual({ dificultad: 'media', porcentaje: null, faltan: 5, retos: 0 });
	});

	it('con 4 intentos falta 1 reto', () => {
		expect(describirTema(crearTema(4, 3))).toEqual({ dificultad: 'media', porcentaje: null, faltan: 1, retos: 4 });
	});

	it('con 5 intentos muestra el porcentaje', () => {
		expect(describirTema(crearTema(5, 3))).toEqual({ dificultad: 'media', porcentaje: 60, faltan: 0, retos: 5 });
	});

	it('redondea el porcentaje', () => {
		expect(describirTema(crearTema(6, 4)).porcentaje).toBe(67);
	});
});
