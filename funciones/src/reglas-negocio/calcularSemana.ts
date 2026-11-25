/**
 * @file calcularSemana.ts
 * @description Calcula la semana del ranking: el lunes de la semana, en la zona horaria del proyecto.
 * @requerimientos RF-27 | HU-25
 */
import { calcularDia } from './calcularDia';

export function calcularSemana(milisegundos: number): string {
	// Se usa UTC porque ahí todos los días duran 24 horas, aunque Tijuana cambie de horario.
	const fecha = new Date(`${calcularDia(milisegundos)}T00:00:00Z`);
	// getUTCDay cuenta desde el domingo (0); aquí se cuentan los días desde el lunes.
	const diasDesdeLunes = (fecha.getUTCDay() + 6) % 7;
	fecha.setUTCDate(fecha.getUTCDate() - diasDesdeLunes);
	return fecha.toISOString().slice(0, 10);
}
