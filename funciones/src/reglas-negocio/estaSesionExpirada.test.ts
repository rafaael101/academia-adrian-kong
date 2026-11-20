import { describe, expect, it } from 'vitest';

import { estaSesionExpirada } from './estaSesionExpirada';

const TREINTA_DIAS_SEG = 2592000;
const INICIO_SEG = 1793000000;

describe('estaSesionExpirada', () => {
	it('no expira un segundo antes de cumplirse la duración', () => {
		expect(estaSesionExpirada(INICIO_SEG, INICIO_SEG + TREINTA_DIAS_SEG - 1, TREINTA_DIAS_SEG)).toBe(false);
	});

	it('no expira justo al cumplirse la duración', () => {
		expect(estaSesionExpirada(INICIO_SEG, INICIO_SEG + TREINTA_DIAS_SEG, TREINTA_DIAS_SEG)).toBe(false);
	});

	it('expira un segundo después de cumplirse la duración', () => {
		expect(estaSesionExpirada(INICIO_SEG, INICIO_SEG + TREINTA_DIAS_SEG + 1, TREINTA_DIAS_SEG)).toBe(true);
	});

	it('funciona con una duración corta de prueba', () => {
		expect(estaSesionExpirada(INICIO_SEG, INICIO_SEG + 121, 120)).toBe(true);
	});
});
