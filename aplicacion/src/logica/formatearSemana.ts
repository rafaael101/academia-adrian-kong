/**
 * @file formatearSemana.ts
 * @description Escribe el rango de una semana a partir de su lunes.
 * @requerimientos RF-27 | HU-25
 */
const MESES = [
	'enero',
	'febrero',
	'marzo',
	'abril',
	'mayo',
	'junio',
	'julio',
	'agosto',
	'septiembre',
	'octubre',
	'noviembre',
	'diciembre',
];

export function formatearSemana(semanaId: string): string {
	// Se usa UTC para que el rango no dependa de la zona horaria del navegador.
	const lunes = new Date(`${semanaId}T00:00:00Z`);
	const domingo = new Date(`${semanaId}T00:00:00Z`);
	domingo.setUTCDate(domingo.getUTCDate() + 6);

	const mesLunes = MESES[lunes.getUTCMonth()];
	const mesDomingo = MESES[domingo.getUTCMonth()];
	if (mesLunes === mesDomingo) {
		return `Del lunes ${lunes.getUTCDate()} al domingo ${domingo.getUTCDate()} de ${mesLunes}`;
	}
	return `Del lunes ${lunes.getUTCDate()} de ${mesLunes} al domingo ${domingo.getUTCDate()} de ${mesDomingo}`;
}
