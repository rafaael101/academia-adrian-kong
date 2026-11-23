import { describe, expect, it } from 'vitest';

import { filtrarRetos } from './filtrarRetos';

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

const RETOS = [crearReto('a', 'revisado'), crearReto('b', 'sin_revisar'), crearReto('c', 'revisado')];

function obtenerIds(retos: RetoDocente[]): string[] {
	return retos.map((reto) => reto.id);
}

describe('filtrarRetos', () => {
	it('con las dos casillas marcadas deja todos', () => {
		expect(obtenerIds(filtrarRetos(RETOS, { sinRevisar: true, revisados: true }))).toEqual(['a', 'b', 'c']);
	});

	it('con solo "Sin revisar" deja los sin revisar', () => {
		expect(obtenerIds(filtrarRetos(RETOS, { sinRevisar: true, revisados: false }))).toEqual(['b']);
	});

	it('con solo "Revisados" deja los revisados', () => {
		expect(obtenerIds(filtrarRetos(RETOS, { sinRevisar: false, revisados: true }))).toEqual(['a', 'c']);
	});

	it('sin casillas marcadas no deja ninguno', () => {
		expect(filtrarRetos(RETOS, { sinRevisar: false, revisados: false })).toEqual([]);
	});
});
