import { describe, expect, it } from 'vitest';

import { elegirTema } from './elegirTema';

const TEMAS = ['a', 'b', 'c'];

describe('elegirTema', () => {
	it('sin entregas empieza por el primer tema', () => {
		expect(elegirTema(TEMAS, null, TEMAS)).toEqual(['a', 'b', 'c']);
	});

	it('empieza por el tema que sigue al de la última entrega', () => {
		expect(elegirTema(TEMAS, 'a', TEMAS)).toEqual(['b', 'c', 'a']);
	});

	it('después del último tema vuelve al primero', () => {
		expect(elegirTema(TEMAS, 'c', TEMAS)).toEqual(['a', 'b', 'c']);
	});

	it('si el tema de la última entrega no está en la práctica empieza por el primero', () => {
		expect(elegirTema(TEMAS, 'otro', TEMAS)).toEqual(['a', 'b', 'c']);
	});

	it('se salta los temas sin retos de la modalidad', () => {
		expect(elegirTema(TEMAS, 'a', ['a', 'c'])).toEqual(['c', 'a']);
	});

	it('sin temas con retos regresa una lista vacía', () => {
		expect(elegirTema(TEMAS, null, [])).toEqual([]);
	});

	it('con un solo tema lo repite', () => {
		expect(elegirTema(['a'], 'a', ['a'])).toEqual(['a']);
	});
});
