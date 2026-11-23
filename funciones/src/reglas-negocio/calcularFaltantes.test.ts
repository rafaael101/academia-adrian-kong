import { describe, expect, it } from 'vitest';

import { calcularFaltantes } from './calcularFaltantes';

describe('calcularFaltantes', () => {
	it('en el primer lugar no falta nada', () => {
		expect(calcularFaltantes(1, 540, 0)).toBeNull();
	});

	it('en el lugar 5 con 230, y 260 arriba, faltan 31', () => {
		expect(calcularFaltantes(5, 230, 260)).toBe(31);
	});

	it('en el lugar 31 con 40, y 65 en el lugar 30, faltan 26', () => {
		expect(calcularFaltantes(31, 40, 65)).toBe(26);
	});

	it('empatado con el de arriba falta 1', () => {
		expect(calcularFaltantes(8, 300, 300)).toBe(1);
	});
});
