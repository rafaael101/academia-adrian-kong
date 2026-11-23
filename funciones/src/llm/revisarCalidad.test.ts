import { describe, expect, it } from 'vitest';

import { esCorrectaMasLarga, revisarCalidad } from './revisarCalidad';

import type { RetoGenerado } from '../tipos/llm';

const RETO: RetoGenerado = {
	formato: 'opcion_multiple',
	enunciado: '¿Qué cláusula filtra las filas de una consulta?',
	fragmentoCodigo: null,
	opciones: ['WHERE', 'ORDER', 'GROUP', 'LIMIT'],
	indiceCorrecto: 0,
	argumentacion: 'WHERE filtra las filas antes de agruparlas.',
	concepto: 'Filtrado de filas',
	tiempoEstimadoSeg: 60,
};

describe('revisarCalidad', () => {
	it('acepta un reto con opciones de longitud parecida', () => {
		expect(revisarCalidad(RETO)).toEqual([]);
	});

	it('descarta la correcta de más de 1.15 veces la segunda más larga que la supera por 8 caracteres', () => {
		const opciones = ['C'.repeat(48), 'A'.repeat(40), 'B'.repeat(30), 'D'.repeat(20)];
		expect(revisarCalidad({ ...RETO, opciones })).toEqual(['opción correcta notablemente más larga']);
	});

	it('acepta la correcta de 1.15 veces la segunda más larga o menos', () => {
		const opciones = ['C'.repeat(46), 'A'.repeat(40), 'B'.repeat(30), 'D'.repeat(20)];
		expect(revisarCalidad({ ...RETO, opciones })).toEqual([]);
	});

	it('acepta la correcta que supera a la segunda más larga por menos de 8 caracteres', () => {
		const largas = ['C'.repeat(47), 'A'.repeat(40), 'B'.repeat(30), 'D'.repeat(20)];
		expect(revisarCalidad({ ...RETO, opciones: largas })).toEqual([]);
		const cortas = ['CCCCCCCCCC', 'AAAAA', 'BBBB', 'DDD'];
		expect(revisarCalidad({ ...RETO, opciones: cortas })).toEqual([]);
	});

	it('acepta el reto en el que una incorrecta es la más larga', () => {
		const opciones = ['ABCD', 'ABCDEFGHIJKLMNOPQRST', 'ABC', 'AB'];
		expect(revisarCalidad({ ...RETO, opciones })).toEqual([]);
	});

	it('descarta el fragmento cuyas líneas con texto empiezan todas con un número', () => {
		const fragmentoCodigo = '1 SELECT nombre\n\n2 FROM alumnos\n3 WHERE edad > 20';
		const reto: RetoGenerado = { ...RETO, formato: 'completa_codigo', fragmentoCodigo };
		expect(revisarCalidad(reto)).toEqual(['fragmento numerado']);
	});

	it('acepta el fragmento en el que solo algunas líneas empiezan con un número', () => {
		const fragmentoCodigo = 'SELECT nombre\nFROM alumnos\n10 AS edad';
		const reto: RetoGenerado = { ...RETO, formato: 'completa_codigo', fragmentoCodigo };
		expect(revisarCalidad(reto)).toEqual([]);
	});

	it('descarta el reto de encuentra_error que cita una línea mayor que las del fragmento', () => {
		const reto: RetoGenerado = {
			...RETO,
			formato: 'encuentra_error',
			fragmentoCodigo: 'SELECT nombre\nFROM alumnos\nWHERE edad > 20',
			opciones: ['Línea 1: falta la coma', 'Línea 2: tabla mal', 'Línea 3: falta ;', 'Línea 4: sobra'],
		};
		expect(revisarCalidad(reto)).toEqual(['línea fuera del fragmento']);
		const dentro = {
			...reto,
			opciones: ['Línea 1: falta la coma', 'Línea 2: tabla mal', 'Línea 3: falta ;', 'Línea 3: sobra'],
		};
		expect(revisarCalidad(dentro)).toEqual([]);
	});

	it('descarta la argumentación con comentarios del generador, sin distinguir mayúsculas', () => {
		const argumentaciones = [
			'Revisando el código, WHERE filtra las filas.',
			'Hmm, WHERE filtra las filas.',
			'WHERE filtra las filas; la opción debe corregirse.',
			'Esta versión usa WHERE para filtrar.',
			'WHERE filtra las filas. Hay que ajustarlo antes de publicar.',
			'WHERE filtra las filas. Revisar antes de usarse.',
			'El fragmento es correcto: WHERE filtra las filas.',
			'El fragmento es válido y WHERE filtra las filas.',
		];
		for (const argumentacion of argumentaciones) {
			expect(revisarCalidad({ ...RETO, argumentacion })).toEqual(['argumentación con comentarios del generador']);
		}
	});

	describe('línea mal citada', () => {
		const CONSULTA: RetoGenerado = {
			...RETO,
			formato: 'encuentra_error',
			fragmentoCodigo: 'SELECT nombre, AVG(nota)\nFROM alumnos\nWHERE AVG(nota) > 8\nGROUP BY nombre;',
			opciones: [
				'Línea 3: AVG no puede ir en WHERE',
				'Línea 1: falta un alias en nombre',
				'Línea 2: la tabla alumnos no existe',
				'Línea 4: sobra el punto y coma',
			],
			argumentacion: 'Las funciones de agregación se filtran con HAVING, después de agrupar.',
		};

		it('acepta la cita correcta en la opción y en la argumentación', () => {
			const argumentacion = 'En la línea 3, WHERE no acepta AVG; se usa HAVING.';
			expect(revisarCalidad({ ...CONSULTA, argumentacion })).toEqual([]);
		});

		it('descarta la correcta o la argumentación que cita otra línea', () => {
			const opciones = ['Línea 4: AVG no puede ir en WHERE', ...CONSULTA.opciones.slice(1)];
			expect(revisarCalidad({ ...CONSULTA, opciones })).toEqual(['línea mal citada']);
			const argumentacion = 'En la línea 2, WHERE no acepta AVG; se usa HAVING.';
			expect(revisarCalidad({ ...CONSULTA, argumentacion })).toEqual(['línea mal citada']);
		});

		it('no descarta la cita sin texto de código ni la de un distractor', () => {
			const opciones = ['Línea 4: la condición está mal ubicada', ...CONSULTA.opciones.slice(1)];
			expect(revisarCalidad({ ...CONSULTA, opciones })).toEqual([]);
			const distractor = [...CONSULTA.opciones.slice(0, 3), 'Línea 4: la tabla alumnos no existe'];
			expect(revisarCalidad({ ...CONSULTA, opciones: distractor })).toEqual([]);
		});
	});

	it('descarta "este reto" solo si va con una frase de corrección', () => {
		const conCorreccion = 'En Este Reto la clave correcta sería otra; WHERE filtra las filas.';
		expect(revisarCalidad({ ...RETO, argumentacion: conCorreccion })).toEqual([
			'argumentación con comentarios del generador',
		]);
		const legitima = 'En este reto, WHERE filtra las filas antes de agruparlas.';
		expect(revisarCalidad({ ...RETO, argumentacion: legitima })).toEqual([]);
	});
});

describe('esCorrectaMasLarga', () => {
	it('es verdadero solo si la correcta es la única más larga', () => {
		expect(esCorrectaMasLarga({ ...RETO, opciones: ['ABCDE', 'ABCD', 'ABC', 'AB'] })).toBe(true);
		expect(esCorrectaMasLarga({ ...RETO, opciones: ['ABCDE', 'VWXYZ', 'ABC', 'AB'] })).toBe(false);
		expect(esCorrectaMasLarga({ ...RETO, opciones: ['AB', 'ABCDE', 'ABC', 'ABCD'] })).toBe(false);
	});
});
