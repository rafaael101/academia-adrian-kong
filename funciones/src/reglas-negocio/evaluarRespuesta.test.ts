import { describe, expect, it } from 'vitest';

import { evaluarRespuesta } from './evaluarRespuesta';

const VENCE_EN = 60000;
const A_TIEMPO = 30000;

describe('evaluarRespuesta', () => {
	it('la opción correcta es un acierto', () => {
		expect(evaluarRespuesta(0, 0, 'normal', VENCE_EN, A_TIEMPO)).toBe('acierto');
		expect(evaluarRespuesta(3, 3, 'normal', VENCE_EN, A_TIEMPO)).toBe('acierto');
	});

	it('cualquier otra opción es un error', () => {
		expect(evaluarRespuesta(0, 1, 'normal', VENCE_EN, A_TIEMPO)).toBe('error');
	});

	it('2 segundos después del límite se evalúa normal', () => {
		expect(evaluarRespuesta(1, 1, 'normal', VENCE_EN, VENCE_EN + 2000)).toBe('acierto');
		expect(evaluarRespuesta(0, 1, 'normal', VENCE_EN, VENCE_EN + 2000)).toBe('error');
	});

	it('3 segundos exactos después del límite todavía se evalúa normal', () => {
		expect(evaluarRespuesta(1, 1, 'normal', VENCE_EN, VENCE_EN + 3000)).toBe('acierto');
	});

	it('4 segundos después del límite es tiempo agotado, aunque la opción sea correcta', () => {
		expect(evaluarRespuesta(1, 1, 'normal', VENCE_EN, VENCE_EN + 4000)).toBe('tiempo_agotado');
	});

	it('en modo normal, sin opción siempre es tiempo agotado', () => {
		expect(evaluarRespuesta(null, 1, 'normal', VENCE_EN, A_TIEMPO)).toBe('tiempo_agotado');
		expect(evaluarRespuesta(null, 1, 'normal', VENCE_EN, VENCE_EN + 4000)).toBe('tiempo_agotado');
	});

	it('en entrenamiento se evalúa igual y sin límite de tiempo', () => {
		expect(evaluarRespuesta(2, 2, 'entrenamiento', null, 999999)).toBe('acierto');
		expect(evaluarRespuesta(2, 1, 'entrenamiento', null, 999999)).toBe('error');
	});

	it('en entrenamiento una respuesta sin opción no es válida', () => {
		expect(evaluarRespuesta(null, 1, 'entrenamiento', null, A_TIEMPO)).toBeNull();
	});
});
