import { describe, expect, it } from 'vitest';

import { escribirConteo } from './escribirConteo';

describe('escribirConteo', () => {
	it('con 1 usa el singular', () => {
		expect(escribirConteo(1, 'tema', 'temas')).toBe('1 tema');
	});

	it('con más de 1 usa el plural', () => {
		expect(escribirConteo(12, 'tema', 'temas')).toBe('12 temas');
	});
});
