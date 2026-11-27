/**
 * @file decidirLote.ts
 * @description Decide si se puede reservar un lote nuevo para el estudiante, según la configuración, los topes y el
 * lote en curso.
 * @requerimientos RF-52, RC-08 | HU-16
 */
import { MINUTOS_LOTE_ABANDONADO } from '../constantes/llm';

import type { DatosDecision, LotesDia, MotivoSinLote } from '../tipos/lote';

/** Regresa null si se puede reservar, o el motivo por el que no. */
export function decidirLote(datos: DatosDecision): MotivoSinLote | null {
	// Sin config/llm no se genera nada: así se apaga la generación sin desplegar.
	if (datos.configuracion === null) {
		return 'sin_configuracion';
	}
	// RF-52: Cuentan todos los lotes reservados hoy, también los que después fallaron.
	if (contarLotesHoy(datos.lotesDia, datos.hoy) >= datos.configuracion.topeDiarioLotes) {
		return 'tope_diario';
	}
	if (datos.gastoMes >= datos.configuracion.presupuestoMensual) {
		return 'presupuesto';
	}
	if (estaEnCurso(datos.loteEnCurso, datos.ahoraMs)) {
		return 'lote_en_curso';
	}
	return null;
}

// Si el contador es de otro día, hoy no lleva ninguno.
export function contarLotesHoy(lotesDia: LotesDia | null, hoy: string): number {
	if (lotesDia === null || lotesDia.dia !== hoy) {
		return 0;
	}
	return lotesDia.cantidad;
}

function estaEnCurso(loteEnCurso: DatosDecision['loteEnCurso'], ahoraMs: number): boolean {
	if (loteEnCurso === null) {
		return false;
	}
	if (loteEnCurso.estado !== 'pendiente' && loteEnCurso.estado !== 'generando') {
		return false;
	}
	// Uno más antiguo se considera abandonado, por ejemplo si el trigger se cortó por tiempo.
	const minutos = (ahoraMs - loteEnCurso.desdeMs) / 60_000;
	return minutos < MINUTOS_LOTE_ABANDONADO;
}
