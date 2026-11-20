import { describe, expect, it } from 'vitest';

import { tieneRetos } from './tieneRetos';

import type { Tema } from '../tipos/catalogo';

function crearTema(teoria: number, practica: number): Tema {
	return {
		id: 'bases-datos-u1-t1',
		materiaId: 'bases-datos',
		unidadId: 'bases-datos-u1',
		nombre: 'Conceptos',
		orden: 1,
		retosDisponibles: { teoria, practica },
	};
}

describe('tieneRetos', () => {
	it('con las dos modalidades en 0 no tiene retos', () => {
		expect(tieneRetos(crearTema(0, 0))).toBe(false);
	});

	it('con 1 reto de teoría sí tiene retos', () => {
		expect(tieneRetos(crearTema(1, 0))).toBe(true);
	});

	it('con 1 reto de práctica sí tiene retos', () => {
		expect(tieneRetos(crearTema(0, 1))).toBe(true);
	});
});
