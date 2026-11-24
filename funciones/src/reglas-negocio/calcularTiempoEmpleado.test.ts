import { describe, expect, it } from 'vitest';

import { calcularTiempoEmpleado } from './calcularTiempoEmpleado';

describe('calcularTiempoEmpleado', () => {
	it('cuenta los segundos desde la entrega', () => {
		expect(calcularTiempoEmpleado(1000, 75000)).toBe(74);
	});

	it('regresa segundos enteros', () => {
		expect(calcularTiempoEmpleado(0, 1999)).toBe(1);
	});
});
