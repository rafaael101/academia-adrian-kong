/**
 * @file calcularTiempoEmpleado.ts
 * @description Calcula los segundos que se emplearon en un reto, sin pasar de su tiempo límite.
 * @requerimientos RF-09, RF-22, RF-51 | HU-09, HU-11
 */
import type { ResultadoIntento } from '../tipos/intento';

/** Las horas son del Servidor, en milisegundos. El límite es null en entrenamiento. */
export function calcularTiempoEmpleado(
	horaEntrega: number,
	ahora: number,
	tiempoLimiteSeg: number | null,
	resultado: ResultadoIntento,
): number {
	const transcurrido = Math.floor((ahora - horaEntrega) / 1000);
	if (tiempoLimiteSeg === null) {
		return transcurrido;
	}
	if (resultado === 'tiempo_agotado') {
		return tiempoLimiteSeg;
	}
	return Math.min(transcurrido, tiempoLimiteSeg);
}
