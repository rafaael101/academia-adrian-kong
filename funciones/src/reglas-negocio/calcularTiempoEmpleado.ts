/**
 * @file calcularTiempoEmpleado.ts
 * @description Calcula los segundos que pasaron desde la entrega del reto.
 * @requerimientos RF-09 | HU-09
 */

/** Las horas son del Servidor, en milisegundos. */
export function calcularTiempoEmpleado(horaEntrega: number, ahora: number): number {
	return Math.floor((ahora - horaEntrega) / 1000);
}
