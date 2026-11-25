import { describe, expect, it } from 'vitest';

import { calcularAkPoints } from './calcularAkPoints';

describe('calcularAkPoints', () => {
	it('un acierto en modo normal da 10, 20 o 30 según la dificultad', () => {
		expect(calcularAkPoints('acierto', 'normal', 'facil', false)).toBe(10);
		expect(calcularAkPoints('acierto', 'normal', 'media', false)).toBe(20);
		expect(calcularAkPoints('acierto', 'normal', 'dificil', false)).toBe(30);
	});

	it('un error da 0', () => {
		expect(calcularAkPoints('error', 'normal', 'dificil', false)).toBe(0);
	});

	it('un tiempo agotado da 0 y no resta', () => {
		expect(calcularAkPoints('tiempo_agotado', 'normal', 'facil', false)).toBe(0);
		expect(calcularAkPoints('tiempo_agotado', 'normal', 'dificil', false)).toBe(0);
	});

	it('en entrenamiento siempre da 0', () => {
		expect(calcularAkPoints('acierto', 'entrenamiento', 'facil', false)).toBe(0);
		expect(calcularAkPoints('acierto', 'entrenamiento', 'dificil', false)).toBe(0);
		expect(calcularAkPoints('error', 'entrenamiento', 'media', false)).toBe(0);
	});

	it('un acierto en un reto repetido da 0', () => {
		expect(calcularAkPoints('acierto', 'normal', 'facil', true)).toBe(0);
		expect(calcularAkPoints('acierto', 'normal', 'dificil', true)).toBe(0);
	});
});
