import { describe, expect, it } from 'vitest';

import { calcularNivel } from './calcularNivel';

describe('calcularNivel', () => {
	it('con 0 y con 99 AK Points el nivel es 1', () => {
		expect(calcularNivel(0)).toBe(1);
		expect(calcularNivel(99)).toBe(1);
	});

	it('con 100 y con 249 AK Points el nivel es 2', () => {
		expect(calcularNivel(100)).toBe(2);
		expect(calcularNivel(249)).toBe(2);
	});

	it('con 250 y con 449 AK Points el nivel es 3', () => {
		expect(calcularNivel(250)).toBe(3);
		expect(calcularNivel(449)).toBe(3);
	});

	it('con 450 el nivel es 4 y con 700 es 5', () => {
		expect(calcularNivel(450)).toBe(4);
		expect(calcularNivel(700)).toBe(5);
	});
});
