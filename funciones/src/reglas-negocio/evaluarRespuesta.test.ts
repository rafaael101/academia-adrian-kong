import { describe, expect, it } from 'vitest';

import { evaluarRespuesta } from './evaluarRespuesta';

describe('evaluarRespuesta', () => {
	it('la opción correcta es un acierto', () => {
		expect(evaluarRespuesta(0, 0)).toBe('acierto');
		expect(evaluarRespuesta(3, 3)).toBe('acierto');
	});

	it('cualquier otra opción es un error', () => {
		expect(evaluarRespuesta(0, 1)).toBe('error');
	});
});
