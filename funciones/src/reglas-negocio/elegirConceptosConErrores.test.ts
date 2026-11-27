import { describe, expect, it } from 'vitest';

import { elegirConceptosConErrores } from './elegirConceptosConErrores';

import type { ResultadoIntento } from '../tipos/intento';
import type { IntentoConcepto } from '../tipos/lote';

function intento(concepto: string, resultado: ResultadoIntento, creadoEnMs: number): IntentoConcepto {
	return { concepto, resultado, creadoEnMs };
}

describe('elegirConceptosConErrores', () => {
	it('sin errores no hay conceptos', () => {
		expect(elegirConceptosConErrores([])).toEqual([]);
		expect(elegirConceptosConErrores([intento('Herencia', 'acierto', 1)])).toEqual([]);
	});

	it('con 4 conceptos regresa los 3 con más errores, de más a menos', () => {
		const intentos = [
			intento('Herencia', 'error', 1),
			intento('Herencia', 'error', 2),
			intento('Herencia', 'tiempo_agotado', 3),
			intento('Polimorfismo', 'error', 4),
			intento('Polimorfismo', 'error', 5),
			intento('Encapsulamiento', 'error', 6),
			intento('Interfaces', 'error', 7),
			intento('Interfaces', 'tiempo_agotado', 8),
			intento('Interfaces', 'error', 9),
			intento('Interfaces', 'error', 10),
		];
		expect(elegirConceptosConErrores(intentos)).toEqual(['Interfaces', 'Herencia', 'Polimorfismo']);
	});

	it('con el mismo número de errores gana el del error más reciente', () => {
		const intentos = [intento('Herencia', 'error', 5), intento('Polimorfismo', 'error', 9)];
		expect(elegirConceptosConErrores(intentos)).toEqual(['Polimorfismo', 'Herencia']);
	});

	it('cuenta juntos "Herencia" y " herencia " y usa la forma del intento más reciente', () => {
		const intentos = [
			intento('Herencia', 'error', 1),
			intento(' herencia ', 'error', 3),
			intento('Polimorfismo', 'error', 4),
		];
		expect(elegirConceptosConErrores(intentos)).toEqual(['herencia', 'Polimorfismo']);
	});

	it('los aciertos no cuentan', () => {
		const intentos = [
			intento('Herencia', 'acierto', 1),
			intento('Herencia', 'acierto', 2),
			intento('Herencia', 'error', 3),
			intento('Polimorfismo', 'error', 4),
			intento('Polimorfismo', 'error', 5),
		];
		expect(elegirConceptosConErrores(intentos)).toEqual(['Polimorfismo', 'Herencia']);
	});
});
