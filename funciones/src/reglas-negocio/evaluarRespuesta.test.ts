import { describe, expect, it } from 'vitest';

import { evaluarRespuesta } from './evaluarRespuesta';

describe('evaluarRespuesta', () => {
	it('la opción correcta es un acierto', () => {
		expect(evaluarRespuesta(0, 0, 'normal')).toBe('acierto');
		expect(evaluarRespuesta(3, 3, 'normal')).toBe('acierto');
	});

	it('cualquier otra opción es un error', () => {
		expect(evaluarRespuesta(0, 1, 'normal')).toBe('error');
	});

	it('en entrenamiento se evalúa igual', () => {
		expect(evaluarRespuesta(2, 2, 'entrenamiento')).toBe('acierto');
		expect(evaluarRespuesta(2, 1, 'entrenamiento')).toBe('error');
	});

	it('en entrenamiento una respuesta sin opción no es válida', () => {
		expect(evaluarRespuesta(null, 1, 'entrenamiento')).toBeNull();
	});
});
