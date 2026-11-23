import { describe, expect, it } from 'vitest';

import { validarReto } from './validarReto';

const RETO_VALIDO = {
	formato: 'opcion_multiple',
	modalidad: 'teoria',
	dificultad: 'media',
	tiempoEstimadoSeg: 60,
	enunciado: '¿Qué es un proceso?',
	fragmentoCodigo: null,
	opciones: ['Uno', 'Dos', 'Tres', 'Cuatro'],
	indiceCorrecto: 0,
	argumentacion: 'Porque es un programa en ejecución.',
	concepto: 'Proceso',
};

const RETO_CODIGO = { ...RETO_VALIDO, formato: 'encuentra_error', fragmentoCodigo: 'int x' };

describe('validarReto', () => {
	it('acepta un reto válido de cada formato', () => {
		expect(validarReto(RETO_VALIDO)).toEqual([]);
		expect(validarReto(RETO_CODIGO)).toEqual([]);
		expect(validarReto({ ...RETO_CODIGO, formato: 'completa_codigo' })).toEqual([]);
	});

	it('rechaza verdadero o falso, texto libre y un formato que no es texto', () => {
		for (const formato of ['verdadero_falso', 'texto_libre', 5]) {
			expect(validarReto({ ...RETO_VALIDO, formato })).toEqual(['formato no válido']);
		}
	});

	it('rechaza una modalidad o una dificultad que no existen', () => {
		expect(validarReto({ ...RETO_VALIDO, modalidad: 'mixta' })).toEqual(['modalidad no válida']);
		expect(validarReto({ ...RETO_VALIDO, dificultad: 'extrema' })).toEqual(['dificultad no válida']);
	});

	it('rechaza un enunciado o un concepto vacíos', () => {
		expect(validarReto({ ...RETO_VALIDO, enunciado: '  ' })).toEqual(['enunciado vacío']);
		expect(validarReto({ ...RETO_VALIDO, concepto: '' })).toEqual(['concepto vacío']);
	});

	it('rechaza las opciones si no son 4 o alguna está vacía', () => {
		const casos = [
			['Uno', 'Dos'],
			['1', '2', '3', '4', '5'],
			['Uno', 'Dos', 'Tres', ' '],
			['1', '2', '3', 4],
			'Uno',
		];
		for (const opciones of casos) {
			expect(validarReto({ ...RETO_VALIDO, opciones })).toEqual(['opciones no válidas']);
		}
	});

	it('rechaza opciones repetidas, sin contar mayúsculas ni espacios de más', () => {
		const motivo = ['opciones repetidas'];
		expect(validarReto({ ...RETO_VALIDO, opciones: ['Uno', 'Uno', 'Dos', 'Tres'] })).toEqual(motivo);
		expect(validarReto({ ...RETO_VALIDO, opciones: ['Un hilo', ' un  HILO ', 'Dos', 'Tres'] })).toEqual(motivo);
	});

	it('rechaza una opción correcta que no es un entero de 0 a 3', () => {
		for (const indiceCorrecto of [-1, 4, 1.5, '1', null]) {
			expect(validarReto({ ...RETO_VALIDO, indiceCorrecto })).toEqual(['opción correcta no válida']);
		}
	});

	it('acepta 120 palabras de argumentación y rechaza 121, vacía o que no es texto', () => {
		const motivo = ['argumentación vacía o demasiado larga'];
		expect(validarReto({ ...RETO_VALIDO, argumentacion: 'palabra '.repeat(120) })).toEqual([]);
		for (const argumentacion of ['palabra '.repeat(121), '', null]) {
			expect(validarReto({ ...RETO_VALIDO, argumentacion })).toEqual(motivo);
		}
	});

	it('acepta de 1 a 300 segundos y rechaza lo demás', () => {
		expect(validarReto({ ...RETO_VALIDO, tiempoEstimadoSeg: 1 })).toEqual([]);
		expect(validarReto({ ...RETO_VALIDO, tiempoEstimadoSeg: 300 })).toEqual([]);
		for (const tiempoEstimadoSeg of [0, 301, 30.5, '60']) {
			expect(validarReto({ ...RETO_VALIDO, tiempoEstimadoSeg })).toEqual(['tiempo estimado no válido']);
		}
	});

	it('exige el fragmento en los formatos con código y lo rechaza en opción múltiple', () => {
		const motivo = ['fragmento de código no válido'];
		expect(validarReto({ ...RETO_CODIGO, fragmentoCodigo: null })).toEqual(motivo);
		expect(validarReto({ ...RETO_CODIGO, formato: 'completa_codigo', fragmentoCodigo: '' })).toEqual(motivo);
		expect(validarReto({ ...RETO_VALIDO, fragmentoCodigo: 'int x' })).toEqual(motivo);
	});

	it('rechaza un reto sin campos', () => {
		expect(validarReto({}).length).toBe(10);
	});
});
