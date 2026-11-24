import { describe, expect, it } from 'vitest';

import { formatearTiempo } from './formatearTiempo';

describe('formatearTiempo', () => {
	it('escribe dos cifras en los segundos', () => {
		expect(formatearTiempo(0)).toBe('0:00');
		expect(formatearTiempo(9)).toBe('0:09');
		expect(formatearTiempo(78)).toBe('1:18');
	});

	it('escribe los minutos completos', () => {
		expect(formatearTiempo(300)).toBe('5:00');
		expect(formatearTiempo(725)).toBe('12:05');
	});
});
