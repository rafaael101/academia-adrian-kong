import { describe, expect, it } from 'vitest';

import { calcularRol } from './calcularRol';

describe('calcularRol', () => {
	it('un correo que está en la lista de docentes tiene el rol docente', () => {
		expect(calcularRol(true)).toBe('docente');
	});

	it('un correo que no está en la lista tiene el rol estudiante', () => {
		expect(calcularRol(false)).toBe('estudiante');
	});
});
