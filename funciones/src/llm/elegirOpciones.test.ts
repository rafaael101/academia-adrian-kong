import { describe, expect, it } from 'vitest';

import { elegirOpciones } from './elegirOpciones';

import type { RetoPropuesto } from '../tipos/llm';

const PROPUESTO: RetoPropuesto = {
	formato: 'opcion_multiple',
	enunciado: '¿Qué cláusula filtra las filas de una consulta?',
	fragmentoCodigo: null,
	opcionCorrecta: 'C'.repeat(20),
	opcionesIncorrectas: ['A'.repeat(5), 'B'.repeat(12), 'D'.repeat(19), 'E'.repeat(30), 'F'.repeat(24)],
	argumentacion: 'WHERE filtra las filas antes de agruparlas.',
	concepto: 'Filtrado de filas',
	tiempoEstimadoSeg: 60,
};

describe('elegirOpciones', () => {
	it('deja 4 opciones con la correcta en la posición 0 y conserva los demás campos', () => {
		const reto = elegirOpciones(PROPUESTO);
		expect(reto.opciones).toHaveLength(4);
		expect(reto.opciones[0]).toBe(PROPUESTO.opcionCorrecta);
		expect(reto.indiceCorrecto).toBe(0);
		expect(reto.enunciado).toBe(PROPUESTO.enunciado);
		expect(reto.argumentacion).toBe(PROPUESTO.argumentacion);
	});

	it('incluye la incorrecta más cercana de las que miden lo mismo o más, y completa con las más cercanas', () => {
		// La más larga cercana es la de 24 (no la de 30); luego, las de 19 y 12, las más parecidas a 20.
		const reto = elegirOpciones(PROPUESTO);
		expect(reto.opciones).toEqual(['C'.repeat(20), 'F'.repeat(24), 'D'.repeat(19), 'B'.repeat(12)]);
	});

	it('si ninguna incorrecta es igual de larga o más, elige las más cercanas en longitud', () => {
		const opcionesIncorrectas = ['A'.repeat(5), 'B'.repeat(12), 'D'.repeat(19), 'E'.repeat(8), 'F'.repeat(15)];
		const reto = elegirOpciones({ ...PROPUESTO, opcionesIncorrectas });
		expect(reto.opciones).toEqual(['C'.repeat(20), 'D'.repeat(19), 'F'.repeat(15), 'B'.repeat(12)]);
	});

	it('cuenta como igual de larga la que mide lo mismo que la correcta', () => {
		const opcionesIncorrectas = ['A'.repeat(5), 'B'.repeat(6), 'D'.repeat(7), 'E'.repeat(20), 'F'.repeat(40)];
		const reto = elegirOpciones({ ...PROPUESTO, opcionesIncorrectas });
		expect(reto.opciones[1]).toBe('E'.repeat(20));
	});

	it('con menos incorrectas de las necesarias, usa las que hay', () => {
		const reto = elegirOpciones({ ...PROPUESTO, opcionesIncorrectas: ['A'.repeat(5), 'B'.repeat(25)] });
		expect(reto.opciones).toEqual(['C'.repeat(20), 'B'.repeat(25), 'A'.repeat(5)]);
	});
});
