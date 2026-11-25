import { describe, expect, it } from 'vitest';

import { contarRetos } from './contarRetos';

import type { RetoDocente } from '../tipos/docente';
import type { EstadoReto } from '../tipos/retos';

function crearReto(id: string, estado: EstadoReto): RetoDocente {
	return {
		id,
		materiaId: 'bases-datos',
		unidadId: 'bases-datos-u1',
		temaId: 'bases-datos-u1-t1',
		formato: 'opcion_multiple',
		modalidad: 'teoria',
		dificultad: 'media',
		tiempoEstimadoSeg: 60,
		enunciado: '¿Qué es una tabla?',
		fragmentoCodigo: null,
		opciones: ['Uno', 'Dos', 'Tres', 'Cuatro'],
		indiceCorrecto: 0,
		argumentacion: 'Porque sí.',
		concepto: 'Tabla',
		estado,
	};
}

describe('contarRetos', () => {
	it('sin retos todo es 0', () => {
		expect(contarRetos([])).toEqual({ total: 0, revisados: 0, sinRevisar: 0 });
	});

	it('cuenta el total, los revisados y los sin revisar', () => {
		const retos = [crearReto('a', 'revisado'), crearReto('b', 'sin_revisar'), crearReto('c', 'sin_revisar')];
		expect(contarRetos(retos)).toEqual({ total: 3, revisados: 1, sinRevisar: 2 });
	});
});
