import { describe, expect, it } from 'vitest';

import { elegirNombreVisible } from './elegirNombreVisible';

describe('elegirNombreVisible', () => {
	it('con el anonimato activo es el alias', () => {
		const usuario = { nombre: 'Ana Prueba', alias: 'Estudiante 3051', anonimo: true };
		expect(elegirNombreVisible(usuario)).toBe('Estudiante 3051');
	});

	it('sin el anonimato es el nombre', () => {
		const usuario = { nombre: 'Ana Prueba', alias: 'Estudiante 3051', anonimo: false };
		expect(elegirNombreVisible(usuario)).toBe('Ana Prueba');
	});
});
