import { describe, expect, it } from 'vitest';

import { calcularTiempoEmpleado } from './calcularTiempoEmpleado';

describe('calcularTiempoEmpleado', () => {
	it('cuenta los segundos desde la entrega', () => {
		expect(calcularTiempoEmpleado(1000, 75000, 180, 'acierto')).toBe(74);
	});

	it('regresa segundos enteros', () => {
		expect(calcularTiempoEmpleado(0, 1999, 180, 'error')).toBe(1);
	});

	it('en modo normal no pasa del tiempo límite', () => {
		expect(calcularTiempoEmpleado(0, 62000, 60, 'acierto')).toBe(60);
	});

	it('con el tiempo agotado es el tiempo límite completo, aunque haya pasado menos', () => {
		expect(calcularTiempoEmpleado(0, 10000, 60, 'tiempo_agotado')).toBe(60);
		expect(calcularTiempoEmpleado(0, 90000, 60, 'tiempo_agotado')).toBe(60);
	});

	it('en entrenamiento no tiene tope', () => {
		expect(calcularTiempoEmpleado(0, 900000, null, 'acierto')).toBe(900);
	});
});
