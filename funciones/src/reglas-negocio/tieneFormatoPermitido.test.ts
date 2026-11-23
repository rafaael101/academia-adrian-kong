import { describe, expect, it } from 'vitest';

import { tieneFormatoPermitido } from './tieneFormatoPermitido';

describe('tieneFormatoPermitido', () => {
	it('en teoría solo permite opción múltiple', () => {
		expect(tieneFormatoPermitido('teoria', 'opcion_multiple', false)).toBe(true);
		expect(tieneFormatoPermitido('teoria', 'encuentra_error', false)).toBe(false);
		expect(tieneFormatoPermitido('teoria', 'completa_codigo', false)).toBe(false);
	});

	it('en práctica permite los tres formatos', () => {
		expect(tieneFormatoPermitido('practica', 'opcion_multiple', false)).toBe(true);
		expect(tieneFormatoPermitido('practica', 'encuentra_error', false)).toBe(true);
		expect(tieneFormatoPermitido('practica', 'completa_codigo', false)).toBe(true);
	});

	it('en la práctica de una materia sin código solo permite opción múltiple', () => {
		expect(tieneFormatoPermitido('practica', 'opcion_multiple', true)).toBe(true);
		expect(tieneFormatoPermitido('practica', 'encuentra_error', true)).toBe(false);
		expect(tieneFormatoPermitido('practica', 'completa_codigo', true)).toBe(false);
	});
});
