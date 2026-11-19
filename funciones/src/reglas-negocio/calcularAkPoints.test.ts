import { describe, expect, it } from 'vitest';

import { calcularAkPoints } from './calcularAkPoints';

describe('calcularAkPoints', () => {
	it('un acierto en modo normal da 10, 20 o 30 según la dificultad', () => {
		expect(calcularAkPoints('acierto', 'normal', 'facil')).toBe(10);
		expect(calcularAkPoints('acierto', 'normal', 'media')).toBe(20);
		expect(calcularAkPoints('acierto', 'normal', 'dificil')).toBe(30);
	});

	it('un error da 0', () => {
		expect(calcularAkPoints('error', 'normal', 'dificil')).toBe(0);
	});

	it('un tiempo agotado da 0 y no resta', () => {
		expect(calcularAkPoints('tiempo_agotado', 'normal', 'facil')).toBe(0);
		expect(calcularAkPoints('tiempo_agotado', 'normal', 'dificil')).toBe(0);
	});

	it('en entrenamiento siempre da 0', () => {
		expect(calcularAkPoints('acierto', 'entrenamiento', 'facil')).toBe(0);
		expect(calcularAkPoints('acierto', 'entrenamiento', 'dificil')).toBe(0);
		expect(calcularAkPoints('error', 'entrenamiento', 'media')).toBe(0);
	});
});
