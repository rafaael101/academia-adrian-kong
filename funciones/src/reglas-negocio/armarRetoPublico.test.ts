import { describe, expect, it } from 'vitest';

import { armarRetoPublico } from './armarRetoPublico';

import type { Formato, Modalidad, Dificultad, EstadoReto } from '../tipos/reto';

const FORMATO: Formato = 'encuentra_error';
const MODALIDAD: Modalidad = 'practica';
const DIFICULTAD: Dificultad = 'media';
const ESTADO: EstadoReto = 'revisado';

const PARTE_PUBLICA = {
	enunciado: '¿Pregunta?',
	fragmentoCodigo: 'int x;',
	opciones: ['1', '2', '3', '4'],
	formato: FORMATO,
	modalidad: MODALIDAD,
	dificultad: DIFICULTAD,
	tiempoEstimadoSeg: 60,
	estado: ESTADO,
};

// Un documento completo de Firestore trae más campos que los del tipo Reto.
const RETO_COMPLETO = {
	...PARTE_PUBLICA,
	id: 'reto1',
	retoId: 'reto1',
	temaId: 'tema',
	materiaId: 'materia',
	indiceCorrecto: 2,
	argumentacion: 'Porque sí.',
	concepto: 'Concepto',
	contextoLaboral: 'En una empresa.',
};

describe('armarRetoPublico', () => {
	it('copia solo los campos públicos', () => {
		expect(armarRetoPublico(RETO_COMPLETO)).toEqual(PARTE_PUBLICA);
	});
});
