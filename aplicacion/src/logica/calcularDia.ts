/**
 * @file calcularDia.ts
 * @description Calcula, solo para mostrar, el día calendario en la zona horaria del proyecto y el día anterior a otro.
 * @requerimientos RF-28 | HU-21
 */
import { ZONA_HORARIA } from '../constantes/reglasJuego';

// El formato en-CA escribe la fecha como AAAA-MM-DD.
const FORMATO_DIA = new Intl.DateTimeFormat('en-CA', {
	timeZone: ZONA_HORARIA,
	year: 'numeric',
	month: '2-digit',
	day: '2-digit',
});

export function calcularDia(milisegundos: number): string {
	return FORMATO_DIA.format(milisegundos);
}

export function calcularDiaAnterior(dia: string): string {
	// Se usa UTC porque ahí todos los días duran 24 horas, aunque Tijuana cambie de horario.
	const fecha = new Date(`${dia}T00:00:00Z`);
	fecha.setUTCDate(fecha.getUTCDate() - 1);
	return fecha.toISOString().slice(0, 10);
}
