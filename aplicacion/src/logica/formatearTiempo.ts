/**
 * @file formatearTiempo.ts
 * @description Escribe un tiempo en segundos como minutos y segundos.
 * @requerimientos RF-22, RF-51 | HU-11
 */
export function formatearTiempo(segundos: number): string {
	const minutos = Math.floor(segundos / 60);
	const resto = String(segundos % 60).padStart(2, '0');
	return `${minutos}:${resto}`;
}
