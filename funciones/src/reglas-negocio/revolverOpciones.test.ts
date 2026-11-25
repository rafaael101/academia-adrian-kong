import { describe, expect, it } from 'vitest';

import { revolverOpciones } from './revolverOpciones';

import type { RetoGenerado } from '../tipos/llm';

const RETO: RetoGenerado = {
	formato: 'opcion_multiple',
	enunciado: '¿Qué es un proceso?',
	fragmentoCodigo: null,
	opciones: ['A', 'B', 'C', 'D'],
	indiceCorrecto: 1,
	argumentacion: 'Es un programa en ejecución.',
	concepto: 'Proceso en ejecución',
	tiempoEstimadoSeg: 60,
};

function sortearUltimo(cantidad: number): number {
	return cantidad - 1;
}

describe('revolverOpciones', () => {
	it('cambia el orden y conserva la opción correcta', () => {
		const revuelto = revolverOpciones(RETO, sortearUltimo);
		expect(revuelto.opciones).toEqual(['D', 'C', 'B', 'A']);
		expect(revuelto.indiceCorrecto).toBe(2);
	});

	it('no cambia el reto que recibe ni sus demás campos', () => {
		const revuelto = revolverOpciones(RETO, sortearUltimo);
		expect(RETO.opciones).toEqual(['A', 'B', 'C', 'D']);
		expect(revuelto).toEqual({ ...RETO, opciones: ['D', 'C', 'B', 'A'], indiceCorrecto: 2 });
	});

	it('ordena por número las opciones que empiezan con Línea', () => {
		const opciones = ['Línea 10: w', 'Línea 2: x', 'Línea 7: y', 'Línea 3: z'];
		const revuelto = revolverOpciones({ ...RETO, opciones, indiceCorrecto: 0 }, sortearUltimo);
		expect(revuelto.opciones).toEqual(['Línea 2: x', 'Línea 3: z', 'Línea 7: y', 'Línea 10: w']);
		expect(revuelto.indiceCorrecto).toBe(3);
	});

	it('revuelve las opciones si alguna no empieza con Línea y un número', () => {
		for (const distinta of ['Ninguna línea', 'Línea final: z']) {
			const opciones = ['Línea 1: w', 'Línea 2: x', 'Línea 3: y', distinta];
			const revuelto = revolverOpciones({ ...RETO, opciones, indiceCorrecto: 0 }, sortearUltimo);
			expect(revuelto.opciones[0]).toBe(distinta);
			expect(revuelto.indiceCorrecto).toBe(3);
		}
	});
});
