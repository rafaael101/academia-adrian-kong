import { describe, expect, it } from 'vitest';

import { elegirReto } from './elegirReto';

import type { Dificultad, Reto } from '../tipos/reto';

function crearReto(id: string, dificultad: Dificultad): Reto {
	return {
		id,
		temaId: 'tema',
		materiaId: 'materia',
		enunciado: '¿Pregunta?',
		fragmentoCodigo: null,
		opciones: ['1', '2', '3', '4'],
		formato: 'opcion_multiple',
		modalidad: 'teoria',
		dificultad,
		tiempoEstimadoSeg: 60,
		estado: 'sin_revisar',
		indiceCorrecto: 0,
		argumentacion: 'Porque sí.',
		concepto: 'Concepto',
	};
}

function sortearPrimero(): number {
	return 0;
}

function sortearUltimo(cantidad: number): number {
	return cantidad - 1;
}

const FACIL = crearReto('facil', 'facil');
const MEDIA_1 = crearReto('media1', 'media');
const MEDIA_2 = crearReto('media2', 'media');
const DIFICIL = crearReto('dificil', 'dificil');
const RETOS = [FACIL, MEDIA_1, MEDIA_2, DIFICIL];

describe('elegirReto', () => {
	it('sin retos regresa null', () => {
		expect(elegirReto([], new Map(), 'media', sortearPrimero)).toBeNull();
	});

	it('elige uno no visto de la dificultad que toca', () => {
		const vistos = new Map([['media1', 100]]);
		expect(elegirReto(RETOS, vistos, 'media', sortearPrimero)).toBe(MEDIA_2);
	});

	it('entre varios no vistos elige al azar', () => {
		expect(elegirReto(RETOS, new Map(), 'media', sortearPrimero)).toBe(MEDIA_1);
		expect(elegirReto(RETOS, new Map(), 'media', sortearUltimo)).toBe(MEDIA_2);
	});

	it('desde fácil, sin no vistos fáciles, pasa primero a media', () => {
		expect(elegirReto(RETOS, new Map([['facil', 100]]), 'facil', sortearPrimero)).toBe(MEDIA_1);
	});

	it('desde fácil, sin no vistos fáciles ni medios, pasa a difícil', () => {
		const vistos = new Map([
			['facil', 100],
			['media1', 200],
			['media2', 300],
		]);
		expect(elegirReto(RETOS, vistos, 'facil', sortearPrimero)).toBe(DIFICIL);
	});

	it('desde difícil, sin no vistos difíciles, pasa primero a media', () => {
		expect(elegirReto(RETOS, new Map([['dificil', 100]]), 'dificil', sortearPrimero)).toBe(MEDIA_1);
	});

	it('desde media, sin no vistos medios, sortea entre fácil y difícil', () => {
		const vistos = new Map([
			['media1', 100],
			['media2', 200],
		]);
		expect(elegirReto(RETOS, vistos, 'media', sortearPrimero)).toBe(FACIL);
		expect(elegirReto(RETOS, vistos, 'media', sortearUltimo)).toBe(DIFICIL);
	});

	it('con todos vistos repite el más antiguo de la dificultad que toca', () => {
		const vistos = new Map([
			['facil', 100],
			['media1', 400],
			['media2', 300],
			['dificil', 200],
		]);
		expect(elegirReto(RETOS, vistos, 'media', sortearPrimero)).toBe(MEDIA_2);
	});

	it('con todos vistos y ninguno de la dificultad, repite el más antiguo de cualquiera', () => {
		const vistos = new Map([
			['facil', 300],
			['dificil', 200],
		]);
		expect(elegirReto([FACIL, DIFICIL], vistos, 'media', sortearPrimero)).toBe(DIFICIL);
	});
});
