import { describe, expect, it } from 'vitest';

import { escribirAciertos } from './escribirAciertos';

import type { DescripcionTema } from '../tipos/progreso';

const TEMA: DescripcionTema = { dificultad: 'media', porcentaje: null, faltan: 2, retos: 3 };

describe('escribirAciertos', () => {
	it('escribe los retos que faltan', () => {
		expect(escribirAciertos(TEMA)).toBe('En progreso: faltan 2 retos');
	});

	it('si falta uno lo escribe en singular', () => {
		expect(escribirAciertos({ ...TEMA, faltan: 1, retos: 4 })).toBe('En progreso: falta 1 reto');
	});

	it('escribe el porcentaje', () => {
		expect(escribirAciertos({ ...TEMA, porcentaje: 60, faltan: 0, retos: 5 })).toBe('60 %');
	});
});
