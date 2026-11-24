/**
 * @file estaSesionExpirada.ts
 * @description Revisa si ya pasó la duración de la sesión desde el último inicio de sesión.
 * @requerimientos RNF-10 | HU-01
 */
export function estaSesionExpirada(inicioSesionSeg: number, ahoraSeg: number, duracionSeg: number): boolean {
	return ahoraSeg - inicioSesionSeg > duracionSeg;
}
