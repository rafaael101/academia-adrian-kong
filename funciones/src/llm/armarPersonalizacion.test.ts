import { describe, expect, it } from 'vitest';

import { armarPersonalizacion } from './armarPersonalizacion';

import type { IntentoConcepto } from '../tipos/lote';

describe('armarPersonalizacion', () => {
	it('regresa los nombres de las áreas e ignora un ID desconocido', () => {
		const personalizacion = armarPersonalizacion(['calidad-pruebas', 'no-existe', 'algoritmos-datos-ia'], []);
		expect(personalizacion.areasInteres).toEqual([
			'Algoritmos, datos e inteligencia artificial',
			'Calidad y pruebas',
		]);
	});

	it('sin áreas ni errores las dos listas quedan vacías', () => {
		expect(armarPersonalizacion([], [])).toEqual({ areasInteres: [], conceptosConErrores: [] });
	});

	it('incluye los conceptos con errores', () => {
		const intentos: IntentoConcepto[] = [{ concepto: 'Herencia', resultado: 'error', creadoEnMs: 1 }];
		expect(armarPersonalizacion([], intentos).conceptosConErrores).toEqual(['Herencia']);
	});

	it('solo tiene las dos listas, sin datos que identifiquen al estudiante', () => {
		expect(Object.keys(armarPersonalizacion(['calidad-pruebas'], []))).toEqual([
			'areasInteres',
			'conceptosConErrores',
		]);
	});
});
