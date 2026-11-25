import { describe, expect, it } from 'vitest';

import { confirmaClave, interpretarVerificacion } from './interpretarVerificacion';

import type { RetoGenerado } from '../tipos/llm';

const RETO: RetoGenerado = {
	formato: 'opcion_multiple',
	enunciado: '¿Qué es un proceso?',
	fragmentoCodigo: null,
	opciones: ['Uno', 'Dos', 'Tres', 'Cuatro'],
	indiceCorrecto: 1,
	argumentacion: 'Es un programa en ejecución.',
	concepto: 'Proceso en ejecución',
	tiempoEstimadoSeg: 60,
};

function armarContenido(respuestas: unknown): unknown {
	return [
		{ type: 'thinking', thinking: '' },
		{ type: 'tool_use', name: 'responder', input: { respuestas } },
	];
}

describe('interpretarVerificacion', () => {
	it('devuelve las respuestas', () => {
		const respuestas = [
			{ numero: 1, indice: 3 },
			{ numero: 2, indice: 0 },
		];
		expect(interpretarVerificacion(armarContenido(respuestas))).toEqual(respuestas);
	});

	it('lanza un error si no llamó a la herramienta o la respuesta no cumple el esquema', () => {
		const casos = [[{ type: 'text', text: 'La 1' }], armarContenido(null), armarContenido([{ numero: 1 }])];
		for (const contenido of casos) {
			expect(() => interpretarVerificacion(contenido)).toThrow();
		}
	});
});

describe('confirmaClave', () => {
	it('confirma el reto si la respuesta coincide con la opción correcta', () => {
		expect(confirmaClave([{ numero: 1, indice: 1 }], 1, RETO)).toBe(true);
	});

	it('no lo confirma si la respuesta es otra o no viene', () => {
		expect(confirmaClave([{ numero: 1, indice: 2 }], 1, RETO)).toBe(false);
		expect(confirmaClave([{ numero: 2, indice: 1 }], 1, RETO)).toBe(false);
	});
});
