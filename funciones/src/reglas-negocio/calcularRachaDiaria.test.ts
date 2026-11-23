import { describe, expect, it } from 'vitest';

import { calcularDia } from './calcularDia';
import { calcularRachaDiaria } from './calcularRachaDiaria';

const RACHA_AYER = { rachaDiaria: 2, ultimoDiaRespondido: '2026-11-23' };

describe('calcularRachaDiaria', () => {
	it('el primer reto respondido la deja en 1', () => {
		const racha = calcularRachaDiaria({ rachaDiaria: 0, ultimoDiaRespondido: null }, 'acierto', '2026-11-24');
		expect(racha).toEqual({ rachaDiaria: 1, ultimoDiaRespondido: '2026-11-24' });
	});

	it('en días consecutivos suma 1, con acierto o con error', () => {
		const esperada = { rachaDiaria: 3, ultimoDiaRespondido: '2026-11-24' };
		expect(calcularRachaDiaria(RACHA_AYER, 'acierto', '2026-11-24')).toEqual(esperada);
		expect(calcularRachaDiaria(RACHA_AYER, 'error', '2026-11-24')).toEqual(esperada);
	});

	it('dos respuestas el mismo día suman 1', () => {
		const primera = calcularRachaDiaria(RACHA_AYER, 'acierto', '2026-11-24');
		expect(calcularRachaDiaria(primera, 'error', '2026-11-24')).toEqual(primera);
	});

	it('un día sin respuestas la reinicia a 1', () => {
		const racha = calcularRachaDiaria(RACHA_AYER, 'acierto', '2026-11-25');
		expect(racha).toEqual({ rachaDiaria: 1, ultimoDiaRespondido: '2026-11-25' });
	});

	it('el tiempo agotado y el no respondido no la suben', () => {
		expect(calcularRachaDiaria(RACHA_AYER, 'tiempo_agotado', '2026-11-24')).toEqual(RACHA_AYER);
	});

	it('responder a las 23:59 y a las 00:01 de Tijuana cuenta como dos días', () => {
		const antes = calcularDia(Date.parse('2026-11-24T23:59:00-08:00'));
		const despues = calcularDia(Date.parse('2026-11-25T00:01:00-08:00'));
		const primera = calcularRachaDiaria(RACHA_AYER, 'acierto', antes);
		expect(calcularRachaDiaria(primera, 'acierto', despues).rachaDiaria).toBe(4);
	});
});
