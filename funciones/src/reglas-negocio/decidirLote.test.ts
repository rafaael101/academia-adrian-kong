import { describe, expect, it } from 'vitest';

import { contarLotesHoy, decidirLote } from './decidirLote';

import type { DatosDecision, EstadoLote } from '../tipos/lote';

const AHORA = Date.parse('2026-11-26T12:00:00-08:00');
const MINUTO = 60_000;

const DATOS: DatosDecision = {
	configuracion: { topeDiarioLotes: 3, presupuestoMensual: 3, unidadPresupuesto: 'USD' },
	gastoMes: 0,
	lotesDia: { dia: '2026-11-26', cantidad: 2 },
	hoy: '2026-11-26',
	loteEnCurso: null,
	ahoraMs: AHORA,
};

function reservado(minutos: number, estado: EstadoLote): DatosDecision['loteEnCurso'] {
	return { desdeMs: AHORA - minutos * MINUTO, estado };
}

describe('decidirLote', () => {
	it('con todo en orden se puede reservar', () => {
		expect(decidirLote(DATOS)).toBeNull();
	});

	it('sin configuración no se reserva', () => {
		expect(decidirLote({ ...DATOS, configuracion: null })).toBe('sin_configuracion');
	});

	it('con 3 lotes hoy se alcanzó el tope diario', () => {
		expect(decidirLote({ ...DATOS, lotesDia: { dia: '2026-11-26', cantidad: 3 } })).toBe('tope_diario');
	});

	it('con 3 lotes de ayer se puede reservar', () => {
		expect(decidirLote({ ...DATOS, lotesDia: { dia: '2026-11-25', cantidad: 3 } })).toBeNull();
	});

	it('con un gasto de 3.00 se alcanzó el presupuesto', () => {
		expect(decidirLote({ ...DATOS, gastoMes: 3 })).toBe('presupuesto');
		expect(decidirLote({ ...DATOS, gastoMes: 2.99 })).toBeNull();
	});

	it('un lote generando de hace 5 minutos está en curso', () => {
		expect(decidirLote({ ...DATOS, loteEnCurso: reservado(5, 'generando') })).toBe('lote_en_curso');
	});

	it('un lote pendiente de hace 1 minuto está en curso', () => {
		expect(decidirLote({ ...DATOS, loteEnCurso: reservado(1, 'pendiente') })).toBe('lote_en_curso');
	});

	it('un lote generando de hace 10 minutos se considera abandonado', () => {
		expect(decidirLote({ ...DATOS, loteEnCurso: reservado(10, 'generando') })).toBeNull();
	});

	it('un lote fallido o terminado no impide reservar', () => {
		expect(decidirLote({ ...DATOS, loteEnCurso: reservado(1, 'fallido') })).toBeNull();
		expect(decidirLote({ ...DATOS, loteEnCurso: reservado(1, 'publicado') })).toBeNull();
	});

	it('un lote cuyo documento no existe no impide reservar', () => {
		expect(decidirLote({ ...DATOS, loteEnCurso: { desdeMs: AHORA, estado: null } })).toBeNull();
	});
});

describe('contarLotesHoy', () => {
	it('sin contador o con el de otro día es 0', () => {
		expect(contarLotesHoy(null, '2026-11-26')).toBe(0);
		expect(contarLotesHoy({ dia: '2026-11-25', cantidad: 2 }, '2026-11-26')).toBe(0);
	});

	it('con el contador de hoy es su cantidad', () => {
		expect(contarLotesHoy({ dia: '2026-11-26', cantidad: 2 }, '2026-11-26')).toBe(2);
	});
});
