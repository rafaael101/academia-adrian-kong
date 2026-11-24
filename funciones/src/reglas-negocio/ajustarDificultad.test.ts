import { describe, expect, it } from 'vitest';

import { DIFICULTAD_INICIAL } from '../constantes/reglasJuego';

import { ajustarDificultad } from './ajustarDificultad';

describe('ajustarDificultad', () => {
	it('el primer bloque de un tema es de dificultad media', () => {
		expect(DIFICULTAD_INICIAL).toBe('media');
	});

	it('con 4 o 5 aciertos sube un grado', () => {
		expect(ajustarDificultad('facil', 4)).toBe('media');
		expect(ajustarDificultad('media', 4)).toBe('dificil');
		expect(ajustarDificultad('media', 5)).toBe('dificil');
	});

	it('con 2 aciertos o menos baja un grado', () => {
		expect(ajustarDificultad('dificil', 2)).toBe('media');
		expect(ajustarDificultad('media', 2)).toBe('facil');
		expect(ajustarDificultad('media', 0)).toBe('facil');
	});

	it('con 3 aciertos se mantiene', () => {
		expect(ajustarDificultad('facil', 3)).toBe('facil');
		expect(ajustarDificultad('media', 3)).toBe('media');
		expect(ajustarDificultad('dificil', 3)).toBe('dificil');
	});

	it('no sube de difícil ni baja de fácil', () => {
		expect(ajustarDificultad('dificil', 5)).toBe('dificil');
		expect(ajustarDificultad('facil', 0)).toBe('facil');
	});
});
