import { describe, expect, it } from 'vitest';

import { calcularRachaAciertos } from './calcularRachaAciertos';

describe('calcularRachaAciertos', () => {
	it('un acierto suma 1', () => {
		expect(calcularRachaAciertos(0, 'acierto')).toBe(1);
		expect(calcularRachaAciertos(4, 'acierto')).toBe(5);
	});

	it('un error la regresa a 0', () => {
		expect(calcularRachaAciertos(4, 'error')).toBe(0);
	});

	it('un tiempo agotado, también el no respondido, la regresa a 0', () => {
		expect(calcularRachaAciertos(4, 'tiempo_agotado')).toBe(0);
	});
});
