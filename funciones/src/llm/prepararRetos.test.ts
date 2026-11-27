import { describe, expect, it } from 'vitest';

import { calcularEnunciadoHash } from '../reglas-negocio/calcularEnunciadoHash';

import { prepararRetos } from './prepararRetos';

import type { RetoPropuesto } from '../tipos/llm';
import type { Dificultad, Modalidad } from '../tipos/reto';

const PROPUESTO: RetoPropuesto = {
	formato: 'opcion_multiple',
	enunciado: '¿Qué cláusula filtra las filas de una consulta?',
	fragmentoCodigo: null,
	opcionCorrecta: 'WHERE',
	opcionesIncorrectas: ['ORDER', 'GROUP', 'LIMIT', 'UNION', 'HAVIN'],
	argumentacion: 'WHERE filtra las filas antes de agruparlas.',
	concepto: 'Filtrado de filas',
	tiempoEstimadoSeg: 60,
};

const MODALIDAD: Modalidad = 'teoria';
const DIFICULTAD: Dificultad = 'media';

const CONTEXTO = {
	modalidad: MODALIDAD,
	dificultad: DIFICULTAD,
	esSinCodigo: false,
	hashes: new Set<string>(),
	sortear: () => 0,
};

describe('prepararRetos', () => {
	it('un reto válido pasa con sus 4 opciones y su hash', () => {
		const { validos, descartados } = prepararRetos([PROPUESTO], CONTEXTO);
		expect(descartados).toEqual([]);
		expect(validos).toHaveLength(1);
		expect(validos[0].opciones).toHaveLength(4);
		expect(validos[0].opciones[validos[0].indiceCorrecto]).toBe('WHERE');
		expect(validos[0].enunciadoHash).toBe(calcularEnunciadoHash(PROPUESTO.enunciado));
	});

	it('descarta el de argumentación de más de 120 palabras', () => {
		const argumentacion = 'palabra '.repeat(121);
		const { validos, descartados } = prepararRetos([{ ...PROPUESTO, argumentacion }], CONTEXTO);
		expect(validos).toEqual([]);
		expect(descartados[0].motivo).toBe('argumentación vacía o demasiado larga');
		expect(descartados[0].contenido.opciones).toHaveLength(4);
	});

	it('descarta el de enunciado repetido en el tema', () => {
		const hashes = new Set([calcularEnunciadoHash('¿QUÉ cláusula   filtra las filas de una consulta?')]);
		const { descartados } = prepararRetos([PROPUESTO], { ...CONTEXTO, hashes });
		expect(descartados[0].motivo).toBe('enunciado repetido');
	});

	it('descarta el segundo reto con el mismo enunciado dentro del lote', () => {
		const { validos, descartados } = prepararRetos([PROPUESTO, PROPUESTO], CONTEXTO);
		expect(validos).toHaveLength(1);
		expect(descartados[0].motivo).toBe('enunciado repetido');
	});

	it('no cambia la lista de hashes que recibe', () => {
		const hashes = new Set<string>();
		prepararRetos([PROPUESTO], { ...CONTEXTO, hashes });
		expect(hashes.size).toBe(0);
	});

	it('descarta el de formato no permitido en la modalidad', () => {
		const conCodigo: RetoPropuesto = {
			...PROPUESTO,
			formato: 'completa_codigo',
			fragmentoCodigo: 'SELECT * FROM alumnos _____ edad > 20;',
		};
		const { descartados } = prepararRetos([conCodigo], CONTEXTO);
		expect(descartados[0].motivo).toBe('formato no corresponde a la modalidad');
	});
});
