import { describe, expect, it } from 'vitest';

import { calcularCostoLlm } from './calcularCostoLlm';

describe('calcularCostoLlm', () => {
	it('sin tokens el costo es 0', () => {
		expect(calcularCostoLlm(0, 0)).toBe(0);
	});

	it('un millón de tokens de entrada cuesta el precio de entrada', () => {
		expect(calcularCostoLlm(1_000_000, 0)).toBeCloseTo(0.1);
	});

	it('suma la entrada y la salida', () => {
		expect(calcularCostoLlm(2000, 4000)).toBeCloseTo(0.0022);
	});
});
