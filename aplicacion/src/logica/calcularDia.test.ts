import { describe, expect, it } from 'vitest';

import { calcularDia, calcularDiaAnterior } from './calcularDia';

describe('calcularDia', () => {
	it('las 23:59 y las 00:01 de Tijuana son días distintos', () => {
		expect(calcularDia(Date.parse('2026-11-24T23:59:00-08:00'))).toBe('2026-11-24');
		expect(calcularDia(Date.parse('2026-11-25T00:01:00-08:00'))).toBe('2026-11-25');
	});
});

describe('calcularDiaAnterior', () => {
	it('cruza el mes y el cambio de horario', () => {
		expect(calcularDiaAnterior('2026-12-01')).toBe('2026-11-30');
		expect(calcularDiaAnterior('2026-11-02')).toBe('2026-11-01');
	});
});
