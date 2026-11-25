import { describe, expect, it } from 'vitest';

import { calcularRachaMostrada } from './calcularRachaMostrada';

describe('calcularRachaMostrada', () => {
	it('si respondió hoy, muestra la racha guardada', () => {
		expect(calcularRachaMostrada(3, '2026-11-24', '2026-11-24')).toEqual({ dias: 3, estado: 'jugo_hoy' });
	});

	it('si respondió ayer, muestra la racha guardada y le falta hoy', () => {
		expect(calcularRachaMostrada(2, '2026-11-23', '2026-11-24')).toEqual({ dias: 2, estado: 'falta_hoy' });
	});

	it('si no respondió ayer ni hoy, muestra 0', () => {
		expect(calcularRachaMostrada(5, '2026-11-22', '2026-11-24')).toEqual({ dias: 0, estado: 'sin_racha' });
	});

	it('si nunca ha respondido, muestra 0', () => {
		expect(calcularRachaMostrada(0, null, '2026-11-24')).toEqual({ dias: 0, estado: 'sin_racha' });
	});
});
