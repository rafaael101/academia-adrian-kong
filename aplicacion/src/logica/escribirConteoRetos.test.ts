import { describe, expect, it } from 'vitest';

import { escribirConteoRetos } from './escribirConteoRetos';

describe('escribirConteoRetos', () => {
	it('sin retos sin revisar solo escribe el total', () => {
		expect(escribirConteoRetos({ total: 4, revisados: 4, sinRevisar: 0 })).toBe('4 retos');
	});

	it('agrega los retos sin revisar', () => {
		expect(escribirConteoRetos({ total: 12, revisados: 9, sinRevisar: 3 })).toBe('12 retos · 3 sin revisar');
	});

	it('escribe "1 reto" en singular', () => {
		expect(escribirConteoRetos({ total: 1, revisados: 0, sinRevisar: 1 })).toBe('1 reto · 1 sin revisar');
	});
});
