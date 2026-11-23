import { describe, expect, it } from 'vitest';

import { formatearSemana } from './formatearSemana';

describe('formatearSemana', () => {
	it('escribe el mes una sola vez si no cambia', () => {
		expect(formatearSemana('2026-10-12')).toBe('Del lunes 12 al domingo 18 de octubre');
	});

	it('escribe los dos meses si cambia', () => {
		expect(formatearSemana('2026-11-30')).toBe('Del lunes 30 de noviembre al domingo 6 de diciembre');
	});

	it('la semana del cambio de horario termina en domingo', () => {
		expect(formatearSemana('2026-10-26')).toBe('Del lunes 26 de octubre al domingo 1 de noviembre');
	});
});
