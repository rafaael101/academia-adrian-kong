import { describe, expect, it } from 'vitest';

import { calcularDia, calcularDiaAnterior, calcularMes } from './calcularDia';

describe('calcularDia', () => {
	it('las 23:59 y las 00:01 de Tijuana son días distintos', () => {
		expect(calcularDia(Date.parse('2026-11-24T23:59:00-08:00'))).toBe('2026-11-24');
		expect(calcularDia(Date.parse('2026-11-25T00:01:00-08:00'))).toBe('2026-11-25');
	});

	it('usa el día de Tijuana aunque en UTC ya sea el siguiente', () => {
		expect(calcularDia(Date.parse('2026-11-25T07:59:00Z'))).toBe('2026-11-24');
	});

	it('el día del cambio de horario da el día correcto', () => {
		// El 1 de noviembre de 2026 empieza en horario de verano (UTC-7) y termina en el de invierno (UTC-8).
		expect(calcularDia(Date.parse('2026-10-31T23:59:00-07:00'))).toBe('2026-10-31');
		expect(calcularDia(Date.parse('2026-11-01T00:01:00-07:00'))).toBe('2026-11-01');
		expect(calcularDia(Date.parse('2026-11-01T23:59:00-08:00'))).toBe('2026-11-01');
		expect(calcularDia(Date.parse('2026-11-02T00:01:00-08:00'))).toBe('2026-11-02');
	});
});

describe('calcularDiaAnterior', () => {
	it('regresa el día anterior', () => {
		expect(calcularDiaAnterior('2026-11-24')).toBe('2026-11-23');
	});

	it('cruza el mes, el año y el cambio de horario', () => {
		expect(calcularDiaAnterior('2026-12-01')).toBe('2026-11-30');
		expect(calcularDiaAnterior('2027-01-01')).toBe('2026-12-31');
		expect(calcularDiaAnterior('2026-11-02')).toBe('2026-11-01');
		expect(calcularDiaAnterior('2026-11-01')).toBe('2026-10-31');
	});
});

describe('calcularMes', () => {
	it('usa el mes de Tijuana aunque en UTC ya sea el siguiente', () => {
		expect(calcularMes(Date.parse('2026-12-01T07:59:00Z'))).toBe('2026-11');
		expect(calcularMes(Date.parse('2026-12-01T08:01:00Z'))).toBe('2026-12');
	});
});
