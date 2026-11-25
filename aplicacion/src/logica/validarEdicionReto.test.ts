import { describe, expect, it } from 'vitest';

import { contarErrores, contarPalabras, validarEdicionReto } from './validarEdicionReto';

import type { ErroresEdicion } from '../tipos/docente';

const EDICION_VALIDA = {
	enunciado: '¿Qué línea provoca el error?',
	fragmentoCodigo: 'int x = "a";',
	opciones: ['Línea 1', 'Línea 2', 'Línea 3', 'Línea 4'],
	indiceCorrecto: 0,
	argumentacion: 'Se asigna un texto a un entero.',
	concepto: 'Tipos de datos',
};

const SIN_ERRORES: ErroresEdicion = {
	enunciado: null,
	fragmentoCodigo: null,
	opciones: [null, null, null, null],
	argumentacion: null,
	concepto: null,
};

describe('validarEdicionReto', () => {
	it('no da errores con una edición válida de cada formato', () => {
		expect(validarEdicionReto(EDICION_VALIDA, 'encuentra_error')).toEqual(SIN_ERRORES);
		expect(validarEdicionReto(EDICION_VALIDA, 'completa_codigo')).toEqual(SIN_ERRORES);
	});

	it('acepta opción múltiple con el fragmento en null', () => {
		const edicion = { ...EDICION_VALIDA, fragmentoCodigo: null };
		expect(validarEdicionReto(edicion, 'opcion_multiple')).toEqual(SIN_ERRORES);
	});

	it('marca el enunciado y el concepto vacíos o con solo espacios', () => {
		const errores = validarEdicionReto({ ...EDICION_VALIDA, enunciado: '  ', concepto: '' }, 'encuentra_error');
		expect(errores.enunciado).toBe('vacio');
		expect(errores.concepto).toBe('vacio');
	});

	it('marca el fragmento vacío o null en los formatos con código', () => {
		for (const fragmentoCodigo of ['', ' \n ', null]) {
			const edicion = { ...EDICION_VALIDA, fragmentoCodigo };
			expect(validarEdicionReto(edicion, 'encuentra_error').fragmentoCodigo).toBe('vacio');
			expect(validarEdicionReto(edicion, 'completa_codigo').fragmentoCodigo).toBe('vacio');
		}
	});

	it('no revisa el fragmento en opción múltiple', () => {
		const edicion = { ...EDICION_VALIDA, fragmentoCodigo: '' };
		expect(validarEdicionReto(edicion, 'opcion_multiple').fragmentoCodigo).toBeNull();
	});

	it('marca una opción vacía', () => {
		const edicion = { ...EDICION_VALIDA, opciones: ['Línea 1', ' ', 'Línea 3', 'Línea 4'] };
		const errores = validarEdicionReto(edicion, 'encuentra_error');
		expect(errores.opciones).toEqual([null, { tipo: 'vacia', igualA: null }, null, null]);
	});

	it('marca como repetida la opción de índice mayor, sin contar mayúsculas ni espacios de más', () => {
		const edicion = { ...EDICION_VALIDA, opciones: ['Opción A', 'Dos', ' opción  a ', 'Cuatro'] };
		const errores = validarEdicionReto(edicion, 'encuentra_error');
		expect(errores.opciones).toEqual([null, null, { tipo: 'repetida', igualA: 0 }, null]);
	});

	it('con dos opciones vacías marca dos vacías y ninguna repetida', () => {
		const edicion = { ...EDICION_VALIDA, opciones: ['', 'Dos', '  ', 'Cuatro'] };
		const errores = validarEdicionReto(edicion, 'encuentra_error');
		const vacia = { tipo: 'vacia', igualA: null };
		expect(errores.opciones).toEqual([vacia, null, vacia, null]);
	});

	it('acepta 120 palabras de argumentación y marca 121 como larga', () => {
		const conCiento20 = { ...EDICION_VALIDA, argumentacion: 'palabra '.repeat(120) };
		const conCiento21 = { ...EDICION_VALIDA, argumentacion: 'palabra '.repeat(121) };
		expect(validarEdicionReto(conCiento20, 'encuentra_error').argumentacion).toBeNull();
		expect(validarEdicionReto(conCiento21, 'encuentra_error').argumentacion).toBe('larga');
	});

	it('marca la argumentación sin palabras como vacía', () => {
		const edicion = { ...EDICION_VALIDA, argumentacion: ' \n\t ' };
		expect(validarEdicionReto(edicion, 'encuentra_error').argumentacion).toBe('vacia');
	});
});

describe('contarErrores', () => {
	it('sin errores da 0', () => {
		expect(contarErrores(SIN_ERRORES)).toBe(0);
	});

	it('cuenta cada opción con error como un campo', () => {
		const edicion = { ...EDICION_VALIDA, enunciado: '', opciones: ['', 'Dos', 'dos', 'Cuatro'] };
		expect(contarErrores(validarEdicionReto(edicion, 'encuentra_error'))).toBe(3);
	});
});

describe('contarPalabras', () => {
	it('cuenta las palabras sin importar los espacios y saltos de línea', () => {
		expect(contarPalabras('  uno  dos\ntres\t cuatro ')).toBe(4);
	});

	it('un texto vacío tiene 0 palabras', () => {
		expect(contarPalabras('')).toBe(0);
	});
});
