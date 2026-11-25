import { describe, expect, it } from 'vitest';

import { calcularPorcentaje } from './calcularPorcentaje';

describe('calcularPorcentaje', () => {
	it('con menos de 5 intentos no hay porcentaje', () => {
		expect(calcularPorcentaje(0, 0)).toBeNull();
		expect(calcularPorcentaje(4, 4)).toBeNull();
	});

	it('a partir de 5 intentos se redondea al entero', () => {
		expect(calcularPorcentaje(3, 5)).toBe(60);
		expect(calcularPorcentaje(4, 6)).toBe(67);
		expect(calcularPorcentaje(2, 6)).toBe(33);
	});
});
