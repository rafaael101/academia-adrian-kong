import { describe, expect, it } from 'vitest';

import { calcularSemana } from './calcularSemana';

describe('calcularSemana', () => {
	it('el lunes y el domingo de una semana dan el mismo lunes', () => {
		expect(calcularSemana(Date.parse('2026-11-23T00:00:00-08:00'))).toBe('2026-11-23');
		expect(calcularSemana(Date.parse('2026-11-25T12:00:00-08:00'))).toBe('2026-11-23');
		expect(calcularSemana(Date.parse('2026-11-29T23:59:00-08:00'))).toBe('2026-11-23');
	});

	it('el domingo a las 23:59 y el lunes a las 00:00 son semanas distintas', () => {
		expect(calcularSemana(Date.parse('2026-11-22T23:59:00-08:00'))).toBe('2026-11-16');
		expect(calcularSemana(Date.parse('2026-11-23T00:00:00-08:00'))).toBe('2026-11-23');
	});

	it('la semana del cambio de horario empieza y termina bien', () => {
		expect(calcularSemana(Date.parse('2026-11-01T00:30:00-07:00'))).toBe('2026-10-26');
		expect(calcularSemana(Date.parse('2026-11-01T23:59:00-08:00'))).toBe('2026-10-26');
		expect(calcularSemana(Date.parse('2026-11-02T00:00:00-08:00'))).toBe('2026-11-02');
	});

	it('cruza el año', () => {
		expect(calcularSemana(Date.parse('2027-01-01T12:00:00-08:00'))).toBe('2026-12-28');
	});
});
