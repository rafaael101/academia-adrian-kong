import { describe, expect, it } from 'vitest';

import { unirNombres } from './unirNombres';

describe('unirNombres', () => {
	it('con un nombre lo deja igual', () => {
		expect(unirNombres(['Herencia'])).toBe('Herencia');
	});

	it('con dos nombres los une con y', () => {
		expect(unirNombres(['Herencia', 'Polimorfismo'])).toBe('Herencia y Polimorfismo');
	});

	it('con tres nombres usa coma y después y', () => {
		expect(unirNombres(['Clases', 'Herencia', 'Polimorfismo'])).toBe('Clases, Herencia y Polimorfismo');
	});
});
