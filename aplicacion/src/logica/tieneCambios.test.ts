import { describe, expect, it } from 'vitest';

import { tieneCambios } from './tieneCambios';

const CARGADA = {
	enunciado: '¿Qué línea provoca el error?',
	fragmentoCodigo: 'int x = "a";',
	opciones: ['Línea 1', 'Línea 2', 'Línea 3', 'Línea 4'],
	indiceCorrecto: 0,
	argumentacion: 'Se asigna un texto a un entero.',
	concepto: 'Tipos de datos',
};

describe('tieneCambios', () => {
	it('con los mismos valores no hay cambios', () => {
		expect(tieneCambios(CARGADA, { ...CARGADA, opciones: [...CARGADA.opciones] })).toBe(false);
	});

	it('un cambio en cualquier campo cuenta', () => {
		const cambios = [
			{ enunciado: 'Otro' },
			{ fragmentoCodigo: 'int x = 1;' },
			{ indiceCorrecto: 2 },
			{ argumentacion: 'Otra' },
			{ concepto: 'Otro' },
			{ opciones: ['Línea 1', 'Línea 2', 'Línea 3', 'Línea 5'] },
		];
		for (const cambio of cambios) {
			expect(tieneCambios(CARGADA, { ...CARGADA, ...cambio })).toBe(true);
		}
	});

	it('un espacio de más también es un cambio', () => {
		expect(tieneCambios(CARGADA, { ...CARGADA, concepto: 'Tipos de datos ' })).toBe(true);
	});
});
