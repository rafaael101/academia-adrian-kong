import { describe, expect, it } from 'vitest';

import { interpretarRespuestaLote } from './interpretarRespuestaLote';

const RETO = {
	formato: 'opcion_multiple',
	enunciado: '¿Qué es un proceso?',
	fragmentoCodigo: null,
	opcionCorrecta: 'Dos',
	opcionesIncorrectas: ['Uno', 'Tres', 'Cuatro', 'Cinco', 'Seis'],
	argumentacion: 'Es un programa en ejecución.',
	concepto: 'Proceso en ejecución',
	tiempoEstimadoSeg: 60,
};

function armarContenido(retos: unknown): unknown {
	return [{ type: 'tool_use', name: 'publicar_retos', input: { retos } }];
}

describe('interpretarRespuestaLote', () => {
	it('devuelve los retos tal como vinieron', () => {
		expect(interpretarRespuestaLote(armarContenido([RETO, RETO]))).toEqual([RETO, RETO]);
	});

	it('no importa si antes viene otro bloque', () => {
		const contenido = [
			{ type: 'text', text: 'Listo' },
			{ type: 'tool_use', name: 'publicar_retos', input: { retos: [RETO] } },
		];
		expect(interpretarRespuestaLote(contenido)).toEqual([RETO]);
	});

	it('lanza un error si no viene la herramienta o la lista', () => {
		const casos = [null, [], [{ type: 'text', text: 'Hola' }], armarContenido('uno'), armarContenido(undefined)];
		for (const contenido of casos) {
			expect(() => interpretarRespuestaLote(contenido)).toThrow();
		}
	});

	it('lanza un error si a un reto le falta un campo o tiene otro tipo', () => {
		const cambios = [
			{ formato: 'verdadero_falso' },
			{ enunciado: 5 },
			{ fragmentoCodigo: undefined },
			{ opcionCorrecta: 2 },
			{ opcionesIncorrectas: ['Uno', 2] },
			{ argumentacion: null },
			{ concepto: null },
			{ tiempoEstimadoSeg: 30.5 },
		];
		for (const cambio of cambios) {
			expect(() => interpretarRespuestaLote(armarContenido([{ ...RETO, ...cambio }]))).toThrow();
		}
	});
});
